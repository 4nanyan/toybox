// ACCA PM part E3: Not-for-profit and public sector performance. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).e3 = {
  lessons: {
    e3a: {
      cap: "Aims without numbers",
      tldr: "Aims such as better health or safer streets have no single number, so bodies use surrogate measures and judgement, with real risks.",
      icon: "search",
      points: [
        { h: "Why it is hard", t: "Public bodies and charities aim at **outcomes** such as health, safety, learning or wellbeing. These have no market price and no single figure that captures them." },
        { h: "Surrogate measures", t: "A countable **stand-in** linked to the aim: reoffending rates for rehabilitation, exam passes for learning, survival rates for care." },
        { h: "Measuring the wrong thing", t: "Surrogates measure what is **easy**, not always what matters. Managers chase the number and neglect work that is not counted: **what gets measured gets done**." },
        { h: "Outputs and outcomes", t: "**Outputs** (operations done, classes taught) are easy to count. **Outcomes** (patients well again, pupils who learnt) matter more but are harder to measure." },
        { h: "Outside factors and time", t: "Outcomes depend on things the body **cannot control**, such as poverty or the economy, and many appear only **years** later, as with prevention or education." },
        { h: "Qualitative evidence", t: "Inspections, peer review, user surveys and case studies capture **quality**. They are subjective, so they are best used alongside counted measures." },
        { h: "A basket of measures", t: "Use **several** measures together, quantitative and qualitative, agreed with stakeholders and reviewed so that no single number is gamed." }
      ],
      visual: {
        kind: "scale", title: "How easy each kind of measure is",
        left: { h: "Easy to measure", t: "Inputs and outputs: spending, staff, activity" },
        right: { h: "Hard to measure", t: "Outcomes and quality: lives changed" },
        marks: [
          { at: 10, h: "Inputs" },
          { at: 40, h: "Outputs" },
          { at: 70, h: "Surrogate outcomes" },
          { at: 95, h: "The real aim" }
        ]
      },
      terms: [
        { t: "Non-quantifiable objective", d: "An aim that cannot be expressed or measured directly as a number, such as improving quality of life." },
        { t: "Surrogate measure", d: "A measurable indicator used in place of an objective that cannot be measured directly." },
        { t: "Output", d: "The work or services a body produces, such as the number of patients treated or classes taught." },
        { t: "Outcome", d: "The effect a body's outputs have on the people it serves, which is what its objectives are really about." },
        { t: "Gaming", d: "Changing behaviour to meet a measured target in a way that does not serve, or even harms, the real objective." }
      ],
      example: {
        scenario: "Ravintra Trust, a charity, aims to reduce loneliness among older people living alone. It runs home visits and lunch clubs, and wants measures for its board.",
        steps: [
          "The aim, less loneliness, has no direct measure: it is a feeling.",
          "Inputs are easy: volunteer hours and spending on clubs.",
          "Outputs are easy: visits made and club places filled.",
          "A surrogate outcome: the share of users who, in a short survey, say they feel less lonely than a year ago.",
          "Add qualitative evidence: users' stories and volunteers' notes, reviewed each quarter.",
          "Watch for gaming: counting many short visits would raise outputs without helping anyone more."
        ],
        answer: "A basket of output counts, a survey-based outcome and qualitative evidence judges Ravintra better than any single number."
      },
      traps: [
        { wrong: "If it cannot be measured, leave it out.", right: "Unmeasured aims still matter; use surrogates and qualitative evidence." },
        { wrong: "More outputs mean the aim is met.", right: "Outputs are activity; outcomes show whether the aim is achieved." },
        { wrong: "A surrogate measure is the objective.", right: "It is a stand-in; managers may hit it while missing the real aim." },
        { wrong: "Poor outcomes always mean poor management.", right: "Outside factors and time lags also affect outcomes." }
      ],
      check: {
        q: "A prison measures rehabilitation by the share of released prisoners who do not reoffend within two years. What kind of measure is this?",
        options: ["An input measure", "A surrogate measure", "A financial measure"],
        answer: 1,
        why: "Rehabilitation cannot be measured directly, so the reoffending rate is used as a countable stand-in for it."
      }
    },
    e3b: {
      cap: "Many objectives",
      tldr: "Public bodies serve many stakeholders with competing aims and no profit to weigh them, so priorities must be agreed and balanced.",
      icon: "stakeholders",
      points: [
        { h: "Many stakeholders", t: "Government, taxpayers, service users, donors, staff and regulators all have a claim, and each wants **different** things." },
        { h: "Aims conflict", t: "Lower cost against better quality; serving the most people against serving those in greatest **need**; speed against thoroughness." },
        { h: "No common yardstick", t: "A company can weigh its aims through **profit**. A public body has no single measure to trade one objective off against another." },
        { h: "Politics", t: "Priorities are often set by **elected** politicians and may change after an election or with public opinion, so targets shift." },
        { h: "Effect on managers", t: "Managers tend to favour the objectives that are **measured**, published or politically visible, and neglect the rest." },
        { h: "Satisficing", t: "Bodies often aim for an **acceptable** level on each objective rather than the best possible on any one." },
        { h: "Coping", t: "A clear **mission**, priorities ranked or weighted with stakeholders, and a **balanced** set of targets reviewed together." }
      ],
      visual: {
        kind: "forces", title: "Pulls on a public hospital",
        centre: { h: "Hospital board", t: "Must balance competing aims with a fixed budget" },
        around: [
          { h: "Government", t: "Meet national targets and stay within budget" },
          { h: "Patients", t: "Fast, safe, high-quality care" },
          { h: "Taxpayers", t: "Low cost and visible value" },
          { h: "Staff", t: "Fair pay and manageable workloads" }
        ]
      },
      terms: [
        { t: "Stakeholder", d: "A person or group with an interest in what an organisation does and how well it does it." },
        { t: "Satisficing", d: "Aiming for a satisfactory level of performance on several objectives rather than the best possible on one." },
        { t: "Mission", d: "A statement of an organisation's basic purpose, which guides its objectives and priorities." },
        { t: "Not-for-profit organisation", d: "A body, such as a charity or public service, whose main aim is to provide a benefit rather than to earn profit for owners." }
      ],
      example: {
        scenario: "Halmira Health Trust has three targets for the year: cut the average wait for planned surgery from 20 to 16 weeks, balance its budget, and raise patient satisfaction. Its budget has been cut by 3%.",
        steps: [
          "Cutting waits needs more operations, so more staff time and theatre costs.",
          "Balancing a smaller budget pushes the other way: less spending.",
          "Rushing more patients through may lower satisfaction and quality.",
          "There is no profit figure to show which mix is best.",
          "The board agrees with commissioners that safety comes first, then waits, then budget, and sets minimum acceptable levels for each."
        ],
        answer: "Conflicting targets cannot all be maximised; the trust must agree priorities and judge managers on the balance, not on one target."
      },
      traps: [
        { wrong: "Public bodies have one aim: saving money.", right: "Cost is one aim among several, with quality, access and fairness." },
        { wrong: "Every objective can be maximised at once.", right: "Objectives conflict; bodies usually satisfice." },
        { wrong: "Priorities, once set, stay fixed.", right: "They can change with politics, funding and public opinion." },
        { wrong: "A manager hitting one target is doing well.", right: "Other objectives may have been sacrificed to hit it." },
        { wrong: "Asked about problems of measuring performance, say how well the body did.", right: "Answer the measure asked about: why measuring is hard here (conflicting aims, no profit yardstick), not whether results were good." }
      ],
      check: {
        q: "What makes multiple objectives harder to manage in a public body than in a company?",
        options: ["Public bodies have fewer stakeholders", "There is no profit figure to weigh them", "Public bodies have no budgets"],
        answer: 1,
        why: "A company can judge trade-offs by their effect on profit; a public body has no single common measure, so trade-offs need judgement and agreement."
      }
    },
    e3c: {
      cap: "Measuring the service",
      tldr: "Without profit, public bodies and charities are judged on unit costs, outputs, outcomes and quality, compared over time and with peers.",
      icon: "chart",
      points: [
        { h: "No profit to measure", t: "Services are often free or below cost, so revenue does not show the value created; **profit and ROI** do not fit." },
        { h: "Inputs, outputs, outcomes", t: "Measure what goes **in** (money, staff), what comes **out** (services delivered) and what **changes** for users, against objectives." },
        { h: "Unit costs", t: "**Cost per unit** of service (per pupil, per patient, per call) can be compared over time and with similar bodies." },
        { h: "Non-financial indicators", t: "Waiting and response times, satisfaction, complaints, pass and success rates show **quality** and speed." },
        { h: "Comparisons", t: "**League tables** and benchmarking compare similar bodies, but differences in area, users and size must be allowed for." },
        { h: "Targets", t: "Government targets focus effort but invite **gaming**: managers may hit the number in ways that harm the service." },
        { h: "Charities", t: "Donors look at the share of spending that goes on **charitable activities** rather than on raising funds and administration." }
      ],
      visual: {
        kind: "compare", title: "Measures for a public body",
        cols: ["What it shows", "Example"],
        rows: [
          { h: "Input", cells: ["Resources used", "Nursing hours bought"] },
          { h: "Output", cells: ["Service delivered", "Operations carried out"] },
          { h: "Outcome", cells: ["Effect on users", "Patients walking unaided after surgery"] },
          { h: "Unit cost", cells: ["Cost of each unit of service", "Cost per operation"] },
          { h: "Quality", cells: ["How well it is done", "Satisfaction, complaints, waiting time"] }
        ]
      },
      terms: [
        { t: "Performance indicator", d: "A measure, financial or non-financial, used to show how well an organisation is meeting its objectives." },
        { t: "League table", d: "A ranking of similar organisations, such as schools or hospitals, by one or more performance indicators." },
        { t: "Unit cost", d: "The total cost of a service divided by the number of units of service provided." },
        { t: "Input", d: "A resource used to provide a service, such as money, staff time or materials." }
      ],
      example: {
        scenario: "Two council-run clinics give the same treatment. Velmora spent $1,800,000 on 30,000 appointments; 81% of patients were satisfied. Quintaro spent $2,000,000 on 40,000 appointments; 64% were satisfied.",
        steps: [
          "Velmora cost per appointment = $1,800,000 ÷ 30,000 = $60.",
          "Quintaro cost per appointment = $2,000,000 ÷ 40,000 = $50.",
          "Quintaro is cheaper per appointment, so it uses resources more efficiently.",
          "Velmora's patients are much more satisfied, which suggests better quality.",
          "Before ranking them, check differences in the patients each serves and in how long appointments last."
        ],
        answer: "Unit cost favours Quintaro and quality favours Velmora: a fair judgement uses both and allows for differences between them."
      },
      traps: [
        { wrong: "Lower unit cost means better performance.", right: "It may come from cutting quality; check outcomes and satisfaction too." },
        { wrong: "League tables compare like with like.", right: "Bodies differ in area, users and size, so rankings can mislead." },
        { wrong: "Meeting every target proves good service.", right: "Targets can be gamed and may not cover all that matters." },
        { wrong: "Public bodies can use ROI like companies.", right: "With no profit objective, ROI says little about the value delivered." }
      ],
      check: {
        q: "A school spends $4,000,000 a year and has 800 pupils. What is its cost per pupil?",
        options: ["$500", "$5,000", "$50,000"],
        answer: 1,
        why: "Cost per pupil = $4,000,000 ÷ 800 = $5,000, a unit cost that can be compared over time and with similar schools."
      }
    },
    e3d: {
      cap: "Value for money",
      tldr: "Value for money: economy (right inputs at the lowest cost), efficiency (most output per input) and effectiveness (objectives achieved).",
      icon: "target",
      points: [
        { h: "Value for money", t: "The public sector's stand-in for profit: the best mix of services from the resources available. It is judged through the **three Es**." },
        { h: "Economy", t: "Acquiring inputs of the **right quality and quantity at the lowest cost** (spending less, but not at any price). Measures: price paid per unit of input against budget or other buyers." },
        { h: "Efficiency", t: "The relationship between **outputs and inputs**: the most output from the inputs used (spending well). Measures: output per input (patients per nurse) or cost per unit of output." },
        { h: "Effectiveness", t: "How far outputs **achieve the objectives** (spending wisely). Measures: outcomes such as recovery rates or falls in crime." },
        { h: "The Es can conflict", t: "Cheaper inputs can harm effectiveness; pushing efficiency can lower quality. Value for money needs **all three** together." },
        { h: "Judging value for money", t: "Compare with **budget**, earlier years and similar bodies; external auditors may review value for money." },
        { h: "Limits", t: "Effectiveness is the **hardest** to measure, outside factors affect outcomes, and the Es can be gamed one at a time." },
        { h: "One measure, two Es", t: "Some measures fit more than one E. Time from referral to treatment can be **efficiency** (how fast resources reach users) or **effectiveness** (a prompt-treatment objective): say which and why." }
      ],
      visual: {
        kind: "flow", title: "The three Es",
        steps: [
          { h: "Money", t: "The budget available" },
          { h: "Inputs", t: "Economy: right quality at the lowest cost" },
          { h: "Outputs", t: "Efficiency: most output per unit of input" },
          { h: "Outcomes", t: "Effectiveness: objectives achieved" }
        ]
      },
      terms: [
        { t: "Value for money", d: "Getting the best possible combination of services from the least resources, judged through economy, efficiency and effectiveness." },
        { t: "Economy", d: "Acquiring resources of the right quality and quantity at the lowest cost." },
        { t: "Efficiency", d: "The relationship between the outputs produced and the inputs used to produce them." },
        { t: "Effectiveness", d: "The extent to which a body's outputs achieve its objectives." }
      ],
      example: {
        scenario: "Brenvaxa Council grits its roads in winter. It bought 2,000 tonnes of salt for $170,000 (budget: $80 a tonne). Its 25 crews gritted 50,000 km of road. Winter road accidents fell from 300 to 255.",
        steps: [
          "Economy: price paid = $170,000 ÷ 2,000 = $85 a tonne, $5 above budget: worse economy.",
          "Efficiency: km gritted per crew = 50,000 ÷ 25 = 2,000 km.",
          "Efficiency: salt cost per km = $170,000 ÷ 50,000 = $3.40.",
          "Effectiveness: accidents fell by (300 − 255) ÷ 300 = 15%.",
          "Effectiveness also depends on the weather: a mild winter would flatter the result."
        ],
        answer: "The council paid too much for salt (economy) but the service appears effective; efficiency needs comparing with last year or other councils."
      },
      traps: [
        { wrong: "Value for money means spending as little as possible.", right: "That is economy alone; efficiency and effectiveness matter too." },
        { wrong: "Cost per unit of output is an economy measure.", right: "It relates inputs to outputs, so it measures efficiency." },
        { wrong: "An efficient service is effective.", right: "A service can produce much output that does not meet its objectives." },
        { wrong: "Effectiveness is easy to measure.", right: "Outcomes are often hard to measure and affected by outside factors." },
        { wrong: "Economy is minimising cost.", right: "Incomplete, so it scores nothing: economy is acquiring inputs of the right quality and quantity at the lowest cost." },
        { wrong: "Use your own headings when the question gives some.", right: "Asked to use economy, efficiency and effectiveness as headings, put every point under one of them." }
      ],
      check: {
        q: "Which of the three Es is about the price paid for inputs?",
        options: ["Economy", "Efficiency", "Effectiveness"],
        answer: 0,
        why: "Economy is acquiring inputs of the right quality at the lowest cost, so the price paid for inputs is an economy measure."
      }
    }
  },
  questions: [
    {
      id: "e3a-01", o: "e3a", type: "mc", marks: 2, diff: 1,
      stem: "Why are the objectives of a public health body often hard to measure?",
      options: [
        "Aims like better health have no single figure",
        "It does not keep a full record of what it spends",
        "It has no stakeholders to report to",
        "Its staff cannot be counted"
      ],
      answer: 0,
      wrong: {
        1: "Spending is recorded in detail; inputs are the easy part to measure.",
        2: "A public body has many stakeholders, which adds to the difficulty.",
        3: "Staff numbers are inputs and are easy to count."
      },
      why: "Outcomes such as better health have no market price and no single number, so the body must rely on surrogate measures and qualitative judgement.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-02", o: "e3a", type: "mc", marks: 2, diff: 1,
      stem: "A measure used in place of an objective that cannot be measured directly, such as the reoffending rate for a prison's aim of rehabilitation, is a ________ measure. Which word correctly completes this sentence?",
      options: ["input", "financial", "surrogate", "absolute"],
      answer: 2,
      wrong: {
        0: "An input measure records resources used, such as staff hours, not a stand-in for the aim.",
        1: "The reoffending rate is not a money measure.",
        3: "'Absolute' describes a figure not expressed as a ratio, not a stand-in for an aim."
      },
      why: "A surrogate measure is a countable indicator linked to an aim that cannot itself be measured, used as its stand-in.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-03", o: "e3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are risks of judging a public body on surrogate measures?",
      options: [
        "Managers aim at the measure rather than the real objective",
        "Surrogate measures cannot be compared from year to year",
        "Work that is not measured is neglected",
        "Surrogate measures always cost more to collect than outcome measures",
        "The body no longer needs any objectives"
      ],
      answer: [0, 2],
      wrong: {
        1: "A surrogate measure can be tracked over time like any other figure.",
        3: "Surrogates are usually chosen because they are cheaper and easier to collect.",
        4: "Surrogate measures exist to track objectives; they do not replace them."
      },
      why: "What gets measured gets done: staff may hit the surrogate in ways that do not serve the aim, and unmeasured parts of the service lose attention.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-04", o: "e3a", type: "match", marks: 2, diff: 2,
      stem: "Tamvera Sports, a youth charity, aims to make young people healthier and more confident. Classify each of its measures.",
      rows: [
        "Number of coaching sessions run",
        "Spending on coaches' fees",
        "Share of participants who say they feel more confident a year later",
        "Number of young people attending"
      ],
      cols: ["Input", "Output", "Outcome"],
      answer: [1, 0, 2, 1],
      why: "Coaches' fees are resources used (input). Sessions run and attendance are activity delivered (outputs). Greater confidence a year later is the change the charity exists to bring about (outcome).",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-05", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Vestrel Council's stated aim for its parks is to improve residents' quality of life. It reports only the number of events held in its parks each year. What is the main weakness of this measure?",
      options: [
        "Events are hard to count reliably",
        "It measures inputs rather than outputs",
        "Events are an output, not a sign of better lives",
        "It is a financial measure, not a non-financial one"
      ],
      answer: 2,
      wrong: {
        0: "Events are easy to count; that is why the measure was chosen.",
        1: "Events held are outputs, not inputs such as staff or spending.",
        3: "A count of events is non-financial."
      },
      why: "Counting events shows activity, not whether residents' lives improved; an outcome measure, such as surveyed wellbeing or park use, would be closer to the aim.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-06", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Outcomes are often affected by factors outside a public body's control. 2: Outputs are usually easier to count than outcomes. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also true: activity is easier to count than its effect.",
        1: "Statement 1 is also true: poverty, the economy or the weather affect outcomes.",
        3: "Both statements are true."
      },
      why: "Outputs are activity the body controls and records; outcomes depend also on outside factors and may take years to appear, which makes them harder to measure and attribute.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-07", o: "e3a", type: "mr", marks: 2, diff: 2,
      stem: "A city's crime prevention unit aims to make streets safer. Which TWO measures best capture that outcome?",
      options: [
        "Hours of street patrol",
        "Change in reported street crime per 1,000 residents",
        "Officers' overtime cost",
        "Share of residents who say they feel safe at night",
        "Number of leaflets delivered"
      ],
      answer: [1, 3],
      wrong: {
        0: "Patrol hours are an output: activity, not whether streets are safer.",
        2: "Overtime cost is an input.",
        4: "Leaflets delivered are an output."
      },
      why: "Safer streets is about the effect on residents: actual crime levels and how safe people feel are outcome measures, the first counted, the second from a survey.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-08", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "A hospital is judged on the share of emergency patients seen within four hours. Staff start moving patients to a holding area just before the limit and record them as 'seen', although treatment has not begun. What does this show?",
      options: [
        "The measure is an outcome measure",
        "Staff are managing to the measure, not to the aim",
        "The hospital has too many objectives",
        "The measure is economy, not efficiency"
      ],
      answer: 1,
      wrong: {
        0: "Time to be seen is a process measure, a surrogate for good emergency care, not an outcome.",
        2: "The problem arises from one target, not from having many.",
        3: "Waiting time is not about the cost of inputs."
      },
      why: "This is gaming: the recorded figure improves while patients wait as long as before, so the measure no longer reflects the aim of timely care.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-09", o: "e3a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about objectives that cannot be measured in numbers true or false?",
      rows: [
        "Inspections and user surveys can capture aspects of quality that counts miss.",
        "The benefits of spending on education may take years to show.",
        "An objective that cannot be measured should be dropped from the plan.",
        "A surrogate measure matches the real objective exactly."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Qualitative evidence complements counts, and many outcomes lag. Unmeasurable aims still matter and stay in the plan; a surrogate is only a stand-in and can diverge from the aim.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-10", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Oswira Care, a charity, aims to reduce loneliness among older people. Which approach is MOST suitable for judging its performance?",
      options: [
        "Counting the volunteers it has recruited",
        "Measuring its cost per visit, without other measures",
        "Comparing its donations with last year",
        "Activity counts plus surveys of users' loneliness"
      ],
      answer: 3,
      wrong: {
        0: "Volunteers are an input; they say nothing about loneliness.",
        1: "Cost per visit shows efficiency, not whether users feel less alone.",
        2: "Donations show fundraising, not the effect on users."
      },
      why: "Loneliness cannot be counted directly, so a basket of measures works best: outputs such as visits, plus a survey-based outcome measure tracked over time.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-11", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "A health authority began a programme to prevent heart disease a year ago. Rates of heart disease in its area have not yet changed. What is the most reasonable conclusion?",
      options: [
        "Outcomes lag; use interim measures for now",
        "The programme has failed and should be stopped",
        "Heart disease rates are the wrong outcome to target",
        "The programme should be judged on its spending only"
      ],
      answer: 0,
      wrong: {
        1: "One year is too soon for prevention to change disease rates.",
        2: "Heart disease rates are the right long-term outcome; they simply lag.",
        3: "Spending is an input and shows nothing about results."
      },
      why: "Many outcomes appear only after a long time lag, so interim measures such as people screened or changes in smoking help judge progress meanwhile.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-12", o: "e3a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are sensible ways for a public body to deal with objectives that cannot be measured directly?",
      options: [
        "Use several surrogate measures together",
        "Measure only its inputs",
        "Replace the objectives with a profit target",
        "Leave the objectives out of its performance reports",
        "Use qualitative evidence such as inspections and feedback"
      ],
      answer: [0, 4],
      wrong: {
        1: "Inputs show resources used, not whether the objectives are met.",
        2: "A public body's purpose is not profit, so a profit target would mislead.",
        3: "Leaving them out invites managers to neglect them."
      },
      why: "Several surrogates make gaming harder and cover more of the aim, and qualitative evidence captures quality that numbers miss.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-13", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually a problem in measuring a non-quantifiable objective?",
      options: [
        "Judgements of quality can be subjective",
        "Outcomes may be affected by outside factors",
        "Results may appear only years later",
        "Inputs such as staff costs cannot be recorded"
      ],
      answer: 3,
      wrong: {
        0: "Subjectivity is a real problem when quality is judged by inspection or survey.",
        1: "Outside factors make it hard to link outcomes to the body's work.",
        2: "Time lags make it hard to judge results within a year."
      },
      why: "Inputs such as spending and staff are easy to record; the difficulty lies in measuring outcomes and quality, which are subjective, lagged and influenced by outside factors.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-14", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "The Larvessa Gallery, a public art gallery, aims to inspire and educate the public. Which measure is the best surrogate for its aim to educate?",
      options: [
        "Ticket income from special exhibitions",
        "School groups visiting, with teachers' feedback on learning",
        "Number of paintings bought each year",
        "Staff cost per visitor"
      ],
      answer: 1,
      wrong: {
        0: "Ticket income shows revenue, not whether visitors learnt.",
        2: "Paintings bought are an input to the collection.",
        3: "Staff cost per visitor is an efficiency measure."
      },
      why: "School visits are an output linked to education, and teachers' feedback gives evidence of learning, so together they stand in for the aim better than money or input measures.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-15", o: "e3a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements. 1: A target based on a surrogate measure can lead staff to neglect work that is not measured. 2: Because outcomes are hard to measure, a public body should be judged on its inputs alone. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: inputs say nothing about whether objectives are met.",
        2: "Statement 2 is false, so both cannot be correct.",
        3: "Statement 1 is true: what gets measured gets done."
      },
      why: "Targets steer effort to what is counted, so unmeasured work suffers; but judging on inputs alone would ignore results entirely, so surrogates and qualitative evidence are still needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-01", o: "e3b", type: "mc", marks: 2, diff: 1,
      stem: "Why are multiple objectives usually harder to manage in a public body than in a commercial company?",
      options: [
        "Public bodies have fewer stakeholders",
        "Public bodies need not report on performance",
        "Public bodies have only financial objectives",
        "No single measure like profit weighs them"
      ],
      answer: 3,
      wrong: {
        0: "Public bodies usually have more stakeholders, not fewer.",
        1: "Public bodies report widely, to government, regulators and the public.",
        2: "Their objectives are mainly non-financial, which is part of the difficulty."
      },
      why: "A company can judge trade-offs by their effect on profit; a public body has no common yardstick, so balancing objectives needs judgement and agreement.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-02", o: "e3b", type: "match", marks: 2, diff: 2,
      stem: "Match each objective of Carvenna's city bus service to the stakeholder group most likely to press for it.",
      rows: [
        "Reasonable shift patterns and pay",
        "Keeping the subsidy paid from local taxes low",
        "Lower exhaust emissions from the fleet",
        "Frequent buses on quiet rural routes"
      ],
      cols: ["Taxpayers", "Rural passengers", "Drivers", "Environmental groups"],
      answer: [2, 0, 3, 1],
      why: "Drivers want fair pay and shifts, taxpayers a low subsidy, environmental groups cleaner buses and rural passengers more frequent services: objectives that compete for one budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-03", o: "e3b", type: "mc", marks: 2, diff: 1,
      stem: "Dravon Council wants to cut its social care spending by 10% and, in the same year, shorten the wait for social care assessments. What does this illustrate?",
      options: [
        "Objectives that may conflict",
        "An objective that cannot be measured",
        "Satisficing on a single objective",
        "Goal congruence between departments"
      ],
      answer: 0,
      wrong: {
        1: "Both spending and waiting time can be measured.",
        2: "Satisficing is accepting an adequate level on several objectives, not one.",
        3: "Goal congruence concerns managers' aims matching the organisation's."
      },
      why: "Shorter waits usually need more assessors and so more spending; cutting spending pulls the other way. The council must decide how to balance the two.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-04", o: "e3b", type: "mc", marks: 2, diff: 1,
      stem: "Aiming for an acceptable level of performance on each of several objectives, rather than the best possible on one, is called ________. Which word correctly completes this sentence?",
      options: ["maximising", "benchmarking", "optimising", "satisficing"],
      answer: 3,
      wrong: {
        0: "Maximising seeks the highest possible result on an objective.",
        1: "Benchmarking compares performance with others.",
        2: "Optimising seeks the best possible result, not an acceptable one."
      },
      why: "Satisficing accepts 'good enough' on each objective, a common way for bodies with many competing aims to balance them.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-05", o: "e3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following help a public body manage many objectives?",
      options: [
        "Ranking or weighting objectives with its main stakeholders",
        "Judging managers only on the objective that is cheapest to measure",
        "Replacing all objectives with one financial target",
        "Changing the priorities every month",
        "A balanced set of targets covering each main objective"
      ],
      answer: [0, 4],
      wrong: {
        1: "Managers would then neglect every other objective.",
        2: "One financial target ignores the service the body exists to provide.",
        3: "Constant change confuses staff and makes performance impossible to judge."
      },
      why: "Agreed priorities show how to trade objectives off, and a balanced set of targets stops managers chasing one objective at the expense of the rest.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-06", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: The objectives of a public body may change after an election. 2: With many objectives, managers may focus on those that are most closely measured. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also true: measured objectives draw managers' attention.",
        1: "Statement 1 is also true: priorities are set by elected politicians.",
        3: "Both statements are true."
      },
      why: "Public priorities are political and shift with governments, and when objectives compete, the ones that are measured and published tend to win attention.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-07", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Fenvarra Academy is judged on exam results, attendance, pupils' wellbeing and keeping to budget, but only exam results appear in published league tables. Its head teacher puts most resources into exam preparation. What is the most likely effect?",
      options: [
        "All four objectives improve together",
        "Other objectives, such as wellbeing, may suffer",
        "The budget objective is certain to be met",
        "Exam results stop being measured"
      ],
      answer: 1,
      wrong: {
        0: "Resources moved to exams are taken from other objectives.",
        2: "Extra exam preparation may raise costs, not guarantee the budget.",
        3: "Exam results remain the published measure."
      },
      why: "With competing objectives and one visible measure, effort flows to what is published; unmeasured or less visible objectives tend to be neglected.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-08", o: "e3b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about multiple objectives in not-for-profit bodies true or false?",
      rows: [
        "A charity's donors and the people it helps may want different things.",
        "Profit gives public bodies a single measure for balancing their objectives.",
        "Satisficing means achieving the best possible result on every objective.",
        "Conflicting objectives make it harder to judge a manager's performance."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Donors and beneficiaries can differ. Public bodies have no profit objective to balance aims. Satisficing accepts an adequate level, not the best. Conflicting aims mean success on one can look like failure on another.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-09", o: "e3b", type: "mc", marks: 2, diff: 3,
      stem: "A health board with a fixed budget must choose between an expensive treatment that helps a few patients greatly and a cheaper one that helps many patients a little. What is the underlying difficulty?",
      options: [
        "The cost of each treatment cannot be measured",
        "Health boards are not allowed to set priorities",
        "No agreed way to weigh benefits to groups",
        "The cheaper treatment is always the better choice"
      ],
      answer: 2,
      wrong: {
        0: "Costs can be measured; it is the benefits that are hard to compare.",
        1: "Health boards must set priorities with limited budgets.",
        3: "Helping more people is not automatically better than helping a few a great deal."
      },
      why: "Without a common measure like profit, choosing between objectives that benefit different groups needs judgement, consultation and often political decisions.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-10", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is LEAST likely to help a public body with many objectives?",
      options: [
        "A clear statement of its mission",
        "Consulting stakeholders on priorities",
        "Reviewing all its targets together",
        "Publishing only its best measure"
      ],
      answer: 3,
      wrong: {
        0: "A clear mission guides which objectives come first.",
        1: "Consultation helps agree how to balance competing aims.",
        2: "Reviewing targets together shows the trade-offs between them."
      },
      why: "Publishing one flattering measure hides the trade-offs, misleads stakeholders and encourages neglect of every other objective.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-11", o: "e3b", type: "mr", marks: 2, diff: 2,
      stem: "The Brockvessa Park Authority aims to protect wildlife, increase visitor numbers and support local businesses. Which TWO of the following are conflicts between its objectives?",
      options: [
        "More visitors may disturb wildlife habitats",
        "Protecting wildlife needs trained ecologists",
        "The visitor centre records the number of visitors",
        "Support for local businesses may mean building near sensitive habitats",
        "Local businesses pay local taxes"
      ],
      answer: [0, 3],
      wrong: {
        1: "This is a resource need, not a clash between objectives.",
        2: "Recording visitors is measurement, not a conflict.",
        4: "This is a fact about businesses, not a clash between objectives."
      },
      why: "Visitor growth and business development can both harm the wildlife the authority must protect, so it must balance the three aims rather than maximise any one.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-12", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "A donor gives Gallowen Relief, a charity, a large gift that may be spent only on one building project. The trustees now think the money would help far more people if spent on clean water. What issue does this show?",
      options: [
        "The charity has no measurable objectives",
        "The charity is pursuing a profit objective",
        "The charity's objectives have become goal congruent",
        "A donor's wishes can clash with its priorities"
      ],
      answer: 3,
      wrong: {
        0: "The water project and the building are both measurable.",
        1: "Nothing in the case concerns profit.",
        2: "The case shows a clash between aims, not agreement."
      },
      why: "Donors are key stakeholders and may restrict how gifts are used, which can pull against the trustees' view of where the charity does most good.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-13", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A single objective, such as balancing the budget, can capture all that a public body exists to do. 2: Several objectives can be balanced by setting targets for each and reviewing them together. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: {
        0: "Statement 1 is false: a budget target says nothing about the service delivered.",
        2: "Statement 1 is false, so both cannot be correct.",
        3: "Statement 2 is true: a balanced set of targets is a standard approach."
      },
      why: "A public body exists to deliver services, so no single financial aim captures its purpose; a balanced set of targets, reviewed together, shows the trade-offs.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-14", o: "e3b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a usual consequence of a public body having many objectives?",
      options: [
        "Priorities have to be agreed",
        "Success on one objective may mean less on another",
        "Performance can be judged with one simple measure",
        "Managers may favour the objectives that are measured"
      ],
      answer: 2,
      wrong: {
        0: "Many objectives must be ranked or weighted.",
        1: "Conflicting objectives trade off against each other.",
        3: "Measured objectives tend to attract effort."
      },
      why: "Many objectives make one simple measure impossible; performance must be judged on several measures together, which is the core difficulty.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-15", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Harlowen Water, a public water authority, must keep bills low, maintain its pipes and protect rivers. Its chief executive is judged only on keeping bills low and has cut pipe maintenance. What is the best way to correct this?",
      options: [
        "Judge the chief executive on maintenance spending only",
        "Set targets for bills, pipes and rivers together",
        "Drop the objective of keeping bills low",
        "Judge the chief executive on the authority's surplus"
      ],
      answer: 1,
      wrong: {
        0: "One measure replaced by another would cause the opposite problem.",
        2: "Low bills remain a legitimate aim for customers and government.",
        3: "A surplus would reward the same cuts in maintenance."
      },
      why: "Judging on one objective led to the others being sacrificed; balanced targets covering every main objective make the trade-offs visible.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-01", o: "e3c", type: "num", marks: 2, diff: 1,
      stem: "Kelvarra High School spent $6,480,000 last year and had 1,200 pupils. What was its cost per pupil? Give your answer to the nearest $.",
      answer: { value: 5400, dp: 0, unit: "$" },
      steps: ["Cost per pupil = $6,480,000 ÷ 1,200 = $5,400."],
      why: "A unit cost divides total cost by units of service; it can be compared with earlier years and similar schools, allowing for differences between them.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-02", o: "e3c", type: "num", marks: 2, diff: 1,
      stem: "A community clinic spent $1,573,000 on 22,000 appointments in the year. What was its cost per appointment? Give your answer to two decimal places.",
      answer: { value: 71.5, dp: 2, unit: "$" },
      steps: ["Cost per appointment = $1,573,000 ÷ 22,000 = $71.50."],
      why: "Cost per unit of output relates resources used to service delivered, a standard measure for public bodies that earn no profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-03", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "A council's helpline cost $2,400,000 for 160,000 calls in Year 1 and $2,520,000 for 180,000 calls in Year 2. By how much did the cost per call change?",
      options: ["A rise of 5.0%", "A fall of 6.7%", "A fall of 7.1%", "A rise of 12.5%"],
      answer: 1,
      wrong: {
        0: "This is the change in total cost, not in cost per call.",
        2: "This divides the $1 fall by Year 2's $14 instead of Year 1's $15.",
        3: "This is the change in the number of calls."
      },
      why: "Cost per call fell from $2,400,000 ÷ 160,000 = $15.00 to $2,520,000 ÷ 180,000 = $14.00: a fall of $1 ÷ $15 = 6.7%.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-04", o: "e3c", type: "num", marks: 2, diff: 1,
      stem: "Lantrova Aid, a charity, spent $3,600,000 in total last year, of which $3,150,000 went on its charitable activities and the rest on fundraising and administration. What percentage of its total spending went on charitable activities? Give your answer to one decimal place.",
      answer: { value: 87.5, dp: 1, unit: "%" },
      steps: ["Share = $3,150,000 ÷ $3,600,000 x 100 = 87.5%."],
      why: "Donors and regulators often look at how much of a charity's spending reaches its cause rather than going on raising funds and running the organisation.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-05", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "A government publishes a league table of schools ranked by exam pass rates. What is the main weakness of judging schools this way?",
      options: [
        "Exam passes cannot be counted reliably",
        "Pass rates are an input measure",
        "League tables cannot rank more than a few schools",
        "It ignores differences in pupils and areas"
      ],
      answer: 3,
      wrong: {
        0: "Exam passes are easy to count; that is why they are used.",
        1: "Pass rates are an outcome measure, not an input.",
        2: "League tables can rank any number of schools."
      },
      why: "Schools with very different intakes are compared as if alike, and staff may focus on what the table measures, such as entering pupils only for exams they will pass.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-06", o: "e3c", type: "match", marks: 2, diff: 1,
      stem: "Classify each measure used by a hospital's hip surgery unit.",
      rows: [
        "Spending on medical supplies",
        "Share of patients walking unaided six months after surgery",
        "Number of hip operations carried out",
        "Nursing hours bought from an agency"
      ],
      cols: ["Input", "Output", "Outcome"],
      answer: [0, 2, 1, 0],
      why: "Supplies and nursing hours are resources used (inputs); operations carried out are the service delivered (output); walking unaided later is the effect on patients (outcome).",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-07", o: "e3c", type: "num", marks: 2, diff: 2,
      stem: "An ambulance service answered 3,000 urban calls with an average response time of 7 minutes and 1,000 rural calls with an average of 15 minutes. What was its average response time across all 4,000 calls? Give your answer in minutes to one decimal place.",
      answer: { value: 9, dp: 1, unit: "minutes" },
      steps: [
        "Total minutes = 3,000 x 7 + 1,000 x 15 = 21,000 + 15,000 = 36,000.",
        "Average = 36,000 ÷ 4,000 = 9.0 minutes."
      ],
      why: "The overall average weights each area by its calls; a simple average of 7 and 15 (11 minutes) would overstate it. Reporting each area separately shows where performance is weaker.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-08", o: "e3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are reasons profit-based measures are unsuitable for judging most public bodies?",
      options: [
        "Their purpose is to provide a service, not to make a profit",
        "They have no costs to record",
        "Services are often free or below cost, so revenue does not show their value",
        "Taxpayers are not concerned with cost",
        "Profit cannot be calculated for any public body"
      ],
      answer: [0, 2],
      wrong: {
        1: "Public bodies incur and record large costs.",
        3: "Taxpayers care about cost, which is why value for money matters.",
        4: "Profit can be calculated where there is revenue; it just says little about performance."
      },
      why: "With no profit objective and little or no charge for services, revenue does not reflect the value delivered, so profit or ROI says little about how well the body performs.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-09", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Two councils collect household waste. Mardessa Council's cost per tonne collected is 20% higher than Pennavik Council's. Which fact would most weaken the conclusion that Mardessa is less efficient?",
      options: [
        "Mardessa's homes are spread across long rural routes",
        "Mardessa's annual report is published later than Pennavik's",
        "Mardessa's managers have worked there longer",
        "Mardessa collects waste on the same days of the week"
      ],
      answer: 0,
      wrong: {
        1: "When the report is published does not change the cost of collection.",
        2: "Managers' length of service does not explain a cost difference.",
        3: "Collection days do not affect the cost per tonne."
      },
      why: "Benchmarking must compare like with like: long rural routes raise the cost of collecting each tonne whatever the council's efficiency.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-10", o: "e3c", type: "num", marks: 2, diff: 2,
      stem: "A job training programme cost $900,000. Of its 600 trainees, 240 were in work six months after finishing. What was the cost per trainee in work? Give your answer to the nearest $.",
      answer: { value: 3750, dp: 0, unit: "$" },
      steps: ["Cost per trainee in work = $900,000 ÷ 240 = $3,750 (against $1,500 per trainee enrolled)."],
      why: "Dividing cost by successful outcomes, rather than by trainees enrolled, links spending to what the programme is for.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-11", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Comparing a public body with similar bodies can show where it could improve. 2: Once a public body meets all its government targets, its performance needs no further review. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: targets can be gamed and do not cover everything that matters.",
        2: "Statement 2 is false, so both cannot be correct.",
        3: "Statement 1 is true: benchmarking shows better practice elsewhere."
      },
      why: "Benchmarking against similar bodies reveals scope to improve, but meeting targets is not proof of good service, as targets are partial and can be met in ways that harm it.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-12", o: "e3c", type: "mc", marks: 2, diff: 1,
      stem: "Which measure best shows the quality, rather than the quantity, of a public library's service?",
      options: [
        "Number of books lent",
        "Number of opening hours",
        "Users' satisfaction with the help received",
        "Number of computers available"
      ],
      answer: 2,
      wrong: {
        0: "Books lent is a count of output, not of how good the service is.",
        1: "Opening hours are a measure of availability, an output.",
        3: "Computers are an input."
      },
      why: "Satisfaction surveys capture users' view of how well they were served, which counts of activity or resources cannot show.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-13", o: "e3c", type: "num", marks: 2, diff: 1,
      stem: "A public leisure service received 168 complaints from 56,000 users in the year. How many complaints were received per 1,000 users? Give your answer to one decimal place.",
      answer: { value: 3, dp: 1, unit: "per 1,000" },
      steps: ["Complaints per 1,000 users = 168 ÷ 56,000 x 1,000 = 3.0."],
      why: "Expressing complaints per 1,000 users allows a fair comparison over time and with services of different sizes.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-14", o: "e3c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a suitable measure for a charity that runs night shelters for homeless people?",
      options: [
        "Cost per bed-night provided",
        "Return on capital employed",
        "Share of guests moved into settled housing",
        "Share of nights the shelters are full"
      ],
      answer: 1,
      wrong: {
        0: "Cost per bed-night is a useful efficiency measure.",
        2: "Moving guests into housing is a key outcome.",
        3: "Occupancy shows how well capacity is used."
      },
      why: "The charity does not aim to earn a return on its assets, so ROCE says nothing about how well it helps homeless people.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-15", o: "e3c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about measuring public sector performance true or false?",
      rows: [
        "A fall in cost per patient always means better performance.",
        "Unit costs allow comparison with earlier years and with similar bodies.",
        "Outcome measures may be affected by factors outside the body's control.",
        "Non-financial indicators matter less in public bodies than in companies."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Lower unit cost may come from lower quality. Unit costs support comparison. Outcomes depend partly on outside factors. With no profit objective, non-financial indicators matter more in public bodies, not less.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-01", o: "e3d", type: "match", marks: 2, diff: 1,
      stem: "A council grits roads in winter. Match each measure to the part of value for money it tests.",
      rows: [
        "Fall in winter road accidents",
        "Price paid per tonne of salt compared with budget",
        "Kilometres of road gritted per crew shift"
      ],
      cols: ["Economy", "Efficiency", "Effectiveness"],
      answer: [2, 0, 1],
      why: "The price of salt concerns the cost of inputs (economy); kilometres per shift relate output to input (efficiency); fewer accidents show the objective being achieved (effectiveness).",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-02", o: "e3d", type: "mc", marks: 2, diff: 1,
      stem: "The extent to which a public service achieves its objectives is its ________. Which word correctly completes this sentence?",
      options: ["economy", "efficiency", "equity", "effectiveness"],
      answer: 3,
      wrong: {
        0: "Economy is about the cost of inputs.",
        1: "Efficiency relates outputs to inputs.",
        2: "Equity concerns fairness in who receives services, not achieving objectives."
      },
      why: "Effectiveness compares what the service achieves with what it set out to achieve: its outcomes against its objectives.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-03", o: "e3d", type: "num", marks: 2, diff: 1,
      stem: "Selvanna Council bought 2,400 tonnes of road salt for $204,000. Its budget allowed $80 a tonne. What price per tonne did it pay? Give your answer to the nearest $.",
      answer: { value: 85, dp: 0, unit: "$" },
      steps: ["Price per tonne = $204,000 ÷ 2,400 = $85, which is $5 above budget."],
      why: "The price paid for an input against budget or other buyers is an economy measure; paying more than planned for the same quality is poor economy.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-04", o: "e3d", type: "num", marks: 2, diff: 1,
      stem: "Eighteen refuse collection crews emptied 1,512,000 bins in the year. How many bins did each crew empty on average? Give your answer to the nearest whole number.",
      answer: { value: 84000, dp: 0, unit: "bins" },
      steps: ["Bins per crew = 1,512,000 ÷ 18 = 84,000."],
      why: "Output per unit of input, here bins per crew, is an efficiency measure.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-05", o: "e3d", type: "num", marks: 2, diff: 1,
      stem: "Of 640 offenders who completed a rehabilitation programme, 416 did not reoffend within two years. What percentage did not reoffend? Give your answer to one decimal place.",
      answer: { value: 65, dp: 1, unit: "%" },
      steps: ["Share = 416 ÷ 640 x 100 = 65.0%."],
      why: "Not reoffending is the result the programme aims for, so this is an effectiveness measure (a surrogate for rehabilitation).",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-06", o: "e3d", type: "mc", marks: 2, diff: 2,
      stem: "A council switches to a cheaper road salt that works less well in very cold weather. Its spending on salt falls, but winter road accidents rise. What has happened?",
      options: [
        "Economy has improved but effectiveness has fallen",
        "Efficiency has improved and so has effectiveness",
        "Effectiveness has improved but economy has fallen",
        "Economy and effectiveness have both improved"
      ],
      answer: 0,
      wrong: {
        1: "More accidents show effectiveness has fallen.",
        2: "This is the wrong way round: cheaper salt is better economy; more accidents is worse effectiveness.",
        3: "More accidents mean effectiveness has worsened."
      },
      why: "Cheaper inputs improve economy, but a lower-quality input that fails to meet the objective harms effectiveness: value for money needs all three Es.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-07", o: "e3d", type: "mr", marks: 2, diff: 2,
      stem: "A hospital measures its efficiency as the relationship between the resources it uses, or their cost, and the patients it treats. Which TWO of the following are measures of its efficiency?",
      options: [
        "Price paid per hour of agency nursing",
        "Patients treated per nurse",
        "Share of patients readmitted within 30 days",
        "Cost per patient treated",
        "Total spending compared with budget"
      ],
      answer: [1, 3],
      wrong: {
        0: "The price paid for an input is economy.",
        2: "Readmission rates show whether treatment worked: effectiveness.",
        4: "Spending against budget concerns economy and financial control."
      },
      why: "Efficiency relates outputs to inputs: patients treated per nurse, or its reverse, cost per patient treated.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-08", o: "e3d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes value for money in a public body?",
      options: [
        "Spending as little as possible",
        "Meeting every government target",
        "Breaking even each year",
        "The best mix of the three Es"
      ],
      answer: 3,
      wrong: {
        0: "That is economy alone; low spending can mean a poor service.",
        1: "Targets are partial and can be met without good value.",
        2: "Breaking even is a financial result, not a measure of value delivered."
      },
      why: "Value for money is getting the best services from the resources available, judged by economy, efficiency and effectiveness together.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-09", o: "e3d", type: "num", marks: 2, diff: 2,
      stem: "A food safety team cost $840,000 for 12,000 inspections in Year 1 and $900,000 for 13,500 inspections in Year 2. By what percentage did the cost per inspection fall? Give your answer to one decimal place.",
      answer: { value: 4.8, dp: 1, unit: "%" },
      steps: [
        "Year 1 cost per inspection = $840,000 ÷ 12,000 = $70.00.",
        "Year 2 cost per inspection = $900,000 ÷ 13,500 = $66.67.",
        "Fall = ($70.00 − $66.67) ÷ $70.00 x 100 = 4.8%."
      ],
      why: "Cost per inspection relates inputs to outputs, so its fall shows improved efficiency, although total spending rose.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-10", o: "e3d", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about the three Es true or false?",
      rows: [
        "Economy is about the cost of inputs.",
        "Efficiency compares outputs with inputs.",
        "Effectiveness can be judged without reference to objectives.",
        "Improving economy always improves effectiveness."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Economy concerns input costs and efficiency the ratio of output to input. Effectiveness is measured against objectives, and cheaper inputs can harm it.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-11", o: "e3d", type: "mc", marks: 2, diff: 2,
      stem: "A police force's pay costs are unchanged, arrests per officer have risen by 10%, and recorded crime is unchanged. Which aspect of value for money has improved?",
      options: [
        "Economy",
        "Efficiency",
        "Effectiveness",
        "None of the three Es"
      ],
      answer: 1,
      wrong: {
        0: "Pay costs are unchanged, so economy has not changed.",
        2: "Recorded crime, the outcome, is unchanged.",
        3: "Output per officer has risen, which is an improvement in efficiency."
      },
      why: "More arrests per officer is more output per unit of input; effectiveness has not visibly improved, as crime is unchanged.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-12", o: "e3d", type: "num", marks: 2, diff: 1,
      stem: "A council buys 50,000 school meal ingredient packs a year. A new supplier charges $2.30 a pack, of the same quality, against $2.50 before. How much does the council save a year? Give your answer to the nearest $.",
      answer: { value: 10000, dp: 0, unit: "$" },
      steps: ["Saving = 50,000 x ($2.50 − $2.30) = 50,000 x $0.20 = $10,000."],
      why: "Buying inputs of the same quality for less is an improvement in economy.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-13", o: "e3d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A service can be efficient without being effective. 2: Value for money means spending as little as possible. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: spending little is economy only.",
        2: "Statement 2 is false, so both cannot be correct.",
        3: "Statement 1 is true: much output can still fail the objective."
      },
      why: "A service can turn inputs into many outputs that fail to achieve its aims; value for money needs economy, efficiency and effectiveness together, not just low spending.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-14", o: "e3d", type: "mc", marks: 2, diff: 2,
      stem: "A council's target is to decide 92% of planning applications within eight weeks. It decided 1,035 of its 1,150 applications within that time. Which is correct?",
      options: [
        "10.0% were decided in time, below target",
        "90.0% were decided in time, below target",
        "92.0% were decided in time, on target",
        "111.1% were decided in time, above target"
      ],
      answer: 1,
      wrong: {
        0: "10.0% is the share decided late, not in time.",
        2: "The actual share is 90.0%, not the 92% target.",
        3: "This divides the total by those decided in time, the wrong way round."
      },
      why: "1,035 ÷ 1,150 = 90.0%, two points below the 92% target: an effectiveness measure of meeting the time objective.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-15", o: "e3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are economy measures for a public university?",
      options: [
        "Students taught per lecturer",
        "Cost per hour of hired lecture rooms against budget",
        "Share of graduates in work six months after graduating",
        "Price paid per software licence compared with other universities",
        "Cost per graduate"
      ],
      answer: [1, 3],
      wrong: {
        0: "Output per member of staff is efficiency.",
        2: "Graduate employment is an outcome: effectiveness.",
        4: "Cost per unit of output is efficiency."
      },
      why: "Economy concerns acquiring inputs, such as rooms and software, at the lowest cost for the quality needed, judged against budget or other buyers.",
      rev: ["solve", "fact"]
    },
    // added 2026-11-24: cases (Section A style)
    {
      id: "e3a-16", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Harcastle Museum is run by a local council. Its main objective is 'to inspire curiosity about the region's history'. The council judges the museum on its visitor numbers, which rose by 30% this year after free entry was offered to school groups; many classes stayed for less than an hour. Which of the following is the MAIN problem with judging the museum on visitor numbers?",
      options: [
        "Visitor numbers cannot be counted reliably at a museum",
        "The objective is financial, so a non-financial measure is unsuitable",
        "Visitor numbers show attendance, not whether curiosity was inspired",
        "Visitor numbers measure economy rather than effectiveness"
      ],
      answer: 2,
      wrong: {
        0: "Visitors are easy to count; the problem is what the count shows.",
        1: "The objective is not financial; that is why it is hard to measure.",
        3: "Economy concerns the cost of inputs; visitor numbers are an output."
      },
      why: "Where an objective cannot be measured directly, a surrogate measure is used. Visitor numbers count outputs, so they can rise, as here, without the objective being met any better.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-16", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Wenlow Housing Trust, a charity, runs night shelters. Its objectives are to house as many people as possible, to give each guest good support towards a settled home, and to keep administration below 10% of spending. Its largest funder now requires it to report only the number of nights of shelter provided each quarter. Which of the following is the MOST likely effect on the trust's managers?",
      options: [
        "They put more beds ahead of the quality of support",
        "They give equal weight to all three objectives",
        "They stop recording administration costs",
        "They raise the quality of support to win more funding"
      ],
      answer: 0,
      wrong: {
        1: "Managers tend to favour the objective that is measured and reported, not all three equally.",
        2: "Administration costs are still recorded for the accounts; the measure affects what managers focus on.",
        3: "The funder measures nights provided, not support, so support is more likely to suffer than improve."
      },
      why: "With several objectives and no common measure, managers give most attention to what is measured and reported. Reporting only nights provided pulls effort away from the quality of support.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-16", o: "e3d", type: "mc", marks: 2, diff: 2,
      stem: "Ravelston Council's annual report claims that its waste service 'achieved better economy' because it spent $0.4m less than last year. The saving came from buying fewer, cheaper bin lorries, which break down more often, and from collecting bins every two weeks instead of every week. Which of the following statements about the claim is correct?",
      options: [
        "It is unproven: economy needs inputs of the right quality",
        "It holds: economy means spending as little as possible on inputs",
        "It holds: fewer collections show greater economy",
        "It is unproven: economy is output achieved per $ spent"
      ],
      answer: 0,
      wrong: {
        1: "This definition is incomplete: economy is acquiring inputs of the right quality and quantity at the lowest cost.",
        2: "Fewer collections are a cut in output, which bears on efficiency and effectiveness, not on the cost of inputs.",
        3: "Output per $ spent relates outputs to inputs, which is efficiency."
      },
      why: "Economy is acquiring resources of the right quality and quantity at the lowest cost. Lorries that break down more often may not be of the right quality, so spending less alone does not prove better economy.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-17", o: "e3d", type: "match", marks: 2, diff: 2,
      stem: "Ravelston Council wants to judge the value for money of its waste service. Its objective is to collect all household waste on the scheduled day and to recycle at least half of it. Is each proposed measure mainly a measure of economy, efficiency or effectiveness?",
      rows: [
        "Price paid per new wheeled bin",
        "Bins emptied per crew per day",
        "Share of waste recycled against the 50% target",
        "Tonnes of waste collected per $1,000 spent on the service"
      ],
      cols: ["Economy", "Efficiency", "Effectiveness"],
      answer: [0, 1, 2, 1],
      why: "The price of an input is economy; bins per crew and tonnes per $1,000 spent relate outputs to inputs (efficiency); the recycling rate against target shows how far the objective is met (effectiveness).",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-18", o: "e3d", type: "num", marks: 2, diff: 1,
      stem: "Eastcombe Council delivers hot meals to elderly residents. Last year its staff cost $780,000, vans and fuel $214,000 and food $146,000, and it delivered 186,000 meals. The council compares the service with neighbouring councils to judge its efficiency. What was the cost per meal delivered? Give your answer in $ to two decimal places.",
      answer: { value: 6.13, dp: 2, unit: "$" },
      steps: [
        "Total cost = $780,000 + $214,000 + $146,000 = $1,140,000.",
        "Cost per meal = $1,140,000 ÷ 186,000 = $6.129, so $6.13."
      ],
      why: "Cost per unit of output relates inputs to outputs, so it is a measure of efficiency; it is compared with other councils or earlier years.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-e3-01", area: "e", o: ["e3a", "e3c", "e3d"],
      scenario: "Halvesta District Council runs three leisure centres. Its stated aim for them is to improve the health and wellbeing of residents. The council's finance team has produced the figures below for the last two years and wants to know whether the centres gave better value for money in 20X6. Energy is bought on a council-wide contract.",
      table: { caption: "Halvesta District Council: leisure centres", head: ["Item", "20X5", "20X6"], rows: [["Total running cost", "$3,600,000", "$3,744,000"], ["Staff (full-time equivalents)", 60, 62], ["Staff costs", "$1,980,000", "$2,108,000"], ["Visits", "480,000", "520,000"], ["Price paid for energy per kWh", "$0.20", "$0.18"], ["Residents using a centre at least monthly", "22%", "21%"]] },
      items: [
        {
          id: "mtq-e3-01-1", type: "num", marks: 2, diff: 1,
          stem: "What was the running cost per visit in 20X6? Give your answer to two decimal places.",
          answer: { value: 7.2, dp: 2, unit: "$" },
          steps: [
            "Cost per visit = $3,744,000 ÷ 520,000 = $7.20.",
            "In 20X5 it was $3,600,000 ÷ 480,000 = $7.50."
          ],
          why: "Cost per visit relates inputs to outputs, an efficiency measure; it fell by $0.30 although total cost rose.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e3-01-2", type: "num", marks: 2, diff: 1,
          stem: "How many visits were there per full-time equivalent member of staff in 20X6? Give your answer to the nearest whole number.",
          answer: { value: 8387, dp: 0, unit: "visits" },
          steps: [
            "Visits per staff member = 520,000 ÷ 62 = 8,387.1, so 8,387.",
            "In 20X5 it was 480,000 ÷ 60 = 8,000."
          ],
          why: "Output per unit of staff input is an efficiency measure; it rose by about 4.8%.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e3-01-3", type: "match", marks: 2, diff: 2,
          stem: "Match each of Halvesta's measures to the part of value for money it tests.",
          rows: [
            "Visits per full-time equivalent member of staff",
            "Price paid for energy per kWh",
            "Share of residents using a centre at least monthly",
            "Average staff cost per full-time equivalent"
          ],
          cols: ["Economy", "Efficiency", "Effectiveness"],
          answer: [1, 0, 2, 0],
          why: "Visits per staff member relate output to input (efficiency). Energy price and average pay are the cost of inputs (economy). Residents' regular use is the nearest measure here to the health aim (effectiveness).",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e3-01-4", type: "mc", marks: 2, diff: 2,
          stem: "Which conclusion about the leisure centres in 20X6 is best supported by the figures?",
          options: [
            "Value for money improved on all three Es",
            "Efficiency fell, but effectiveness improved",
            "Efficiency improved, but reach among residents slipped",
            "Economy fell on both energy and staff costs"
          ],
          answer: 2,
          wrong: {
            0: "The share of residents using a centre fell, so effectiveness did not clearly improve.",
            1: "Cost per visit fell and visits per staff rose, so efficiency improved.",
            3: "Energy was cheaper per kWh; only average staff cost rose (from $33,000 to $34,000)."
          },
          why: "Cost per visit fell and visits per staff rose (efficiency), energy was cheaper (economy), but fewer residents use the centres regularly, so more visits came from fewer people.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e3-01-5", type: "mr", marks: 2, diff: 3,
          stem: "Which TWO of the following are problems in judging whether the centres meet the council's aim of improving residents' health and wellbeing?",
          options: [
            "Health and wellbeing cannot be measured directly, so a surrogate such as use must stand in",
            "Cost per visit cannot be calculated from the figures",
            "More visits may come from the same regular users rather than more residents",
            "Leisure centres have no inputs to measure",
            "Economy and efficiency mean the same thing"
          ],
          answer: [0, 2],
          wrong: {
            1: "Cost per visit can be calculated: total running cost ÷ visits.",
            3: "Staff, energy and running costs are all inputs.",
            4: "Economy concerns input costs; efficiency relates outputs to inputs."
          },
          why: "The aim is a non-quantifiable outcome, so surrogate measures must be used; and visit counts can rise while the share of residents reached falls, as here.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-e3-02", area: "e", o: ["e3a", "e3c", "e3d"],
      scenario: "Thornbury Council runs evening courses for adults, from languages to bookkeeping, most of them leading to a qualification. The service's objective is 'to help adults gain the skills and qualifications they need for work'. In 20X6 the council made two changes to cut costs. It moved courses from a rented college building into local schools, which are free in the evenings but have poorer equipment, and it merged small classes so that each tutor teaches more learners. Tutors received a national pay rise. The service's director, Priya, told councillors that 'value for money has improved, because each enrolment now costs less'. Tutors say that larger classes leave less time to help learners who fall behind, and some learners have complained that the school rooms lack computers. The council's figures for the last two years are below; learners who complete a course sit its qualification at the end.",
      table: { caption: "Thornbury Council: adult education service", head: ["Item", "20X5", "20X6"], rows: [["Tutor hours paid", "20,000", "19,200"], ["Tutor pay per hour ($)", "30.00", "32.00"], ["Venue costs ($)", "150,000", "120,000"], ["Administration costs ($)", "90,000", "90,000"], ["Total cost ($)", "840,000", "824,400"], ["Budget ($)", "850,000", "830,000"], ["Learners enrolled", "6,000", "6,300"], ["Learners completing their course", "4,800", "4,725"], ["Learners gaining a qualification", "3,600", "3,402"]] },
      items: [
        {
          id: "mtq-e3-02-1", type: "num", marks: 2, diff: 1,
          stem: "What was the total cost per learner enrolled in 20X6? Give your answer in $ to two decimal places.",
          answer: { value: 130.86, dp: 2, unit: "$" },
          steps: [
            "Cost per enrolment = $824,400 ÷ 6,300 = $130.857, so $130.86.",
            "(20X5: $840,000 ÷ 6,000 = $140.00.)"
          ],
          why: "Total cost per learner enrolled relates inputs to an output, so it measures efficiency; it fell, as Priya says.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e3-02-2", type: "mc", marks: 2, diff: 2,
          stem: "What was the total cost per learner gaining a qualification in 20X6?",
          options: ["$174.48", "$180.60", "$242.33", "$130.86"],
          answer: 2,
          wrong: {
            0: "This divides by learners completing their course; not all of them gained the qualification.",
            1: "This uses tutor pay only; the measure takes the service's total cost.",
            3: "This is the cost per learner enrolled, not per learner gaining a qualification."
          },
          why: "Cost per qualification = $824,400 ÷ 3,402 = $242.33, up from $840,000 ÷ 3,600 = $233.33 in 20X5: each successful outcome cost more.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e3-02-3", type: "match", marks: 2, diff: 2,
          stem: "Is each of the following mainly a measure of economy, efficiency or effectiveness for Thornbury's service?",
          rows: [
            "Tutor pay per hour",
            "Learners enrolled per $1,000 of total cost",
            "Learners enrolled per 100 tutor hours",
            "Share of learners enrolled who gain a qualification"
          ],
          cols: ["Economy", "Efficiency", "Effectiveness"],
          answer: [0, 1, 1, 2],
          why: "The price of an input (tutor time) is economy; learners per $1,000 of cost and learners per tutor hour relate outputs to inputs (efficiency); the share gaining a qualification shows how far the objective is met (effectiveness).",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-02-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following conclusions about 20X6 compared with 20X5 are supported by the figures?",
          options: [
            "Economy improved on venues but worsened on tutor pay",
            "Effectiveness fell: the share gaining a qualification fell from 60% to 54%",
            "Efficiency fell, as the cost per learner enrolled rose",
            "The service spent more than its budget in 20X6",
            "The share of learners completing their course rose"
          ],
          answer: [0, 1],
          wrong: {
            2: "Cost per learner enrolled fell from $140.00 to $130.86, and learners per tutor hour rose: efficiency improved.",
            3: "Total cost of $824,400 was below the budget of $830,000.",
            4: "Completion fell from 80% (4,800 ÷ 6,000) to 75% (4,725 ÷ 6,300)."
          },
          why: "Venue costs fell by $30,000 while tutor pay rose from $30 to $32 an hour (economy mixed). Qualifications fell from 3,600 ÷ 6,000 = 60% to 3,402 ÷ 6,300 = 54% (effectiveness down).",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e3-02-5", type: "mc", marks: 2, diff: 3,
          stem: "Which of the following is the BEST response to Priya's claim that value for money has improved?",
          options: [
            "It is supported, as the service cost less in total than in 20X5",
            "It is supported, as a fall in cost per enrolment proves value for money",
            "It is not supported, as tutor pay per hour rose",
            "It is not fully supported, as the cost per qualification gained rose"
          ],
          answer: 3,
          wrong: {
            0: "Lower total cost shows nothing about the outcomes achieved with it.",
            1: "Cost per enrolment is one efficiency measure; value for money needs effectiveness too.",
            2: "The pay rise is one economy point, outweighed in part by cheaper venues; it is not the main weakness."
          },
          why: "Value for money needs economy, efficiency and effectiveness together. Efficiency improved, but fewer learners gained a qualification, so the cost per qualification rose: the main objective is met less well.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: [
    {
      id: "cr-e3-01", area: "e", o: ["e3a", "e3b", "e3c", "e3d"],
      scenario: "Ambrevale Health Board is a public body that runs community physiotherapy clinics. Patients are referred by their doctors, usually after an injury or an operation, and receive a course of treatment sessions until they are discharged. The board's objectives for the service are to treat patients promptly, to restore their mobility and to keep within its budget. National guidance sets two targets: the average wait from referral to first session should not exceed 6 weeks, and at least 80% of patients should meet the mobility goal agreed with their therapist by the time they are discharged. In 20X6 the board tried to cut its waiting list. It recruited two extra therapists on a new, higher pay scale needed to attract staff, moved some clinics into cheaper premises, and cut the standard length of a session from 45 to 30 minutes so that each therapist could see more patients. Patient groups have complained that the shorter sessions leave too little time for treatment and that the new premises are hard to reach by public transport. Therapists say that much of each shorter session now goes on paperwork, and two experienced therapists left during 20X6. The service is funded from the board's general budget, so any overspend must be met by cuts elsewhere. Each year the regional health authority publishes a league table that ranks boards on their waiting times. The board's chair says the changes have given 'clearly better value for money'. The board's figures for the last two years are below.",
      table: {
        caption: "Ambrevale Health Board: community physiotherapy",
        head: ["Item", "20X5", "20X6"],
        rows: [
          ["Therapists (full-time equivalents)", 40, 42],
          ["Therapists' pay ($'000)", "1,920", "2,100"],
          ["Premises and other running costs ($'000)", "480", "420"],
          ["Budget for the service ($'000)", "2,450", "2,500"],
          ["Treatment sessions delivered", "48,000", "56,000"],
          ["Patients discharged", "6,000", "6,400"],
          ["Patients meeting their mobility goal at discharge", "4,800", "4,672"],
          ["Average wait from referral to first session (weeks)", 7, 5],
          ["Complaints received", 60, 96]
        ]
      },
      items: [
        {
          id: "cr-e3-01-1", type: "fill", marks: 8, diff: 2, unit: "20X6",
          stem: "Calculate the following measures for 20X6, and state whether each is mainly a measure of economy, efficiency or effectiveness.",
          lines: [
            { t: "Average pay per therapist ($'000, one decimal place)", gap: { value: 50, dp: 1 } },
            { t: "Average pay per therapist measures", gap: { choose: ["Economy", "Efficiency", "Effectiveness"], answer: 0 } },
            { t: "Total cost per treatment session ($, two decimal places)", gap: { value: 45, dp: 2 } },
            { t: "Total cost per treatment session measures", gap: { choose: ["Economy", "Efficiency", "Effectiveness"], answer: 1 } },
            { t: "Treatment sessions per therapist (nearest whole number)", gap: { value: 1333, dp: 0 } },
            { t: "Treatment sessions per therapist measures", gap: { choose: ["Economy", "Efficiency", "Effectiveness"], answer: 1 } },
            { t: "Patients meeting their mobility goal as a % of patients discharged (one decimal place)", gap: { value: 73, dp: 1 } },
            { t: "Patients meeting their mobility goal measures", gap: { choose: ["Economy", "Efficiency", "Effectiveness"], answer: 2 } }
          ],
          steps: [
            "Average pay = 2,100 ÷ 42 = $50.0 thousand (20X5: 1,920 ÷ 40 = $48.0 thousand): the cost of an input, economy.",
            "Total cost = 2,100 + 420 = 2,520 thousand; cost per session = $2,520,000 ÷ 56,000 = $45.00 (20X5: $2,400,000 ÷ 48,000 = $50.00): input per unit of output, efficiency.",
            "Sessions per therapist = 56,000 ÷ 42 = 1,333.3, so 1,333 (20X5: 1,200): output per unit of input, efficiency.",
            "Mobility goal met = 4,672 ÷ 6,400 x 100 = 73.0% (20X5: 4,800 ÷ 6,000 = 80.0%): achievement of an objective, effectiveness."
          ],
          why: "Economy concerns the cost of inputs, efficiency the ratio of inputs to outputs, and effectiveness how far the service achieves its objectives.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-e3-01-2", type: "write", marks: 6, diff: 2,
          stem: "Using your calculations and the other information in the scenario, assess whether the physiotherapy service gave better value for money in 20X6 than in 20X5, and comment on the chair's claim. Points made correctly on your own figures from the first task earn the marks, even if those figures are wrong.",
          guide: [
            { p: "Economy worsened on staff: average pay per therapist rose from $48,000 to about $50,000 under the higher pay scale, though needed to recruit.", m: 1 },
            { p: "Economy improved on premises: other running costs fell from $480,000 to $420,000 after the move to cheaper premises.", m: 1 },
            { p: "Efficiency improved: cost per session fell from $50.00 to about $45.00 and sessions per therapist rose from 1,200 to about 1,333.", m: 1 },
            { p: "But the efficiency gain comes largely from shorter sessions (30 rather than 45 minutes): a session is not the same output as before, so the comparison flatters 20X6.", m: 1 },
            { p: "Waiting improved: the average wait fell from 7 to 5 weeks, now within the 6-week target. Credit it under effectiveness (the objective of prompt treatment) or efficiency (how quickly the service's resources reach patients), with the reason given.", m: 1 },
            { p: "Effectiveness on mobility fell: the share meeting their goal dropped from 80.0% to about 73.0%, below the 80% target; fewer patients met their goal (4,672 against 4,800) although more were treated.", m: 1 },
            { p: "Sessions per patient rose from 8.0 to 8.75: patients needed more, shorter sessions, which suggests treatment is less effective per session.", m: 1 },
            { p: "Cost per patient discharged barely fell ($400 to about $394), and cost per patient meeting their mobility goal rose from $500 to about $539: each successful outcome cost more.", m: 1 },
            { p: "Complaints rose from 60 to 96 (from 10 to 15 per 1,000 patients), supporting concerns about session length and access to premises.", m: 1 },
            { p: "Quality risks not in the figures: much of each shorter session goes on paperwork, and two experienced therapists left during the year.", m: 1 },
            { p: "Total spending of $2,520,000 exceeded the $2,500,000 budget by $20,000 in 20X6, whereas 20X5's $2,400,000 was within its $2,450,000 budget.", m: 1 },
            { p: "Conclusion: the chair's claim is not supported; it rests on the published waiting time and cost per session (outputs), while effectiveness on the main health objective, the most important E, has fallen.", m: 1 }
          ],
          model: "Economy is mixed. Average pay per therapist rose from $48,000 to $50,000 because the extra therapists had to be recruited on a higher pay scale, so staff inputs cost more. Against this, premises and other running costs fell from $480,000 to $420,000 after the move to cheaper premises. Total spending rose to $2,520,000, $20,000 over the budget of $2,500,000, whereas in 20X5 the service spent $2,400,000 against a budget of $2,450,000.\n\nEfficiency appears to have improved strongly: cost per session fell from $50.00 to $45.00 and each therapist delivered 1,333 sessions instead of 1,200. However, much of this comes from cutting sessions from 45 to 30 minutes. A shorter session is a smaller unit of output, so the figures overstate the real gain. Patients now need 8.75 sessions each on average, against 8.0 before, so cost per patient discharged fell only from $400 to about $394, and cost per patient who met their mobility goal rose from $500 to about $539.\n\nEffectiveness is where the picture worsens. The average wait fell from 7 to 5 weeks, meeting the 6-week target, which is a real improvement; I treat it as effectiveness because prompt treatment is one of the board's objectives, though it can also be seen as efficiency, since it shows how quickly the service's resources reach patients. But the share of patients meeting their mobility goal fell from 80.0% to 73.0%, below the 80% target; in absolute terms 4,672 patients met their goal against 4,800 the year before, even though 400 more were discharged. Complaints rose from 60 to 96, or from 10 to 15 per 1,000 patients, which supports the patient groups' concerns about session length and access. Therapists' time on paperwork and the loss of two experienced therapists suggest quality may fall further.\n\nThe chair's claim is therefore not supported. It rests on the waiting time the league table publishes and on cost per session, both outputs. The service is cheaper per session and quicker to reach, but it restores mobility less well, which is its main purpose. Value for money requires economy, efficiency and effectiveness together, and the fall in effectiveness outweighs the efficiency gain.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-e3-01-3", type: "write", marks: 6, diff: 2,
          stem: "Discuss the problems Ambrevale Health Board faces in measuring the performance of its physiotherapy service, given its several objectives, and suggest further measures it could use.",
          guide: [
            { p: "No profit measure: the service is funded from the board's budget and earns no revenue, so success must be judged against non-financial objectives.", m: 1 },
            { p: "The objectives conflict: prompt treatment, restored mobility and staying within budget pull against each other, as shorter sessions cut waits and cost but harmed mobility.", m: 1 },
            { p: "No common yardstick to weigh the objectives, so the board must agree priorities (for example, mobility before waiting times) with stakeholders.", m: 1 },
            { p: "Many stakeholders with different views: government targets, patients and patient groups, doctors who refer, therapists, taxpayers.", m: 1 },
            { p: "Restored mobility is hard to measure objectively: goals are agreed with each therapist and may be set lower to hit the 80% target (gaming).", m: 1 },
            { p: "Outcomes depend on outside factors (patients' age, injury, effort at home) and the mix of patients may change between years.", m: 1 },
            { p: "Mobility at discharge is a snapshot: gains may fade or appear later, so a measure at discharge alone is incomplete.", m: 1 },
            { p: "Targets focus effort on what is measured: the wait target was met by shortening sessions, at the expense of unmeasured quality.", m: 1 },
            { p: "The league table ranks boards on waiting times alone, which rewards the visible target and ignores mobility outcomes; boards serve different populations, so rankings can mislead.", m: 1 },
            { p: "Suggested measures: patient-reported mobility and satisfaction surveys some months after discharge; re-referral rate; average sessions per patient; cost per patient discharged and per patient meeting their goal; travel time or missed appointments at new premises; staff turnover and vacancies; time spent with each patient.", m: 2 },
            { p: "Benchmark against similar boards, allowing for differences in patients, and review a balanced set of measures together.", m: 1 }
          ],
          model: "As a public service funded from the board's budget, the physiotherapy clinics cannot be judged by profit, so the board must rely on measures of its objectives, and these create several problems.\n\nFirst, the objectives conflict. Treating patients promptly, restoring their mobility and keeping within budget pull in different directions. The 20X6 changes show this clearly: shorter sessions cut waiting times and cost per session but appear to have harmed patients' recovery. With no common measure such as profit to weigh one objective against another, the board must agree priorities with its stakeholders, and these have different views: the government sets targets, patients and patient groups want thorough treatment close to home, referring doctors want prompt and effective care, therapists want manageable workloads, and taxpayers want low cost.\n\nSecond, the main objective is hard to measure. Restored mobility is judged against a goal agreed with each therapist, which is partly subjective and open to gaming: goals could be set lower so that the 80% target is met. Outcomes also depend on factors outside the service's control, such as patients' age, the severity of injuries and how much they exercise at home, and the mix of patients may differ between years. Mobility at discharge is also only a snapshot: some patients lose the gains later, others improve after discharge. Third, targets steer behaviour: the waiting-time target was met by shortening sessions, a change in quality that the main measures did not capture. The regional league table, which ranks boards on waiting times alone, adds to this pressure and ignores differences in the patients each board serves.\n\nThe board could add measures that cover what is missing: patient-reported mobility and satisfaction surveys some months after discharge; the rate at which discharged patients are referred back; average sessions and treatment time per patient; cost per patient discharged and per patient meeting their goal; missed appointments and travel times to the new premises; and staff turnover and vacancies. It should benchmark these against similar boards, allowing for differences in patients, and review a balanced set of measures together rather than any one target.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "cr-e3-02", area: "e", o: ["e3a", "e3b", "e3c", "e3d"],
      scenario: "Kingsmere Council owns 12,000 homes that it rents to tenants, and its own repairs team carries out all repairs to them. The council's objectives for the team are to complete urgent repairs (such as a broken boiler or a leak) within 24 hours of the tenant's call, to fix each fault at the first visit, to keep within the team's budget, and to keep tenants satisfied with the service. In 20X6 the council made three changes. It moved to a new supplier of parts whose prices are 10% lower than the old supplier's for the same items. It bought scheduling software, at $120,000 a year, which plans each operative's route and sends the nearest free operative to urgent jobs. When four operatives left early in the year they were not replaced; instead the remaining operatives were offered paid overtime. Operatives also received a national pay award. The tenants' association has complained that some of the new parts fail within weeks, so that operatives must return to the same fault, and that operatives seem rushed. Repeat call-outs (a return visit within 30 days to the same fault) are counted as new jobs completed. The council's housing director has told councillors that the team 'delivered better value for money in 20X6, completing more repairs at a lower cost per job and responding faster to emergencies'. The team's figures for the last two years are below.",
      table: {
        caption: "Kingsmere Council: repairs team",
        head: ["Item", "20X6", "20X5"],
        rows: [
          ["Operatives (full-time equivalents)", "46", "50"],
          ["Basic pay ($)", "1,656,000", "1,750,000"],
          ["Overtime pay ($)", "138,000", "0"],
          ["Parts and materials ($)", "560,000", "600,000"],
          ["Vans, systems and other costs ($)", "470,000", "350,000"],
          ["Total cost ($)", "2,824,000", "2,700,000"],
          ["Budget ($)", "2,800,000", "2,750,000"],
          ["Jobs completed", "40,000", "36,000"],
          ["Urgent jobs", "10,000", "9,000"],
          ["Urgent jobs completed within 24 hours", "8,800", "7,200"],
          ["Jobs fixed at the first visit", "28,000", "27,000"],
          ["Repeat call-outs within 30 days", "4,000", "2,880"],
          ["Tenants satisfied with their repair (%)", "74", "78"]
        ]
      },
      items: [
        {
          id: "cr-e3-02-1", type: "write", marks: 3, diff: 1,
          stem: "Define the terms economy, efficiency and effectiveness, as used in judging value for money in the public sector.",
          guide: [
            { p: "Economy: acquiring resources (inputs) of the right quality and quantity at the lowest cost. ('Spending less' or 'minimising cost' alone is incomplete and earns no mark.)", m: 1 },
            { p: "Efficiency: the relationship between the outputs produced and the inputs used: the most output from given inputs, or the least input for a given output.", m: 1 },
            { p: "Effectiveness: the extent to which the outputs achieve the organisation's objectives (outcomes).", m: 1 }
          ],
          model: "Economy means acquiring resources of the right quality and in the right quantity at the lowest cost: it concerns the inputs a body buys, such as parts and staff time. Efficiency is the relationship between the outputs a body produces and the inputs it uses to produce them: getting the most output from given inputs, or using the least input for a given output, such as jobs completed per operative. Effectiveness is the extent to which the outputs achieve the body's objectives, such as repairs that stay fixed and tenants who are satisfied.",
          why: "A definition earns its mark only when it is complete: 'economy is spending less' leaves out the right quality and quantity of inputs and scores nothing.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-e3-02-2", type: "fill", marks: 3, diff: 1, unit: "20X6",
          stem: "Calculate the following measures for 20X6, giving each in the unit and to the rounding its line states. For comparison, the 20X5 figures are: cost per job completed $75.00, jobs completed per operative 720, and jobs fixed at the first visit 75.0%.",
          lines: [
            { t: "Total cost per job completed ($, two decimal places)", gap: { value: 70.6, dp: 2 } },
            { t: "Jobs completed per operative (nearest whole number)", gap: { value: 870, dp: 0 } },
            { t: "Jobs fixed at the first visit (% of jobs completed, one decimal place)", gap: { value: 70, dp: 1 } }
          ],
          steps: [
            "Cost per job = $2,824,000 ÷ 40,000 = $70.60.",
            "Jobs per operative = 40,000 ÷ 46 = 869.6, so 870.",
            "First-visit fix rate = 28,000 ÷ 40,000 x 100 = 70.0%."
          ],
          why: "Cost per job and jobs per operative relate outputs to inputs; the first-visit fix rate shows how far an objective is met. Read each label: one is in $, one a number, one a %.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-e3-02-3", type: "write", marks: 14, diff: 2,
          stem: "Using the headings economy, efficiency and effectiveness, assess whether the repairs team gave better value for money in 20X6 than in 20X5, and comment on the housing director's claim. Points made correctly on your own figures from task 2 earn the marks, even if those figures are wrong.",
          guide: [
            { p: "Economy: the new supplier's prices are 10% lower and parts cost per job fell from $16.67 to $14.00, an apparent gain in economy.", m: 1 },
            { p: "Economy: but economy means inputs of the right quality; parts that fail within weeks are not, so the saving is doubtful and leads to repeat visits.", m: 1 },
            { p: "Economy: labour inputs cost more: basic pay per operative rose from $35,000 to $36,000 (2.9%), and $138,000 of overtime, usually paid at a premium, replaced the four lost operatives; total labour cost rose to $1,794,000 with fewer staff.", m: 1 },
            { p: "Economy: the software adds $120,000 a year, which explains most of the rise in other costs from $350,000 to $470,000; it is justified only if it improves efficiency and response.", m: 1 },
            { p: "Economy: total cost of $2,824,000 was $24,000 over the $2,800,000 budget, against $50,000 under budget in 20X5, so the budget objective was missed.", m: 1 },
            { p: "Efficiency: cost per job fell from $75.00 to $70.60 (5.9%), and jobs per operative rose from 720 to 870 (21%), helped by route planning and overtime.", m: 1 },
            { p: "Efficiency: jobs per operative is flattered by overtime (more hours per operative), so productivity per hour rose by less than 21%.", m: 1 },
            { p: "Efficiency: repeat call-outs are counted as jobs: 4,000 (10%) of 20X6's jobs redid earlier work against 2,880 (8%); net of repeats, cost per job is about $78.44 against $81.52, still better but by less.", m: 1 },
            { p: "Urgent jobs within 24 hours rose from 80% to 88%, a real improvement from the scheduling software. Credit it under efficiency (how quickly the team's resources reach the job) or effectiveness (meeting the 24-hour objective), with the reason given.", m: 1 },
            { p: "Effectiveness: the first-visit fix rate fell from 75.0% to 70.0%, missing the objective of fixing faults first time, consistent with failing parts and rushed operatives.", m: 1 },
            { p: "Effectiveness: repeat call-outs rose from 2,880 to 4,000 (up 39%), so part of the rise in jobs completed is extra work caused by failures, not more need met.", m: 1 },
            { p: "Effectiveness: tenant satisfaction fell from 78% to 74%, matching the association's complaints.", m: 1 },
            { p: "The objectives conflict: faster response and lower cost per job were bought partly at the cost of repair quality, and there is no profit figure to weigh them.", m: 1 },
            { p: "Comment on the claim: 'more repairs at a lower cost per job' counts outputs, including repeat visits; it ignores the fall in first-time fixes and satisfaction and the overspend, so value for money is mixed, not clearly better.", m: 1 },
            { p: "Advice or limits: review the quality of the new parts (whole-life cost, not price), measure repairs that stay fixed, and allow for outside factors such as a harsh winter raising urgent jobs.", m: 1 },
            { p: "Overall conclusion reached and justified: efficiency and urgent response improved, economy is doubtful and effectiveness on repair quality fell.", m: 1 }
          ],
          model: "Economy\nThe new supplier's prices are 10% lower, and parts and materials cost per job fell from $16.67 to $14.00, which looks like better economy. But economy means buying inputs of the right quality at the lowest cost, and tenants report that some new parts fail within weeks. Parts that fail are not of the right quality, so the saving is doubtful and has created extra visits. Labour inputs cost more: basic pay per operative rose from $35,000 to $36,000, and $138,000 of overtime, normally paid at a premium, replaced the four operatives who left, so labour cost rose to $1,794,000 with fewer staff. The software adds $120,000 a year, which explains most of the rise in other costs from $350,000 to $470,000. In total the team spent $2,824,000, $24,000 over budget, whereas in 20X5 it was $50,000 under.\n\nEfficiency\nCost per job completed fell from $75.00 to $70.60, and jobs per operative rose from 720 to 870, helped by better routes and overtime. These figures flatter the team. Overtime means each operative worked more hours, so output per hour rose by less than 21%. Repeat call-outs are also counted as jobs: 4,000 jobs, 10% of the total, were return visits, against 2,880 (8%) in 20X5. Excluding them, cost per job was about $78.44 against $81.52, still an improvement but a smaller one. The share of urgent jobs completed within 24 hours rose from 80% to 88%; I treat this as efficiency, since the software sends resources to jobs faster, though it can also be seen as effectiveness against the 24-hour objective.\n\nEffectiveness\nOn the quality of repairs the service is less effective. The first-visit fix rate fell from 75.0% to 70.0%, against an objective of fixing faults first time, and repeat call-outs rose by 39%. Part of the rise in jobs completed is therefore extra work caused by failed repairs, not more tenants helped. Satisfaction fell from 78% to 74%, which matches the tenants' association's complaints about failing parts and rushed operatives. The objectives conflict: faster response and lower cost per job were achieved partly at the expense of repairs that last.\n\nConclusion\nThe housing director's claim is only partly supported. The team did respond faster to emergencies and cost less per job, but 'more repairs' includes repeat visits, the budget was overspent, and the main measures of repair quality and tenant satisfaction fell. Value for money needs all three Es together, so 20X6 is mixed rather than clearly better. The council should review the new parts on their whole-life cost, not their price, and report repairs that stay fixed beside cost per job.",
          why: "Use the three headings the requirement gives and put each point under one of them. Assess means weighing the evidence and reaching a conclusion. A measure such as response time can fit more than one E: say which you use and why.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
