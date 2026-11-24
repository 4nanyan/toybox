// ACCA MA part F4: Monitoring performance and reporting. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).f4 = {
  lessons: {
    f4a: {
      cap: "Beyond the numbers",
      tldr: "Profit shows past results; non-financial measures warn early and guard the long term against short-term cuts.",
      icon: "target",
      points: [
        { h: "Why profit is not enough", t: "Financial measures report the **results** of decisions already taken, often months late. They say little about **why** results happened and can be flattered by cutting spending that protects the future." },
        { h: "Non-financial measures", t: "**Non-financial performance indicators (NFPIs)** count things in units, times or percentages: late deliveries, complaints, defects, staff turnover, customer retention. Many can be measured daily, close to where the work is done." },
        { h: "Leading indicators", t: "NFPIs often **lead** financial results: falling customer satisfaction today shows up as lost sales next year. They point managers to the **causes**, so action can come before profit falls." },
        { h: "Problems with NFPIs", t: "Too many measures cause **information overload**; some conflict (speed against quality); some are hard to measure or compare; and managers may chase the measure rather than the aim behind it." },
        { h: "Short-termism", t: "**Short-termism** is favouring this period's results at the expense of the long term. Classic signs: cutting **training**, **maintenance**, **research** or **marketing**, and putting off worthwhile investment to protect this year's profit or return." },
        { h: "What drives it", t: "Judging and paying managers on **one annual figure**, such as profit or return on investment, and managers moving jobs every few years, so the future cost falls on someone else." },
        { h: "Countering it", t: "Use a **range of measures** with NFPIs (a balanced scorecard), judge results over **several years**, reward with **long-term incentives** such as share options, and approve investment on NPV rather than its first-year effect on profit." }
      ],
      visual: {
        kind: "flow", title: "How NFPIs lead profit",
        steps: [
          { h: "Training and upkeep", t: "Staff skills and well-kept equipment" },
          { h: "Process quality", t: "Fewer defects, faster and more reliable delivery" },
          { h: "Customer satisfaction", t: "Fewer complaints, more repeat custom" },
          { h: "Financial results", t: "Sales and profit follow, a period or more later" }
        ]
      },
      terms: [
        { t: "Non-financial performance indicator (NFPI)", d: "A measure of performance expressed in units other than money, such as a percentage, a time or a count." },
        { t: "Leading indicator", d: "A measure whose movement tends to come before a change in later results." },
        { t: "Short-termism", d: "Putting this period's reported results ahead of the organisation's long-term success." },
        { t: "Customer retention rate", d: "Customers kept through a period as a percentage of the customers at its start." },
        { t: "Staff turnover", d: "Leavers in a period as a percentage of the average number of staff employed." }
      ],
      example: {
        scenario: "Corran Couriers began the year with 2,000 business customers and lost 160 of them during the year; it also gained 300 new ones. It employed 240 drivers at the start and 260 at the end, and 30 drivers left during the year.",
        steps: [
          "Customers kept = 2,000 - 160 = 1,840.",
          "Customer retention rate = 1,840 / 2,000 = 92%. New customers are not counted: they were not there to be kept.",
          "Average drivers = (240 + 260) / 2 = 250.",
          "Staff turnover = 30 / 250 = 12%."
        ],
        answer: "Retention 92% and driver turnover 12%: two NFPIs that can warn of trouble before profit falls."
      },
      traps: [
        { wrong: "NFPIs replace financial measures.", right: "They work alongside them: profit still matters, NFPIs explain and anticipate it." },
        { wrong: "More measures always means better control.", right: "Too many cause overload and conflict; choose a few that matter." },
        { wrong: "Cutting training raises performance because profit rises.", right: "Profit rises this year, but skills and future results suffer: that is short-termism." },
        { wrong: "Retention counts new customers too.", right: "It compares customers kept with those held at the start; new ones are a separate measure." }
      ],
      check: {
        q: "Which of these is a non-financial performance indicator?",
        options: ["Gross profit margin", "Percentage of orders delivered late", "Return on capital employed"],
        answer: 1,
        why: "A late-delivery percentage is counted in orders, not money. The other two are financial ratios."
      }
    },
    f4b: {
      cap: "Services and public",
      tldr: "Services are intangible, perishable and variable, so are measured on several dimensions; public bodies are judged on value for money.",
      icon: "people",
      points: [
        { h: "What makes a service", t: "**Intangibility** (nothing to touch or store), **simultaneity** (made and used at once, often with the customer present), **perishability** (unsold capacity is lost) and **heterogeneity** (quality varies from one delivery to the next)." },
        { h: "Why services are hard to measure", t: "Output is hard to define and count, quality depends on the customer's view, and capacity cannot be stored, so **utilisation** and **service quality** need measures of their own beside profit." },
        { h: "Fitzgerald and Moon", t: "Three **building blocks**: **dimensions** (what to measure), **standards** (the targets set) and **rewards** (how managers are motivated to reach them)." },
        { h: "The six dimensions", t: "**Results**: competitiveness and financial performance. **Determinants**, which drive the results: quality of service, flexibility, resource utilisation and innovation." },
        { h: "Standards and rewards", t: "Standards need **ownership** (managers take part in setting them), **achievability** and **equity** (fair across units). Rewards need **clarity**, **motivation** and **controllability**." },
        { h: "Not-for-profit and public sector", t: "No profit figure; **several objectives** that may conflict; outputs that are hard to value (health, safety, learning); many **stakeholders**; political limits and fixed funding." },
        { h: "Value for money", t: "**Economy**: buying inputs of the right quality at least cost. **Efficiency**: most output for the inputs used. **Effectiveness**: how far the objectives are achieved." },
        { h: "Typical measures", t: "Cost per patient, per pupil or per meal (efficiency); price paid against budget (economy); recovery rates, exam results, residents satisfied (effectiveness); occupancy of beds or rooms (utilisation)." }
      ],
      visual: {
        kind: "compare", title: "Value for money: the 3Es",
        cols: ["Economy", "Efficiency", "Effectiveness"],
        rows: [
          { h: "Question", cells: ["Were inputs bought cheaply?", "Was output high for the inputs?", "Were objectives achieved?"] },
          { h: "Looks at", cells: ["Inputs", "Inputs against outputs", "Outcomes against objectives"] },
          { h: "Council example", cells: ["Fuel price against budget", "Bins emptied per crew hour", "Recycling target met"] }
        ]
      },
      terms: [
        { t: "Perishability", d: "A service cannot be stored, so capacity not used at the time is lost." },
        { t: "Heterogeneity", d: "The quality of a service varies between deliveries because it depends on people." },
        { t: "Building blocks (Fitzgerald and Moon)", d: "Dimensions, standards and rewards: a framework for measuring performance in service businesses." },
        { t: "Value for money", d: "Getting the best mix of economy, efficiency and effectiveness from public money." },
        { t: "Occupancy rate", d: "Capacity used (rooms or beds filled) as a percentage of capacity available." }
      ],
      example: {
        scenario: "Linden Grove care home has 40 beds and was open all 30 days of June. 1,050 bed-nights were filled. Its June costs were $189,000.",
        steps: [
          "Bed-nights available = 40 x 30 = 1,200.",
          "Occupancy = 1,050 / 1,200 = 87.5% (resource utilisation).",
          "Cost per bed-night filled = $189,000 / 1,050 = $180 (efficiency).",
          "Effectiveness needs a measure of the objective, such as residents' and families' satisfaction scores."
        ],
        answer: "Occupancy 87.5% and $180 per bed-night show use and efficiency; quality still needs its own measure."
      },
      traps: [
        { wrong: "Economy and efficiency mean the same.", right: "Economy is about the cost of inputs; efficiency about output per input." },
        { wrong: "A cheaper service is always better value.", right: "Lower cost can harm effectiveness, as when cheaper care brings worse outcomes." },
        { wrong: "Financial performance is a determinant.", right: "In Fitzgerald and Moon it is a result, with competitiveness." },
        { wrong: "Achievability is a reward principle.", right: "It is a standards principle; rewards need clarity, motivation and controllability." }
      ],
      check: {
        q: "Which of the 3Es asks whether a public body achieved its objectives?",
        options: ["Economy", "Efficiency", "Effectiveness"],
        answer: 2,
        why: "Effectiveness compares outcomes with objectives; economy concerns input costs and efficiency output per input."
      }
    },
    f4c: {
      cap: "Judging managers",
      tldr: "Judge a manager only on what they control; a division's results and its manager's performance are different questions.",
      icon: "people",
      points: [
        { h: "Controllability principle", t: "Managers should be held responsible only for the costs, revenues and assets they can **control** or significantly influence." },
        { h: "Manager or division?", t: "A division can do badly while its manager does well (a weak market, an old factory), or the reverse. **Divisional** results decide whether to keep investing in the unit; **controllable** results judge the manager." },
        { h: "Layers of profit", t: "Sales less variable costs = **contribution**; less fixed costs the manager controls = **controllable profit** (judges the manager); less traceable fixed costs controlled by head office = **divisional profit** (judges the division)." },
        { h: "Leave out", t: "**Apportioned head office costs** (shared by a formula) and costs set by others, such as rent on a lease head office signed, are not used to judge the divisional manager." },
        { h: "Practical problems", t: "Many costs are **partly controllable**; divisions **depend on each other** (shared services, transfer prices); outside events (weather, a rival, inflation) hit results; and one measure invites **short-termism**." },
        { h: "ROI and old assets", t: "Return on investment based on net book value **rises** as assets age, so a manager may keep old machines and reject projects that would lower the division's ROI though they earn more than the cost of capital." },
        { h: "Fairer assessment", t: "Compare with a **flexed budget**, separate controllable items, use **several measures** including NFPIs, look over several years, and allow for events outside the manager's control." }
      ],
      visual: {
        kind: "flow", title: "From sales to the two profit figures",
        steps: [
          { h: "Sales less variable costs", t: "Contribution" },
          { h: "Less manager's fixed costs", t: "Controllable profit: judges the manager" },
          { h: "Less head office traceable costs", t: "Divisional profit: judges the division" },
          { h: "Apportioned head office costs", t: "Left out of both judgements" }
        ]
      },
      terms: [
        { t: "Controllability principle", d: "Managers are judged only on items they can control or significantly influence." },
        { t: "Controllable profit", d: "Divisional contribution less the fixed costs the divisional manager controls." },
        { t: "Traceable fixed cost", d: "A fixed cost incurred because the division exists, though head office may decide it." },
        { t: "Apportioned cost", d: "A share of a common cost given to a unit by a formula such as floor area or headcount." }
      ],
      example: {
        scenario: "Tamsin manages the Fenwick division. Sales $800,000; variable costs $450,000; fixed costs she decides $130,000; fixed costs of the division that head office decides $70,000; head office costs apportioned $40,000.",
        steps: [
          "Contribution = $800,000 - $450,000 = $350,000.",
          "Controllable profit = $350,000 - $130,000 = $220,000: used to judge Tamsin.",
          "Divisional profit = $220,000 - $70,000 = $150,000: used to judge the division.",
          "The $40,000 apportioned by formula is left out of both."
        ],
        answer: "Tamsin is judged on $220,000; the division on $150,000."
      },
      traps: [
        { wrong: "A loss-making division means a poor manager.", right: "The loss may come from things the manager cannot control; judge the manager on controllable items." },
        { wrong: "All costs charged to a division are the manager's responsibility.", right: "Apportioned and head office decided costs are not." },
        { wrong: "A rising ROI always shows improvement.", right: "It may only reflect assets ageing and being written down." },
        { wrong: "Adjust away every difference before comparing ROCE.", right: "Adjust only for what the manager does not control, such as accounting policies; pricing and cost decisions are the performance being judged." }
      ],
      check: {
        q: "Which cost should be left out when judging a branch manager?",
        options: ["Overtime she approved", "Head office costs apportioned by floor area", "Local advertising she chose"],
        answer: 1,
        why: "An apportioned share of head office cost is outside her control, so the controllability principle leaves it out."
      }
    },
    f4d: {
      cap: "Benchmarking",
      tldr: "Benchmarking compares measures and methods with the best, inside or outside the organisation, to find and close gaps.",
      icon: "search",
      points: [
        { h: "What it is", t: "**Benchmarking** compares an organisation's performance, processes or products with those of others (or of other parts of itself) to learn how to improve." },
        { h: "Internal", t: "Compares units **within** the organisation, such as branches or hospitals in one group. Data is easy to get and comparable, but best practice outside may be missed." },
        { h: "Competitive", t: "Compares with **direct rivals** in the same market. Most relevant to the market, but rivals rarely share data, so it often relies on published or third-party figures." },
        { h: "Functional", t: "Compares one **function or process** (despatch, billing, recruitment) with an organisation that is a leader at it, usually in a **different industry**, so it shares data more freely." },
        { h: "Strategic", t: "Compares **strategic choices** and long-term direction, often between non-competing organisations, to inform strategy rather than single processes." },
        { h: "The process", t: "Decide what to benchmark and why; choose the measures; choose partners; collect data; analyse the gaps and their causes; plan and make changes; monitor and repeat." },
        { h: "Benefits", t: "Sets **realistic, evidence-based** targets; shows how others achieve better results; helps overcome **resistance to change**; spreads best practice; widely used in the public sector to compare similar bodies." },
        { h: "Drawbacks", t: "Data may be hard to get or not comparable; it can breed copying rather than innovation; it costs time; and matching the best does not make an organisation better than rivals." }
      ],
      visual: {
        kind: "compare", title: "Types of benchmarking",
        cols: ["Compared with", "Main strength", "Main weakness"],
        rows: [
          { h: "Internal", cells: ["Other units of the same organisation", "Data easy and comparable", "May miss outside best practice"] },
          { h: "Competitive", cells: ["Direct rivals", "Highly relevant to the market", "Rivals guard their data"] },
          { h: "Functional", cells: ["Process leaders in other industries", "Finds best practice; data shared", "Processes may not transfer"] },
          { h: "Strategic", cells: ["Other organisations' strategies", "Informs long-term direction", "Hard to compare directly"] }
        ]
      },
      terms: [
        { t: "Benchmarking", d: "Comparing performance and methods with others to find and adopt better practice." },
        { t: "Internal benchmarking", d: "Comparing units or departments within the same organisation." },
        { t: "Competitive benchmarking", d: "Comparing with direct competitors in the same market." },
        { t: "Functional benchmarking", d: "Comparing a process with an organisation that excels at it, usually in another industry." },
        { t: "Performance gap", d: "The difference between an organisation's measure and the benchmark." }
      ],
      example: {
        scenario: "Morrow Supplies spends $648,000 a year processing 180,000 customer orders. A functional benchmark partner, an online retailer, processes orders at $2.90 each.",
        steps: [
          "Morrow's cost per order = $648,000 / 180,000 = $3.60.",
          "Gap per order = $3.60 - $2.90 = $0.70.",
          "Gap as a percentage of the benchmark = $0.70 / $2.90 = 24.1%.",
          "Annual saving if the gap closed = 180,000 x $0.70 = $126,000."
        ],
        answer: "Morrow spends $0.70 (24.1%) more per order than the benchmark: up to $126,000 a year to aim at."
      },
      traps: [
        { wrong: "Benchmarking only compares with competitors.", right: "That is one type; internal, functional and strategic are others." },
        { wrong: "Matching the benchmark gives an advantage.", right: "It closes a gap; advantage needs doing better than others." },
        { wrong: "Functional benchmarking needs a partner in the same industry.", right: "It usually uses a process leader from another industry." }
      ],
      check: {
        q: "A bank compares the loan approval times of its own 30 branches. Which type of benchmarking is this?",
        options: ["Internal", "Competitive", "Functional"],
        answer: 0,
        why: "All the units compared belong to the same organisation, so it is internal benchmarking."
      }
    },
    f4e: {
      cap: "Reporting to managers",
      tldr: "A good report is written for its reader, puts what matters first and flags the exceptions that need action.",
      icon: "book",
      points: [
        { h: "Know the reader", t: "Write for the person who will act: what they need to decide, what they control, how much detail and how much finance they understand. Explain any technical terms." },
        { h: "A clear structure", t: "Title, to, from, date and subject; **introduction** (terms of reference); **executive summary** for a long report; **main body** of findings; **conclusions**; **recommendations**; **appendices** for detailed workings." },
        { h: "Management by exception", t: "Report in detail only what **differs significantly** from plan, using a rule such as 5% or $10,000. Managers then spend their time where it is needed." },
        { h: "Favourable items too", t: "A large **favourable** variance is also an exception: it may show a budget that was too easy, a cut in quality or a change worth copying." },
        { h: "Good information", t: "Accurate, complete enough, worth its cost, aimed at the user, relevant, from a reliable source, timely and easy to use. Late or cluttered reports are ignored." },
        { h: "Show, then say", t: "Graphs show patterns at a glance: **line** for trends over time, **bar** for comparing units, a table where exact figures matter. Dashboards use traffic lights (red, amber, green) to point to problems." },
        { h: "Recommendations", t: "Specific, practical and linked to the findings: who should do what by when. Separate items the reader controls from those that need someone else's action." }
      ],
      visual: {
        kind: "flow", title: "Shape of a management report",
        steps: [
          { h: "Introduction", t: "Who asked, what for, what is covered" },
          { h: "Summary", t: "Key findings and actions in a few lines" },
          { h: "Findings", t: "Analysis of the exceptions and their causes" },
          { h: "Conclusions", t: "What the findings mean" },
          { h: "Recommendations", t: "Who does what by when" },
          { h: "Appendices", t: "Workings and detailed tables" }
        ]
      },
      terms: [
        { t: "Exception reporting", d: "Reporting in detail only the results that differ significantly from plan." },
        { t: "Terms of reference", d: "What the report was asked to cover, for whom and why." },
        { t: "Executive summary", d: "A short statement of the main findings and recommendations at the front of a report." },
        { t: "Appendix", d: "A section at the end holding supporting detail, such as calculations, kept out of the main text." },
        { t: "Traffic-light (RAG) reporting", d: "Showing each measure as red, amber or green against set limits so problems stand out." }
      ],
      example: {
        scenario: "Ashby Foods reports any cost line whose actual differs from the flexed budget by more than 5%. Packaging: budget $50,000, actual $54,000. Power: budget $30,000, actual $31,200.",
        steps: [
          "Packaging variance = $54,000 - $50,000 = $4,000 adverse.",
          "As a percentage of budget = $4,000 / $50,000 = 8%: above 5%, so reported.",
          "Power variance = $31,200 - $30,000 = $1,200 adverse.",
          "As a percentage of budget = $1,200 / $30,000 = 4%: within 5%, so not reported in detail."
        ],
        answer: "Only packaging is an exception; the report explains it and recommends action."
      },
      traps: [
        { wrong: "Only adverse variances are exceptions.", right: "Large favourable ones need explaining too." },
        { wrong: "More detail makes a better report.", right: "Detail belongs in appendices; the main text gives what the reader needs." },
        { wrong: "A percentage variance is divided by the actual figure.", right: "Divide by the budget (the plan) the result is measured against." }
      ],
      check: {
        q: "Where in a report should detailed workings normally go?",
        options: ["In the introduction", "In an appendix", "In the recommendations"],
        answer: 1,
        why: "Appendices hold supporting detail so the main text stays clear for the reader."
      }
    }
  },
  questions: [
    // f4a: non-financial measures, short and long term
    {
      id: "f4a-01", o: "f4a", type: "mc", marks: 2, diff: 1,
      stem: "What is the main reason for using non-financial performance indicators alongside profit?",
      options: ["They can warn of changes before these show in profit", "They are always cheaper to collect than financial data", "They cannot be influenced by managers", "They are required by accounting standards"],
      answer: 0,
      wrong: { 1: "Some NFPIs are costly to gather, such as customer surveys; cost is not their purpose.", 2: "Managers can and do influence NFPIs, sometimes by chasing the measure.", 3: "No accounting standard requires NFPIs in internal reports." },
      why: "NFPIs such as complaints or late deliveries often move before sales and profit do, so they act as leading indicators and point to the causes of future results.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4a-02", o: "f4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are problems in using non-financial performance indicators?",
      options: ["Too many measures can overload managers", "They can only be measured once a year", "Some measures conflict, such as speed and quality", "They do not relate to the causes of results", "They cannot be expressed as percentages"],
      answer: [0, 2],
      wrong: { 1: "Many NFPIs can be measured daily, which is one of their strengths.", 3: "Relating to causes is a strength of NFPIs, not a problem.", 4: "Many NFPIs are percentages, such as the rate of late deliveries." },
      why: "Because NFPIs are easy to multiply, organisations may track too many, and some pull against each other: faster service may raise errors.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4a-03", o: "f4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about short-termism true or false?",
      rows: ["Postponing planned maintenance can raise this year's profit", "Judging managers on a single annual profit figure encourages it", "Share options that vest after five years tend to make it worse", "Cutting staff training never affects future performance"],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Deferring maintenance or training cuts this year's costs but harms future results. One annual figure rewards such cuts. Long-vesting share options tie rewards to long-term value, so they reduce short-termism.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4a-04", o: "f4a", type: "mc", marks: 2, diff: 1,
      stem: "When managers improve this period's reported results by actions that harm the organisation's future, this is known as ________.\nWhich word correctly completes this sentence?",
      options: ["goal congruence", "short-termism", "sub-optimisation", "budgetary slack"],
      answer: 1,
      wrong: { 0: "Goal congruence is managers' aims matching the organisation's: the opposite of the problem.", 2: "Sub-optimisation is one unit gaining at the expense of the whole organisation, not of the future.", 3: "Budgetary slack is padding a budget to make it easier to meet." },
      why: "Short-termism is favouring the current period's results, for example by cutting research or maintenance, at the expense of long-term performance.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4a-05", o: "f4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO actions by a divisional manager are most likely signs of short-termism?",
      options: ["Cutting the research budget in the last quarter to meet a profit target", "Replacing worn machines with ones that will lower costs over ten years", "Delaying a project with a positive NPV because it would lower this year's ROI", "Raising spending on staff training as volume grows", "Reviewing performance against a five-year plan"],
      answer: [0, 2],
      wrong: { 1: "Investing for lower costs over ten years takes the long view.", 3: "Training for growth supports future performance.", 4: "Reviewing against a five-year plan looks to the long term." },
      why: "Cutting research to hit a target and rejecting a project that adds value because of its first-year effect on ROI both trade long-term value for this year's figures.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4a-06", o: "f4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is LEAST likely to reduce short-termism among divisional managers?",
      options: ["Judging performance against several measures, including non-financial ones", "Paying a bonus based only on this year's return on investment", "Assessing results over a rolling three-year period", "Granting share options that can be used only after several years"],
      answer: 1,
      wrong: { 0: "A range of measures, including NFPIs, shows harm to the future that profit hides.", 2: "Judging over three years makes it costly to borrow from the future.", 3: "Delayed share options link reward to long-term value." },
      why: "A bonus tied to one year's ROI rewards whatever raises that figure now, such as cutting training or rejecting new investment, so it encourages short-termism.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4a-07", o: "f4a", type: "num", marks: 2, diff: 1,
      stem: "Penrose Software began the year with 2,400 subscribers. During the year 300 of them cancelled and 500 new subscribers joined. What was the customer retention rate for the year? Give your answer as a percentage to one decimal place.",
      answer: { value: 87.5, dp: 1, unit: "%" },
      steps: [
        "Subscribers kept = 2,400 - 300 = 2,100.",
        "Retention rate = 2,100 / 2,400 = 0.875 = 87.5%.",
        "The 500 new subscribers are left out: retention measures customers held at the start."
      ],
      why: "Retention compares the customers kept with those at the start of the period. New customers measure acquisition, a different indicator.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4a-08", o: "f4a", type: "mc", marks: 2, diff: 2,
      stem: "Hollin Couriers made 25,000 deliveries last month. 1,000 were late and 250 others arrived damaged; no delivery was both late and damaged. What percentage of deliveries were on time and undamaged?",
      options: ["96.0%", "99.0%", "95.0%", "5.0%"],
      answer: 2,
      wrong: { 0: "96.0% deducts only the late deliveries and forgets the damaged ones.", 1: "99.0% deducts only the damaged deliveries and forgets the late ones.", 3: "5.0% is the failure rate, the deliveries that were late or damaged." },
      why: "Good deliveries = 25,000 - 1,000 - 250 = 23,750; 23,750 / 25,000 = 95.0%.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4a-09", o: "f4a", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements:\n1. Financial measures mostly report the results of decisions already taken.\n2. Many non-financial measures can be reported daily, close to where the work is done.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: counts of defects or late orders can be read daily.", 1: "Statement 1 is also true: profit reports what has already happened.", 3: "Both statements are true." },
      why: "Profit is a lagging measure of past decisions; NFPIs such as defects or waiting times can be measured quickly at the point of work, which helps prompt action.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4a-10", o: "f4a", type: "match", marks: 2, diff: 1,
      stem: "Is each measure financial or non-financial?",
      rows: ["Number of customer complaints per 1,000 orders", "Gross profit margin", "Average time to answer a phone call", "Cost per unit produced"],
      cols: ["Financial", "Non-financial"],
      answer: [1, 0, 1, 0],
      why: "Complaints and answering time are counted in numbers and seconds. Gross margin and cost per unit are measured in money.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4a-11", o: "f4a", type: "mc", marks: 2, diff: 2,
      stem: "Petra manages a division and is paid a bonus on its profit for the year. A machine that keeps breaking down could be replaced with one that has a positive NPV, but the first-year depreciation would cut this year's profit. Petra keeps the old machine. What does this best illustrate?",
      options: ["Goal congruence achieved by a profit bonus", "Sound use of the controllability principle", "Short-termism caused by her measure", "A failure of the non-financial measures in use"],
      answer: 2,
      wrong: { 0: "Her choice harms the company, so her goals and the company's are not aligned.", 1: "The machine is within her control; the issue is that the measure rewards the wrong choice.", 3: "She is measured on profit, not on NFPIs; adding NFPIs such as breakdowns might help." },
      why: "A one-year profit measure makes her reject an investment that adds value. That is short-termism, and the measurement system causes it.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4a-12", o: "f4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are reasons why financial measures alone are not enough to manage performance?",
      options: ["They can be improved by cutting spending that protects the future", "They cannot be checked by auditors", "They show outcomes but not their causes", "They are always produced more than a year late", "They cannot be compared with a budget"],
      answer: [0, 2],
      wrong: { 1: "Financial figures are among the most checked information there is.", 3: "They are often monthly; late, but not by a year.", 4: "Comparing with budget is the core of budgetary control." },
      why: "Profit can be flattered by cuts that harm the future, and it reports what happened without showing why. NFPIs fill both gaps.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4a-13", o: "f4a", type: "mc", marks: 2, diff: 2,
      stem: "Which measure gives a software company the earliest warning that its subscription income may fall next year?",
      options: ["Depreciation charged on its servers", "This year's gross profit margin", "Revenue growth reported for last year", "Falling customer satisfaction"],
      answer: 3,
      wrong: { 0: "Depreciation reflects past spending on assets and says nothing about demand.", 1: "This year's margin reports results already earned.", 2: "Last year's growth is even older news." },
      why: "Dissatisfied customers cancel later, so satisfaction is a leading indicator: it moves before the income does.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4a-14", o: "f4a", type: "num", marks: 2, diff: 2,
      stem: "Graydon Care employed 180 staff at the start of the year and 220 at the end. 30 staff left during the year. What was staff turnover for the year, based on average staff? Give your answer as a percentage to one decimal place.",
      answer: { value: 15.0, dp: 1, unit: "%" },
      steps: [
        "Average staff = (180 + 220) / 2 = 200.",
        "Staff turnover = 30 / 200 = 0.15 = 15.0%.",
        "Dividing by the opening 180 would give 16.7%, which is not based on average staff."
      ],
      why: "Staff turnover is leavers as a percentage of the average workforce, which allows for growth during the year.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4a-15", o: "f4a", type: "mc", marks: 2, diff: 1,
      stem: "Which statement about short-term and long-term performance is correct?",
      options: ["Cutting discretionary spending can raise profit now but lower it later", "A rise in this year's profit always means the long-term position has improved", "Long-term performance can be judged from one year's results", "Investment that lowers this year's profit should always be rejected"],
      answer: 0,
      wrong: { 1: "Profit can rise because of cuts that weaken the future.", 2: "Long-term performance needs results and measures over several periods.", 3: "Many investments cut profit at first and add value later; NPV, not first-year profit, decides." },
      why: "Spending on training, maintenance or research is discretionary: cutting it lifts current profit but erodes what earns future profit.",
      rev: ['solve', 'fact']
    },

    // f4b: services, not-for-profit and public sector
    {
      id: "f4b-01", o: "f4b", type: "match", marks: 2, diff: 1,
      stem: "Match each description to the characteristic of services it shows.",
      rows: ["A haircut cannot be inspected before it is given", "An empty seat on today's train cannot be sold tomorrow", "Two guides give the same tour in very different ways", "A dentist treats the patient as the service is provided"],
      cols: ["Intangibility", "Perishability", "Heterogeneity", "Simultaneity"],
      answer: [0, 1, 2, 3],
      why: "Nothing physical to inspect is intangibility; unused capacity lost is perishability; quality varying between deliveries is heterogeneity; production and use at the same time is simultaneity.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4b-02", o: "f4b", type: "mc", marks: 2, diff: 1,
      stem: "A hotel room left empty tonight cannot be stored and sold tomorrow. This characteristic of services is called ________.\nWhich word correctly completes this sentence?",
      options: ["intangibility", "heterogeneity", "simultaneity", "perishability"],
      answer: 3,
      wrong: { 0: "Intangibility means there is nothing physical to see or touch.", 1: "Heterogeneity means quality varies from one delivery to the next.", 2: "Simultaneity means the service is produced and consumed at the same time." },
      why: "Perishability means service capacity cannot be stored: tonight's unsold room is lost for good, which is why occupancy is a key measure.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4b-03", o: "f4b", type: "mc", marks: 2, diff: 1,
      stem: "According to Fitzgerald and Moon, which building block is concerned with ownership, achievability and equity?",
      options: ["Dimensions", "Standards", "Rewards", "Results"],
      answer: 1,
      wrong: { 0: "Dimensions are the areas measured, such as quality and flexibility.", 2: "Rewards are concerned with clarity, motivation and controllability.", 3: "Results is a group of dimensions, not a building block." },
      why: "Standards are the targets set. They work when managers own them, see them as achievable and find them fair (equity) across units.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4b-04", o: "f4b", type: "match", marks: 2, diff: 2,
      stem: "Rowan Accountancy uses the Fitzgerald and Moon dimensions. Match each measure to its dimension.",
      rows: ["Share of local small-business clients won", "Number of new advisory services launched", "Percentage of clients who complain", "Chargeable hours as a percentage of hours worked"],
      cols: ["Competitiveness", "Innovation", "Quality of service", "Resource utilisation"],
      answer: [0, 1, 2, 3],
      why: "Market share measures competitiveness; new services measure innovation; complaints measure quality of service; chargeable hours show how fully staff time is used (resource utilisation).",
      rev: ['solve', 'fact']
    },
    {
      id: "f4b-05", o: "f4b", type: "mr", marks: 2, diff: 2,
      stem: "In Fitzgerald and Moon's framework, which TWO dimensions measure the results of performance rather than its determinants?",
      options: ["Competitiveness", "Flexibility", "Financial performance", "Innovation", "Quality of service"],
      answer: [0, 2],
      wrong: { 1: "Flexibility is a determinant that drives results.", 3: "Innovation is a determinant that drives results.", 4: "Quality of service is a determinant that drives results." },
      why: "Competitiveness and financial performance show the results achieved; quality, flexibility, resource utilisation and innovation determine them.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4b-06", o: "f4b", type: "mc", marks: 2, diff: 2,
      stem: "In Fitzgerald and Moon's building blocks, which of the following is NOT a principle for designing rewards?",
      options: ["Clarity", "Motivation", "Achievability", "Controllability"],
      answer: 2,
      wrong: { 0: "Clarity is a reward principle: managers must understand how rewards are earned.", 1: "Motivation is a reward principle: rewards must make managers want to reach the standards.", 3: "Controllability is a reward principle: managers are rewarded only on what they control." },
      why: "Achievability belongs to standards (with ownership and equity). Rewards need clarity, motivation and controllability.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4b-07", o: "f4b", type: "mc", marks: 2, diff: 1,
      stem: "In the value for money framework, what does effectiveness measure?",
      options: ["How cheaply inputs are bought", "How far objectives are achieved", "How much output is produced from the inputs", "How much of the year's budget is left unspent at the end"],
      answer: 1,
      wrong: { 0: "Buying inputs cheaply at the right quality is economy.", 2: "Output per unit of input is efficiency.", 3: "Underspending is not a value for money measure; it may even mean objectives were missed." },
      why: "Effectiveness compares what was achieved with what was intended, such as patients recovered or pupils passing exams.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4b-08", o: "f4b", type: "match", marks: 2, diff: 2,
      stem: "Carrowby Council runs a refuse collection service. Match each measure to the part of value for money it best measures.",
      rows: ["Price paid per litre of fuel against budget", "Bins emptied per crew hour", "Percentage of household waste recycled against the council's target", "Tonnes of waste collected per vehicle per day"],
      cols: ["Economy", "Efficiency", "Effectiveness"],
      answer: [0, 1, 2, 1],
      why: "The fuel price is the cost of an input (economy). Bins per crew hour and tonnes per vehicle per day measure output per unit of input (efficiency). Meeting the recycling target shows an objective achieved (effectiveness).",
      rev: ['solve', 'fact']
    },
    {
      id: "f4b-09", o: "f4b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following make it hard to measure the performance of a public hospital?",
      options: ["It has several objectives that may conflict", "It incurs no costs that can be measured", "Its outputs, such as better health, are hard to quantify", "It has no stakeholders outside government", "Its activities cannot be counted"],
      answer: [0, 2],
      wrong: { 1: "Hospital costs are measured in detail; it is the outputs that are hard to value.", 3: "Patients, staff, taxpayers and regulators are all stakeholders.", 4: "Activities such as operations and bed-days are counted; the difficulty is valuing outcomes." },
      why: "Hospitals pursue several aims (waiting times, quality of care, cost) that pull against each other, and outcomes such as health are hard to measure, so no single figure like profit sums them up.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4b-10", o: "f4b", type: "num", marks: 2, diff: 1,
      stem: "Ellery Community Clinic's costs for the year were $1,260,000 and it handled 8,400 patient visits. What was the cost per patient visit? Give your answer to the nearest $.",
      answer: { value: 150, dp: 0, unit: "$" },
      steps: [
        "Cost per visit = total cost / visits.",
        "$1,260,000 / 8,400 = $150."
      ],
      why: "Cost per unit of service is an efficiency measure in the value for money framework: it relates inputs (cost) to outputs (visits).",
      rev: ['solve', 'fact']
    },
    {
      id: "f4b-11", o: "f4b", type: "mc", marks: 2, diff: 2,
      stem: "Halden School Meals budgeted to spend $240,000 on ingredients for 160,000 meals. It actually spent $252,000 and served 180,000 meals. What was the actual ingredient cost per meal served?",
      options: ["$1.58", "$1.33", "$1.40", "$1.50"],
      answer: 2,
      wrong: { 0: "$1.58 divides the actual spending by the budgeted 160,000 meals.", 1: "$1.33 divides the budgeted spending by the actual meals served.", 3: "$1.50 is the budgeted cost per meal, $240,000 / 160,000." },
      why: "Actual cost per meal = $252,000 / 180,000 = $1.40, lower than the budgeted $1.50, so efficiency improved even though total spending rose.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4b-12", o: "f4b", type: "mc", marks: 2, diff: 2,
      stem: "Hope Kitchen, a charity, cut its cost per meal by 20% by switching to cheaper, less filling ingredients. Since then, fewer of the homeless people it aims to help have come to its centre. Which part of value for money has most likely worsened?",
      options: ["Economy", "Efficiency", "Equity", "Effectiveness"],
      answer: 3,
      wrong: { 0: "Inputs are now bought more cheaply, so economy has improved.", 1: "Cost per meal has fallen, so efficiency on that measure has improved.", 2: "Equity is a standards principle in Fitzgerald and Moon, not one of the 3Es." },
      why: "The charity's objective is to feed homeless people. Fewer coming means the objective is less well achieved: effectiveness has fallen despite better economy.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4b-13", o: "f4b", type: "num", marks: 2, diff: 1,
      stem: "The Selby Arms hotel has 120 rooms and was open every night in a 30-night month. It sold 2,790 room-nights in the month. What was its room occupancy rate? Give your answer as a percentage to one decimal place.",
      answer: { value: 77.5, dp: 1, unit: "%" },
      steps: [
        "Room-nights available = 120 x 30 = 3,600.",
        "Occupancy = 2,790 / 3,600 = 0.775 = 77.5%."
      ],
      why: "Occupancy measures resource utilisation: capacity used as a percentage of capacity available. It matters in services because unsold capacity perishes.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4b-14", o: "f4b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. Public sector bodies often have no profit figure, so value for money is used to judge them.\n2. Effectiveness can be judged without knowing the organisation's objectives.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: effectiveness compares results with objectives, so objectives must be known.", 2: "Statement 2 is false, so both cannot be correct.", 3: "Statement 1 is true." },
      why: "Without profit, public bodies are judged on economy, efficiency and effectiveness. Effectiveness is measured against objectives, so it cannot be judged without them.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4b-15", o: "f4b", type: "mc", marks: 2, diff: 3,
      stem: "Kenwick Call Centre wants a measure for the flexibility dimension in Fitzgerald and Moon's framework. Which measure is most suitable?",
      options: ["Market share of outsourced call handling", "Cost per call handled", "Share of calls answered on surge days", "Number of new services launched in the year"],
      answer: 2,
      wrong: { 0: "Market share measures competitiveness.", 1: "Cost per call measures financial performance or resource use.", 3: "New services launched measures innovation." },
      why: "Flexibility covers how well a service copes with changes in demand, delivery speed and customer requests, so performance on surge days measures it.",
      rev: ['solve', 'fact']
    },

    // f4c: assessing managers
    {
      id: "f4c-01", o: "f4c", type: "mc", marks: 2, diff: 1,
      stem: "The principle that managers should be held responsible only for the items they can control or significantly influence is known as the ________ principle.\nWhich word correctly completes this sentence?",
      options: ["materiality", "controllability", "responsibility", "exception"],
      answer: 1,
      wrong: { 0: "Materiality concerns whether an item is large enough to matter.", 2: "Responsibility accounting is the system; the principle it rests on is controllability.", 3: "The exception principle concerns reporting only significant differences." },
      why: "The controllability principle says managers should be judged only on what they can control, so that the assessment is fair and motivating.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-02", o: "f4c", type: "match", marks: 2, diff: 2,
      stem: "Should each item be included when calculating the controllable profit used to judge a divisional manager?",
      rows: ["Overtime approved by the divisional manager", "Head office costs apportioned by headcount", "Local marketing chosen by the divisional manager", "Rent on a lease signed by head office"],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Overtime and local marketing are the manager's decisions. Apportioned head office costs and rent on a lease head office signed are set by others, so they do not judge the manager.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-03", o: "f4c", type: "num", marks: 2, diff: 2,
      stem: "The results of Quarry Lane division are shown below. What is the controllable profit used to judge the divisional manager? Give your answer to the nearest $.",
      table: { caption: "Quarry Lane division: year", head: ["Item", "$"], rows: [["Sales", "900,000"], ["Variable costs", "520,000"], ["Fixed costs controlled by the divisional manager", "140,000"], ["Fixed costs traceable to the division, controlled by head office", "90,000"], ["Head office costs apportioned", "60,000"]] },
      answer: { value: 240000, dp: 0, unit: "$" },
      steps: [
        "Contribution = $900,000 - $520,000 = $380,000.",
        "Controllable profit = $380,000 - $140,000 = $240,000.",
        "Traceable costs controlled by head office and apportioned costs are left out."
      ],
      why: "Controllable profit deducts only the costs the manager controls, so it measures the manager rather than the division as a whole.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-04", o: "f4c", type: "mc", marks: 2, diff: 2,
      stem: "Senna Tools wants to judge the performance of its Ridge division as an investment, not of its manager. Using the figures below, which profit should it use?",
      table: { caption: "Ridge division: year", head: ["Item", "$"], rows: [["Sales", "1,200,000"], ["Variable costs", "700,000"], ["Fixed costs controlled by the divisional manager", "180,000"], ["Fixed costs traceable to the division, controlled by head office", "120,000"], ["Head office costs apportioned", "80,000"]] },
      options: ["$320,000", "$120,000", "$500,000", "$200,000"],
      answer: 3,
      wrong: { 0: "$320,000 is controllable profit, which judges the manager, not the division.", 1: "$120,000 also deducts apportioned head office costs, which the division does not cause.", 2: "$500,000 is contribution, before any fixed costs." },
      why: "Divisional profit = $1,200,000 - $700,000 - $180,000 - $120,000 = $200,000. It deducts all costs traceable to the division, whoever controls them, but not apportioned head office costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-05", o: "f4c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are practical problems in assessing the performance of divisional managers?",
      options: ["Many costs are only partly controllable by the manager", "Divisions share services and trade with each other", "Divisional managers never have any costs they control", "Profit cannot be calculated for a division", "Budgets cannot be flexed for a division"],
      answer: [0, 1],
      wrong: { 2: "Managers do control some costs; the problem is separating those from the rest.", 3: "Divisional profit is regularly calculated.", 4: "Divisional budgets can and should be flexed to actual activity." },
      why: "Separating controllable from uncontrollable items is rarely clean, and when divisions depend on each other one division's result is affected by another's decisions or by transfer prices.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-06", o: "f4c", type: "mc", marks: 2, diff: 1,
      stem: "Why should the performance of a division be assessed separately from the performance of its manager?",
      options: ["Head office costs must be included in the manager's assessment", "Managers should be judged only on non-financial measures", "A division may suffer from factors its manager cannot control", "Divisional results are never reported to the board of directors"],
      answer: 2,
      wrong: { 0: "Apportioned head office costs are left out of the manager's assessment.", 1: "Managers are judged on financial and non-financial measures they control.", 3: "Divisional results are reported to the board to guide investment." },
      why: "A weak market or old assets may make a division unprofitable while the manager does a good job, so the division and the manager answer different questions.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-07", o: "f4c", type: "mc", marks: 2, diff: 2,
      stem: "Olu took over a division that lost $400,000 last year and has cut the loss to $150,000 this year, ahead of the target agreed with him. In the group's ranking by profit, his division comes last. How should Olu's performance be judged?",
      options: ["Against the targets agreed for the items he controls", "By the division's position in the profit ranking", "By the division's loss, compared with the group average", "By the group's total profit for the year"],
      answer: 0,
      wrong: { 1: "The ranking reflects the division's starting point, which Olu did not choose.", 2: "The loss judges the division, not the manager who reduced it.", 3: "Group profit depends mostly on other managers." },
      why: "Under the controllability principle Olu is judged on what he can influence, against agreed targets. He has beaten his target, even though the division is still the weakest.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-08", o: "f4c", type: "mc", marks: 2, diff: 2,
      stem: "A division earns an ROI of 24%. Its manager is offered a project with an ROI of 18%. The company's cost of capital is 12%. If the manager is judged on divisional ROI, what is the manager most likely to do, and is it in the company's interest?",
      options: ["Accept it, which is in the company's interest", "Reject it, which is in the company's interest", "Accept it, which is against the company's interest", "Reject it, which is against the company's interest"],
      answer: 3,
      wrong: { 0: "Accepting would cut the division's ROI below 24%, so a manager judged on ROI is unlikely to accept.", 1: "Rejecting is against the company's interest, as 18% beats the 12% cost of capital.", 2: "The manager is unlikely to accept, and accepting would benefit the company." },
      why: "The project would pull divisional ROI down from 24%, so the manager rejects it, but at 18% it earns more than the 12% cost of capital and would add value: a lack of goal congruence.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-09", o: "f4c", type: "num", marks: 2, diff: 2,
      stem: "Marla's division has a controllable profit of $240,000 and controllable investment of $1,500,000. The company's cost of capital is 11%. What is the division's residual income based on controllable figures? Give your answer to the nearest $.",
      answer: { value: 75000, dp: 0, unit: "$" },
      steps: [
        "Imputed interest = 11% x $1,500,000 = $165,000.",
        "Residual income = $240,000 - $165,000 = $75,000."
      ],
      why: "Residual income deducts a charge for the capital used from controllable profit. Using controllable figures makes it a measure of the manager.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-10", o: "f4c", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements:\n1. Head office costs apportioned to a division should be left out when judging its manager.\n2. A manager should never be judged against a budget, because budgets are set by others.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: comparing with a (flexed) budget is a normal way to judge managers, ideally one they helped set.", 2: "Statement 2 is false, so both cannot be correct.", 3: "Statement 1 is true." },
      why: "Apportioned costs are outside the manager's control, so they are excluded. Budgets, especially ones managers take part in setting, are the usual basis for judging them.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-11", o: "f4c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about assessing managers true or false?",
      rows: ["ROI based on net book value tends to rise as a division's assets get older", "A flexed budget allows for the actual level of activity when judging a manager", "A manager is responsible for every cost charged to the division", "Using several measures reduces the risk of managers chasing one figure"],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Net book value falls as assets age, so ROI rises without any improvement. Flexing removes the effect of volume. Charged costs include items the manager cannot control. Several measures make it harder to hit one target at the expense of others.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-12", o: "f4c", type: "mc", marks: 2, diff: 2,
      stem: "Bryn's bonus depends only on his branch's profit for the year. Which behaviour is this most likely to encourage?",
      options: ["Spending more on staff training this year", "Delaying routine maintenance until next year", "Accepting all projects with a positive NPV", "Reporting cost overruns as soon as they arise"],
      answer: 1,
      wrong: { 0: "Extra training cuts this year's profit, so a profit bonus discourages it.", 2: "Positive NPV projects may lower this year's profit, so he may reject some.", 3: "The bonus gives no reason to report problems early." },
      why: "With one annual profit measure, delaying maintenance raises this year's profit and bonus while storing up costs and breakdowns for later: short-termism.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-13", o: "f4c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO changes would make the assessment of divisional managers fairer?",
      options: ["Comparing actual results with a budget flexed to actual activity", "Including all apportioned head office costs in the manager's profit", "Separating items the manager controls from those set by head office", "Judging managers on group profit rather than divisional results", "Using last year's actual results as this year's only target"],
      answer: [0, 2],
      wrong: { 1: "Apportioned costs are outside the manager's control and make the assessment less fair.", 3: "Group profit depends on many other managers.", 4: "Last year's results may contain past inefficiencies and ignore changed conditions." },
      why: "A flexed budget removes the effect of volume changes, and separating controllable items applies the controllability principle.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-14", o: "f4c", type: "mc", marks: 2, diff: 3,
      stem: "Division P and Division Q earn the same profit on similar sales. P's assets were bought ten years ago and are largely written down; Q's were bought last year. Both are judged on ROI based on net book value. Which is most likely?",
      options: ["Both report the same ROI", "Q reports the higher ROI", "Neither ROI is affected by the age of assets", "P reports the higher ROI"],
      answer: 3,
      wrong: { 0: "Equal profit over unequal net book values gives unequal ROIs.", 1: "Q's newer assets have a higher net book value, which lowers its ROI.", 2: "Net book value depends directly on the age of assets." },
      why: "P's older assets have a lower net book value, so the same profit gives P a higher ROI, though its manager may be no better. This also discourages replacing old assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-15", o: "f4c", type: "mc", marks: 2, diff: 1,
      stem: "Which cost is LEAST controllable by the manager of a sales branch?",
      options: ["Commission paid to the branch's sales staff", "The branch's local advertising", "A share of the national brand campaign", "Overtime worked by the branch's staff"],
      answer: 2,
      wrong: { 0: "Commission follows the sales the branch makes, which the manager influences.", 1: "Local advertising is the branch manager's own choice.", 3: "The branch manager approves overtime." },
      why: "The national campaign is decided centrally and shared out to branches, so the branch manager cannot control it.",
      rev: ['solve', 'fact']
    },

    // f4d: benchmarking
    {
      id: "f4d-01", o: "f4d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes benchmarking?",
      options: ["Setting standard costs from engineering studies", "Learning better methods by comparing with others", "Comparing actual results with the budget each month", "Ranking divisions by their return on investment"],
      answer: 1,
      wrong: { 0: "Engineering studies set standards from within; benchmarking looks to others.", 2: "Comparing with budget is budgetary control.", 3: "Ranking by ROI compares outcomes but does not seek better methods." },
      why: "Benchmarking compares an organisation's measures and processes with those of the best performers, inside or outside it, to learn how to close the gap.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4d-02", o: "f4d", type: "match", marks: 2, diff: 2,
      stem: "Match each comparison to the type of benchmarking it is.",
      rows: ["A supermarket chain compares checkout times across its 40 stores", "A bus company compares fares and punctuality with a rival bus company", "A hospital studies how an airline turns aircraft round quickly", "A bank compares its long-term digital strategy with a non-competing retailer's"],
      cols: ["Internal", "Competitive", "Functional", "Strategic"],
      answer: [0, 1, 2, 3],
      why: "Stores within one chain is internal; a direct rival is competitive; a process leader in another industry is functional; comparing long-term strategic choices is strategic.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4d-03", o: "f4d", type: "mc", marks: 2, diff: 1,
      stem: "A car parts maker compares its despatch process with that of an online bookseller known for fast, accurate despatch. This is ________ benchmarking.\nWhich word correctly completes this sentence?",
      options: ["functional", "internal", "competitive", "strategic"],
      answer: 0,
      wrong: { 1: "Internal benchmarking compares units within the same organisation.", 2: "Competitive benchmarking compares with direct rivals; a bookseller is not one.", 3: "Strategic benchmarking compares long-term strategy, not one process." },
      why: "Comparing one process with a leader at that process in another industry is functional benchmarking.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4d-04", o: "f4d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are benefits of benchmarking?",
      options: ["It sets targets based on what others actually achieve", "It guarantees an advantage over competitors", "It can help overcome staff resistance to change", "It removes the need for budgets", "It costs nothing to carry out"],
      answer: [0, 2],
      wrong: { 1: "Matching the best closes a gap; it does not guarantee an advantage.", 3: "Benchmarks inform targets but do not replace budgeting.", 4: "Collecting and analysing data takes time and money." },
      why: "Benchmarks give realistic, evidence-based targets, and showing staff that others already do better makes the case for change hard to dismiss.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4d-05", o: "f4d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are drawbacks of benchmarking?",
      options: ["Data from other organisations may not be comparable", "It cannot be used in the public sector", "It may encourage copying rather than innovating", "It only ever looks at financial measures", "It can only compare units within one organisation"],
      answer: [0, 2],
      wrong: { 1: "Benchmarking is widely used in the public sector, for example across councils or hospitals.", 3: "Many benchmarks are non-financial, such as waiting times or error rates.", 4: "That is only internal benchmarking; other types look outside." },
      why: "Differences in definitions and circumstances can make comparisons misleading, and aiming to match others can crowd out new ideas.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4d-06", o: "f4d", type: "mc", marks: 2, diff: 1,
      stem: "Which stage normally comes first in a benchmarking exercise?",
      options: ["Collecting data from benchmark partners", "Analysing the performance gaps", "Deciding what to benchmark and why", "Implementing the changes found"],
      answer: 2,
      wrong: { 0: "Data can only be collected once the area, measures and partners are chosen.", 1: "Gaps are analysed after data is collected.", 3: "Changes come after the gaps and their causes are understood." },
      why: "Benchmarking starts by choosing the area to improve and the purpose, which then decides the measures, the partners and the data needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4d-07", o: "f4d", type: "num", marks: 2, diff: 2,
      stem: "Tarrant Ltd's accounts department costs $1,080,000 a year and processes 240,000 supplier invoices. A benchmarking partner processes invoices at $3.20 each. If Tarrant matched the benchmark at the same volume, what would its annual saving be? Give your answer to the nearest $.",
      answer: { value: 312000, dp: 0, unit: "$" },
      steps: [
        "Tarrant's cost per invoice = $1,080,000 / 240,000 = $4.50.",
        "Gap per invoice = $4.50 - $3.20 = $1.30.",
        "Annual saving = 240,000 x $1.30 = $312,000."
      ],
      why: "Benchmarking turns a gap in a unit measure into a target: the gap per invoice times the volume shows what closing it is worth.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4d-08", o: "f4d", type: "mc", marks: 2, diff: 2,
      stem: "Kestrel Retail's cost per online order is $18.40. The industry benchmark is $16.00. By what percentage does Kestrel's cost exceed the benchmark?",
      options: ["13.0%", "87.0%", "115.0%", "15.0%"],
      answer: 3,
      wrong: { 0: "13.0% divides the $2.40 gap by Kestrel's own $18.40 rather than by the benchmark.", 1: "87.0% is the benchmark as a percentage of Kestrel's cost, $16.00 / $18.40.", 2: "115.0% is Kestrel's cost as a percentage of the benchmark, not the excess." },
      why: "Gap = $18.40 - $16.00 = $2.40; as a percentage of the benchmark, $2.40 / $16.00 = 15.0%.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4d-09", o: "f4d", type: "mc", marks: 2, diff: 2,
      stem: "For which type of benchmarking is it usually hardest to obtain detailed data from the partner?",
      options: ["Internal", "Functional", "Competitive", "Strategic with a non-competing firm"],
      answer: 2,
      wrong: { 0: "Internal data is held within the organisation, so it is the easiest to obtain.", 1: "A process leader in another industry has little to lose by sharing.", 3: "A non-competing firm has less reason to guard its information." },
      why: "Direct rivals guard information that could help a competitor, so competitive benchmarking often relies on published or third-party figures.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4d-10", o: "f4d", type: "mc", marks: 2, diff: 2,
      stem: "Felix is finance manager of a group of five dental practices. He compares appointment waiting times across the five practices and sets every practice the best practice's time as its target. What is the main limitation of this approach?",
      options: ["The data will not be comparable between practices", "Better practice elsewhere may be missed", "It breaches the controllability principle", "It cannot be used for non-financial measures"],
      answer: 1,
      wrong: { 0: "Practices in one group usually record data the same way, which is a strength of internal benchmarking.", 2: "Waiting times are largely within each practice's control.", 3: "Waiting time is itself a non-financial measure." },
      why: "This is internal benchmarking. The best of five practices may still be well behind best practice elsewhere, so the target may be too modest.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4d-11", o: "f4d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about benchmarking true or false?",
      rows: ["Functional benchmarking partners are usually in a different industry", "Benchmarking is widely used to compare public sector bodies such as councils", "Matching the benchmark guarantees a competitive advantage", "Benchmarking ends once the gaps have been measured"],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Functional partners lead at a process, often in other industries. Public bodies are routinely compared with one another. Matching others closes a gap but brings no edge. After measuring gaps, changes are planned, made and monitored.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4d-12", o: "f4d", type: "mc", marks: 2, diff: 1,
      stem: "A regional health authority compares patient waiting times across the five hospitals it runs. Which type of benchmarking is this?",
      options: ["Competitive", "Internal", "Functional", "Strategic"],
      answer: 1,
      wrong: { 0: "The hospitals are run by the same authority, not rivals.", 2: "Functional benchmarking compares a process with a leader in another field.", 3: "Strategic benchmarking compares long-term strategies, not waiting times." },
      why: "All five hospitals belong to the same organisation, so comparing them is internal benchmarking.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4d-13", o: "f4d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. Benchmarking can help overcome resistance to change by showing what others already achieve.\n2. Benchmarking ensures that an organisation becomes better than its competitors.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: benchmarking helps close gaps but does not ensure superiority.", 2: "Statement 2 is false, so both cannot be correct.", 3: "Statement 1 is true." },
      why: "Evidence that others do better persuades staff that change is possible; but matching others only brings an organisation level with the best.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4d-14", o: "f4d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO conditions help a benchmarking exercise succeed?",
      options: ["Measures defined in the same way as the partner's", "Keeping the results from the staff whose work is compared", "Support from senior management for the changes found", "Choosing partners whose results are worse than its own", "Benchmarking every activity at once"],
      answer: [0, 2],
      wrong: { 1: "Staff need to see the results to accept and make the changes.", 3: "Comparing with weaker performers teaches little.", 4: "Trying to benchmark everything at once spreads effort too thinly; start with key areas." },
      why: "Like-for-like definitions make the comparison valid, and senior support ensures the changes indicated are actually made.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4d-15", o: "f4d", type: "num", marks: 2, diff: 2,
      stem: "Halberd Insurance's call centre takes an average of 90 seconds to answer a call. The benchmark is 54 seconds. By what percentage must Halberd reduce its average answering time to match the benchmark? Give your answer as a percentage to the nearest whole number.",
      answer: { value: 40, dp: 0, unit: "%" },
      steps: [
        "Reduction needed = 90 - 54 = 36 seconds.",
        "As a percentage of Halberd's current time = 36 / 90 = 0.40 = 40%."
      ],
      why: "A required reduction is measured from where the organisation is now, so the gap is divided by its current 90 seconds.",
      rev: ['solve', 'fact']
    },

    // f4e: reporting
    {
      id: "f4e-01", o: "f4e", type: "mc", marks: 2, diff: 1,
      stem: "In a formal management report, which section sets out what the report was asked to cover and for whom?",
      options: ["The conclusions", "The appendices", "The recommendations", "The introduction"],
      answer: 3,
      wrong: { 0: "Conclusions state what the findings mean, near the end.", 1: "Appendices hold detailed workings at the back.", 2: "Recommendations set out the actions to take." },
      why: "The introduction states the terms of reference: who asked for the report, its purpose and its scope, so the reader knows what follows.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4e-02", o: "f4e", type: "match", marks: 2, diff: 1,
      stem: "Lina is writing a report on a factory's results for the quarter. Match each item to the section of the report where it belongs.",
      rows: ["Full calculations of each variance", "The scope agreed with the production director", "Analysis of why material costs rose", "The actions the factory manager should take"],
      cols: ["Introduction", "Main body", "Recommendations", "Appendix"],
      answer: [3, 0, 1, 2],
      why: "Detailed workings go in an appendix; the agreed scope in the introduction; analysis of the findings in the main body; and the actions to take in the recommendations.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4e-03", o: "f4e", type: "mc", marks: 2, diff: 1,
      stem: "Reporting in detail only those results that differ significantly from plan is known as ________ reporting.\nWhich word correctly completes this sentence?",
      options: ["variance", "exception", "responsibility", "segment"],
      answer: 1,
      wrong: { 0: "A variance report may list every variance; reporting only the significant ones is exception reporting.", 2: "Responsibility reporting arranges results by manager, whatever their size.", 3: "Segment reporting shows results by part of the business." },
      why: "Exception reporting draws managers' attention to the significant differences, so their time goes where action is needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4e-04", o: "f4e", type: "mc", marks: 2, diff: 2,
      stem: "Thorne Ltd reports in detail any cost line whose actual cost differs from budget by more than 5% of budget. Which cost lines should be reported?",
      table: { caption: "Thorne Ltd: quarter", head: ["Cost line", "Budget $", "Actual $"], rows: [["Materials", "200,000", "212,000"], ["Labour", "150,000", "154,500"], ["Power", "40,000", "37,000"], ["Maintenance", "60,000", "62,400"]] },
      options: ["Materials only", "Materials and power", "Materials and maintenance", "All four lines"],
      answer: 1,
      wrong: { 0: "Power is 7.5% below budget; favourable variances beyond the limit are also exceptions.", 2: "Maintenance is 4% over budget, within the 5% limit.", 3: "Labour (3%) and maintenance (4%) are within the limit." },
      why: "Materials 12,000 / 200,000 = 6% adverse; labour 3% adverse; power 3,000 / 40,000 = 7.5% favourable; maintenance 4% adverse. Materials and power exceed 5%.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4e-05", o: "f4e", type: "num", marks: 2, diff: 1,
      stem: "A department's budgeted cost for the month was $84,000 and its actual cost was $92,400. What is the size of the variance as a percentage of budget? Give your answer to one decimal place.",
      answer: { value: 10.0, dp: 1, unit: "%" },
      steps: [
        "Variance = $92,400 - $84,000 = $8,400.",
        "As a percentage of budget = $8,400 / $84,000 = 0.10 = 10.0%.",
        "Dividing by the actual $92,400 would give 9.1%, which is not a percentage of budget."
      ],
      why: "A percentage variance is measured against the budget, the plan the result is compared with.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4e-06", o: "f4e", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO are qualities of good management information?",
      options: ["Relevant to the decisions of the person receiving it", "As detailed as possible on every item", "Available in time for action to be taken", "Identical for every manager in the organisation", "Free of any estimates"],
      answer: [0, 2],
      wrong: { 1: "Too much detail hides what matters; detail belongs in appendices.", 3: "Information should be aimed at each user's needs and responsibilities.", 4: "Timely information often relies on reasonable estimates." },
      why: "Information is useful when it bears on the user's decisions and reaches them while action is still possible.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4e-07", o: "f4e", type: "mc", marks: 2, diff: 2,
      stem: "A finance manager is writing a long report for a board with little time and little accounting training. What should come near the front of the report?",
      options: ["Full variance workings", "A summary of the main points", "A glossary of every accounting term used", "A month-by-month table of all costs"],
      answer: 1,
      wrong: { 0: "Workings belong in an appendix.", 2: "Terms are best explained where used; a long glossary first delays the message.", 3: "A full cost table is detail for an appendix." },
      why: "An executive summary gives busy readers the main points and actions at once; supporting detail follows or goes to appendices.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4e-08", o: "f4e", type: "mc", marks: 2, diff: 1,
      stem: "A report needs to show how a hotel's monthly energy cost has moved over the last 24 months. Which presentation shows this best?",
      options: ["A pie chart", "A line graph", "A single figure for the total cost", "A table of the 12 highest months"],
      answer: 1,
      wrong: { 0: "A pie chart shows parts of a whole at one time, not change over time.", 2: "A total hides the pattern month by month.", 3: "Picking the highest months loses the order and the trend." },
      why: "A line graph shows how a figure moves over time, so trends and seasonal peaks stand out at a glance.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4e-09", o: "f4e", type: "mc", marks: 2, diff: 2,
      stem: "The chart shows Dunmore Ltd's budgeted and actual sales for six months. In which month was the adverse sales variance largest?",
      chart: { kind: "bar", title: "Dunmore Ltd: sales ($000)", x: "Month", y: "Sales $000", series: [
        { label: "Budget", points: [["Jan", 120], ["Feb", 110], ["Mar", 130], ["Apr", 125], ["May", 140], ["Jun", 150]] },
        { label: "Actual", points: [["Jan", 118], ["Feb", 112], ["Mar", 119], ["Apr", 128], ["May", 131], ["Jun", 141]] }
      ] },
      options: ["April", "June", "May", "March"],
      answer: 3,
      wrong: { 0: "April's actual sales were above budget, a favourable variance.", 1: "June is $9,000 below budget, less than March's $11,000.", 2: "May is $9,000 below budget, less than March's $11,000." },
      why: "Shortfalls: January $2,000, March $11,000, May $9,000, June $9,000; February and April were above budget. March is the largest, in $ and as a percentage.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4e-10", o: "f4e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the most useful recommendation in a report on rising scrap in a factory?",
      options: ["Costs should be controlled more carefully", "Everyone should try harder to reduce waste", "The production manager should retrain setters on the new mould by March", "Scrap is a concern that the board may wish to consider at a later meeting"],
      answer: 2,
      wrong: { 0: "This is too vague to act on: whose costs, and how?", 1: "No one is made responsible and no action is named.", 3: "This states a concern, not an action." },
      why: "Good recommendations say who should do what by when, and follow from the findings, here the cause of the scrap.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4e-11", o: "f4e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about reports to managers true or false?",
      rows: ["A large favourable variance may need investigating", "Reports should explain technical terms for non-financial readers", "Reports to a manager should mix controllable and uncontrollable costs without distinction", "Graphs should replace all figures in a report"],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Favourable variances may reveal an easy budget or lower quality. Readers must understand the report. Controllable items should be shown apart. Graphs show patterns, but exact figures are still needed where they matter.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4e-12", o: "f4e", type: "mc", marks: 2, diff: 2,
      stem: "The monthly report to a branch manager includes a large adverse variance on head office IT charges, which are shared out by floor area. How should the report treat it?",
      options: ["Show it apart, as uncontrollable", "Make it the first item the manager must explain", "Leave the charge out of all reports", "Add it to the manager's controllable costs"],
      answer: 0,
      wrong: { 1: "The manager cannot control the charge, so cannot be asked to explain or correct it.", 2: "The charge is still a real cost the business must see somewhere, such as in head office reports.", 3: "Treating it as controllable breaks the controllability principle." },
      why: "A report should point the manager to what they can act on. Uncontrollable items can be shown for information but kept apart.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4e-13", o: "f4e", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO features make a management report easier to act on?",
      options: ["Clear headings and short paragraphs", "Leaving out adverse results to keep morale up", "Recommendations that follow from the findings", "Putting every calculation in the main text", "Using as much technical language as possible"],
      answer: [0, 2],
      wrong: { 1: "Hiding bad news stops managers from acting on it.", 3: "Calculations in the main text bury the message; they belong in appendices.", 4: "Jargon makes reports harder to understand for non-specialists." },
      why: "A clear layout lets the reader find what matters, and recommendations tied to the findings show what to do about them.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4e-14", o: "f4e", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements:\n1. Large favourable variances may need investigation as well as adverse ones.\n2. A report should be written for the needs of the person who will read it.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: reports are aimed at their reader.", 1: "Statement 1 is also true: a large favourable variance may hide a problem.", 3: "Both statements are true." },
      why: "A large favourable variance can signal an easy budget or cut quality, and information is only useful if it suits the user's needs.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4e-15", o: "f4e", type: "num", marks: 2, diff: 1,
      stem: "Fernhill Gyms set a target of 2,500 new members for the year and gained 2,150. What percentage of the target was achieved? Give your answer to the nearest whole number.",
      answer: { value: 86, dp: 0, unit: "%" },
      steps: [
        "Achievement = actual / target = 2,150 / 2,500.",
        "= 0.86 = 86%."
      ],
      why: "Performance against target is actual divided by target; a dashboard would compare this with its traffic-light limits.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4e-16", o: "f4e", type: "match", marks: 2, diff: 2,
      stem: "Saltash Bank's dashboard shows each measure as green if it reaches at least 95% of target, amber from 85% up to 95%, and red below 85%. What colour should each measure show?",
      table: { caption: "Saltash Bank: quarter", head: ["Measure", "Target", "Actual"], rows: [["New accounts opened", "4,000", "3,920"], ["Loans approved", "1,200", "960"], ["Customers rating service good", "2,000", "1,780"], ["Calls answered within 1 minute", "9,000", "8,640"]] },
      rows: ["New accounts opened", "Loans approved", "Customers rating service good", "Calls answered within 1 minute"],
      cols: ["Green", "Amber", "Red"],
      answer: [0, 2, 1, 0],
      why: "New accounts 3,920 / 4,000 = 98% (green); loans 960 / 1,200 = 80% (red); service 1,780 / 2,000 = 89% (amber); calls 8,640 / 9,000 = 96% (green).",
      rev: ['solve', 'fact']
    },
    {
      id: "f4a-16", o: "f4a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about performance measures true or false?",
      rows: ["Non-financial measures can give early warning of financial problems","Short-term profit targets can lead managers to cut spending on training","Measures of long-term performance help to discourage short-termism"],
      cols: ["True","False"],
      answer: [0,0,0],
      why: "All three are true: falling quality or satisfaction shows up before profit falls; annual profit targets reward cuts that harm the future; long-term measures balance them.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4b-16", o: "f4b", type: "mr", marks: 2, diff: 2,
      stem: "Linfield General Hospital is funded by the government and treats patients free of charge. Its board says the hospital's performance is hard to measure. Which TWO of the following are reasons for this?",
      options: ["It has no stakeholders to report to","It has no way of recording what it spends","Its outputs, such as treatments, have no market price","Its objectives, such as shorter waits and lower cost, may conflict"],
      answer: [2,3],
      wrong: {"0":"It has many stakeholders: patients, staff, government and taxpayers.","1":"Costs can be recorded; the difficulty is valuing what the spending achieves."},
      why: "With no price for outputs there is no profit to measure, and several objectives that pull against each other mean no single measure shows success.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4b-17", o: "f4b", type: "mc", marks: 2, diff: 2,
      stem: "Linfield General Hospital wants a measure of the effectiveness of its knee surgery unit, which treats patients free of charge. Which of the following would measure its effectiveness?",
      options: ["Cost per bed-day in the unit","Patients who recover full movement, as a % of those treated","Price paid per box of surgical gloves","Revenue earned per patient treated"],
      answer: 1,
      wrong: {"0":"Cost per bed-day relates output to input: efficiency.","2":"The price paid for inputs measures economy.","3":"Patients are treated free, so there is no revenue to measure."},
      why: "Effectiveness is whether the unit achieves its objective; for surgery, how many patients recover is the outcome that matters.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-16", o: "f4c", type: "mr", marks: 2, diff: 2,
      stem: "Head office of the Arncliffe group compares the return on capital employed (ROCE) of two of its companies. Which TWO of the following differences should it adjust for before comparing the two managers' performance?",
      options: ["One manager has negotiated lower prices from suppliers","One manager has cut selling prices to win market share","One company uses straight-line depreciation, the other reducing balance","One company has revalued its property, the other holds it at cost"],
      answer: [2,3],
      wrong: {"0":"Buying more cheaply is the manager's own performance, which the comparison is meant to show.","1":"Pricing is the manager's decision; adjusting it away would hide the manager's own results."},
      why: "Differences in accounting policy distort ROCE without any difference in performance, so they are adjusted for. Decisions the managers control are left in: they are what is being judged.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-17", o: "f4c", type: "mc", marks: 2, diff: 3,
      stem: "Kenyon plc judges its divisional managers on ROCE based on net book value. Division X earns $90,000 on assets with a net book value of $450,000 (cost $1,200,000); Division Y earns $150,000 on assets with a net book value of $1,000,000 (cost $1,250,000). X's assets are much older. What are the two divisions' returns measured on the gross cost of their assets?",
      options: ["X 7.5%; Y 12.0%","X 20.0%; Y 15.0%","X 7.5%; Y 15.0%","X 20.0%; Y 12.0%"],
      answer: 0,
      wrong: {"1":"These use net book value, which flatters X's older, written-down assets.","2":"Only X is adjusted; Y must be measured on gross cost too.","3":"Only Y is adjusted; X must be measured on gross cost too."},
      why: "X: $90,000 / $1,200,000 = 7.5%; Y: $150,000 / $1,250,000 = 12.0%. On net book value X looks better (20% against 15%) only because its assets are old.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4c-18", o: "f4c", type: "mc", marks: 2, diff: 2,
      stem: "Head office of Brigstock plc is comparing the results of its two overseas subsidiaries before deciding the managers' bonuses. Which of the following should it NOT adjust for, because it reflects the manager's own performance?",
      options: ["Head office costs apportioned on a different basis","Assets bought many years ago at lower prices","A depreciation policy set by the group for that country","Overtime costs the manager chose to authorise"],
      answer: 3,
      wrong: {"0":"Apportioned head office costs are not controlled by the manager.","1":"Asset age and inflation distort ROCE but are not the manager's doing.","2":"A policy the group set is outside the manager's control."},
      why: "A fair comparison removes distortions the manager cannot control, but leaves in the effects of the manager's own decisions, such as authorising overtime.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4d-16", o: "f4d", type: "mc", marks: 2, diff: 2,
      stem: "Ravensworth Hospital Trust wants to cut the time it takes to send appointment letters to patients. Its administration team visits a mail-order clothing retailer, known for dispatching orders on the day they are placed, to compare the two organisations' processes. Which type of benchmarking is this?",
      options: ["Functional benchmarking","Competitive benchmarking","Internal benchmarking","Strategic benchmarking"],
      answer: 0,
      wrong: {"1":"Competitive benchmarking compares with a direct rival; a clothing retailer is not one.","2":"Internal benchmarking compares units within the same organisation.","3":"Strategic benchmarking compares long-term strategy, not one operating process."},
      why: "Functional benchmarking compares one function or process with the best performer of that function, even in an unrelated industry.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4d-17", o: "f4d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an example of functional benchmarking by a bank?",
      options: ["Comparing its long-term plans with those of the leading bank","Comparing its call handling with a rival bank's","Comparing call handling across its own regional centres","Comparing its call handling with an airline's call centre"],
      answer: 3,
      wrong: {"0":"Comparing long-term plans is strategic benchmarking.","1":"Comparing with a rival in the same industry is competitive benchmarking.","2":"Comparing its own units is internal benchmarking."},
      why: "Functional benchmarking looks for the best practice in one function wherever it is found, often in an unrelated industry.",
      rev: ['solve', 'fact']
    },
    {
      id: "f4d-18", o: "f4d", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following an example of functional benchmarking?",
      rows: ["A hotel chain compares its laundry with that of a large hospital","A brewer compares its delivery scheduling with a parcel courier's","A university compares its payroll processing with a retailer's"],
      cols: ["Yes","No"],
      answer: [0,0,0],
      why: "All three are: each compares one function (laundry, delivery scheduling, payroll) with an organisation in a different industry that performs it well.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-f4-01", area: "f", o: ["f4a", "f4b", "f4d"],
      scenario: "Brightwater Hotels owns two hotels, Harbourside and Parkview, both open every night of the 365-night year. The group's finance director, Imogen, wants to judge them on more than profit and has gathered the data below. Harbourside's manager, Callum, is paid a bonus on his hotel's profit for the year; to protect it this year he has cut the staff training budget and put off redecorating rooms. Imogen also plans to compare the two hotels with each other, and later with Larkspur, a rival chain in the same city.",
      table: { caption: "Brightwater Hotels: year", head: ["Item", "Harbourside", "Parkview"], rows: [["Rooms", 80, 60], ["Room-nights sold", "22,630", "18,615"], ["Room revenue $", "2,489,300", "2,233,800"], ["Guest complaints", 420, 150], ["Staff training hours", 900, "2,400"]] },
      items: [
        {
          id: "mtq-f4-01-1", type: "num", marks: 2, diff: 1,
          stem: "What was Harbourside's room occupancy rate for the year? Give your answer as a percentage to one decimal place.",
          answer: { value: 77.5, dp: 1, unit: "%" },
          steps: [
            "Room-nights available = 80 x 365 = 29,200.",
            "Occupancy = 22,630 / 29,200 = 0.775 = 77.5%."
          ],
          why: "Occupancy is room-nights sold as a percentage of room-nights available, a resource utilisation measure for a perishable service.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f4-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What was Parkview's room revenue per available room-night for the year?",
          options: ["$120.00", "$102.00", "$37,230.00", "$85.25"],
          answer: 1,
          wrong: { 0: "$120.00 divides revenue by room-nights sold, giving the average rate per room sold, not per room available.", 2: "$37,230.00 divides revenue by the 60 rooms and forgets the 365 nights.", 3: "$85.25 is Harbourside's figure, $2,489,300 / 29,200." },
          why: "Room-nights available = 60 x 365 = 21,900; $2,233,800 / 21,900 = $102.00. It combines price and occupancy in one measure.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f4-01-3", type: "match", marks: 2, diff: 2,
          stem: "Imogen uses Fitzgerald and Moon's dimensions. Match each measure to its dimension.",
          rows: ["Guest complaints per 1,000 room-nights sold", "Room occupancy rate", "Harbourside's share of hotel rooms sold in its town", "Number of new guest services introduced"],
          cols: ["Quality of service", "Resource utilisation", "Competitiveness", "Innovation"],
          answer: [0, 1, 2, 3],
          why: "Complaints measure quality of service; occupancy shows how fully capacity is used; market share measures competitiveness; new services measure innovation.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f4-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements about Callum's actions are correct?",
          options: ["Cutting training raises this year's profit but may lower service quality later", "Putting off redecoration is likely to protect future room revenue", "His bonus scheme encourages short-termism", "His actions show goal congruence with the group", "Harbourside's complaints figure suggests his actions have no effect on guests"],
          answer: [0, 2],
          wrong: { 1: "Tired rooms tend to lower future occupancy and the rates that can be charged.", 3: "His actions help his bonus at the group's long-term expense: the opposite of goal congruence.", 4: "Harbourside has far more complaints than Parkview, which suggests quality is already suffering." },
          why: "A bonus on one year's profit rewards cutting discretionary spending such as training and redecoration, which harms future quality and revenue: short-termism.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f4-01-5", type: "mc", marks: 2, diff: 1,
          stem: "Imogen compares Harbourside with Parkview, and later with the rival chain Larkspur. Which types of benchmarking are these?",
          options: ["Internal, then competitive", "Functional, then competitive", "Internal, then functional", "Competitive, then strategic"],
          answer: 0,
          wrong: { 1: "Comparing two hotels in the same group is internal, not functional.", 2: "Larkspur is a direct rival in the same market, so that comparison is competitive.", 3: "Parkview belongs to Brightwater, so comparing with it is internal; Larkspur is compared on operations, not strategy." },
          why: "Units within one organisation give internal benchmarking; a direct rival in the same market gives competitive benchmarking.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-f4-02", area: "f", o: ["f4b", "f4c", "f4e"],
      scenario: "Eastvale Council runs three leisure centres, each with its own manager. The council sets entry prices and opening hours; each manager controls staffing, cleaning and maintenance. The central support costs of the leisure department are shared equally between the centres. For six months of the year a road closure cut access to Southmoor. Shreya, a council finance officer, is preparing a report to the leisure committee and flags any centre whose actual controllable cost per visit differs from budget by more than 5%. Much of each centre's controllable cost is fixed in the short term.",
      table: { caption: "Eastvale Council leisure centres: year", head: ["Centre", "Budget visits", "Actual visits", "Budget controllable cost $", "Actual controllable cost $"], rows: [["Northfield", "120,000", "126,000", "540,000", "573,300"], ["Southmoor", "90,000", "81,000", "378,000", "388,800"], ["Westbank", "60,000", "63,000", "300,000", "302,400"]] },
      items: [
        {
          id: "mtq-f4-02-1", type: "num", marks: 2, diff: 1,
          stem: "What was Southmoor's actual controllable cost per visit? Give your answer to two decimal places.",
          answer: { value: 4.8, dp: 2, unit: "$" },
          steps: [
            "Actual controllable cost per visit = $388,800 / 81,000 visits.",
            "= $4.80."
          ],
          why: "Cost per visit relates an input (cost) to an output (visits), an efficiency measure. Central costs are left out because the manager does not control them.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f4-02-2", type: "mc", marks: 2, diff: 2,
          stem: "Applying Shreya's 5% rule, which centre or centres should be flagged in her report?",
          options: ["Northfield only", "Northfield and Southmoor", "Southmoor and Westbank", "Southmoor only"],
          answer: 3,
          wrong: { 0: "Northfield's total cost is 6.2% over budget, but it had more visits; per visit it is only 1.1% over ($4.55 against $4.50).", 1: "Northfield is within the limit once cost is measured per visit.", 2: "Westbank's $4.80 against $5.00 is a 4% change, within the limit." },
          why: "Per visit: Northfield $4.55 against $4.50 (1.1%); Southmoor $4.80 against $4.20 (14.3%); Westbank $4.80 against $5.00 (4.0%). Only Southmoor exceeds 5%.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f4-02-3", type: "match", marks: 2, diff: 2,
          stem: "The committee wants value for money measures for the centres. Match each measure to the part of value for money it best measures.",
          rows: ["Price paid for pool chemicals against the council's contract rate", "Visits per $1,000 of controllable cost", "Percentage of residents using a centre at least once a month against the council's target", "Visits per staff hour worked"],
          cols: ["Economy", "Efficiency", "Effectiveness"],
          answer: [0, 1, 2, 1],
          why: "The price of chemicals is the cost of an input (economy). Visits per $1,000 of cost and visits per staff hour measure output per unit of input (efficiency). Residents' use against the council's target shows an objective achieved (effectiveness).",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f4-02-4", type: "mr", marks: 2, diff: 3,
          stem: "Before Southmoor's manager is blamed for her high cost per visit, which TWO factors should the committee take into account?",
          options: ["The road closure, which she could not control, cut visits", "Her share of central support costs is the same as the other centres'", "Much of her cost is fixed, so fewer visits raise the cost per visit", "Northfield had more visits than budgeted", "Westbank's cost per visit fell"],
          answer: [0, 2],
          wrong: { 1: "Central costs are not in her controllable cost per visit, so they do not explain it.", 3: "Another centre's visits do not affect Southmoor's cost per visit.", 4: "Another centre's cost per visit does not affect Southmoor's." },
          why: "Visits fell 10% for a reason outside her control, and with largely fixed costs a fall in visits pushes up cost per visit. Her actual total cost was only 2.9% over budget.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f4-02-5", type: "mc", marks: 2, diff: 1,
          stem: "Where in her report to the committee should Shreya put the per-visit calculations for each centre?",
          options: ["In the introduction", "In the recommendations", "In an appendix", "In the terms of reference"],
          answer: 2,
          wrong: { 0: "The introduction sets out the report's purpose and scope.", 1: "Recommendations state the actions to take, not the workings.", 3: "The terms of reference describe what the report was asked to cover." },
          why: "Detailed workings go in an appendix so that the main text stays short and focused on the findings and the actions needed.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
