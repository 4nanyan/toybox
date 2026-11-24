// ACCA PM part E1: Measuring performance in any organisation. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).e1 = {
  lessons: {
    e1a: {
      cap: "Financial ratios",
      tldr: "Ratios turn the statements into measures of profitability, liquidity, efficiency and gearing that can be compared and explained.",
      icon: "chart",
      points: [
        {
          h: "Profitability",
          t: "**Gross margin** = gross profit ÷ revenue. **Operating margin** = operating profit (profit before interest and tax) ÷ revenue. **ROCE** = operating profit ÷ capital employed (equity plus long-term debt)."
        },
        {
          h: "ROCE splits in two",
          t: "ROCE = operating margin x **asset turnover** (revenue ÷ capital employed). A fall in ROCE comes from thinner margins, slower use of assets, or both: the split shows which."
        },
        {
          h: "Liquidity",
          t: "**Current ratio** = current assets ÷ current liabilities. **Quick ratio** = (current assets − inventory) ÷ current liabilities. An overdraft is a current liability. Too low risks unpaid bills; too high means idle funds."
        },
        {
          h: "Efficiency",
          t: "**Inventory days** = inventory ÷ cost of sales x 365. **Receivables days** = receivables ÷ revenue x 365. **Payables days** = payables ÷ cost of sales (or purchases) x 365. Longer inventory and receivables days tie up cash."
        },
        {
          h: "Gearing",
          t: "**Gearing** = debt ÷ equity, or debt ÷ (debt + equity): say which. **Interest cover** = operating profit ÷ finance costs. Higher gearing makes shareholders' returns more volatile and raises the risk of default."
        },
        {
          h: "Interpret, do not just calculate",
          t: "A ratio means little alone. Compare it with last year, budget, competitors or the industry, then give the **likely cause** from the scenario and its **consequence** for the business."
        },
        {
          h: "Limits of ratios",
          t: "Year-end figures may be untypical; accounting policies and asset ages differ between firms; inflation distorts trends; ratios show **what** changed, not **why**. Use them to ask questions, then look behind them."
        }
      ],
      visual: {
        kind: "compare",
        title: "The four families of ratio",
        cols: ["Asks", "Main ratios", "Warning sign"],
        rows: [
          { h: "Profitability", cells: ["Is the business earning enough?", "Margins, ROCE, asset turnover", "Margins or ROCE falling"] },
          { h: "Liquidity", cells: ["Can it pay its bills?", "Current ratio, quick ratio", "Ratios falling, overdraft growing"] },
          { h: "Efficiency", cells: ["How fast does cash cycle?", "Inventory, receivables, payables days", "Inventory and receivables days rising"] },
          { h: "Gearing", cells: ["How risky is its finance?", "Gearing, interest cover", "Gearing up, interest cover down"] }
        ]
      },
      terms: [
        {
          t: "Return on capital employed (ROCE)",
          d: "Operating profit as a percentage of the long-term capital (equity plus long-term debt) used to earn it."
        },
        { t: "Asset turnover", d: "Revenue divided by capital employed: how many dollars of sales each dollar of capital generates." },
        { t: "Quick ratio", d: "Current assets other than inventory divided by current liabilities; also called the acid test." },
        { t: "Gearing", d: "The proportion of a company's long-term finance that is debt rather than equity." },
        { t: "Interest cover", d: "Operating profit divided by finance costs: how many times profit covers the interest due." }
      ],
      example: {
        scenario: "Holbeck Co: revenue $5,000k, cost of sales $3,200k, operating profit $600k, equity $2,800k, long-term loans $1,200k, inventory $400k, receivables $650k, cash $50k, trade payables $500k (no other current liabilities).",
        steps: [
          "Gross margin = (5,000 − 3,200) ÷ 5,000 = 36.0%; operating margin = 600 ÷ 5,000 = 12.0%.",
          "Capital employed = 2,800 + 1,200 = 4,000; ROCE = 600 ÷ 4,000 = 15.0%.",
          "Asset turnover = 5,000 ÷ 4,000 = 1.25 times; check: 12.0% x 1.25 = 15.0%.",
          "Current ratio = (400 + 650 + 50) ÷ 500 = 2.2:1; quick ratio = (650 + 50) ÷ 500 = 1.4:1.",
          "Inventory days = 400 ÷ 3,200 x 365 = 46 days; receivables days = 650 ÷ 5,000 x 365 = 47 days.",
          "Gearing = 1,200 ÷ 2,800 = 42.9% (debt ÷ equity), or 1,200 ÷ 4,000 = 30.0% (debt ÷ total)."
        ],
        answer: "Holbeck earns 15.0% on its capital (12.0% margin turned over 1.25 times), is comfortably liquid and moderately geared."
      },
      traps: [
        {
          wrong: "Use profit after interest for ROCE.",
          right: "ROCE uses profit before interest, because capital employed includes the debt that the interest rewards."
        },
        {
          wrong: "Receivables days use cost of sales.",
          right: "Receivables are compared with (credit) revenue; inventory and payables with cost of sales."
        },
        { wrong: "A higher current ratio is always better.", right: "A very high ratio can mean idle cash or slow-moving inventory." },
        { wrong: "A ratio is an answer.", right: "It is a question: the marks are for the cause and the consequence." }
      ],
      check: {
        q: "Operating profit is $300k and capital employed is $2,000k. What is ROCE?",
        options: ["6.7%", "15.0%", "30.0%"],
        answer: 1,
        why: "ROCE = operating profit ÷ capital employed = 300 ÷ 2,000 = 15.0%."
      }
    },
    e1b: {
      cap: "Non-financial measures",
      tldr: "Non-financial indicators measure quality, service, people and innovation, the things that drive future profit.",
      icon: "target",
      points: [
        {
          h: "What they are",
          t: "Measures not in money: **quality** (reject rate, returns), **customer** (satisfaction, retention, complaints), **delivery** (on-time %), **people** (staff turnover, absence, training), **innovation** (new products) and **utilisation**."
        },
        {
          h: "Why they matter",
          t: "Profit is a **lagging** result. Non-financial measures are often **leading**: falling satisfaction or rising staff turnover today shows up as lost revenue later. They can also be reported quickly and close to the operation."
        },
        {
          h: "Calculate as rates",
          t: "Turn counts into rates so periods and sites can be compared: on-time deliveries ÷ deliveries, leavers ÷ average staff, complaints per 1,000 orders, rooms sold ÷ rooms available."
        },
        {
          h: "Interpret with care",
          t: "Ask whether the measure is in the business's control, how it was collected (a survey with a low response rate may be biased) and whether it can be manipulated."
        },
        {
          h: "Problems",
          t: "Too many measures overload managers; some conflict with financial targets; subjective ones are hard to measure; managers may chase the measured figure and neglect the real aim."
        },
        {
          h: "Link to strategy",
          t: "Choose a few measures that track the **critical success factors** of the strategy: a budget airline watches turnaround time and load factor, a luxury hotel guest satisfaction."
        }
      ],
      visual: {
        kind: "compare",
        title: "Common non-financial indicators",
        cols: ["Example measure", "Calculation"],
        rows: [
          { h: "Quality", cells: ["Reject rate", "Rejects ÷ units made"] },
          { h: "Delivery", cells: ["On-time delivery", "On-time orders ÷ all orders"] },
          { h: "Customer", cells: ["Retention rate", "Customers kept ÷ customers at start"] },
          { h: "People", cells: ["Staff turnover", "Leavers ÷ average number of staff"] },
          { h: "Utilisation", cells: ["Occupancy", "Capacity used ÷ capacity available"] },
          { h: "Innovation", cells: ["New products", "Number launched, or share of revenue"] }
        ]
      },
      terms: [
        {
          t: "Non-financial performance indicator",
          d: "A measure of performance that is not expressed in money, such as a reject rate or staff turnover."
        },
        { t: "Leading indicator", d: "A measure that changes before financial results do and so signals future performance." },
        { t: "Lagging indicator", d: "A measure, such as profit, that shows the results of actions already taken." },
        { t: "Staff turnover", d: "Leavers in a period as a percentage of the average number of staff employed." },
        { t: "Critical success factor", d: "Something the organisation must do well for its strategy to succeed." }
      ],
      example: {
        scenario: "Wexby Hotels has 80 rooms open 365 days. In the year it sold 21,900 room-nights, 26 of its average 130 staff left, and 9,600 of 12,000 guests surveyed rated their stay good or excellent.",
        steps: [
          "Room-nights available = 80 x 365 = 29,200.",
          "Occupancy = 21,900 ÷ 29,200 = 75.0%.",
          "Staff turnover = 26 ÷ 130 = 20.0%.",
          "Satisfaction = 9,600 ÷ 12,000 = 80.0% good or excellent."
        ],
        answer: "Three quarters of capacity is used, one in five staff left (a warning for service quality) and four in five guests are satisfied."
      },
      traps: [
        { wrong: "Non-financial means unimportant to profit.", right: "Many drive future profit: they lead, profit lags." },
        { wrong: "Staff turnover = leavers ÷ staff at year end.", right: "Use the average number of staff in the period." },
        { wrong: "More measures always give better control.", right: "A few measures tied to strategy work better than dozens." },
        { wrong: "A survey score is a fact.", right: "It depends on who replied and how the question was asked." }
      ],
      check: {
        q: "A courier makes 2,000 deliveries, 1,900 of them on time. What is its on-time delivery rate?",
        options: ["5%", "95%", "105%"],
        answer: 1,
        why: "On-time rate = on-time deliveries ÷ all deliveries = 1,900 ÷ 2,000 = 95%."
      }
    },
    e1c: {
      cap: "Analysing performance",
      tldr: "Analyse performance by comparing measures over time and with others, explaining each change and suggesting how to improve it.",
      icon: "search",
      points: [
        {
          h: "Compare",
          t: "Set each measure against **last year**, **budget**, **competitors** or the **industry average**. A single year's figure says little; the movement and the gap are what need explaining."
        },
        {
          h: "Explain the change",
          t: "Link each movement to an event in the scenario: a price cut, a new branch, a big contract, rising material prices. Good analysis says **why** and **so what**, not just up or down."
        },
        {
          h: "Strip out one-offs",
          t: "Take out acquisitions, new sites or unusual contracts to show **like-for-like** performance. Revenue up 15% may hide a fall at existing outlets once new stores are removed."
        },
        {
          h: "Link the measures",
          t: "Ratios explain each other: ROCE = margin x asset turnover; a rise in receivables days explains a weaker cash position; rising complaints may explain falling retention and revenue."
        },
        {
          h: "Use non-financial data",
          t: "Quality, customer and staff measures often show the **cause** of financial results and warn of future ones. Weigh both kinds before concluding."
        },
        {
          h: "Suggest improvements",
          t: "Each suggestion should answer a weakness found: tighter credit control for slow receivables, a pricing review for falling margins, staff training for rising complaints. Make it practical for that business."
        },
        { h: "Conclude", t: "End with an overall view: better or worse, why, and what matters most next year. Balance strengths against weaknesses." }
      ],
      visual: {
        kind: "flow",
        title: "From figures to advice",
        steps: [
          { h: "Calculate", t: "Ratios and rates for both periods" },
          { h: "Compare", t: "Against last year, budget, rivals, industry" },
          { h: "Explain", t: "Cause from the scenario, one-offs taken out" },
          { h: "Judge", t: "Better or worse overall, and how risky" },
          { h: "Advise", t: "Practical actions aimed at each weakness" }
        ]
      },
      terms: [
        {
          t: "Like-for-like",
          d: "A comparison that leaves out new, closed or acquired operations so that the same activities are compared in both periods."
        },
        { t: "Benchmark", d: "A figure that performance is compared with, such as a competitor's result or an industry average." },
        { t: "Percentage point", d: "The difference between two percentages: a margin moving from 15% to 12% falls by 3 percentage points (20%)." }
      ],
      example: {
        scenario: "Dunmere Co's revenue rose from $20.0m to $23.0m. Four stores opened during the year earned $3.4m. Operating margin fell from 15.0% to 12.0% and asset turnover rose from 1.20 to 1.40 times.",
        steps: [
          "Total revenue growth = 3.0 ÷ 20.0 = 15.0%.",
          "Like-for-like revenue = 23.0 − 3.4 = $19.6m: down 0.4 ÷ 20.0 = 2.0% at the existing stores.",
          "ROCE last year = 15.0% x 1.20 = 18.0%; this year = 12.0% x 1.40 = 16.8%.",
          "The thinner margin outweighed the faster use of assets.",
          "Suggestion: find out why existing stores lost sales and margin (prices, rivals, service) before opening more."
        ],
        answer: "Headline growth of 15% hides a 2% fall like-for-like, and ROCE fell by 1.2 percentage points because margins weakened."
      },
      traps: [
        { wrong: "Revenue rose, so performance improved.", right: "Check margins, like-for-like figures and cash before concluding." },
        { wrong: "List every ratio's movement.", right: "Explain the important ones, with causes from the scenario." },
        { wrong: "Suggestions can be general.", right: "Each should fix a weakness actually found in that business." },
        { wrong: "Revenue fell 9%, so the business did badly.", right: "Compare with the market: in a market down 12%, a 9% fall means market share was gained." },
        { wrong: "Restating a figure earns the mark.", right: "The marks are for the cause from the scenario and what it means; the figure is already in front of the marker." },
        { wrong: "Explain, discuss and evaluate ask for the same thing.", right: "Explain: cause and effect in context. Discuss: points on both sides. Evaluate: weigh them and conclude." }
      ],
      check: {
        q: "Revenue rose 10% but all of the growth came from a branch bought during the year. What does this suggest?",
        options: ["The existing business grew 10%", "The existing business did not grow", "Margins must have risen"],
        answer: 1,
        why: "If the bought branch explains all the growth, like-for-like revenue was flat."
      }
    },
    e1d: {
      cap: "Short-termism",
      tldr: "Rewarding this year's profit can push managers to sacrifice the future or manipulate results; broader, longer-term measures help.",
      icon: "warning",
      points: [
        {
          h: "Short-termism",
          t: "Managers put **this period's** results ahead of the business's long-term interests: cutting training, research, maintenance or marketing, or rejecting worthwhile projects that cut profit in early years."
        },
        {
          h: "Manipulation",
          t: "Results are made to look better without real improvement: sales recorded early, costs delayed or capitalised, provisions and estimates bent, year-end transactions reversed afterwards (**window dressing**)."
        },
        {
          h: "Why it happens",
          t: "Bonuses tied to annual profit or ROI, targets that are hard to hit, managers expecting to move on soon, and pressure from investors or head office for steady short-term figures."
        },
        {
          h: "The harm",
          t: "Lost future revenue and quality, staff and customers lost, decisions taken on false figures, loss of trust from investors and lenders, and possible legal penalties when manipulation is found."
        },
        {
          h: "Sustainability",
          t: "Short-term gain can cost the long term: over-using resources, cutting safety or environmental spending, or squeezing suppliers and staff saves money now and creates costs, fines and lost reputation later."
        },
        {
          h: "Reducing it",
          t: "Judge managers on **several measures**, financial and non-financial (a balanced scorecard), over **several years**; reward with shares held for years; appraise projects by NPV; audit and review results."
        }
      ],
      visual: {
        kind: "flow",
        title: "How a narrow measure harms the long term",
        steps: [
          { h: "Narrow target", t: "Bonus on this year's profit only" },
          { h: "Pressure", t: "Target hard to reach near the year end" },
          { h: "Action", t: "Cut training and maintenance, or bring sales forward" },
          { h: "Result now", t: "Target met; profit looks better" },
          { h: "Cost later", t: "Breakdowns, lost skills, sales slump, lost trust" }
        ]
      },
      terms: [
        { t: "Short-termism", d: "Putting short-term results ahead of the long-term interests of the organisation." },
        { t: "Manipulation of results", d: "Making reported results look better than real performance, by timing, estimates or misstatement." },
        {
          t: "Window dressing",
          d: "Transactions made just before the year end to improve how the statement of financial position looks, often reversed soon after."
        },
        { t: "Dysfunctional behaviour", d: "Actions that help a manager meet their own target but harm the organisation as a whole." }
      ],
      example: {
        scenario: "Kinver Engineering pays its divisional managers a bonus on annual ROI. In 20X6 the Castings division met its target after its manager cut apprentice training, delayed a furnace overhaul and invoiced $0.4m of January deliveries in December.",
        steps: [
          "Training cut: real saving now, but fewer skilled staff later: short-termism.",
          "Overhaul delayed: real saving now, higher risk of breakdowns and repairs later: short-termism.",
          "January deliveries invoiced in December: no real change, only reported profit moved: manipulation.",
          "Cause: a single annual ROI measure with a bonus attached.",
          "Remedy: judge the division over several years on a scorecard (including training, maintenance and customer measures) and check year-end cut-off."
        ],
        answer: "The target was met by harming the future and misreporting the timing of sales; broader, longer-term measures and cut-off checks would remove the incentive."
      },
      traps: [
        { wrong: "Short-termism needs dishonesty.", right: "Cutting training to meet a target is legal and honest, but still harms the business." },
        {
          wrong: "Manipulation changes real performance.",
          right: "It changes only how results look; the underlying performance is the same or worse."
        },
        {
          wrong: "A tougher profit target fixes it.",
          right: "A harder single target usually increases the pressure; broaden and lengthen the measures instead."
        }
      ],
      check: {
        q: "A manager postpones essential maintenance to next year to meet this year's profit target. This is an example of:",
        options: ["Goal congruence", "Short-termism", "Benchmarking"],
        answer: 1,
        why: "Postponing needed maintenance raises this year's profit at the cost of future breakdowns: short-termism."
      }
    },
    e1e: {
      cap: "Scorecard and blocks",
      tldr: "The balanced scorecard links four perspectives to strategy; Fitzgerald and Moon's model sets dimensions, standards and rewards for services.",
      icon: "layers",
      points: [
        {
          h: "Balanced scorecard",
          t: "Kaplan and Norton's four perspectives, each with goals and measures drawn from strategy: **financial**, **customer**, **internal business process** and **learning and growth** (innovation and learning)."
        },
        {
          h: "The four questions",
          t: "Financial: how do we look to shareholders? Customer: how do customers see us? Internal: what must we excel at? Learning and growth: can we continue to improve and create value?"
        },
        {
          h: "Why balanced",
          t: "Financial measures are kept but joined by measures that drive them, so managers cannot improve one at the expense of the others unseen. Too many measures, or conflicting ones, are the risks."
        },
        {
          h: "Building blocks",
          t: "Fitzgerald and Moon, for service businesses: **dimensions** (what to measure), **standards** (how targets are set) and **rewards** (how managers are motivated)."
        },
        {
          h: "Dimensions",
          t: "**Results**: competitive performance and financial performance. **Determinants** (which drive results): quality of service, flexibility, resource utilisation and innovation."
        },
        {
          h: "Standards",
          t: "**Ownership**: managers take part in setting them. **Achievability**: hard but possible. **Equity**: fair across business units."
        },
        {
          h: "Rewards",
          t: "**Clarity**: managers understand the scheme. **Motivation**: the reward is worth the effort. **Controllability**: managers are judged only on what they control."
        }
      ],
      visual: {
        kind: "forces",
        title: "The balanced scorecard",
        centre: { h: "Vision and strategy", t: "Every perspective's goals and measures come from it" },
        around: [
          { h: "Financial", t: "How do we look to shareholders?" },
          { h: "Customer", t: "How do customers see us?" },
          { h: "Internal business process", t: "What must we excel at?" },
          { h: "Learning and growth", t: "Can we continue to improve and create value?" }
        ]
      },
      terms: [
        {
          t: "Balanced scorecard",
          d: "Kaplan and Norton's set of measures from four perspectives (financial, customer, internal business process, learning and growth) linked to strategy."
        },
        {
          t: "Building block model",
          d: "Fitzgerald and Moon's framework for service businesses: dimensions to measure, standards for targets and rewards for managers."
        },
        {
          t: "Results and determinants",
          d: "In the building block model, results are competitiveness and financial performance; determinants are quality, flexibility, resource utilisation and innovation, which drive results."
        },
        { t: "Controllability", d: "The principle that managers should be judged and rewarded only on what they can control." },
        { t: "Ownership", d: "The principle that managers who help set their own standards are more likely to accept and work towards them." }
      ],
      example: {
        scenario: "Corrin Accountants, a firm of 60 staff, wants measures under the building block model's six dimensions.",
        steps: [
          "Competitive performance: share of the local market; number of new clients won against rivals.",
          "Financial performance: fee income growth; profit per partner.",
          "Quality of service: client complaints; deadlines met.",
          "Flexibility: time to take on urgent work; range of services offered.",
          "Resource utilisation: chargeable hours ÷ available hours.",
          "Innovation: new services launched; share of fees from them."
        ],
        answer: "The last four determine the first two: better service, flexibility, use of staff and new services drive competitiveness and profit."
      },
      traps: [
        { wrong: "The scorecard drops financial measures.", right: "Financial is one of its four perspectives." },
        {
          wrong: "Flexibility is a result in the building block model.",
          right: "Only competitiveness and financial performance are results; flexibility is a determinant."
        },
        {
          wrong: "Equity is a reward quality.",
          right: "Equity, ownership and achievability are standards; clarity, motivation and controllability are rewards."
        },
        { wrong: "Group profit is a fair basis for a branch bonus.", right: "A branch manager cannot control it: controllability fails." },
        { wrong: "Analyse under headings of your own choosing.", right: "When the requirement names the four perspectives as headings, use them: the marker looks for points under each." }
      ],
      check: {
        q: "Which is one of the four perspectives of the balanced scorecard?",
        options: ["Competitor", "Customer", "Supplier"],
        answer: 1,
        why: "The four perspectives are financial, customer, internal business process, and learning and growth."
      }
    },
    e1f: {
      cap: "Qualitative targets",
      tldr: "Aims such as quality or goodwill resist numbers, so targets use surrogates, scoring scales and several measures, each with its own risks.",
      icon: "scale",
      points: [
        {
          h: "The problem",
          t: "Some results are **qualitative**: service quality, staff morale, reputation, a client's trust. They have no natural unit, so a target cannot simply be a number to hit."
        },
        {
          h: "Subjective",
          t: "Judgements depend on who is asked and when. Survey answers reflect moods and expectations, and those who reply may not be typical of all customers."
        },
        {
          h: "Surrogates",
          t: "A **surrogate** measure stands in for the aim: complaints for service quality, staff turnover for morale, repeat business for client trust. It captures only part of the aim."
        },
        {
          h: "What gets measured gets done",
          t: "Managers chase the measured figure and neglect what is not measured. A call centre timed on call length rushes callers, and service gets worse while the target is met."
        },
        {
          h: "Making it workable",
          t: "Use **several** measures; define scoring scales with clear descriptions; use independent assessors or mystery shoppers; train and moderate assessors; review the measures as conditions change."
        },
        {
          h: "Cost and benefit",
          t: "Surveys, inspections and mystery shopping cost money and staff time. Measure what matters to the strategy and stop collecting what no one uses."
        }
      ],
      visual: {
        kind: "compare",
        title: "Qualitative aims and surrogate measures",
        cols: ["Surrogate measure", "What it misses"],
        rows: [
          { h: "Service quality", cells: ["Complaints per 1,000 customers", "Unhappy customers who never complain"] },
          { h: "Staff morale", cells: ["Staff turnover and absence", "Unhappy staff who stay"] },
          { h: "Client trust", cells: ["Share of repeat business", "Clients with no other choice"] },
          { h: "Reputation", cells: ["Survey and review scores", "Views of those not asked"] }
        ]
      },
      terms: [
        {
          t: "Qualitative performance",
          d: "Performance that is described by quality or judgement rather than by a number, such as goodwill or service quality."
        },
        { t: "Surrogate measure", d: "A measurable figure used in place of an aim that cannot be measured directly." },
        { t: "Mystery shopper", d: "A person paid to act as an ordinary customer and report independently on the service received." }
      ],
      example: {
        scenario: "Lowther Library Service wants a target for 'a welcoming library'. It has no unit to count.",
        steps: [
          "Pick surrogates for parts of the aim: visitor survey scores, complaints per 1,000 visits, repeat visits.",
          "Add an independent view: mystery visitors scoring against a defined checklist.",
          "Define each score level in words so different assessors score alike, and moderate a sample.",
          "Check the cost of collecting each measure against its use.",
          "Watch for gaming, for example staff discouraging complaints, and review the measures yearly."
        ],
        answer: "Several surrogates and a structured, independent judgement give a workable target, though none captures the whole aim."
      },
      traps: [
        { wrong: "If it cannot be measured, ignore it.", right: "Qualitative results often matter most; use surrogates and judgement." },
        { wrong: "One good surrogate is enough.", right: "Each captures only part of the aim; use several." },
        { wrong: "Self-assessment is objective.", right: "Independent or moderated assessment reduces bias." }
      ],
      check: {
        q: "A hotel uses the number of complaints as a measure of service quality. This is a:",
        options: ["Surrogate measure", "Financial measure", "Perfect measure"],
        answer: 0,
        why: "Complaints stand in for service quality, which cannot be measured directly; they capture only part of it."
      }
    },
    e1g: {
      cap: "Outside factors",
      tldr: "Judge performance against the market, competitors and stakeholders' interests, and include its sustainability, not just the figures.",
      icon: "globe",
      points: [
        {
          h: "Market conditions",
          t: "A 5% fall in sales in a market that shrank 20% is a strong result. Compare with **industry** figures, and revise targets for changes managers could not foresee or control."
        },
        {
          h: "Competitors",
          t: "A rival's price cut, new product or new branch can explain a fall in sales or margin. Market share and benchmarks against competitors separate market effects from management effects."
        },
        {
          h: "Stakeholders",
          t: "Shareholders want return and growth, lenders repayment and security, employees pay and jobs, customers value and quality, the community jobs and a clean environment. Good results for one can harm another."
        },
        {
          h: "Sustainability",
          t: "Performance should last: the **triple bottom line** weighs economic, social and environmental results. Measures include emissions per unit, waste recycled, staff safety and community impact."
        },
        {
          h: "Controllability",
          t: "Separate what managers controlled from outside events (interest rates, exchange rates, regulation, the weather) before judging or rewarding them."
        },
        {
          h: "Interpreting",
          t: "A full judgement asks: how did we do against the market and rivals, at what cost to stakeholders and the environment, and is the result repeatable?"
        }
      ],
      visual: {
        kind: "forces",
        title: "Judging performance in context",
        centre: { h: "Reported performance", t: "Profit, ratios and non-financial measures" },
        around: [
          { h: "Market", t: "Growth or decline, economy, interest and exchange rates" },
          { h: "Competitors", t: "Prices, products, new entrants, market share" },
          { h: "Stakeholders", t: "Shareholders, lenders, staff, customers, community" },
          { h: "Sustainability", t: "Economic, social and environmental results" }
        ]
      },
      terms: [
        { t: "Triple bottom line", d: "Reporting performance on three lines: economic (profit), social (people) and environmental (planet)." },
        { t: "Market share", d: "A business's sales as a percentage of the total sales in its market." },
        { t: "Benchmarking", d: "Comparing performance and practices with those of the best organisations to find ways to improve." },
        { t: "Stakeholder", d: "A person or group with an interest in what an organisation does and how it performs." }
      ],
      example: {
        scenario: "Morrow Tiles' sales fell 6% this year. Its whole market fell 15%, a rival closed, and the company cut its waste sent to landfill by a third.",
        steps: [
          "Market: sales fell less than the market, so market share rose (from s to 0.94s ÷ 0.85, about 1.11 times its old share).",
          "Competitors: part of the gain may be the rival's former customers, not better management.",
          "Stakeholders: shareholders see lower profit; staff and community may value jobs kept and less landfill.",
          "Sustainability: the environmental line improved.",
          "Judgement: a relatively good year in a falling market, with better environmental results."
        ],
        answer: "Against the market and on the triple bottom line, the year was better than the fall in sales suggests."
      },
      traps: [
        { wrong: "Falling sales show poor management.", right: "Compare with the market first; the market may have fallen faster." },
        {
          wrong: "Record profit means good performance.",
          right: "Ask at what cost to staff, customers or the environment, and whether it will last."
        },
        {
          wrong: "Shareholders are the only stakeholders that count.",
          right: "Lenders, staff, customers and the community also judge performance and can affect it."
        }
      ],
      check: {
        q: "A division's sales fell 4% while its whole market fell 15%. What does this suggest?",
        options: ["It did worse than the market", "It gained market share", "Its prices must have fallen"],
        answer: 1,
        why: "Its sales fell less than the market's, so its share of the market rose."
      }
    }
  },
  questions: [
    {
      id: "e1a-01", o: "e1a", type: "num", marks: 2, diff: 1,
      stem: "Thornby Co's figures for the year are below. Capital employed is equity plus long-term loans. What is Thornby's return on capital employed? Give your answer as a percentage to one decimal place.",
      table: {
        caption: "Thornby Co: extracts ($'000)",
        head: ["Item", "$'000"],
        rows: [["Operating profit", "912"], ["Finance costs", "(119)"], ["Equity", "4,100"], ["Long-term loans", "1,700"]]
      },
      answer: { value: 15.7, dp: 1, unit: "%" },
      steps: ["Capital employed = 4,100 + 1,700 = 5,800.", "ROCE = operating profit ÷ capital employed = 912 ÷ 5,800 x 100 = 15.72%, so 15.7%."],
      why: "ROCE compares profit before interest with all the long-term capital, debt included, that earns it, so the finance costs are not deducted.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1a-02", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "What is Ashcombe Co's operating profit margin for the year?",
      table: {
        caption: "Ashcombe Co: statement of profit or loss extract ($'000)",
        head: ["Item", "$'000"],
        rows: [
          ["Revenue", "2,400"],
          ["Cost of sales", "(1,560)"],
          ["Distribution costs", "(216)"],
          ["Administrative expenses", "(264)"],
          ["Finance costs", "(45)"]
        ]
      },
      options: ["35.0%", "26.0%", "15.0%", "23.1%"],
      answer: 2,
      wrong: {
        0: "This is the gross margin: distribution and administrative costs have not been deducted.",
        1: "This deducts distribution costs but leaves out administrative expenses.",
        3: "This divides operating profit by cost of sales instead of by revenue."
      },
      why: "Operating profit = 2,400 − 1,560 − 216 − 264 = 360; margin = 360 ÷ 2,400 = 15.0%. Finance costs come after operating profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1a-03", o: "e1a", type: "num", marks: 2, diff: 2,
      stem: "What is Brayford Co's quick ratio at the year end? Give your answer to two decimal places (x:1).",
      table: {
        caption: "Brayford Co: current assets and liabilities ($'000)",
        head: ["Item", "$'000"],
        rows: [
          ["Inventory", "380"],
          ["Trade receivables", "520"],
          ["Cash", "60"],
          ["Trade payables", "410"],
          ["Bank overdraft", "90"],
          ["Current tax payable", "100"]
        ]
      },
      answer: { value: 0.97, dp: 2, unit: ":1" },
      steps: [
        "Quick assets = receivables + cash = 520 + 60 = 580.",
        "Current liabilities = 410 + 90 + 100 = 600.",
        "Quick ratio = 580 ÷ 600 = 0.967, so 0.97:1."
      ],
      why: "The quick ratio leaves inventory out of current assets because it is the least liquid; the overdraft and tax are current liabilities.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1a-04", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Kelloway Co's revenue for the year was $4,470k and its cost of sales $3,130k. Trade receivables were $465k at the start of the year and $735k at the end. Using the closing figure and a 365-day year, what is the receivables collection period?",
      options: ["86 days", "60 days", "6 days", "49 days"],
      answer: 1,
      wrong: {
        0: "This compares receivables with cost of sales; receivables arise from sales, so revenue is used.",
        2: "This is revenue ÷ receivables, the number of times receivables turn over, not a period in days.",
        3: "This uses average receivables; the question asks for the closing figure."
      },
      why: "Receivables days = closing receivables ÷ revenue x 365 = 735 ÷ 4,470 x 365 = 60.0 days.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1a-05", o: "e1a", type: "num", marks: 2, diff: 1,
      stem: "Lindale Co's cost of sales for the year was $1,980k and its closing inventory $297k. Using a 365-day year, what is its inventory holding period? Give your answer to the nearest day.",
      answer: { value: 55, dp: 0, unit: "days" },
      steps: ["Inventory days = inventory ÷ cost of sales x 365.", "= 297 ÷ 1,980 x 365 = 54.75, so 55 days."],
      why: "Inventory is held at cost, so it is compared with cost of sales, not revenue.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1a-06", o: "e1a", type: "num", marks: 2, diff: 1,
      stem: "Morwick Co has equity of $5,160k and long-term loans of $2,340k. What is its gearing measured as debt ÷ (debt + equity)? Give your answer as a percentage to one decimal place.",
      answer: { value: 31.2, dp: 1, unit: "%" },
      steps: ["Debt + equity = 2,340 + 5,160 = 7,500.", "Gearing = 2,340 ÷ 7,500 x 100 = 31.2%."],
      why: "On this basis gearing is the share of long-term finance that is debt. Debt ÷ equity would give 45.3%, so the basis must always be stated.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1a-07", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "What is Norbury Co's interest cover?",
      table: {
        caption: "Norbury Co: extracts ($'000)",
        head: ["Item", "$'000"],
        rows: [["Operating profit", "1,350"], ["Finance costs (6% on loans)", "(150)"], ["Profit before tax", "1,200"], ["Long-term loans", "2,500"]]
      },
      options: ["8.0 times", "0.11 times", "0.54 times", "9.0 times"],
      answer: 3,
      wrong: {
        0: "This uses profit before tax, which is after interest; cover uses profit before interest.",
        1: "This is the ratio upside down: finance costs ÷ operating profit.",
        2: "This divides operating profit by the loan itself instead of by the interest on it."
      },
      why: "Interest cover = operating profit ÷ finance costs = 1,350 ÷ 150 = 9.0 times.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1a-08", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Pellow Co's operating profit margin is 12% and its asset turnover is 1.5 times. What is its return on capital employed?",
      options: ["18.0%", "13.5%", "8.0%", "10.5%"],
      answer: 0,
      wrong: {
        1: "This adds the margin and the turnover; ROCE is their product.",
        2: "This divides the margin by the turnover instead of multiplying.",
        3: "This takes the turnover from the margin; the two are multiplied."
      },
      why: "ROCE = operating profit ÷ capital employed = (profit ÷ revenue) x (revenue ÷ capital employed) = 12% x 1.5 = 18.0%.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1a-09", o: "e1a", type: "num", marks: 2, diff: 2,
      stem: "Pinfold Co buys all its goods on credit. Its cost of sales for the year was $2,920k (equal to its purchases) and its trade payables at the year end were $410k. Using a 365-day year, what is its payables payment period? Give your answer to the nearest day.",
      answer: { value: 51, dp: 0, unit: "days" },
      steps: ["Payables days = trade payables ÷ purchases (here cost of sales) x 365.", "= 410 ÷ 2,920 x 365 = 51.25, so 51 days."],
      why: "Payables arise from purchases, so they are compared with purchases or, if these are not given, cost of sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1a-10", o: "e1a", type: "match", marks: 2, diff: 1,
      stem: "Match each ratio to the aspect of performance it mainly measures.",
      rows: ["Quick ratio", "Inventory holding period", "Interest cover", "Operating profit margin"],
      cols: ["Profitability", "Liquidity", "Efficiency", "Gearing and risk"],
      answer: [1, 2, 3, 0],
      why: "The quick ratio tests the ability to pay short-term debts; inventory days measure how efficiently working capital is used; interest cover measures the risk of debt; operating margin measures profitability.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1a-11", o: "e1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about interpreting ratios true or false?",
      rows: [
        "Other things equal, a rise in inventory days means more cash is tied up in inventory.",
        "A quick ratio below 1:1 always means a company cannot pay its debts.",
        "Higher gearing makes the profit left for shareholders swing more when operating profit changes.",
        "A higher gross margin must lead to a higher operating margin."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Longer inventory days hold more cash in stock. Many sound businesses, such as supermarkets, run with low quick ratios. Fixed interest magnifies changes in profit for shareholders. Operating costs can rise faster than gross profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1a-12", o: "e1a", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO of the following would increase a company's return on capital employed, other things unchanged?",
      options: [
        "Raising selling prices with no loss of sales volume",
        "Taking out a new long-term loan and holding the cash",
        "Selling an idle machine for its carrying amount and repaying long-term debt",
        "Revaluing its property upwards",
        "Paying its trade payables earlier from cash"
      ],
      answer: [0, 2],
      wrong: {
        1: "The loan raises capital employed without raising operating profit, so ROCE falls.",
        3: "A revaluation raises capital employed (and later depreciation), so ROCE falls.",
        4: "Cash and payables fall by the same amount, so capital employed and profit are unchanged."
      },
      why: "Higher prices at the same volume raise operating profit. Selling an idle asset at its carrying amount and repaying debt cuts capital employed without reducing operating profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1a-13", o: "e1a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements. 1: If a company invests heavily just before its year end, ROCE based on closing capital employed will be lower than ROCE based on average capital employed. 2: ROCE based on carrying amounts tends to rise as assets grow older, even if operations do not improve. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also correct: depreciation lowers carrying amounts each year, shrinking capital employed.",
        1: "Statement 1 is also correct: closing capital includes the new investment, which has earned little profit yet.",
        3: "Both statements are correct; each describes a known distortion of ROCE."
      },
      why: "A late investment swells closing capital employed before it earns profit, so closing-basis ROCE is lower. Ageing assets have falling carrying amounts, so ROCE rises with no real improvement.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1a-14", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a limitation of ratio analysis?",
      options: [
        "Different accounting policies make comparisons between firms unreliable",
        "Year-end figures may not represent the year as a whole",
        "Ratios show what has changed but not why it changed",
        "Ratios let businesses of very different sizes be compared"
      ],
      answer: 3,
      wrong: {
        0: "Policies such as depreciation methods change ratios, so this is a real limitation.",
        1: "Seasonal or window-dressed year-end balances can mislead, so this is a limitation.",
        2: "Ratios point to questions; the causes must be found elsewhere, which is a limitation."
      },
      why: "Expressing figures as ratios removes the effect of size, which is a benefit of ratio analysis, not a limitation.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1a-15", o: "e1a", type: "mc", marks: 2, diff: 3,
      stem: "Over the year, Yarrow Co's current ratio rose from 1.6:1 to 2.4:1 while its quick ratio stayed at 0.8:1. Which of the following most likely explains this?",
      options: [
        "Inventory has risen sharply compared with current liabilities",
        "Receivables are being collected more quickly than before",
        "The company has repaid part of its overdraft from cash",
        "Trade payables have increased to fund extra purchases"
      ],
      answer: 0,
      wrong: {
        1: "Faster collection turns receivables into cash; both are quick assets, so neither ratio would change.",
        2: "With a quick ratio below 1, paying liabilities from cash lowers the quick ratio, which did not change.",
        3: "Higher payables raise current liabilities and would pull both ratios down."
      },
      why: "The gap between the two ratios is inventory ÷ current liabilities. It grew from 0.8 to 1.6 while the quick ratio was unchanged, so inventory has built up.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1b-01", o: "e1b", type: "num", marks: 2, diff: 1,
      stem: "Quenby Couriers delivered 47,880 parcels last month, of which 45,630 arrived by the promised time. What was its on-time delivery rate? Give your answer as a percentage to one decimal place.",
      answer: { value: 95.3, dp: 1, unit: "%" },
      steps: ["On-time rate = on-time deliveries ÷ all deliveries x 100.", "= 45,630 ÷ 47,880 x 100 = 95.30%, so 95.3%."],
      why: "Turning the count into a rate lets months with different volumes be compared.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1b-02", o: "e1b", type: "num", marks: 2, diff: 2,
      stem: "Rillford Co employed 240 staff at the start of the year and 260 at the end. During the year 18 staff left. What was its staff turnover rate? Give your answer as a percentage to one decimal place.",
      answer: { value: 7.2, dp: 1, unit: "%" },
      steps: ["Average staff = (240 + 260) ÷ 2 = 250.", "Staff turnover = leavers ÷ average staff x 100 = 18 ÷ 250 x 100 = 7.2%."],
      why: "Staff turnover compares leavers with the average number employed over the period, not with the opening or closing figure alone.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1b-03", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Rosley Ltd made 84,000 units in the quarter. Its inspectors rejected 1,260 units before dispatch and customers returned a further 210 as faulty. What was its total defect rate as a percentage of units made?",
      options: ["1.50%", "0.25%", "1.75%", "17.50%"],
      answer: 2,
      wrong: {
        0: "This counts only the units rejected in inspection and leaves out customer returns.",
        1: "This counts only the customer returns.",
        3: "This is the number of defects per thousand units, read as a percentage."
      },
      why: "Total defects = 1,260 + 210 = 1,470; 1,470 ÷ 84,000 = 1.75%.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1b-04", o: "e1b", type: "num", marks: 2, diff: 2,
      stem: "The Corvale Hotel has 120 rooms and was open every day of a 365-day year. It sold 31,980 room-nights. What was its room occupancy rate? Give your answer as a percentage to one decimal place.",
      answer: { value: 73, dp: 1, unit: "%" },
      steps: ["Room-nights available = 120 x 365 = 43,800.", "Occupancy = 31,980 ÷ 43,800 x 100 = 73.01%, so 73.0%."],
      why: "Occupancy is a resource utilisation measure: capacity used divided by capacity available.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1b-05", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Selbourne Co has 200 staff, each expected to work 230 days a year. In the year 1,150 working days were lost to absence. What was its absence rate?",
      options: ["5.75%", "1.6%", "97.5%", "2.5%"],
      answer: 3,
      wrong: {
        0: "This is the number of days lost per employee (5.75 days), read as a percentage.",
        1: "This uses 365 calendar days instead of the 230 working days.",
        2: "This is the attendance rate, the opposite of absence."
      },
      why: "Days available = 200 x 230 = 46,000; absence = 1,150 ÷ 46,000 = 2.5%.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1b-06", o: "e1b", type: "mc", marks: 2, diff: 3,
      stem: "Sallow Co's sales last year were $18m in a market worth $150m in total. Its largest competitor sold $30m. What was Sallow's relative market share, measured against its largest competitor?",
      options: ["0.12", "0.60", "1.67", "0.15"],
      answer: 1,
      wrong: {
        0: "This is Sallow's absolute share of the whole market, $18m ÷ $150m.",
        2: "This is the competitor's sales divided by Sallow's: the ratio upside down.",
        3: "This divides Sallow's sales by the market excluding the competitor."
      },
      why: "Relative market share = own sales ÷ largest competitor's sales = 18 ÷ 30 = 0.60.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1b-07", o: "e1b", type: "match", marks: 2, diff: 1,
      stem: "Match each measure to the aspect of performance it tracks.",
      rows: [
        "Percentage of orders delivered on the promised day",
        "Number of new products launched in the year",
        "Leavers as a percentage of average staff",
        "Units rejected as a percentage of units made"
      ],
      cols: ["Quality", "Delivery", "Innovation", "People"],
      answer: [1, 2, 3, 0],
      why: "On-time orders measure delivery; new launches measure innovation; staff turnover measures people; the reject rate measures quality.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1b-08", o: "e1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are leading indicators, likely to signal future financial results?",
      options: [
        "Customer satisfaction score",
        "Operating profit for the year",
        "Training hours per employee",
        "Return on capital employed",
        "Dividends paid in the year"
      ],
      answer: [0, 2],
      wrong: {
        1: "Profit records results already earned, so it is a lagging indicator.",
        3: "ROCE is built from this year's profit, a lagging financial result.",
        4: "Dividends paid are a past cash outflow, not a signal of future results."
      },
      why: "Satisfied customers tend to return and skilled staff improve future service and efficiency, so both change before profit does.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1b-09", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Non-financial indicators can often be reported sooner than financial results. 2: Non-financial indicators cannot be manipulated by the managers they measure. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: counts can be bent, for example by discouraging complaints; statement 1 is right.",
        2: "Statement 2 is wrong: managers can influence how non-financial data is collected and recorded.",
        3: "Statement 1 is right: operational counts are available daily or weekly, before the accounts are closed."
      },
      why: "Operational measures are available quickly and close to the activity, but they can still be manipulated, for instance by choosing who is surveyed.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1b-10", o: "e1b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a problem in using non-financial performance indicators?",
      options: [
        "Too many measures can overload managers",
        "They may conflict with financial targets",
        "Some, such as satisfaction, are subjective",
        "Being in money, they ignore quality"
      ],
      answer: 3,
      wrong: {
        0: "A long list of measures blurs priorities, a recognised problem.",
        1: "Better service can cost money, so the two kinds of target can pull apart.",
        2: "Subjective measures are hard to collect consistently, a recognised problem."
      },
      why: "Non-financial indicators are by definition not in money, and many of them measure quality directly.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1b-11", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Tolham Insurance judges its call-centre staff on one measure: the average length of a call, with a target of under four minutes. Which result is most likely?",
      options: [
        "Customers' problems are solved more fully on the first call",
        "Staff end calls early, so more customers have to call back",
        "Staff spend more time training to handle complex queries",
        "Complaints fall because customers wait less to be answered"
      ],
      answer: 1,
      wrong: {
        0: "A tight time limit discourages staff from solving harder problems fully.",
        2: "Nothing in a call-length target rewards staff for extra training.",
        3: "Waiting time is not what is measured, and rushed calls tend to raise complaints."
      },
      why: "A single measure invites staff to hit it at the expense of the real aim: short calls are met by cutting customers off, so repeat calls and dissatisfaction rise.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1b-12", o: "e1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about non-financial performance indicators true or false?",
      rows: [
        "Rates such as complaints per 1,000 orders allow periods of different volume to be compared.",
        "A survey with a low response rate may not reflect all customers' views.",
        "Staff turnover is calculated using the number of staff at the year end only.",
        "A business should measure as many things as possible to control performance."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Rates remove the effect of volume, and those who answer surveys may differ from those who do not. Staff turnover uses average staff, and a few measures tied to strategy work better than very many.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1b-13", o: "e1b", type: "mc", marks: 2, diff: 1,
      stem: "Ulvern Streaming sells monthly subscriptions. Which measure gives the best indication of customer loyalty?",
      options: [
        "Percentage of subscribers who renew each month",
        "Number of new subscribers who joined during the month",
        "Total hours of content in its library",
        "Average price paid per subscription"
      ],
      answer: 0,
      wrong: {
        1: "New sign-ups show how well the firm attracts customers, not whether it keeps them.",
        2: "Library size is an input to service, not a measure of how loyal customers are.",
        3: "Price paid is a financial measure and says nothing about who stays."
      },
      why: "Loyalty is about keeping customers: the renewal (retention) rate measures it directly.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1b-14", o: "e1b", type: "mc", marks: 2, diff: 1,
      stem: "Measures that show the results of actions already taken, such as last year's profit, are called ________ indicators. Which word correctly completes this sentence?",
      options: ["leading", "lagging", "surrogate", "qualitative"],
      answer: 1,
      wrong: {
        0: "Leading indicators change before results do and point to the future.",
        2: "A surrogate measure stands in for an aim that cannot be measured directly.",
        3: "Profit is a number, so it is not a qualitative indicator."
      },
      why: "Lagging indicators report outcomes after the event; financial results are the usual example.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1b-15", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Vintry Air is a low-cost airline whose strategy depends on keeping its aircraft flying as many hours a day as possible. Which non-financial measure is most closely linked to this critical success factor?",
      options: [
        "Average time to turn an aircraft round between flights",
        "Number of meal choices offered on board",
        "Percentage of seats sold in business class",
        "Number of airport lounges its passengers can use on each route"
      ],
      answer: 0,
      wrong: {
        1: "Meal choice is a service feature that a low-cost airline keeps simple.",
        2: "A low-cost airline usually has no business class, and seat mix does not measure flying hours.",
        3: "Lounges are a premium service, not a driver of aircraft use."
      },
      why: "Shorter turnarounds mean more flights a day from each aircraft, the critical success factor of the strategy.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1c-01", o: "e1c", type: "num", marks: 2, diff: 1,
      stem: "Wendlow Co's revenue was $3,850k in 20X4 and $4,312k in 20X5. By what percentage did revenue grow? Give your answer to one decimal place.",
      answer: { value: 12, dp: 1, unit: "%" },
      steps: ["Increase = 4,312 − 3,850 = 462.", "Growth = 462 ÷ 3,850 x 100 = 12.0%."],
      why: "Growth is measured against the earlier year's figure, the base from which the change happened.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1c-02", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Between 20X4 and 20X5 Yelverton Co's gross margin rose from 30% to 33% while its operating margin fell from 12% to 10%. Which of the following is the most likely explanation?",
      options: [
        "Selling prices were cut to win more customers",
        "Operating expenses grew faster than revenue",
        "Material costs rose and were not passed on",
        "Finance costs rose after new borrowing"
      ],
      answer: 1,
      wrong: {
        0: "A price cut with unchanged costs would lower the gross margin, which rose.",
        2: "Higher material costs not passed on would lower the gross margin, which rose.",
        3: "Finance costs are deducted after operating profit, so they cannot change the operating margin."
      },
      why: "The gross margin improved, so the fall in operating margin must come from costs between gross and operating profit: distribution and administration grew as a share of revenue.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1c-03", o: "e1c", type: "num", marks: 2, diff: 2,
      stem: "Hawkridge Co's revenue and average staff numbers are below. By what percentage did revenue per employee fall from 20X4 to 20X5? Give the size of the fall as a positive number, to one decimal place.",
      table: {
        caption: "Hawkridge Co",
        head: ["Item", "20X5", "20X4"],
        rows: [["Revenue ($'000)", "9,310", "8,400"], ["Average number of employees", "70", "60"]]
      },
      answer: { value: 5, dp: 1, unit: "%" },
      steps: [
        "20X4: 8,400,000 ÷ 60 = $140,000 per employee.",
        "20X5: 9,310,000 ÷ 70 = $133,000 per employee.",
        "Fall = (140,000 − 133,000) ÷ 140,000 x 100 = 5.0%."
      ],
      why: "Revenue grew 10.8% but staff grew 16.7%, so each employee generated less revenue: productivity fell.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1c-04", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Over a year Zennor Co's operating margin fell from 15% to 12% while its asset turnover rose from 1.2 to 1.4 times. How did its return on capital employed change?",
      options: ["12.5% to 8.6%", "16.2% to 13.4%", "18.0% to 16.8%", "13.8% to 10.6%"],
      answer: 2,
      wrong: {
        0: "This divides the margin by the turnover instead of multiplying them.",
        1: "This adds the turnover to the margin; ROCE is margin times turnover.",
        3: "This takes the turnover from the margin instead of multiplying."
      },
      why: "ROCE = margin x asset turnover: 15% x 1.2 = 18.0% and 12% x 1.4 = 16.8%. Faster use of assets did not make up for the thinner margin.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1c-05", o: "e1c", type: "mc", marks: 2, diff: 3,
      stem: "Abbotsley Co's revenue rose from $20.0m to $23.0m. Three stores opened during the year contributed $3.6m of this year's revenue. What was the like-for-like change in revenue at the existing stores?",
      options: ["15.0% rise", "3.0% fall", "18.0% rise", "15.7% fall"],
      answer: 1,
      wrong: {
        0: "This is total growth, including the new stores.",
        2: "This is the new stores' revenue as a percentage of last year's total.",
        3: "This is the new stores' share of this year's revenue."
      },
      why: "Existing stores' revenue = 23.0 − 3.6 = $19.4m against $20.0m last year: a fall of 0.6 ÷ 20.0 = 3.0%.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1c-06", o: "e1c", type: "mr", marks: 2, diff: 1,
      stem: "Bramling Co's receivables collection period has risen from 45 to 62 days. Which TWO actions would most directly bring it down?",
      options: [
        "Extending credit terms to win new customers",
        "Offering a discount for early payment",
        "Paying its own suppliers more slowly",
        "Credit-checking new customers before giving terms",
        "Holding more finished goods to deliver faster"
      ],
      answer: [1, 3],
      wrong: {
        0: "Longer terms would make customers pay later, raising the collection period.",
        2: "Paying suppliers later helps cash but does not affect how fast customers pay.",
        4: "Holding more inventory ties up more cash and does nothing for collection."
      },
      why: "An early-payment discount gives customers a reason to pay sooner, and credit checks keep out slow payers, so both shorten the collection period.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1c-07", o: "e1c", type: "mc", marks: 2, diff: 3,
      stem: "The Larkspur Hotel raised its average room rate from $90 to $110 a night. Its occupancy fell from 82% to 70%. Which conclusion is best supported?",
      options: [
        "The price rise was a mistake because fewer rooms were sold",
        "Occupancy fell because the hotel's service quality declined",
        "Revenue per available room fell because occupancy dropped",
        "Revenue per available room rose, but other guest spending may fall"
      ],
      answer: 3,
      wrong: {
        0: "Fewer rooms were sold, but each earned more; revenue per available room rose.",
        1: "Nothing in the data points to service; the price rise is the obvious cause.",
        2: "Revenue per available room rose from 0.82 x $90 = $73.80 to 0.70 x $110 = $77.00."
      },
      why: "Revenue per available room = occupancy x rate: $73.80 rose to $77.00. But fewer guests means less spending in the restaurant and bar, which must also be weighed.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1c-08", o: "e1c", type: "num", marks: 2, diff: 1,
      stem: "Cropwell Co's revenue for 20X5 was $6,480k and its cost of sales $4,250k. What was its gross profit margin? Give your answer as a percentage to one decimal place.",
      answer: { value: 34.4, dp: 1, unit: "%" },
      steps: ["Gross profit = 6,480 − 4,250 = 2,230.", "Gross margin = 2,230 ÷ 6,480 x 100 = 34.41%, so 34.4%."],
      why: "Gross margin is gross profit as a percentage of revenue, not of cost of sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1c-09", o: "e1c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a reason for caution when comparing a company's results for two years?",
      options: [
        "Inflation has raised prices and costs between the years",
        "An accounting policy changed in the second year",
        "A business was acquired part-way through the second year",
        "Both years end on the same date and last twelve months"
      ],
      answer: 3,
      wrong: {
        0: "Inflation makes money figures grow without any real improvement.",
        1: "A new policy changes the figures even if performance does not.",
        2: "Part of a year of a new business distorts both revenue and capital employed."
      },
      why: "Periods of the same length ending on the same date are comparable; this is a condition for fair comparison, not a reason for caution.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1c-10", o: "e1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about analysing past performance true or false?",
      rows: [
        "A large new investment late in the year can lower ROCE even if it will earn well later.",
        "Like-for-like figures remove new and closed outlets so that the same activities are compared.",
        "If revenue and profit both rose, there is no need to look at cash or working capital.",
        "Comparing with an industry average shows whether a change came from the market or the firm."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "New assets raise capital employed before they earn; like-for-like isolates the same operations; profit can rise while cash falls through working capital; industry figures separate market effects from the firm's own.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1c-11", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Dalesby Co's sales were flat over the year but its inventory holding period rose from 40 to 65 days. Which suggestion addresses this most directly?",
      options: [
        "Raise prices to restore the gross margin",
        "Review slow-moving lines and order in smaller batches",
        "Negotiate longer credit periods from its main suppliers",
        "Offer customers longer credit to boost sales"
      ],
      answer: 1,
      wrong: {
        0: "Prices do not address the build-up of inventory and may slow sales further.",
        2: "Longer supplier credit eases cash but leaves the excess inventory in place.",
        3: "Longer customer credit lengthens receivables days and ties up more cash."
      },
      why: "With flat sales, rising inventory days mean stock is building up; clearing slow lines and buying smaller batches tackles the cause.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1c-12", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: If revenue rises, the operating profit margin must also rise. 2: A business whose profit is rising cannot run short of cash. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: {
        0: "Statement 1 is wrong: costs can grow faster than revenue, lowering the margin.",
        1: "Statement 2 is wrong: profit can be tied up in receivables, inventory or new assets.",
        2: "Neither statement holds: margins and cash do not follow revenue and profit automatically."
      },
      why: "Margins depend on how costs move with revenue, and cash depends on working capital and investment as well as profit, so both statements are false.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1c-13", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Elmsworth Co's revenue rose 5% this year, but customer complaints rose 40% after it cut staff numbers in its service centre. What is the most useful conclusion for the board?",
      options: [
        "Performance improved, because revenue grew",
        "Complaints are a non-financial matter and can be left to operations",
        "Rising complaints may cost customers later, so service staffing should be reviewed",
        "Revenue growth proves the staff cuts have worked"
      ],
      answer: 2,
      wrong: {
        0: "Revenue is a lagging measure; complaints warn of future losses.",
        1: "Complaints often lead financial results, so the board should act on them.",
        3: "Revenue rose despite, not because of, worse service; the cost may come later."
      },
      why: "Complaints are a leading indicator: dissatisfied customers tend to leave, so the saving from the staff cuts may be outweighed by lost revenue.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1c-14", o: "e1c", type: "num", marks: 2, diff: 1,
      stem: "Fernhill Co received 405 complaints on 54,000 orders in 20X5, against 312 on 52,000 orders in 20X4. How many complaints per 1,000 orders did it receive in 20X5? Give your answer to one decimal place.",
      answer: { value: 7.5, dp: 1, unit: "per 1,000" },
      steps: ["Complaints per 1,000 orders = complaints ÷ orders x 1,000.", "20X5 = 405 ÷ 54,000 x 1,000 = 7.5 (20X4: 312 ÷ 52,000 x 1,000 = 6.0)."],
      why: "A rate per 1,000 orders removes the effect of the higher volume: complaints rose faster than orders.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1c-15", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Gorsey Co's operating margin fell from 14% to 11%. The directors blame difficult trading in the whole sector. Which information would best test their claim?",
      options: [
        "The operating margins of similar firms in the sector",
        "Gorsey's own budgeted margin and its actual costs for the year",
        "Gorsey's operating margin five years ago",
        "The number of products Gorsey sells"
      ],
      answer: 0,
      wrong: {
        1: "The budget shows whether Gorsey met its plan, not how the sector did.",
        2: "An old figure of Gorsey's own says nothing about this year's sector conditions.",
        3: "Product numbers do not show how the sector performed."
      },
      why: "If similar firms' margins fell by a similar amount, the market explains the fall; if theirs held up, Gorsey's own management is the likely cause.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1d-01", o: "e1d", type: "mc", marks: 2, diff: 1,
      stem: "Harriet manages a division of Hulcote Co and earns a bonus if annual profit beats its target. In November, with the target out of reach, she cancels the staff training planned for December. Which term best describes her action?",
      options: ["Short-termism", "Goal congruence", "Management by exception", "Responsibility accounting"],
      answer: 0,
      wrong: {
        1: "Goal congruence is when managers' aims match the organisation's; here they conflict.",
        2: "Management by exception is reporting significant variances, not cutting spending.",
        3: "Responsibility accounting assigns costs to managers; it does not describe her choice."
      },
      why: "Cutting training raises this year's profit at the cost of future skills and service: she puts the short-term result ahead of the long-term interest.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1d-02", o: "e1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are manipulation of reported results, rather than real decisions that harm the long term?",
      options: [
        "Recognising a sale before the goods have been delivered",
        "Cutting the advertising budget for the final quarter",
        "Setting the allowance for irrecoverable debts below what the policy requires",
        "Postponing a staff development course to next year",
        "Switching to cheaper, lower-quality materials"
      ],
      answer: [0, 2],
      wrong: {
        1: "Cutting advertising is a real decision; it may harm future sales but the figures are true.",
        3: "Postponing a course really saves the cost this year; it is short-termism, not misreporting.",
        4: "Cheaper materials really cut cost; any harm is to quality, not to the accuracy of the figures."
      },
      why: "Early revenue recognition and a deliberately low allowance change only how results are reported; the business has not actually performed better.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1d-03", o: "e1d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is most likely to reduce short-termism among divisional managers?",
      options: [
        "Rewarding managers on this year's ROCE alone",
        "Shortening the budget period from a year to a month",
        "Judging managers on several measures over several years",
        "Moving each manager to a new division every year"
      ],
      answer: 2,
      wrong: {
        0: "A single annual profit measure is a main cause of short-termism.",
        1: "Shorter periods put even more weight on immediate results.",
        3: "Managers who move soon bear none of the later cost, which encourages short-termism."
      },
      why: "Financial and non-financial measures over several years show the later effects of today's actions, so cutting the future no longer pays.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1d-04", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Paying managers in shares that they must keep for several years can reduce short-termism. 2: Short-termism occurs only when managers act dishonestly. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong, and statement 1 is right: long-held shares tie rewards to long-term value.",
        2: "Statement 2 is wrong: cutting training or research to hit a target is honest but still short-termist.",
        3: "Statement 1 is right: shares held for years make the manager share in the long-term result."
      },
      why: "Shares held for years link the reward to long-term value. Short-termism is often legal and honest; it is the bias, not dishonesty, that does the harm.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1d-05", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "Ivo, a divisional manager at Kelsall Co, is judged on annual ROI. He rejects a project with a positive net present value because it would lower ROI in its first two years. What does this show?",
      options: [
        "The project is not worthwhile for Kelsall",
        "Ivo is manipulating the division's reported results to hit his target",
        "Net present value always favours short-term projects",
        "The measure rewards this year's results over value created later"
      ],
      answer: 3,
      wrong: {
        0: "A positive NPV means the project adds value for the company.",
        1: "Rejecting a project is a real decision, not a misstatement of results.",
        2: "NPV counts all future cash flows, so it does not favour the short term."
      },
      why: "Annual ROI weighs early years heavily, so a value-adding project is rejected: short-termism caused by the performance measure.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1d-06", o: "e1d", type: "match", marks: 2, diff: 2,
      stem: "For each action taken by a manager to meet a profit target, say whether it is short-termism (a real action that harms the future) or manipulation (a change in how results are reported).",
      rows: [
        "Skipping the planned overhaul of a production line",
        "Dating January's invoices in December",
        "Cutting the research budget for next year's products",
        "Treating routine repairs as additions to non-current assets"
      ],
      cols: ["Short-termism", "Manipulation"],
      answer: [0, 1, 0, 1],
      why: "Skipping maintenance and cutting research really change what the business does. Back-dating invoices and capitalising repairs only change the reported figures.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1d-07", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "Lorne Chemicals cut its spending on effluent treatment to meet this year's profit target. Which is the most likely long-term consequence?",
      options: [
        "Higher profit in every future year",
        "A lower cost of capital for the company over time",
        "Fines, clean-up costs and lost reputation later",
        "No effect, as the saving is permanent"
      ],
      answer: 2,
      wrong: {
        0: "The saving is likely to be outweighed by later penalties and lost customers.",
        1: "Greater environmental and legal risk tends to raise, not lower, the cost of finance.",
        3: "Pollution creates later costs, so the saving is not free."
      },
      why: "Saving on environmental controls puts short-term gain before sustainability: pollution brings fines, clean-up costs and damage to reputation.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1d-08", o: "e1d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is LEAST likely to cause short-termism?",
      options: [
        "Bonuses based on annual profit",
        "Managers expecting to change jobs within two years",
        "Investor pressure for steady quarterly results",
        "Targets judged over five years, using several measures"
      ],
      answer: 3,
      wrong: {
        0: "Annual profit bonuses reward cutting future-oriented spending.",
        1: "Managers who leave soon do not suffer the later effects of their decisions.",
        2: "Pressure for quarterly figures pushes managers to protect each quarter's profit."
      },
      why: "A long period and a mix of measures capture the later effects of today's decisions, so they discourage short-termism.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1d-09", o: "e1d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO are likely consequences when a company's manipulation of its results is discovered?",
      options: [
        "Investors and lenders lose trust in its reported figures",
        "Past decisions are found to have been based on misleading figures",
        "Its future profits are certain to rise",
        "Its tax bill will always fall",
        "Its products automatically improve in quality"
      ],
      answer: [0, 1],
      wrong: {
        2: "Restated figures usually reduce profit, and lost trust can harm future trading.",
        3: "Restatement can raise, not lower, tax and bring penalties.",
        4: "Reporting has no effect on the products themselves."
      },
      why: "Manipulated figures mislead those who rely on them; once found, trust is lost and decisions made on them prove unsound.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1d-10", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "Megan, sales director of Nantley Co, offers customers large discounts in the last month of the year so that annual sales beat target. Sales in the first quarter of next year are far below normal. What is the main harm?",
      options: [
        "Sales are pulled forward from next year at lower margins",
        "Revenue for the year has been overstated in the accounts",
        "Customers will pay more slowly for the discounted goods",
        "The company's gearing will rise as a result"
      ],
      answer: 0,
      wrong: {
        1: "The sales are real, so revenue is not misstated; the problem is timing and margin.",
        2: "Discounts do not of themselves lengthen payment periods.",
        3: "Discounting has no direct effect on borrowing or gearing."
      },
      why: "Customers stocked up early, so next year's sales are lost, and they were sold at a discount: total profit falls to meet one year's target.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1d-11", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "How does a balanced scorecard help reduce short-termism?",
      options: [
        "It removes financial targets from managers' appraisals so they look further ahead",
        "It adds customer, process and learning measures that show future performance",
        "It judges managers on share price alone",
        "It sets targets for one month at a time"
      ],
      answer: 1,
      wrong: {
        0: "The financial perspective stays in the scorecard.",
        2: "The scorecard uses many measures, not a single market one.",
        3: "Monthly targets would increase the focus on the short term."
      },
      why: "Cutting training or service shows up in the non-financial perspectives, so managers cannot raise short-term profit unseen.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1d-12", o: "e1d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about short-termism and manipulation true or false?",
      rows: [
        "Appraising projects by net present value counts their long-term cash flows.",
        "Window dressing improves the year-end position without improving performance.",
        "Manipulated results raise the company's real long-term value.",
        "A single annual profit target encourages managers to protect the long term."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "NPV includes every year's cash flows, and window dressing changes appearances only. Manipulation adds no value, and a single annual target encourages short-termism.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1d-13", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "Ottery Fisheries caught twice its usual tonnage this year, reaching record profit, but scientists warn that fish stocks in its waters will take ten years to recover. How should its performance be judged?",
      options: [
        "As excellent, because profit reached a record",
        "As short-term gain that harms its sustainability",
        "As poor, because its costs rose with the catch",
        "As a manipulation of the reported results"
      ],
      answer: 1,
      wrong: {
        0: "Record profit ignores the damage to the resource the business depends on.",
        2: "Costs rising with output is normal and does not make the year poor.",
        3: "The catch and the profit are real; this is not misreporting."
      },
      why: "Over-using the resource raised this year's profit but threatens future catches and the business itself: short-term gain at the expense of sustainability.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1d-14", o: "e1d", type: "mc", marks: 2, diff: 1,
      stem: "Making transactions just before the year end to improve how the statement of financial position looks, and reversing them soon after, is known as ________. Which words correctly complete this sentence?",
      options: ["short-termism", "budgetary slack", "window dressing", "goal congruence"],
      answer: 2,
      wrong: {
        0: "Short-termism is real action for short-term gain, not a reversed transaction.",
        1: "Budgetary slack is building easy targets into a budget.",
        3: "Goal congruence is when managers' and the organisation's aims agree."
      },
      why: "Window dressing is a form of manipulation: it changes how the year end looks while the underlying position is unchanged.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1d-15", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "Pendle Co suspects that some divisions record sales in the wrong year to meet their targets. Which control would most directly detect this?",
      options: [
        "Comparing each division's ROCE with the group average for the same full year",
        "Raising the divisions' profit targets",
        "Checking delivery dates for sales invoiced in the last weeks of the year",
        "Asking divisional managers to confirm their results"
      ],
      answer: 2,
      wrong: {
        0: "ROCE comparisons do not show whether individual sales are in the right year.",
        1: "Higher targets increase the pressure to manipulate.",
        3: "The managers who may be manipulating cannot give independent assurance."
      },
      why: "A cut-off check compares invoices with delivery records around the year end, showing whether sales were recognised before the goods were delivered.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1e-01", o: "e1e", type: "match", marks: 2, diff: 1,
      stem: "Rathmore Co uses a balanced scorecard. Match each measure to its perspective.",
      rows: ["Customer retention rate", "Training hours per employee", "Return on capital employed", "Average time to process an order"],
      cols: ["Financial", "Customer", "Internal business process", "Learning and growth"],
      answer: [1, 3, 0, 2],
      why: "Retention shows how customers see the firm; training builds the ability to improve; ROCE is what shareholders look at; order processing time is an internal process measure.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1e-02", o: "e1e", type: "mc", marks: 2, diff: 1,
      stem: "According to Kaplan and Norton, which perspective of the balanced scorecard asks 'What must we excel at?'",
      options: ["Financial", "Customer", "Learning and growth", "Internal business process"],
      answer: 3,
      wrong: {
        0: "The financial perspective asks how the business looks to shareholders.",
        1: "The customer perspective asks how customers see the business.",
        2: "Learning and growth asks whether the business can continue to improve and create value."
      },
      why: "The internal business process perspective identifies the processes the business must perform well to satisfy customers and shareholders.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1e-03", o: "e1e", type: "match", marks: 2, diff: 1,
      stem: "According to Fitzgerald and Moon, is each of these dimensions a result or a determinant of performance?",
      rows: ["Flexibility", "Competitive performance", "Resource utilisation", "Financial performance"],
      cols: ["Result", "Determinant"],
      answer: [1, 0, 1, 0],
      why: "The results are competitive and financial performance. Quality of service, flexibility, resource utilisation and innovation are the determinants that produce those results.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1e-04", o: "e1e", type: "mc", marks: 2, diff: 1,
      stem: "What are the three building blocks of Fitzgerald and Moon's performance measurement model?",
      options: [
        "Dimensions, perspectives and rewards",
        "Results, determinants and standards",
        "Dimensions, standards and rewards",
        "Standards, targets and bonuses"
      ],
      answer: 2,
      wrong: {
        0: "Perspectives belong to the balanced scorecard, not the building block model.",
        1: "Results and determinants are the two groups within the dimensions block.",
        3: "Targets and bonuses are not the model's names for its blocks."
      },
      why: "Dimensions say what is measured, standards how targets are set, and rewards how managers are motivated to meet them.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1e-05", o: "e1e", type: "mr", marks: 2, diff: 2,
      stem: "In Fitzgerald and Moon's model, which TWO are qualities that standards should have?",
      options: ["Ownership", "Clarity", "Achievability", "Controllability", "Profitability"],
      answer: [0, 2],
      wrong: {
        1: "Clarity is a quality of the reward scheme.",
        3: "Controllability is a quality of the reward scheme.",
        4: "Profitability is not one of the model's qualities of standards."
      },
      why: "Standards should have ownership (managers take part in setting them), achievability (hard but possible) and equity (fair across units).",
      rev: ["solve", "fact"]
    },
    {
      id: "e1e-06", o: "e1e", type: "mr", marks: 2, diff: 2,
      stem: "In Fitzgerald and Moon's model, which TWO are qualities that the reward system should have?",
      options: ["Clarity", "Equity", "Controllability", "Ownership", "Flexibility"],
      answer: [0, 2],
      wrong: {
        1: "Equity is a quality of standards: targets fair across units.",
        3: "Ownership is a quality of standards: managers involved in setting them.",
        4: "Flexibility is one of the dimensions, not a quality of rewards."
      },
      why: "Rewards should be clear to managers, motivating, and based only on what managers can control.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1e-07", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "Sedgely Hotels measures the range of room and package types it offers and how quickly it can confirm a changed booking. Under the building block model, which dimension are these measuring?",
      options: ["Quality of service", "Resource utilisation", "Flexibility", "Innovation"],
      answer: 2,
      wrong: {
        0: "Quality of service covers reliability, courtesy and satisfaction rather than range and speed of response.",
        1: "Resource utilisation is about how fully capacity, such as rooms or staff, is used.",
        3: "Innovation is about new services launched, not the range already offered."
      },
      why: "Flexibility covers the range of services offered, the speed of responding to customers and the ability to cope with changes in volume.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1e-08", o: "e1e", type: "mc", marks: 2, diff: 1,
      stem: "Tilbury Lawyers measures chargeable hours as a percentage of the hours its lawyers are available. Under the building block model, which dimension is this?",
      options: ["Resource utilisation", "Financial performance", "Competitive performance", "Flexibility"],
      answer: 0,
      wrong: {
        1: "Financial performance uses money measures such as fee income and profit.",
        2: "Competitive performance covers market share and wins against rivals.",
        3: "Flexibility covers the range of services and speed of response."
      },
      why: "Chargeable hours ÷ available hours shows how fully the firm's main resource, its lawyers' time, is used.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1e-09", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: The balanced scorecard leaves out the financial perspective so that managers focus on non-financial goals. 2: The balanced scorecard's measures should be linked to the organisation's strategy. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: {
        0: "Statement 1 is wrong: financial is one of the four perspectives; statement 2 is right.",
        2: "Statement 1 is wrong: the scorecard keeps financial measures alongside the others.",
        3: "Statement 2 is right: goals and measures in each perspective come from strategy."
      },
      why: "The scorecard balances financial and non-financial measures; it does not drop either. Its goals are derived from the strategy.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1e-10", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a problem in using the balanced scorecard?",
      options: [
        "Managers may be given too many measures",
        "Measures in different perspectives may conflict",
        "Some non-financial measures are hard to quantify",
        "It reports only past financial results"
      ],
      answer: 3,
      wrong: {
        0: "Information overload is a recognised problem of the scorecard.",
        1: "Better service may cost money, so measures can conflict.",
        2: "Measures such as staff morale are hard to quantify, a recognised problem."
      },
      why: "The scorecard was designed to add forward-looking, non-financial measures to past financial results, so this is not one of its problems.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1e-11", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "Under the controllability principle of the building block model, which of the following should NOT be used in judging a branch manager of Ulverby Bank?",
      options: [
        "The number of new accounts opened at the branch",
        "Head-office IT costs recharged to the branch",
        "Customer waiting times at the branch",
        "Staff overtime worked at the branch"
      ],
      answer: 1,
      wrong: {
        0: "Winning new accounts depends on the branch's own effort and service.",
        2: "Waiting times depend on how the manager staffs and runs the branch.",
        3: "Overtime is scheduled and approved by the branch manager."
      },
      why: "Recharged head-office costs are decided centrally, so the branch manager cannot control them and should not be rewarded or blamed for them.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1e-12", o: "e1e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the balanced scorecard and the building block model true or false?",
      rows: [
        "The building block model was developed for service businesses.",
        "In the building block model, innovation is a result of performance.",
        "Equity means standards are equally fair across business units.",
        "The balanced scorecard has exactly six perspectives."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Fitzgerald and Moon wrote for service businesses. Innovation is a determinant, not a result. Equity is fairness across units. The scorecard has four perspectives; six is the number of dimensions in the building block model.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1e-13", o: "e1e", type: "mc", marks: 2, diff: 1,
      stem: "Vaughton Software is building a balanced scorecard. Which measure belongs in the learning and growth perspective?",
      options: [
        "Revenue growth from existing clients",
        "Number of client complaints per project",
        "Percentage of staff certified in new programming languages",
        "Average number of hours taken to fix a fault reported by a client"
      ],
      answer: 2,
      wrong: {
        0: "Revenue growth is a financial measure.",
        1: "Client complaints show how customers see the firm: the customer perspective.",
        3: "Time to fix faults measures an internal business process."
      },
      why: "Learning and growth covers the skills, systems and culture that let the firm keep improving; staff learning new languages is an example.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1e-14", o: "e1e", type: "mc", marks: 2, diff: 1,
      stem: "In the building block model, a manager who helps set their own target is more likely to accept it. This describes the standard of ________. Which word correctly completes this sentence?",
      options: ["clarity", "ownership", "equity", "controllability"],
      answer: 1,
      wrong: {
        0: "Clarity is a quality of rewards: managers understand the scheme.",
        2: "Equity is fairness of standards across business units.",
        3: "Controllability is a quality of rewards: managers are judged on what they control."
      },
      why: "Ownership: managers who take part in setting standards feel they own them and work harder to meet them.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1e-15", o: "e1e", type: "mc", marks: 2, diff: 3,
      stem: "The branch managers of Wrayton Garages agreed this year's target with head office: 10% sales growth for every branch. Since then, new competitors have opened near some branches but not others. Head office's forecasts show that every branch can still reach 10%, but those facing new rivals will need far more effort and discounting to do so. Which quality of standards in the building block model is most clearly missing?",
      options: ["Ownership", "Achievability", "Equity", "Clarity"],
      answer: 2,
      wrong: {
        0: "The managers agreed the target, so ownership is present.",
        1: "The forecasts show every branch can still reach 10%, so the target is achievable; the issue is that it is not equally hard for all.",
        3: "Clarity is a quality of rewards, and the target is clearly stated."
      },
      why: "Equity requires standards to be equally demanding across units; one target for branches facing different competition is unfair.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1f-01", o: "e1f", type: "mc", marks: 2, diff: 2,
      stem: "Ashby Hall, a private school, wants a target for the quality of its teaching. Which approach gives the most useful basis for the target?",
      options: [
        "The number of lessons taught each week, checked against the timetable",
        "Lesson observations scored against set criteria, plus pupil feedback",
        "The total salary cost of teaching staff",
        "The number of teachers employed"
      ],
      answer: 1,
      wrong: {
        0: "Counting lessons measures volume, not how well they are taught.",
        2: "Salary cost is an input in money and says nothing about quality.",
        3: "Staff numbers are an input, not a measure of teaching quality."
      },
      why: "Quality cannot be counted directly, so observations against defined criteria, backed by a second source, give a structured and more objective judgement.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1f-02", o: "e1f", type: "mr", marks: 2, diff: 2,
      stem: "Bexmoor Co wants to set its managers a target for customer satisfaction, measured by a survey. Which TWO are problems in setting such a target?",
      options: [
        "Answers depend on customers' moods and expectations",
        "Only some customers reply, and they may not be typical",
        "Satisfaction can be measured exactly in dollars",
        "Satisfaction is the same thing as revenue growth",
        "Surveys can never give any useful information"
      ],
      answer: [0, 1],
      wrong: {
        2: "Satisfaction is qualitative; it has no exact money value.",
        3: "Revenue can grow while customers are unhappy, for example with no alternative supplier.",
        4: "Surveys give useful, if imperfect, evidence; the problem is reliability, not uselessness."
      },
      why: "Survey results are subjective and those who reply may differ from those who do not, so the measured score may not reflect true satisfaction.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1f-03", o: "e1f", type: "mc", marks: 2, diff: 2,
      stem: "A council's refuse service is judged only on the number of bins emptied each day. Residents' complaints about spilt rubbish have risen. What does this illustrate?",
      options: [
        "Managers focus on what is measured and neglect what is not",
        "The service is now more efficient in every respect",
        "Complaints are not a valid measure of quality",
        "Qualitative aims never need a target"
      ],
      answer: 0,
      wrong: {
        1: "Speed has improved, but quality has worsened, so it is not better in every respect.",
        2: "Complaints are a reasonable surrogate for the quality that is not being measured.",
        3: "Quality still matters; the problem is that it has no target at all."
      },
      why: "'What gets measured gets done': with only a quantity target, crews work faster and the unmeasured quality of the work falls.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1f-04", o: "e1f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A qualitative aim can often be tracked through surrogate measures such as complaint numbers. 2: A good surrogate measure captures the whole of the aim it stands for. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong and statement 1 is right: surrogates are useful but partial.",
        2: "Statement 2 is wrong: a surrogate captures only part of the aim; many unhappy customers never complain.",
        3: "Statement 1 is right: surrogates are the usual way to track a qualitative aim."
      },
      why: "Surrogates make qualitative aims trackable, but each reflects only part of the aim, which is why several are used together.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1f-05", o: "e1f", type: "mc", marks: 2, diff: 3,
      stem: "A police force adopts 'number of arrests' as its target for improving public safety. What is the main risk?",
      options: [
        "Officers make more arrests for minor offences that do little for safety",
        "Arrests cannot be counted reliably",
        "Public safety will certainly fall",
        "The target is too qualitative to measure"
      ],
      answer: 0,
      wrong: {
        1: "Arrests are easy to count; the problem is what the count encourages.",
        2: "Safety may or may not fall; the target simply does not measure it well.",
        3: "The target is quantitative; it stands in for a qualitative aim."
      },
      why: "A surrogate that is easy to raise without serving the aim invites gaming: arrests can rise while public safety does not improve.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1f-06", o: "e1f", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a sound way to make a qualitative target easier to assess fairly?",
      options: [
        "A scoring scale with a description of each level",
        "Several measures instead of one",
        "Independent assessors such as mystery shoppers",
        "Scoring by the manager being judged, with no review"
      ],
      answer: 3,
      wrong: {
        0: "Defined levels make scoring more consistent between assessors.",
        1: "Several measures capture more of the aim than one surrogate.",
        2: "Independent assessors reduce bias in the judgement."
      },
      why: "A manager scoring their own performance without review has every reason to be generous, so the result is biased.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1f-07", o: "e1f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about setting targets for qualitative results true or false?",
      rows: [
        "Gathering qualitative information, such as surveys, has a cost that should be weighed against its use.",
        "Different assessors may score the same service differently.",
        "A qualitative result has no effect on future financial performance.",
        "Once a surrogate measure is chosen it never needs review."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Surveys and inspections cost money and judgements vary between people. Goodwill and quality drive future revenue, and surrogates must be reviewed as conditions change.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1f-08", o: "e1f", type: "mc", marks: 2, diff: 2,
      stem: "Calderbrook Gallery wants a target for 'visitor experience'. Which combination of measures is most suitable?",
      options: [
        "Visitor survey scores, mystery visitor reports and repeat visits",
        "Ticket revenue and the cost of each exhibition",
        "Number of paintings on display and the gallery's daily opening hours",
        "Staff numbers and the size of the gallery"
      ],
      answer: 0,
      wrong: {
        1: "These are financial measures that say little about the experience itself.",
        2: "These are inputs; they do not show how visitors felt.",
        3: "Staff and space are resources, not the experience they produce."
      },
      why: "A qualitative aim is best covered by several measures: what visitors say, what independent observers find and whether visitors come back.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1f-09", o: "e1f", type: "mr", marks: 2, diff: 2,
      stem: "Dunholm Care Homes plans to turn 'quality of care' into a set of numerical targets. Which TWO risks should it consider?",
      options: [
        "Staff may meet the targets without improving care",
        "Aspects of care that are not measured may be neglected",
        "Numerical targets make performance impossible to judge",
        "Residents' views will be measured exactly",
        "Costs of care will fall automatically"
      ],
      answer: [0, 1],
      wrong: {
        2: "Targets make performance easier to judge, though only partly.",
        3: "Residents' views are subjective and can never be measured exactly.",
        4: "Targets do not of themselves reduce costs."
      },
      why: "Numbers invite gaming and tunnel vision: staff work to the measured items and the unmeasured parts of care can suffer.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1f-10", o: "e1f", type: "mc", marks: 2, diff: 2,
      stem: "Eastrop Hotels uses inspectors to score each hotel's service on a 1-10 scale. Hotels inspected by one inspector score far higher than the rest. What is the best response?",
      options: [
        "Drop all service scores from the appraisal",
        "Let each hotel manager choose which inspector visits their hotel",
        "Train inspectors to a common standard and compare their scores",
        "Replace the scores with the hotel's revenue"
      ],
      answer: 2,
      wrong: {
        0: "Dropping the measure leaves service quality with no target at all.",
        1: "Managers would choose the most generous inspector, making the bias worse.",
        3: "Revenue is a financial result, not a measure of service quality."
      },
      why: "Subjective scores vary between assessors; training to defined standards and moderating scores make the judgement consistent.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1f-11", o: "e1f", type: "mc", marks: 2, diff: 1,
      stem: "A measure used in place of an aim that cannot be measured directly, such as complaints for service quality, is a ________ measure. Which word correctly completes this sentence?",
      options: ["lagging", "surrogate", "financial", "absolute"],
      answer: 1,
      wrong: {
        0: "A lagging measure reports past results; it need not stand in for anything.",
        2: "Complaints are not measured in money.",
        3: "Absolute refers to a total figure rather than a rate, not to standing in for an aim."
      },
      why: "A surrogate measure stands in for a qualitative aim that cannot itself be measured.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1f-12", o: "e1f", type: "mc", marks: 2, diff: 2,
      stem: "Fairlea Consulting wants a target for the 'quality of advice' its consultants give. Which measure is LEAST useful for this aim?",
      options: [
        "Clients' ratings of the advice after each project",
        "The share of clients who return for further work",
        "Partner reviews of a sample of reports",
        "The number of hours billed by each consultant"
      ],
      answer: 3,
      wrong: {
        0: "Clients' ratings give a direct, if subjective, view of the advice.",
        1: "Clients who valued the advice tend to come back, so this is a reasonable surrogate.",
        2: "Expert review of a sample judges the advice against professional standards."
      },
      why: "Hours billed measure how much work is done, not how good it is; a consultant could bill more hours for poorer advice.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1f-13", o: "e1f", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a qualitative result?",
      options: ["Units sold", "Customer goodwill", "Return on capital employed", "Labour hours worked"],
      answer: 1,
      wrong: { 0: "Units sold is a count.", 2: "ROCE is a calculated financial ratio.", 3: "Labour hours are a measured quantity." },
      why: "Goodwill is a matter of how customers feel about the business; it has no natural unit and must be judged or tracked through surrogates.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1f-14", o: "e1f", type: "mc", marks: 2, diff: 3,
      stem: "Galston Co plans to run a satisfaction survey of all 40,000 customers each month to set its managers' service targets. Its managers use only the quarterly results. What problem does this show?",
      options: [
        "The survey is too small to be useful",
        "Quarterly results arrive too late to be of any practical use",
        "Satisfaction cannot be surveyed at all",
        "The cost of gathering the data may exceed its benefit"
      ],
      answer: 3,
      wrong: {
        0: "Surveying every customer is far from small; the issue is the opposite.",
        1: "The managers find quarterly results useful; it is the monthly cost that is wasted.",
        2: "Satisfaction can be surveyed, if imperfectly."
      },
      why: "Qualitative information is costly to collect; surveying every customer every month when only quarterly figures are used costs more than it is worth.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1g-01", o: "e1g", type: "mc", marks: 2, diff: 1,
      stem: "Halberton Co's operating profit fell by 10% this year. Over the same period the average operating profit of firms in its industry fell by 25%. What is the best assessment?",
      options: [
        "Halberton did better than its industry in a hard year",
        "Halberton performed poorly, as its profit fell",
        "The comparison is useless because profits fell everywhere",
        "Halberton's managers should lose their bonuses"
      ],
      answer: 0,
      wrong: {
        1: "A fall smaller than the industry's is a relatively good result.",
        2: "The industry figure is exactly what shows how much of the fall came from the market.",
        3: "Managers who beat the market in a downturn have not performed badly."
      },
      why: "Judged against the market, a 10% fall when rivals fell 25% shows management held up well in poor conditions.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1g-02", o: "e1g", type: "mr", marks: 2, diff: 1,
      stem: "Imogen manages a branch of Jessop Builders' Merchants. Which TWO of the following are outside factors that should be allowed for when her performance is judged?",
      options: [
        "A rise in national interest rates that slowed house building",
        "A rival merchant opening a large store nearby",
        "Her choice of which suppliers to use",
        "The staff rotas she sets",
        "Her decisions on local prices"
      ],
      answer: [0, 1],
      wrong: {
        2: "Supplier choice is her own decision, so she is responsible for it.",
        3: "Rotas are set by her and are within her control.",
        4: "Local pricing is her decision and part of what she should be judged on."
      },
      why: "Interest rates and a competitor's new store are beyond the manager's control; the other items are her own decisions.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1g-03", o: "e1g", type: "mc", marks: 2, diff: 1,
      stem: "Which stakeholder group of Kerridge Co is likely to be most interested in its interest cover and gearing?",
      options: ["Its customers", "Its local community", "Its lenders", "Its employees"],
      answer: 2,
      wrong: {
        0: "Customers care most about price, quality and continued supply.",
        1: "The community cares most about jobs and the environment.",
        3: "Employees care most about pay, conditions and job security."
      },
      why: "Lenders want to know that interest can be paid and that the company is not over-borrowed, which is what interest cover and gearing show.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1g-04", o: "e1g", type: "match", marks: 2, diff: 1,
      stem: "Match each stakeholder group to its main interest in a company's performance.",
      rows: ["Employees", "Shareholders", "Local community", "Lenders"],
      cols: ["Return and growth in value", "Pay and job security", "Ability to repay debt", "Local jobs and environment"],
      answer: [1, 0, 3, 2],
      why: "Employees look for pay and security, shareholders for returns, the community for jobs and a clean environment, lenders for repayment.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1g-05", o: "e1g", type: "mc", marks: 2, diff: 1,
      stem: "The triple bottom line reports an organisation's performance in which three areas?",
      options: [
        "Economic, social and environmental",
        "Profitability, liquidity and gearing",
        "Financial, customer and internal process",
        "Economy, efficiency and effectiveness"
      ],
      answer: 0,
      wrong: {
        1: "These are families of financial ratios, all on the economic line.",
        2: "These are three of the balanced scorecard's four perspectives.",
        3: "These are the three Es of value for money."
      },
      why: "The triple bottom line adds people (social) and planet (environmental) to profit (economic) to judge sustainable performance.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1g-06", o: "e1g", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Comparing a division's results with those of competitors in the same market helps separate market effects from management effects. 2: A company can improve its performance for one stakeholder group at the expense of another. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also correct: for example, cutting pay raises shareholders' profit at employees' expense.",
        1: "Statement 1 is also correct: competitors face the same market, so differences point to management.",
        3: "Both statements are correct."
      },
      why: "Competitors share the market conditions, so the gap between them shows management's effect. Stakeholders' interests conflict, so a gain for one can be a loss for another.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1g-07", o: "e1g", type: "mc", marks: 2, diff: 2,
      stem: "Lanyon Deliveries reports record profit after replacing its electric vans with cheaper diesel ones and cutting drivers' pay. How should its performance be assessed?",
      options: [
        "As strong, because profit is a record",
        "Financially stronger, but weaker socially and environmentally",
        "As weaker in every respect",
        "As unaffected, as cost choices are a matter for management alone"
      ],
      answer: 1,
      wrong: {
        0: "Profit is one line; the gain came at a social and environmental cost.",
        2: "Profit did improve, so it is not weaker in every respect.",
        3: "The choices affect drivers, emissions and reputation, which are part of performance."
      },
      why: "On the triple bottom line, the economic line improved while the social and environmental lines worsened; staff turnover, regulation and reputation may cost it later.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1g-08", o: "e1g", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT an outside factor affecting a division's performance?",
      options: ["Movements in exchange rates", "A change in government regulation", "A competitor's price cut", "The division's staff training programme"],
      answer: 3,
      wrong: {
        0: "Exchange rates are set by markets, outside the division's control.",
        1: "Regulation is imposed from outside.",
        2: "Competitors' prices are set outside the division."
      },
      why: "The division decides its own training, so it is an internal, controllable factor.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1g-09", o: "e1g", type: "mc", marks: 2, diff: 3,
      stem: "Morland Co's sales rose by 8% this year, but its market share fell from 20% to 18%. By how much did the total market grow?",
      options: ["8%", "2%", "20%", "10%"],
      answer: 2,
      wrong: {
        0: "This assumes the market grew at the same rate as Morland, which would leave its share unchanged.",
        1: "This is the fall in market share in percentage points.",
        3: "This adds the 2-point fall in share to Morland's own 8% growth."
      },
      why: "Market = sales ÷ share. Old market = S ÷ 0.20 = 5S; new market = 1.08S ÷ 0.18 = 6S. Growth = 6S ÷ 5S − 1 = 20%. Morland grew more slowly than its market.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1g-10", o: "e1g", type: "mr", marks: 2, diff: 1,
      stem: "Norbrook Plastics wants measures of its environmental performance. Which TWO are suitable?",
      options: [
        "Tonnes of carbon dioxide emitted per tonne of output",
        "Percentage of waste recycled",
        "Gross profit margin",
        "Current ratio",
        "Receivables collection period"
      ],
      answer: [0, 1],
      wrong: {
        2: "Gross margin is a financial profitability ratio.",
        3: "The current ratio measures liquidity.",
        4: "Receivables days measure working capital efficiency."
      },
      why: "Emissions per unit and the recycling rate show the business's impact on the environment.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1g-11", o: "e1g", type: "mc", marks: 2, diff: 3,
      stem: "Oriel Electronics' sales manager missed her sales target after a rival unexpectedly launched a cheaper model, forcing a price cut across the market. How should her performance be judged?",
      options: [
        "Against the original target, because a target must never change once it is set",
        "Only on the market's total sales",
        "Against a target revised for the rival's launch, then on what she controlled",
        "It cannot be judged at all this year"
      ],
      answer: 2,
      wrong: {
        0: "Holding her to a target the market has made unrealistic blames her for what she could not control.",
        1: "Market totals say nothing about her own share or how she responded.",
        3: "Her response, such as share kept and costs managed, can still be judged."
      },
      why: "A target revised for the unforeseen market change separates its effect from her own, so she is judged only on what she could control.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1g-12", o: "e1g", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about judging performance in its context true or false?",
      rows: [
        "If the whole market shrinks, a fall in a division's sales must show poor management.",
        "Market share shows how a business is doing compared with its rivals.",
        "Sustainability measures look only at a company's profit.",
        "Industry averages help show whether a firm's results are good for its sector."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "A shrinking market can explain falling sales. Market share compares the firm with rivals. Sustainability looks at social and environmental results as well as profit. Industry averages give a benchmark for the sector.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1g-13", o: "e1g", type: "mc", marks: 2, diff: 2,
      stem: "Pellingham Co's shareholders want higher dividends, while its staff want a pay rise and the cash available can fund only one. What does this show?",
      options: [
        "Stakeholder interests can conflict, so management must balance them",
        "Shareholders' interests always come second",
        "Employees are not stakeholders",
        "Dividends do not affect performance"
      ],
      answer: 0,
      wrong: {
        1: "No stakeholder group always comes second; management weighs each.",
        2: "Employees are a key internal stakeholder.",
        3: "Dividends matter to shareholders' view of performance."
      },
      why: "Stakeholders judge performance by different interests, which can clash; management has to balance them, often guided by strategy and long-term value.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1g-14", o: "e1g", type: "mc", marks: 2, diff: 1,
      stem: "Comparing performance and practices with those of the best organisations, inside or outside the industry, to find ways to improve is called ________. Which word correctly completes this sentence?",
      options: ["budgeting", "forecasting", "benchmarking", "variance analysis"],
      answer: 2,
      wrong: {
        0: "Budgeting sets plans for the business's own future.",
        1: "Forecasting predicts future results; it does not compare with others.",
        3: "Variance analysis compares actual results with the business's own standards."
      },
      why: "Benchmarking measures the business against the best performers, so it shows the gap and the practices that could close it.",
      rev: ["solve", "fact"]
    },
    // added 2026-11-24: cases (Section A style)
    {
      id: "e1a-16", o: "e1a", type: "num", marks: 2, diff: 2,
      stem: "Brannock Co, a builders' merchant, reported a profit before tax of $1.50m for the year, after finance costs of $0.36m on its bank loans. At the year end its equity was $8.4m and its long-term bank loans were $3.6m. Its bank uses return on capital employed, based on profit before interest and tax and on equity plus long-term loans, to compare it with other merchants. What is Brannock's return on capital employed? Give your answer as a % to one decimal place.",
      answer: { value: 15.5, dp: 1, unit: "%" },
      steps: [
        "Profit before interest and tax = $1.50m + $0.36m = $1.86m.",
        "Capital employed = $8.4m + $3.6m = $12.0m.",
        "ROCE = 1.86 ÷ 12.0 x 100 = 15.5%."
      ],
      why: "ROCE uses the profit earned for all providers of long-term capital, so finance costs are added back to profit before tax, and capital employed includes the loans.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1a-17", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Cardow Supplies Co had revenue of $7.3m in the year, of which 80% was on credit and the rest paid in cash. Cost of sales was $4.38m. Trade receivables at the year end were $960,000. Cardow's credit terms are 45 days, and its credit controller left during the year. What is Cardow's trade receivables collection period, using a 365-day year?",
      options: ["48 days", "60 days", "80 days", "240 days"],
      answer: 1,
      wrong: {
        0: "This uses total revenue; only credit sales create receivables.",
        2: "This uses cost of sales, which is the basis for inventory and payables days, not receivables.",
        3: "This uses the 20% of revenue paid in cash instead of the credit sales."
      },
      why: "Credit sales = 80% x $7.3m = $5.84m. Collection period = $960,000 ÷ $5,840,000 x 365 = 60 days, well beyond the 45-day terms.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1b-16", o: "e1b", type: "num", marks: 2, diff: 1,
      stem: "Sandor Couriers Co delivered 48,000 parcels in March, 44,160 of them on time. It received 312 complaints during the month, mostly about late or damaged parcels. Its contract with its largest customer requires fewer than 7 complaints per 1,000 parcels delivered. How many complaints per 1,000 parcels did Sandor receive in March? Give your answer to one decimal place.",
      answer: { value: 6.5, dp: 1, unit: "per 1,000 parcels" },
      steps: [
        "Complaints per 1,000 parcels = 312 ÷ 48,000 x 1,000 = 6.5."
      ],
      why: "A non-financial indicator is stated as a rate so that months of different size can be compared: 6.5 is within the contract's limit of 7.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1c-16", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Talbern Co makes kitchen units. Its revenue fell by 9% to $27.3m this year, while its gross margin stayed at 31%. A trade association report shows that the total market for kitchen units fell by 12% in value over the same year, as house sales slowed. Talbern's finance director has been asked what the revenue figure shows about the sales team's performance. Which conclusion is BEST supported by the information?",
      options: [
        "Talbern lost market share as its revenue fell",
        "Talbern gained market share in a falling market",
        "Talbern's fall in revenue came from price cuts",
        "Talbern performed worse than last year in every way"
      ],
      answer: 1,
      wrong: {
        0: "Revenue fell less than the market (9% against 12%), so Talbern's share rose.",
        2: "The gross margin held at 31%, which gives no sign of price cuts.",
        3: "Margin held and share rose, so performance was not worse in every way."
      },
      why: "Results must be judged against the market: a 9% fall in a market down 12% means Talbern's share of the market rose, a relatively good result.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1d-16", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "Weldmoor Engineering Co pays its divisional managers a bonus if annual operating profit beats budget. In the last quarter of the year one manager, Seren, postponed machine servicing, cancelled a staff training course and delayed hiring a quality inspector, and her division beat its profit budget by $90,000. Which of the following would BEST discourage this behaviour in future?",
      options: [
        "Raise the bonus paid for beating the profit budget",
        "Judge managers on profit for the final quarter only",
        "Add maintenance and training measures to the bonus",
        "Remove the budget and pay the bonus on actual profit alone"
      ],
      answer: 2,
      wrong: {
        0: "A larger reward for profit makes cutting long-term spending even more attractive.",
        1: "A shorter period makes the short-term focus worse, not better.",
        3: "A bonus on profit alone still rewards cutting servicing and training."
      },
      why: "Short-termism comes from rewarding a single short-term measure. Adding non-financial measures that cover long-term health, such as maintenance and training, removes the gain from cutting them.",
      rev: ["solve", "fact"]
    },
    {
      id: "e1e-16", o: "e1e", type: "match", marks: 2, diff: 2,
      stem: "Orbiston Gyms Co is building a balanced scorecard. Its strategy is to keep members for longer by offering well-kept equipment, new class formats and expert trainers, so that each site's revenue grows. Match each of its proposed measures to the perspective of the balanced scorecard it belongs to.",
      rows: [
        "Revenue per member",
        "Share of members renewing each year",
        "Average time to repair broken equipment",
        "Training hours per trainer"
      ],
      cols: ["Financial", "Customer", "Internal business process", "Learning and growth"],
      answer: [0, 1, 2, 3],
      why: "Revenue is financial; renewal shows how members see the gym (customer); repair time measures a process Orbiston must excel at; staff training builds the ability to improve (learning and growth).",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-e1-01", area: "e",
      o: ["e1a", "e1c"],
      scenario: "Ossery Co makes fitted kitchens. In 20X6 it won a large contract with a housebuilder, on 90-day credit terms against its usual 45, and took out a further long-term loan to buy new cutting machinery. Its finance director, Ruth, is preparing ratios for the board. Capital employed is equity plus long-term loans; use closing figures and a 365-day year.",
      table: {
        caption: "Ossery Co: extracts ($'000)",
        head: ["Item", "20X6", "20X5"],
        rows: [
          ["Revenue", "12,800", "11,500"],
          ["Cost of sales", "(8,960)", "(7,820)"],
          ["Operating profit", "1,536", "1,610"],
          ["Equity", "7,200", "6,900"],
          ["Long-term loans", "2,400", "1,500"],
          ["Inventory", "1,450", "1,380"],
          ["Trade receivables", "2,280", "1,610"],
          ["Cash", "–", "240"],
          ["Trade payables", "1,180", "1,150"],
          ["Bank overdraft", "620", "–"]
        ]
      },
      items: [
        {
          id: "mtq-e1-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is Ossery's return on capital employed for 20X6? Give your answer as a percentage to one decimal place.",
          answer: { value: 16, dp: 1, unit: "%" },
          steps: ["Capital employed = 7,200 + 2,400 = 9,600.", "ROCE = 1,536 ÷ 9,600 x 100 = 16.0% (20X5: 1,610 ÷ 8,400 = 19.2%)."],
          why: "ROCE compares operating profit with equity plus long-term loans.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e1-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is Ossery's receivables collection period for 20X6?",
          options: ["93 days", "55 days", "51 days", "65 days"],
          answer: 3,
          wrong: {
            0: "This compares receivables with cost of sales instead of revenue.",
            1: "This uses average receivables; the question asks for closing figures.",
            2: "This is the 20X5 figure, 1,610 ÷ 11,500 x 365."
          },
          why: "Receivables days = 2,280 ÷ 12,800 x 365 = 65.0 days, up from 51 days, mainly because of the 90-day contract.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is Ossery's current ratio at the end of 20X6?",
          options: ["1.27:1", "2.07:1", "3.16:1", "0.48:1"],
          answer: 1,
          wrong: {
            0: "This is the quick ratio: inventory has been left out of current assets.",
            2: "This leaves the overdraft out of current liabilities.",
            3: "This is the ratio upside down: current liabilities ÷ current assets."
          },
          why: "Current assets = 1,450 + 2,280 = 3,730; current liabilities = 1,180 + 620 = 1,800; 3,730 ÷ 1,800 = 2.07:1.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e1-01-4", type: "match", marks: 2, diff: 2,
          stem: "Ruth has drafted these comments for the board. Are they true or false?",
          rows: [
            "The fall in ROCE is partly explained by a lower operating margin.",
            "Asset turnover improved in 20X6.",
            "Gearing measured as debt ÷ equity rose from about 22% to about 33%.",
            "The inventory holding period rose in 20X6."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "Operating margin fell from 14.0% to 12.0%. Asset turnover fell from 1.37 to 1.33 times. Gearing rose from 1,500 ÷ 6,900 = 21.7% to 2,400 ÷ 7,200 = 33.3%. Inventory days fell from 64 to 59.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e1-01-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO actions would most directly improve Ossery's liquidity?",
          options: [
            "Tighten credit control to bring receivables days back towards 51",
            "Issue new shares for cash and use it to clear the overdraft",
            "Offer all customers 90 days' credit to win more work",
            "Buy materials in larger batches to gain discounts",
            "Pay suppliers sooner to keep their goodwill"
          ],
          answer: [0, 1],
          wrong: {
            2: "Longer credit for everyone would tie up even more cash in receivables.",
            3: "Larger batches tie more cash up in inventory.",
            4: "Paying sooner uses cash and weakens liquidity."
          },
          why: "Faster collection turns receivables into cash, and new equity used to clear the overdraft removes a current liability, so both improve liquidity.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-e1-02", area: "e",
      o: ["e1b", "e1e"],
      scenario: "Tarnbrook Leisure runs eight gyms. Its operations director, Callum, is introducing a balanced scorecard and also wants to apply Fitzgerald and Moon's building block model. Gym managers will earn a bonus of 8% of salary if the group's profit beats last year's by 5%. Head office set this target without consulting the managers; most gyms beat it last year, and the scheme is set out clearly in each manager's contract. Data for the year are below.",
      table: {
        caption: "Tarnbrook Leisure: data for the year",
        head: ["Item", "Figure"],
        rows: [
          ["Members at the start of the year", "8,400"],
          ["Of those, members who renewed during the year", "6,930"],
          ["Class places available", "57,600"],
          ["Class places booked", "47,232"],
          ["Class places attended", "44,928"],
          ["Number of classes run", "1,200"]
        ]
      },
      items: [
        {
          id: "mtq-e1-02-1", type: "match", marks: 2, diff: 1,
          stem: "Callum has chosen four measures. Match each to its balanced scorecard perspective.",
          rows: [
            "Average time to repair broken equipment",
            "Revenue per member",
            "Percentage of instructors holding an advanced qualification",
            "Member satisfaction score"
          ],
          cols: ["Financial", "Customer", "Internal business process", "Learning and growth"],
          answer: [2, 0, 3, 1],
          why: "Repair time is an internal process; revenue per member is financial; staff qualifications build learning and growth; satisfaction is how customers see the gyms.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e1-02-2", type: "num", marks: 2, diff: 1,
          stem: "What was Tarnbrook's member retention rate for the year? Give your answer as a percentage to one decimal place.",
          answer: { value: 82.5, dp: 1, unit: "%" },
          steps: ["Retention = members who renewed ÷ members at the start x 100.", "= 6,930 ÷ 8,400 x 100 = 82.5%."],
          why: "Retention compares the members kept with those there at the start; new joiners are left out.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e1-02-3", type: "mc", marks: 2, diff: 2,
          stem: "What was class attendance as a percentage of the class places available?",
          options: ["82.0%", "95.1%", "37.4%", "78.0%"],
          answer: 3,
          wrong: {
            0: "This uses places booked, not places attended.",
            1: "This is attendance as a percentage of bookings, not of places available.",
            2: "This is the average number attending each class, 44,928 ÷ 1,200, read as a percentage."
          },
          why: "Attendance ÷ places available = 44,928 ÷ 57,600 = 78.0%, a resource utilisation measure.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e1-02-4", type: "mr", marks: 2, diff: 3,
          stem: "Using the building block model's standards and rewards, which TWO weaknesses does Tarnbrook's bonus scheme have?",
          options: ["Controllability", "Ownership", "Clarity", "Achievability", "Flexibility"],
          answer: [0, 1],
          wrong: {
            2: "The scheme is set out clearly in each contract, so clarity is met.",
            3: "Most gyms beat the target last year, so it appears achievable.",
            4: "Flexibility is a dimension of performance, not a quality of standards or rewards."
          },
          why: "Group profit depends on all eight gyms and head office, so a single manager cannot control it; and managers had no say in the target, so they lack ownership.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e1-02-5", type: "mc", marks: 2, diff: 2,
          stem: "Callum wants a measure for the building block model's flexibility dimension. Which is most suitable?",
          options: [
            "Profit per gym",
            "Range of class types and time taken to add classes",
            "Number of complaints received per 1,000 gym visits",
            "Market share in each gym's local area against rivals"
          ],
          answer: 1,
          wrong: {
            0: "Profit per gym measures financial performance, a result.",
            2: "Complaints measure quality of service.",
            3: "Market share measures competitive performance, a result."
          },
          why: "Flexibility covers the range of services and the speed of responding to changes in what customers want.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: [
    {
      id: "cr-e1-01", area: "e",
      o: ["e1a", "e1c", "e1g"],
      scenario: "Fenwold Co runs garden centres selling plants, garden furniture, tools and gifts, almost entirely for cash or card, so its few receivables are mainly trade customers such as landscapers. Its strategy has been to offer a wide range, healthy plants and expert advice from trained staff, at prices a little above those of supermarkets and DIY stores. Sales are seasonal, peaking in spring and early summer. At the start of 20X5 it had 12 centres, all owned freehold. To grow, it borrowed a further $6.0m on 1 January 20X6 at 7% a year, repayable in 20Y3, and opened four new centres on 1 July 20X6; these earned revenue of $4.15m in their first six months. Operating expenses for 20X6 include $0.69m of one-off costs of opening the new centres (recruitment, training and launch events). Also from 1 January 20X6, Fenwold launched a loyalty card giving holders 5% off every purchase; card holders made about 40% of 20X6 sales. During 20X6 a national discount chain opened stores close to three of Fenwold's original centres, and an unusually wet summer reduced sales of garden furniture across the industry, leaving Fenwold with high stocks of furniture at the year end. Fenwold's managing director has told staff that 20X6 was 'a year of record growth'. The board wants an assessment of the year before deciding whether to open a further three centres in 20X7, which would need more borrowing. The finance director has pointed out that the bank's loan agreement requires interest cover of at least 3 times. Extracts from the financial statements for the years ended 31 December are below.",
      table: {
        caption: "Fenwold Co: extracts from the financial statements ($'000)",
        head: ["Item", "20X6", "20X5"],
        rows: [
          ["Revenue", "31,460", "26,200"],
          ["Cost of sales", "(20,763)", "(16,506)"],
          ["Operating expenses", "(7,960)", "(6,140)"],
          ["Operating profit", "2,737", "3,554"],
          ["Finance costs", "(820)", "(400)"],
          ["Equity", "16,400", "15,600"],
          ["Long-term loans", "11,500", "5,500"],
          ["Inventory", "4,610", "3,050"],
          ["Trade receivables", "380", "310"],
          ["Cash", "240", "1,120"],
          ["Trade payables", "3,280", "2,710"]
        ]
      },
      items: [
        {
          id: "cr-e1-01-1", type: "fill", marks: 8, diff: 1, unit: "ratio",
          stem: "Calculate the following ratios for Fenwold Co for both years. Capital employed is equity plus long-term loans. Use closing figures and a 365-day year.",
          lines: [
            { t: "Return on capital employed 20X6 (%, one decimal place)", gap: { value: 9.8, dp: 1 } },
            { t: "Return on capital employed 20X5 (%, one decimal place)", gap: { value: 16.8, dp: 1 } },
            { t: "Gross profit margin 20X6 (%, one decimal place)", gap: { value: 34, dp: 1 } },
            { t: "Gross profit margin 20X5 (%, one decimal place)", gap: { value: 37, dp: 1 } },
            { t: "Inventory holding period 20X6 (days, nearest day)", gap: { value: 81, dp: 0 } },
            { t: "Inventory holding period 20X5 (days, nearest day)", gap: { value: 67, dp: 0 } },
            { t: "Interest cover 20X6 (times, one decimal place)", gap: { value: 3.3, dp: 1 } },
            { t: "Interest cover 20X5 (times, one decimal place)", gap: { value: 8.9, dp: 1 } }
          ],
          steps: [
            "Capital employed: 20X6 = 16,400 + 11,500 = 27,900; 20X5 = 15,600 + 5,500 = 21,100.",
            "ROCE: 20X6 = 2,737 ÷ 27,900 x 100 = 9.81%, so 9.8%; 20X5 = 3,554 ÷ 21,100 x 100 = 16.84%, so 16.8%.",
            "Gross profit: 20X6 = 31,460 − 20,763 = 10,697; 20X5 = 26,200 − 16,506 = 9,694.",
            "Gross margin: 20X6 = 10,697 ÷ 31,460 x 100 = 34.0%; 20X5 = 9,694 ÷ 26,200 x 100 = 37.0%.",
            "Inventory days: 20X6 = 4,610 ÷ 20,763 x 365 = 81.0, so 81; 20X5 = 3,050 ÷ 16,506 x 365 = 67.4, so 67.",
            "Interest cover: 20X6 = 2,737 ÷ 820 = 3.34, so 3.3 times; 20X5 = 3,554 ÷ 400 = 8.89, so 8.9 times."
          ],
          why: "ROCE and interest cover use operating profit, before finance costs; inventory is compared with cost of sales because it is held at cost.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-e1-01-2", type: "write", marks: 8, diff: 2,
          stem: "Using the ratios below (with your answers to task 1) and the information in the scenario, assess Fenwold Co's financial performance and position in 20X6 compared with 20X5, and comment on the managing director's claim.",
          table: {
            caption: "Fenwold Co: ratios",
            head: ["Ratio", "20X6", "20X5"],
            rows: [
              ["Revenue growth", "20.1%", "–"],
              ["Return on capital employed", "Your answer to task 1", "Your answer to task 1"],
              ["Gross profit margin", "Your answer to task 1", "Your answer to task 1"],
              ["Operating profit margin", "8.7%", "13.6%"],
              ["Asset turnover", "1.13 times", "1.24 times"],
              ["Current ratio", "1.59:1", "1.65:1"],
              ["Quick ratio", "0.19:1", "0.53:1"],
              ["Inventory holding period", "Your answer to task 1", "Your answer to task 1"],
              ["Interest cover", "Your answer to task 1", "Your answer to task 1"],
              ["Gearing (long-term loans ÷ equity)", "70.1%", "35.3%"]
            ]
          },
          guide: [
            {
              p: "Revenue grew 20.1%, but $4.15m came from the four new centres; like-for-like revenue at the 12 original centres rose only about 4.2% ($27.31m against $26.20m).",
              m: 1
            },
            {
              p: "The new centres earned about $1.04m each in six months, close to the original centres' rate (about $1.09m a half-year in 20X5): a promising start.",
              m: 1
            },
            {
              p: "Gross margin fell from 37.0% to 34.0%: a 5% loyalty discount on about 40% of sales cuts the margin by itself by roughly 1.3 percentage points; the rest needs another cause.",
              m: 1
            },
            {
              p: "Further pressure on margin from price competition with the discount chain near three centres, and possibly from clearing excess furniture or opening offers.",
              m: 1
            },
            {
              p: "Operating profit fell 23% ($3.55m to $2.74m) and operating margin from 13.6% to 8.7%; adding back the one-off $0.69m opening costs gives an underlying margin of about 10.9%, so much of the fall is temporary.",
              m: 1
            },
            {
              p: "Excluding the opening costs, operating expenses were about 23.1% of revenue against 23.4% in 20X5: overheads were controlled, so the fall in underlying operating margin comes from the gross margin.",
              m: 1
            },
            {
              p: "ROCE fell from 16.8% to 9.8%, from both lower margins and slower asset turnover (1.24 to 1.13 times); the new centres' capital is in for a full year but they traded for only six months, so ROCE should partly recover.",
              m: 1
            },
            {
              p: "Inventory days rose from 67 to 81 (inventory up 51%): stocking the new centres and unsold furniture after the wet summer, an industry-wide problem; risk of markdowns and cash tied up.",
              m: 1
            },
            {
              p: "Liquidity weakened: cash fell from $1.12m to $0.24m and the quick ratio from 0.53 to 0.19; the current ratio held up (1.65 to 1.59) only because of the extra inventory. A low quick ratio is normal for a cash retailer but the trend matters.",
              m: 1
            },
            {
              p: "Gearing doubled from 35.3% to 70.1% with the $6.0m loan, and interest cover fell from 8.9 to 3.3 times, only just above the bank's minimum of 3 times: a small fall in profit or more borrowing for new centres could breach it.",
              m: 1
            },
            {
              p: "The managing director's claim is only half true: revenue was a record, but profit, ROCE, liquidity and financial risk all worsened.",
              m: 1
            },
            {
              p: "Some causes were outside management's control (the weather, the discount chain); judged against the industry, the fall in furniture sales may not reflect poor management.",
              m: 1
            },
            {
              p: "A balanced conclusion: the expansion looks promising but has not yet paid off; the board should wait for a full year of the new centres and a recovery in margins before opening more.",
              m: 1
            }
          ],
          model: "Growth. Revenue rose by 20.1%, but $4.15m of the $5.26m increase came from the four new centres. Like-for-like, the 12 original centres grew by only about 4.2%, from $26.20m to $27.31m, despite the discount chain opening near three of them. The new centres earned about $1.04m each in their first six months, close to the original centres' half-year rate of about $1.09m, which is a promising start.\n\nProfitability. The gross margin fell from 37.0% to 34.0%. The loyalty card explains part of this: a 5% discount on about 40% of sales takes roughly 1.3 percentage points off the margin. The rest probably reflects pricing against the discount chain and clearing furniture. Operating profit fell by 23% and the operating margin from 13.6% to 8.7%, but $0.69m of this was one-off opening costs; without them the margin would be about 10.9%, and operating expenses would be 23.1% of revenue against 23.4% in 20X5, so overheads were controlled and the problem lies in the gross margin. ROCE fell from 16.8% to 9.8%, because margins fell and asset turnover slowed from 1.24 to 1.13 times. Part of this is timing: the new loan and centres are in capital employed for the whole year but traded for only six months, so ROCE should partly recover in 20X7.\n\nPosition. Inventory days rose from 67 to 81, as the new centres were stocked and furniture went unsold after the wet summer, a problem across the industry. This ties up cash and may need markdowns. Cash fell from $1.12m to $0.24m and the quick ratio from 0.53 to 0.19; the current ratio barely moved only because inventory grew. Gearing doubled to 70.1% and interest cover fell from 8.9 to 3.3 times, only just above the bank's minimum of 3 times, so a small fall in profit, or the extra interest on new borrowing, could breach the loan agreement.\n\nConclusion. The managing director is right that revenue reached a record, but profit, returns, liquidity and financial risk all worsened. Some of the causes, such as the weather and the new competitor, were outside management's control, and the opening costs will not recur. The expansion looks promising, but the board should see a full year's results from the new centres and recovering margins before opening more.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-e1-01-3", type: "write", marks: 4, diff: 2,
          stem: "Suggest, with reasons, actions Fenwold Co could take in 20X7 to improve its gross margin, its control of inventory and its interest cover.",
          guide: [
            {
              p: "Review the loyalty card: measure whether card holders spend more or visit more often; reduce the discount or replace it with points or targeted offers if it only gives away margin.",
              m: 1
            },
            {
              p: "Clear excess furniture through planned promotions and buy future seasonal furniture in smaller batches or on sale-or-return, to cut inventory days and free cash.",
              m: 1
            },
            { p: "At the centres near the discount chain, compete on range, plant quality and advice rather than price, protecting margins.", m: 1 },
            {
              p: "Control operating expenses now the opening costs have passed; share staff and buying across the 16 centres to gain economies of scale.",
              m: 1
            },
            { p: "Delay the three further openings and the borrowing they need until the new centres show a full year's return and interest cover is well clear of the bank's minimum of 3 times.", m: 1 },
            {
              p: "Use non-financial measures (footfall, spend per visit, card holders' repeat visits) to see which centres and products drive profit.",
              m: 1
            },
            {
              p: "If the expansion goes ahead, fund it with new equity or a sale and leaseback of a freehold centre rather than more debt, to protect the interest cover covenant.",
              m: 1
            },
            {
              p: "Plan cash for the seasons: with only $0.24m of cash, forecast cash flows and agree an overdraft facility before the spring stock build.",
              m: 1
            },
            {
              p: "Add higher-margin income that discounters do not offer, such as a café, workshops or garden design and planting services, using the staff's expertise.",
              m: 1
            }
          ],
          model: "Fenwold should first test whether the loyalty card earns its cost. If card holders do not visit more often or spend more, the 5% discount simply gives away more than a percentage point of margin; a points scheme or targeted offers would cost less. Second, it should clear the surplus furniture with planned promotions and in future buy seasonal lines in smaller batches or on sale-or-return terms, which would cut inventory days and rebuild cash. Third, at the three centres near the discount chain it should compete on range, plant quality and expert advice rather than on price. Finally, with interest cover down to 3.3 times against the bank's minimum of 3, it should hold back further openings and borrowing until the four new centres have traded for a full year and shown an adequate return.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "cr-e1-02", area: "e",
      o: ["e1b", "e1e", "e1f"],
      scenario: "Kestle Vets runs ten veterinary clinics in one region, treating cats, dogs and other pets for their owners, who pay for each treatment or through a monthly care plan. It offers routine care (check-ups and vaccinations), surgery and an emergency service promising that an animal will be seen within two hours of a call, day or night. Its directors see this promise, and the trust that owners place in its vets, as the main reasons clients choose Kestle. Four other practices compete in the region, and pet ownership there has risen strongly, partly because many people now work from home. Each clinic has a manager, who is responsible for its staff rotas, its local marketing and its running costs; prices and the range of services are set by the board. A vet's available hours exclude holidays and training days. In 20X6 Kestle launched three new services (pet dental care, physiotherapy for animals and video consultations), which earned 6% of 20X6 revenue. During the year six experienced vets left, complaining of long hours, and Kestle recruited eight, ending the year with two more vets than it started with. The directors use Fitzgerald and Moon's building block model to review performance. Data for the two years are below. For 20X7 the board proposes a bonus for each clinic manager of 10% of salary if the group's total revenue grows by 15%. The target was set by the board alone, and the bonus will be paid only if every clinic also cuts its costs by 5%. The board will explain the details of the scheme to managers at the end of 20X7.",
      table: {
        caption: "Kestle Vets: operating data",
        head: ["Item", "20X6", "20X5"],
        rows: [
          ["Revenue ($'000)", "9,880", "9,120"],
          ["Operating profit ($'000)", "1,284", "1,368"],
          ["Total spending on vet services in the region ($'000)", "53,200", "45,600"],
          ["Clients registered at the start of the year", "23,600", "22,400"],
          ["Of those, clients still registered at the end of the year", "20,412", "20,160"],
          ["Appointments", "79,500", "72,600"],
          ["Complaints", "326", "230"],
          ["Emergency calls / seen within two hours", "4,630 / 4,351", "4,290 / 4,186"],
          ["Vets at the end of the year", "32", "30"],
          ["Average number of vets in the year", "31", "29"],
          ["Available hours per vet", "1,650", "1,650"],
          ["Vet hours booked with appointments", "44,700", "39,996"],
          ["Vets leaving during the year", "6", "2"]
        ]
      },
      items: [
        {
          id: "cr-e1-02-1", type: "fill", marks: 6, diff: 1, unit: "20X6 and 20X5",
          stem: "Complete the following performance measures for Kestle Vets. The figures given are for comparison. Vet hours available are the average number of vets times the available hours per vet.",
          lines: [
            { t: "Client retention 20X6 (%, one decimal place)", gap: { value: 86.5, dp: 1 } },
            { t: "Client retention 20X5 (%)", v: "90.0" },
            { t: "Market share 20X6 (%, one decimal place)", gap: { value: 18.6, dp: 1 } },
            { t: "Market share 20X5 (%)", v: "20.0" },
            { t: "Complaints per 1,000 appointments 20X6 (one decimal place)", gap: { value: 4.1, dp: 1 } },
            { t: "Complaints per 1,000 appointments 20X5", v: "3.2" },
            { t: "Emergencies seen within two hours 20X6 (%, one decimal place)", gap: { value: 94, dp: 1 } },
            { t: "Emergencies seen within two hours 20X5 (%)", v: "97.6" },
            { t: "Vet utilisation, hours booked ÷ hours available, 20X6 (%, one decimal place)", gap: { value: 87.4, dp: 1 } },
            { t: "Vet utilisation, hours booked ÷ hours available, 20X5 (%, one decimal place)", gap: { value: 83.6, dp: 1 } }
          ],
          steps: [
            "Client retention 20X6 = 20,412 ÷ 23,600 x 100 = 86.49%, so 86.5%.",
            "Market share 20X6 = 9,880 ÷ 53,200 x 100 = 18.57%, so 18.6%.",
            "Complaints per 1,000 appointments 20X6 = 326 ÷ 79,500 x 1,000 = 4.10, so 4.1.",
            "Emergencies seen within two hours 20X6 = 4,351 ÷ 4,630 x 100 = 93.97%, so 94.0%.",
            "Hours available: 20X6 = 31 x 1,650 = 51,150; 20X5 = 29 x 1,650 = 47,850 (average vets, as vets joined and left during the year).",
            "Utilisation: 20X6 = 44,700 ÷ 51,150 x 100 = 87.39%, so 87.4%; 20X5 = 39,996 ÷ 47,850 x 100 = 83.59%, so 83.6%."
          ],
          why: "Each count is turned into a rate so the two years, with different volumes, can be compared: retention against clients at the start, share against the whole market, utilisation against capacity.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e1-02-2", type: "write", marks: 9, diff: 2,
          stem: "Using the measures below (with your answers to task 1) and the other information in the scenario, assess the performance of Kestle Vets in 20X6 under each of the six dimensions of Fitzgerald and Moon's building block model.",
          table: {
            caption: "Kestle Vets: performance measures",
            head: ["Measure", "20X6", "20X5"],
            rows: [
              ["Client retention", "Your answer to task 1", "90.0%"],
              ["Market share", "Your answer to task 1", "20.0%"],
              ["Complaints per 1,000 appointments", "Your answer to task 1", "3.2"],
              ["Emergencies seen within two hours", "Your answer to task 1", "97.6%"],
              ["Vet utilisation (hours booked ÷ hours available)", "Your answer to task 1", "Your answer to task 1"]
            ]
          },
          guide: [
            {
              p: "Financial performance (a result): revenue grew 8.3% ($9.12m to $9.88m), but operating profit fell from $1.37m to $1.28m and the margin from 15.0% to 13.0%, perhaps from the cost of two extra vets, recruitment to replace leavers and launching new services.",
              m: 1
            },
            {
              p: "Competitive performance (a result): market share fell from 20.0% to 18.6% because the regional market grew 16.7% while Kestle grew only 8.3%: rivals are winning more of the growth.",
              m: 1
            },
            {
              p: "Client retention fell from 90.0% to 86.5%: Kestle is losing a larger share of existing clients, a warning for future revenue and competitiveness.",
              m: 1
            },
            {
              p: "Quality of service (a determinant): complaints per 1,000 appointments rose from 3.2 to 4.1, nearly 30%, which may explain the fall in retention.",
              m: 1
            },
            {
              p: "Flexibility (a determinant): emergencies seen within two hours fell from 97.6% to 94.0%, so the firm is less able to respond to urgent demand, a key promise to clients.",
              m: 1
            },
            {
              p: "Resource utilisation (a determinant): vet utilisation rose from 83.6% to 87.4%; more productive, but with more appointments it leaves less slack for emergencies and may explain the long hours and vets leaving.",
              m: 1
            },
            {
              p: "Vet turnover rose from about 6.9% (2 of 29) to 19.4% (6 of 31): losing experienced vets threatens quality and continuity of care.",
              m: 1
            },
            {
              p: "Innovation (a determinant): three new services launched, earning 6% of revenue, a positive sign for future growth and for differentiating from rivals.",
              m: 1
            },
            {
              p: "Without the new services' revenue (about $0.59m), revenue grew only about 1.8%: almost all of Kestle's growth came from innovation, not from its existing services.",
              m: 1
            },
            {
              p: "Video consultations add flexibility in how and when owners can be seen, partly offsetting the slower emergency response.",
              m: 1
            },
            {
              p: "Links the determinants to the results: falling quality and flexibility are likely causes of the weaker retention, market share and profit; high utilisation may be a cause, not a success.",
              m: 1
            },
            {
              p: "A conclusion: Kestle is growing and innovating but its service is under strain; it should ease vets' workloads (recruit, review rotas) to protect quality and emergency response.",
              m: 1
            }
          ],
          model: "Results. Financial performance was mixed. Revenue grew by 8.3%, from $9.12m to $9.88m, but operating profit fell from $1.37m to $1.28m and the margin from 15.0% to 13.0%, probably because of the two extra vets, the cost of replacing leavers and launching three new services. Competitive performance weakened. The regional market grew by 16.7% but Kestle grew by only 8.3%, so its market share fell from 20.0% to 18.6%, and client retention fell from 90.0% to 86.5%. Rivals are winning more of the new business and Kestle is keeping fewer of its own clients.\n\nDeterminants. Quality of service has worsened: complaints rose from 3.2 to 4.1 per 1,000 appointments, which is likely to be a cause of the lower retention. Flexibility has also slipped: the share of emergencies seen within the promised two hours fell from 97.6% to 94.0%, so the firm is breaking a key promise more often. Resource utilisation rose from 83.6% to 87.4% of vets' available hours. This looks efficient, but busier diaries leave less spare capacity for emergencies and help explain the vets' complaints of long hours; vet turnover rose from about 7% to about 19%, and losing experienced vets harms quality. Innovation is the bright spot: three new services earned 6% of revenue in their first year and set Kestle apart from its rivals; without them revenue would have grown by under 2%.\n\nOverall, the determinants explain the results. Kestle is growing and innovating, but stretched vets are giving worse and slower service, and that is costing it clients and market share. It should recruit more vets or change rotas to reduce workloads, even at some cost to utilisation, to protect quality and its emergency promise.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-e1-02-3", type: "write", marks: 5, diff: 2,
          stem: "Using the standards and rewards blocks of Fitzgerald and Moon's model, evaluate the board's proposed bonus scheme for clinic managers.",
          guide: [
            {
              p: "Ownership: the board set the target alone, so managers are less likely to accept it or feel committed to it; they should be involved in setting it.",
              m: 1
            },
            {
              p: "Achievability: 15% revenue growth is almost twice the 8.3% achieved in 20X6 (though the market grew 16.7%), and cutting costs by 5% in every clinic at the same time, with vets already stretched, makes it very unlikely; an unreachable target demotivates.",
              m: 1
            },
            {
              p: "Equity: one group target and the same 5% cost cut for all ten clinics ignore differences between them (local competition, size, costs already cut), so it is not equally fair to every manager.",
              m: 1
            },
            {
              p: "Clarity: explaining the details only at the end of 20X7 means managers do not know during the year what they must do to earn the bonus.",
              m: 1
            },
            {
              p: "Motivation: if the target looks unachievable, or managers do not know the details, the 10% bonus will not motivate effort, however large it is.",
              m: 1
            },
            {
              p: "Controllability: managers control rotas, local marketing and running costs, but prices and services are set by the board and group revenue depends on all ten clinics; a manager can lose the bonus because another clinic misses its cost cut.",
              m: 1
            },
            {
              p: "Revenue and cost targets alone could make managers cut staff further, worsening quality and flexibility; the scheme should include non-financial measures such as retention and emergency response.",
              m: 1
            }
          ],
          model: "Standards. The scheme fails on ownership, because the board set the target alone, so managers have no stake in it. It is also unlikely to be achievable: 15% revenue growth is nearly twice the 8.3% achieved in 20X6, and it must be met while every clinic cuts its costs by 5%. Nor is it equitable, since one group target ignores the different local conditions of the ten clinics.\n\nRewards. The board will explain the details only at the end of 20X7, so the scheme lacks clarity while managers are working. A bonus that looks out of reach and is poorly understood will not motivate, however generous. Most seriously, it fails controllability: managers control their clinic's running costs, but prices and services are set by the board, and a manager's bonus depends on group revenue and on every other clinic cutting costs, which no single manager controls. A better scheme would set each clinic's targets with its manager, include measures such as client retention and emergency response as well as revenue and costs, and be explained at the start of the year.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-e1-03", area: "e",
      o: ["e1a", "e1b", "e1c", "e1e", "e1g"],
      scenario: "Brindlecote Co sells furniture and homeware online, delivering with its own vans. Its strategy is to win and keep customers through delivery on the day promised, excellent service and a distinctive range of own-brand products, and the board has used a balanced scorecard for two years to track this. 20X6 was a difficult year for the industry: consumer spending fell, and industry data show that the value of the online homeware market fell by 12%, from $1,200m in 20X5 to $1,056m. In March 20X6 Brindlecote moved all its stock from two old warehouses to one new automated warehouse, to cut handling costs in the long term. The move had teething problems: for several months the new picking system made errors, and some orders were packed with the wrong items or left the warehouse late. To protect profit, the board cut the training budget for 20X6 and froze pay for warehouse and delivery staff. In January 20X6 Brindlecote also launched a loyalty scheme that gives customers 10% off their third and later orders. The design team kept to its plan of launching new own-brand ranges, and several new ranges sold well. The chief executive has told shareholders that 20X6 was 'a year of solid progress in a tough market'. The finance director has prepared the scorecard data below and has asked you to analyse the year's performance for the board.",
      table: {
        caption: "Brindlecote Co: balanced scorecard data",
        head: ["Item", "20X6", "20X5"],
        rows: [
          ["Revenue ($'000)", "43,680", "48,000"],
          ["Operating profit ($'000)", "3,276", "4,320"],
          ["Orders delivered", "560,000", "600,000"],
          ["Orders delivered on the day promised", "515,200", "570,000"],
          ["Orders returned", "39,200", "36,000"],
          ["Customer satisfaction score (%)", "81", "86"],
          ["Orders from repeat customers (%)", "44", "41"],
          ["Warehouse and delivery cost per order ($)", "10.40", "9.50"],
          ["New own-brand products launched", "65", "40"],
          ["Revenue from products launched in the last two years (%)", "24", "18"],
          ["Average number of staff", "400", "400"],
          ["Staff leaving during the year", "104", "72"],
          ["Training hours per employee", "15", "22"]
        ]
      },
      items: [
        {
          id: "cr-e1-03-1", type: "fill", marks: 5, diff: 1, unit: "20X6",
          stem: "Calculate the following measures for 20X6, giving each in the unit and to the rounding its line states. For comparison, the 20X5 figures are: operating margin 9.0%, average order value $80.00, orders delivered on the day promised 95.0%, return rate 6.0% and staff turnover 18.0%.",
          lines: [
            { t: "Operating profit margin (%, one decimal place)", gap: { value: 7.5, dp: 1 } },
            { t: "Average order value ($, two decimal places)", gap: { value: 78, dp: 2 } },
            { t: "Orders delivered on the day promised (% of orders delivered, one decimal place)", gap: { value: 92, dp: 1 } },
            { t: "Return rate (% of orders delivered, one decimal place)", gap: { value: 7, dp: 1 } },
            { t: "Staff turnover (% of average staff, one decimal place)", gap: { value: 26, dp: 1 } }
          ],
          steps: [
            "Operating margin = 3,276 ÷ 43,680 x 100 = 7.5%.",
            "Average order value = $43,680,000 ÷ 560,000 = $78.00.",
            "On the day promised = 515,200 ÷ 560,000 x 100 = 92.0%.",
            "Return rate = 39,200 ÷ 560,000 x 100 = 7.0%.",
            "Staff turnover = 104 ÷ 400 x 100 = 26.0%."
          ],
          why: "Each measure is a rate, so years of different size can be compared. Read each label: the order value is in $, the rest are %.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-e1-03-2", type: "write", marks: 15, diff: 2,
          stem: "Using the four perspectives of the balanced scorecard as headings, analyse the performance of Brindlecote Co in 20X6 compared with 20X5, and comment on the chief executive's statement. (Up to 3 marks are available for calculations beyond those in task 1.)",
          guide: [
            { p: "Financial: revenue fell by 9.0% ($48.0m to $43.68m), but the market fell by 12%, so Brindlecote's share rose from 4.0% to about 4.1%: a relatively good result in a falling market.", m: 1 },
            { p: "Financial: operating profit fell by 24% ($4.32m to $3.28m), far more than revenue, and the margin fell from 9.0% to 7.5%: costs did not fall with volume, and the warehouse move added cost.", m: 1 },
            { p: "Financial: average order value fell from $80.00 to $78.00 and orders by 6.7%; the 10% loyalty discount on repeat orders is a likely cause of the lower order value.", m: 1 },
            { p: "Financial: the training cut and pay freeze protected 20X6 profit, but at a cost to the other perspectives (short-termism).", m: 1 },
            { p: "Customer: delivery on the day promised fell from 95.0% to 92.0%, which strikes at the heart of the strategy; the picking errors and late despatches at the new warehouse explain it.", m: 1 },
            { p: "Customer: returns rose from 6.0% to 7.0% of orders (39,200 against 36,000 although fewer orders were delivered), consistent with wrong items being packed; returns cost handling and lost revenue.", m: 1 },
            { p: "Customer: satisfaction fell from 86% to 81%, as late and wrong deliveries would suggest, which threatens future sales.", m: 1 },
            { p: "Customer: orders from repeat customers rose from 41% to 44%, a strength, but bought partly through the loyalty discount, which lowers margin.", m: 1 },
            { p: "Internal business process: warehouse and delivery cost per order rose from $9.50 to $10.40 (9.5%), although automation was meant to cut it: teething problems and fixed costs spread over fewer orders.", m: 1 },
            { p: "Internal business process: the move should lower cost per order once the picking system works; 20X6 includes one-off disruption, so 20X7 is the fairer test.", m: 1 },
            { p: "Learning and growth: own-brand launches rose from 40 to 65 and revenue from products launched in the last two years from 18% to 24%: innovation is strong and supports the distinctive-range strategy.", m: 1 },
            { p: "Learning and growth: staff turnover rose from 18.0% to 26.0% (104 leavers), perhaps linked to the pay freeze; lost skills and the cost of recruiting and training replacements follow.", m: 1 },
            { p: "Learning and growth: training hours per employee fell by 32% (22 to 15) just when new systems and new staff needed more training, which may explain picking errors.", m: 1 },
            { p: "Links between the perspectives: less training and higher turnover lead to process errors, then late deliveries and returns, then lower satisfaction, which will reach revenue later.", m: 1 },
            { p: "Comment on the statement: partly fair (share gained, innovation strong, repeat custom up) but service, the core of the strategy, and profit both weakened; 'solid progress' overstates it.", m: 1 },
            { p: "Limits of the data: one year's comparison, market data in value only, and no competitor figures for delivery or satisfaction; the warehouse effect may be temporary.", m: 1 },
            { p: "Additional calculations (1 mark each, up to 3): market share 4.0% to 4.1%; operating profit down 24.2%; orders down 6.7%; cost per order up 9.5%; training hours down 31.8%; returns up 8.9% in number.", m: 3 }
          ],
          model: "Financial perspective\nRevenue fell by 9.0%, from $48.0m to $43.68m. This must be judged against the market, which fell by 12%: Brindlecote's share rose from 4.0% to about 4.1%, a relatively good result. Profit is weaker. Operating profit fell by 24%, from $4.32m to $3.28m, and the margin from 9.0% to 7.5%, because costs did not fall with volume and the warehouse move added cost. Orders fell by 6.7% and average order value from $80.00 to $78.00, partly because of the 10% loyalty discount. The training cut and pay freeze protected this year's profit, but they create risks elsewhere.\n\nCustomer perspective\nThe strategy depends on delivery on the day promised, and this fell from 95.0% to 92.0% of orders, the result of the picking errors and late despatches at the new warehouse. Returns rose from 6.0% to 7.0% of orders, and in number from 36,000 to 39,200 although fewer orders were delivered, which fits wrong items being packed. Satisfaction fell from 86% to 81%, which threatens future sales. On the positive side, repeat customers placed 44% of orders against 41%, though this loyalty was partly bought with the discount.\n\nInternal business process perspective\nThe new warehouse was meant to cut handling costs, yet warehouse and delivery cost per order rose by 9.5%, from $9.50 to $10.40. Teething problems and the spreading of the warehouse's costs over fewer orders explain this. Once the picking system works, cost per order should fall, so 20X6 is distorted by one-off disruption and 20X7 will be the fairer test.\n\nLearning and growth perspective\nInnovation is a strength: own-brand launches rose from 40 to 65, and products launched in the last two years earned 24% of revenue against 18%, supporting the distinctive range. People are the weakness. Staff turnover rose from 18.0% to 26.0%, perhaps because of the pay freeze, losing skills and adding recruitment costs. Training hours per employee fell by 32%, from 22 to 15, just when new systems and new staff needed more training. These links matter: less training and higher turnover lead to process errors, then late and wrong deliveries, then lower satisfaction, which will reach revenue later.\n\nComment\nThe chief executive's statement is partly fair: Brindlecote gained share in a falling market, kept more repeat customers and launched successful ranges. But delivery, the core of its strategy, worsened, profit fell by almost a quarter, and the cuts in training and pay may store up problems. 'Solid progress' overstates the year. The data cover only two years and give no competitor figures for delivery or satisfaction, so the board should watch whether the warehouse problems are resolved in 20X7.",
          why: "Use the four perspectives as headings, as the requirement asks: the marker looks for points under each. Each point needs the movement, its cause in the scenario and what it means; restating figures earns nothing, and comparing with the market (12% down) turns a 9% fall into a gain in share.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
