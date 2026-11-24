// ACCA FM part A4: Financial and other objectives in not-for-profit organisations. Original content (see
// acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).a4 = {
  lessons: {
    a4a: {
      cap: "Not-for-profit aims",
      tldr: "A not-for-profit body exists to provide a service; its financial objectives are means and limits, such as living within its funding.",
      icon: "people",
      points: [
        { h: "Purpose first", t: "Charities, public hospitals, schools and councils exist to meet a **social or service aim**, not to make profit or maximise owners' wealth. They have no shareholders to reward." },
        { h: "Financial objectives as limits", t: "Money is a **means and a constraint**: break even or earn a small surplus, spend within the budget or **cash limit**, raise enough funds, control costs." },
        { h: "Many stakeholders", t: "Funders (government, donors), users of the service, staff, regulators and the public all have a say, and their aims can **conflict**: donors want low overheads, users want more services." },
        { h: "Hard to measure", t: "Benefits such as better health or education are often **not sold** and hard to value in money, so success is judged with non-financial measures as well." },
        { h: "Funding", t: "Income comes from **government grants**, donations, fees and trading. Most cannot issue shares, so the amount and timing of funding limit what they can do." },
        { h: "Public sector pressures", t: "Objectives may shift with **government policy**, and spending is open to public scrutiny, so getting **value for money** is central." },
        { h: "Surpluses", t: "A surplus is not distributed to owners; it is kept as **reserves** or spent on the organisation's purpose." }
      ],
      visual: {
        kind: "compare", title: "Companies and not-for-profit bodies",
        cols: ["Listed company", "Not-for-profit body"],
        rows: [
          { h: "Main objective", cells: ["Maximise shareholder wealth", "Provide a service or social benefit"] },
          { h: "Role of money", cells: ["The measure of success", "A means and a constraint"] },
          { h: "Main funders", cells: ["Shareholders and lenders", "Government, donors, fees"] },
          { h: "Surplus goes to", cells: ["Shareholders, as dividends or growth", "Reserves or the organisation's purpose"] },
          { h: "Measuring success", cells: ["Share price and returns", "Value for money, service targets"] }
        ]
      },
      terms: [
        { t: "Not-for-profit organisation", d: "An organisation whose main aim is to provide a service or social benefit rather than profit for owners." },
        { t: "Cash limit", d: "A ceiling on what a public body may spend in a period, set by the body that funds it." },
        { t: "Surplus", d: "The excess of income over spending in a not-for-profit body, kept for its purpose rather than paid to owners." }
      ],
      example: {
        scenario: "Hollivar Trust runs hospices. It receives a council grant of $3.0m and expects donations of $1.4m. Its trustees want to open a new 10-bed unit costing $0.9m a year.",
        steps: [
          "Primary objective: care for more patients at the end of life, not profit.",
          "Financial constraint: total spending must stay within about $4.4m of income.",
          "If existing services cost $3.8m, the new unit ($0.9m) would take spending to $4.7m: $0.3m over.",
          "Options: raise more donations, find savings, or open fewer beds; each affects different stakeholders."
        ],
        answer: "The trust's aim is care; its finances decide how much care it can provide, so money acts as a limit, not the goal."
      },
      traps: [
        { wrong: "Not-for-profit bodies need no financial objectives.", right: "They must still live within their funding and control costs." },
        { wrong: "A charity's aim is the biggest surplus.", right: "A surplus is a means; the aim is the service." },
        { wrong: "Not-for-profit bodies have one clear stakeholder.", right: "They have many, often with conflicting aims." },
        { wrong: "Success can be measured by money alone.", right: "Much of what they achieve is non-financial and hard to value." }
      ],
      check: {
        q: "What is the main objective of a public hospital?",
        options: ["Maximise its surplus", "Care for patients within its funding", "Maximise its owners' wealth"],
        answer: 1,
        why: "A public hospital exists to care for patients; its budget limits how it does so."
      }
    },
    a4b: {
      cap: "Value for money",
      tldr: "Value for money means economy, efficiency and effectiveness together; each needs its own measure, and outcomes are often hard to measure.",
      icon: "scale",
      points: [
        { h: "Economy", t: "Getting **inputs** of the right quality at the **lowest cost**: buying the same medicine for less, paying less per hour of agency staff." },
        { h: "Efficiency", t: "Getting the most **output from the inputs** used, or the same output from fewer: patients treated per nurse, **cost per pupil**, cost per call answered." },
        { h: "Effectiveness", t: "How far the **outputs achieve the objectives**: patients recovered, pupils passing exams, calls reached within the target time." },
        { h: "All three", t: "**Value for money** needs all three. Economy alone can harm effectiveness: cheaper materials that fail sooner cost more in the end." },
        { h: "Outputs and outcomes", t: "An **output** is what is done (operations carried out); an **outcome** is what it achieves (health improved). Outcomes matter most but are harder to measure." },
        { h: "Measurement problems", t: "Several objectives that **conflict**, benefits that are **qualitative** or arrive years later, and results that depend on factors outside the body's control." },
        { h: "Using the measures", t: "Compare with budgets, targets, past years and similar bodies (**benchmarking**), and combine financial with non-financial measures." }
      ],
      visual: {
        kind: "flow", title: "The three Es",
        steps: [
          { h: "Money", t: "The budget available" },
          { h: "Inputs", t: "Economy: buy staff, supplies and premises for less" },
          { h: "Outputs", t: "Efficiency: more output for each input" },
          { h: "Outcomes", t: "Effectiveness: outputs meet the objectives" }
        ]
      },
      terms: [
        { t: "Value for money", d: "Getting the best mix of economy, efficiency and effectiveness from the money spent." },
        { t: "Economy", d: "Buying inputs of the right quality at the lowest cost." },
        { t: "Efficiency", d: "The relationship between outputs and the inputs used to produce them." },
        { t: "Effectiveness", d: "The extent to which outputs achieve the organisation's objectives." },
        { t: "Outcome", d: "The result an activity achieves for people, such as improved health, rather than the activity itself." }
      ],
      example: {
        scenario: "Corvane Council's road team spent $1.82m last year repairing 2,600 potholes, against a budget of $1.95m. Its target is that 90% of repairs last at least two years; 2,236 did.",
        steps: [
          "Economy: spending was $0.13m (6.7%) below budget.",
          "Efficiency: cost per repair = $1.82m ÷ 2,600 = $700.",
          "Effectiveness: 2,236 ÷ 2,600 = 86% of repairs lasted two years, below the 90% target.",
          "Conclusion: cheaper, quicker repairs may be lasting less well; check whether the savings cost more later."
        ],
        answer: "The team did well on economy and has an efficiency figure to compare, but fell short on effectiveness, so value for money is in doubt."
      },
      traps: [
        { wrong: "Spending less always means better value.", right: "Economy can be bought at the cost of effectiveness." },
        { wrong: "Cost per patient measures effectiveness.", right: "It relates input to output: efficiency." },
        { wrong: "Counting outputs shows success.", right: "Outcomes, what the outputs achieve, show effectiveness." },
        { wrong: "One measure is enough.", right: "Value for money needs economy, efficiency and effectiveness together." }
      ],
      check: {
        q: "Which of the three Es is about whether a service achieves its objectives?",
        options: ["Economy", "Efficiency", "Effectiveness"],
        answer: 2,
        why: "Effectiveness is the extent to which outputs achieve the objectives."
      }
    }
  },
  questions: [
    // a4a: how being not-for-profit shapes objectives
    {
      id: "a4a-01", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Pinevarrow Trust is a charity that runs shelters for homeless people. What role do financial objectives such as 'spend no more than income' play for it?",
      options: [
        "They are its primary objective",
        "They measure the wealth of its owners",
        "They are irrelevant, because the charity does not seek to make a profit",
        "They act as constraints within which it provides its service"
      ],
      answer: 3,
      wrong: { 0: "Its primary objective is to help homeless people.", 1: "A charity has no owners whose wealth it maximises.", 2: "It must still live within its funding, so financial objectives matter." },
      why: "A not-for-profit body pursues a service aim; money is the means and the limit. Spending within income keeps the charity able to go on providing shelter.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-02", o: "a4a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO features usually distinguish a not-for-profit organisation from a listed company?",
      options: [
        "Its main objective is a social or service aim",
        "Shareholders receive its surpluses as dividends",
        "It has many stakeholders with differing aims",
        "Its success is measured by its share price",
        "It faces no financial constraints"
      ],
      answer: [0, 2],
      wrong: { 1: "A not-for-profit body has no shareholders to pay.", 3: "It has no share price.", 4: "It is limited by its funding." },
      why: "Not-for-profit bodies exist to provide a service and answer to funders, users, staff and the public, whose aims can conflict.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-03", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Which is most likely to be the primary objective of a state-funded hospital?",
      options: [
        "To maximise the surplus of its income over its spending each year",
        "To provide high-quality care to patients within its budget",
        "To grow the number of staff it employs",
        "To maximise the fees it charges patients"
      ],
      answer: 1,
      wrong: { 0: "A surplus is a means, not the aim.", 2: "Staff numbers are an input, not an objective.", 3: "A state-funded hospital exists to care for patients, not to raise fees." },
      why: "The hospital's purpose is patient care; its budget sets the limit within which it pursues it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-04", o: "a4a", type: "match", marks: 2, diff: 1,
      stem: "Kenmarsh City Museum has set the objectives below. Is each a financial or a non-financial objective?",
      rows: [
        "Raise 20% of income from donations",
        "Increase school visits by 15%",
        "Keep running costs within the council's grant",
        "Improve visitor satisfaction scores"
      ],
      cols: ["Financial", "Non-financial"],
      answer: [0, 1, 0, 1],
      why: "Donations and costs within the grant are money targets; school visits and satisfaction are service measures.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-05", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements. 1: Not-for-profit organisations need financial objectives even though they do not aim for profit. 2: Most not-for-profit organisations can raise funds by issuing shares. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: most have no share capital and rely on grants, donations and fees.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: they must live within their funding." },
      why: "A not-for-profit body still has to manage its money, but it usually cannot raise equity, which makes its funding a tight limit.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-06", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "The donors of Larkhaven Trust want it to spend as little as possible on administration. Its service users want more advice centres. Its staff want a pay rise. What does this situation best illustrate?",
      options: [
        "Conflicting objectives among a not-for-profit body's stakeholders",
        "A conflict between shareholders and lenders",
        "An agency problem between the trust's directors and its shareholders",
        "A failure of economy in purchasing"
      ],
      answer: 0,
      wrong: { 1: "The trust has no shareholders.", 2: "The trust has no shareholders; the conflict is among donors, users and staff.", 3: "No purchasing decision is described." },
      why: "Not-for-profit bodies serve many stakeholders whose aims compete for the same limited funds, so trustees must balance them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-07", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Why is it usually harder to set and measure objectives for a not-for-profit body than for a company?",
      options: [
        "Their benefits are often non-financial and hard to measure",
        "Not-for-profit bodies are not required to publish any accounts",
        "Not-for-profit bodies have no costs to measure",
        "Their staff are unpaid volunteers"
      ],
      answer: 0,
      wrong: { 2: "They have costs like any organisation.", 1: "Most publish accounts, and many must by law.", 3: "Many employ paid staff." },
      why: "Outcomes such as better health or education are not sold at a price, so there is no single money measure like profit or share price.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-08", o: "a4a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about not-for-profit organisations true or false?",
      rows: [
        "Many charities earn part of their income from trading, such as shops or cafés.",
        "Their objectives are set by shareholders at an annual general meeting.",
        "Their objectives may change with government policy.",
        "They have no need to control costs."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Trading income, with grants, donations and fees, funds many charities; they have no shareholders to set their objectives; public bodies' aims follow policy; limited funding makes cost control essential.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-09", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "For a charity, a surplus of income over spending is usually a ________ rather than its main objective. Which word correctly completes this sentence?",
      options: ["means", "dividend", "liability", "return to owners"],
      answer: 0,
      wrong: { 1: "Charities pay no dividends.", 2: "A surplus adds to reserves; it is not a debt.", 3: "Charities have no owners to receive a return." },
      why: "A surplus builds reserves and funds future services: it is a means to the charitable aim.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-10", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Wendlemoor Primary School is run by its local council. Which financial objective is it most likely to have?",
      options: [
        "Maximise the surplus it reports to the council each year",
        "Grow earnings per pupil each year",
        "Pay a dividend to the council",
        "Spend no more than the budget it has been given"
      ],
      answer: 3,
      wrong: { 0: "A school's aim is education; a large surplus would mean money not spent on pupils.", 1: "Earnings per share has no meaning for a school.", 2: "Public schools pay no dividends." },
      why: "A public body usually works within a budget or cash limit set by its funder, while pursuing its service aims.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-11", o: "a4a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO are common sources of funds for not-for-profit organisations?",
      options: [
        "Government grants",
        "A rights issue of shares",
        "Donations from the public",
        "Venture capital in return for equity",
        "Retained dividends"
      ],
      answer: [0, 2],
      wrong: { 1: "Most not-for-profit bodies have no shares to issue.", 3: "Venture capitalists invest for an equity return, which such bodies cannot offer.", 4: "They pay no dividends to retain." },
      why: "Grants and donations, with fees and trading income, are the main funding of not-for-profit bodies.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-12", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "A new government tells Ashcarrow Health Authority to cut waiting times, though its previous priority was preventive care. Which feature of public-sector objectives does this show?",
      options: [
        "Objectives can change with political priorities",
        "Objectives are set by shareholders",
        "Objectives are fixed by law and stay the same for many years",
        "Objectives are always financial"
      ],
      answer: 0,
      wrong: { 1: "Public bodies have no shareholders.", 2: "The change of priority shows they are not fixed.", 3: "Waiting times and preventive care are non-financial aims." },
      why: "Public bodies answer to government, so their objectives can shift when policy or the party in power changes.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-13", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT normally an objective of a not-for-profit organisation?",
      options: [
        "Spend within its budget",
        "Provide its service to as many people as funds allow",
        "Maximise the wealth of its owners",
        "Keep its administration costs low"
      ],
      answer: 2,
      wrong: { 0: "Living within funding is a typical financial objective.", 1: "Serving users is its purpose.", 3: "Low overheads leave more for the service." },
      why: "Not-for-profit bodies have no owners whose wealth they seek to maximise.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-14", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Bellquist Animal Rescue, a charity, runs a café that makes a surplus of $40,000 a year. How should the surplus be used?",
      options: [
        "Paid to the café's managers as a bonus",
        "Used to fund the charity's work or build reserves",
        "Distributed to the charity's trustees",
        "Returned to the donors in proportion to the size of their gifts"
      ],
      answer: 1,
      wrong: { 0: "Paying the surplus out as a bonus diverts it from the charity's aim.", 2: "Trustees cannot take the charity's surplus for themselves.", 3: "Donations are gifts; surpluses are not returned to donors." },
      why: "Trading income is a means of funding the charity's purpose; any surplus is spent on that purpose or kept as reserves.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-15", o: "a4a", type: "mc", marks: 2, diff: 3,
      stem: "Kilmorven Arts Trust can afford one of two programmes of equal cost. Programme A would reach 4,000 children; Programme B would raise $60,000 more in ticket income but reach 1,500. The trust's main aim is to bring the arts to young people. Which statement is most consistent with how not-for-profit bodies set objectives?",
      options: [
        "Choose B, because the higher income is the trust's main objective",
        "Choose A, unless B's extra income is needed to keep services going",
        "Choose B, because ticket income can be measured more easily than reach",
        "Choose either, because the two programmes cost the same"
      ],
      answer: 1,
      wrong: { 0: "Income is a means; the main aim is reaching young people.", 2: "Ease of measurement does not make an objective more important.", 3: "Equal cost does not make the outcomes equal." },
      why: "The service aim comes first, so A serves it better; financial objectives act as constraints, so B's income would matter only if the trust needed it to stay within its funding.",
      rev: ['solve', 'fact']
    },
    // a4b: value for money and measuring success
    {
      id: "a4b-01", o: "a4b", type: "match", marks: 2, diff: 1,
      stem: "Match each change at Dunholt General Hospital to the part of value for money it shows.",
      rows: [
        "The same medicine is now bought for 8% less",
        "More patients are treated in each nursing shift",
        "More patients are fully recovered after treatment"
      ],
      cols: ["Economy", "Efficiency", "Effectiveness"],
      answer: [0, 1, 2],
      why: "Cheaper inputs of the same quality are economy; more output per input is efficiency; better results against the objective are effectiveness.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-02", o: "a4b", type: "num", marks: 2, diff: 1,
      stem: "Thornavel Academy spent $4.68m last year and taught 1,200 pupils. What was its cost per pupil? Give your answer to the nearest $.",
      answer: { value: 3900, dp: 0, unit: "$" },
      steps: [
        "Cost per pupil = $4,680,000 ÷ 1,200 = $3,900."
      ],
      why: "Cost per unit of output relates inputs (money spent) to outputs (pupils taught): an efficiency measure.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-03", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Two health clinics run the same service. Which clinic is more efficient on cost per patient treated, and by how much per patient?",
      table: { caption: "Clinic figures for the year", head: ["Clinic", "Total cost", "Patients treated"], rows: [["Clinic A", "$2.1m", "7,000"], ["Clinic B", "$2.6m", "8,000"]] },
      options: ["Clinic B, by $25", "Clinic A, by $62.50", "Clinic A, by $71.43", "Clinic A, by $25"],
      answer: 3,
      wrong: { 0: "Treating more patients in total does not make B more efficient: its cost per patient is higher.", 1: "This divides the $0.5m difference in total cost by B's 8,000 patients.", 2: "This divides the $0.5m difference in total cost by A's 7,000 patients." },
      why: "Cost per patient: A = $2.1m ÷ 7,000 = $300; B = $2.6m ÷ 8,000 = $325. A is more efficient by $25 a patient.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-04", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the best measure of the effectiveness of a fire and rescue service?",
      options: [
        "The percentage of emergencies reached within the target time",
        "The number of calls handled per firefighter employed in the year",
        "The cost of each fire engine bought",
        "The total budget spent in the year"
      ],
      answer: 0,
      wrong: { 2: "The cost of inputs measures economy.", 1: "Output per staff member measures efficiency.", 3: "Total spending says nothing about results." },
      why: "Effectiveness asks whether the service achieves its objective; reaching emergencies quickly is central to saving lives and property.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-05", o: "a4b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are common problems in measuring the performance of not-for-profit organisations?",
      options: [
        "Outcomes such as better health may be hard to quantify",
        "No information is ever available on their costs",
        "Several of their objectives may conflict",
        "They never set targets",
        "Economy cannot be measured"
      ],
      answer: [0, 2],
      wrong: { 1: "Their costs are recorded like any organisation's.", 3: "Most set targets, often several.", 4: "Economy can be measured by comparing input prices with budgets." },
      why: "Qualitative outcomes and conflicting objectives make it hard to sum up performance in one figure.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-06", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Economy can be improved at the expense of effectiveness, for example by buying cheaper, lower-quality materials. 2: Efficiency measures the relationship between outputs and inputs. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: that is the definition of efficiency.", 1: "Statement 1 is also correct: savings on inputs can damage results.", 3: "Both statements are correct." },
      why: "The three Es can pull apart: a cheaper input can weaken the result. Efficiency is output per unit of input.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-07", o: "a4b", type: "num", marks: 2, diff: 1,
      stem: "Selvaine Ambulance Service has a target of reaching urgent calls within eight minutes. Last year it reached 11,382 of its 12,600 urgent calls within eight minutes. What percentage of urgent calls did it reach within the target time? Give your answer to one decimal place.",
      answer: { value: 90.3, dp: 1, unit: "%" },
      steps: [
        "Percentage = 11,382 ÷ 12,600 x 100 = 90.3%."
      ],
      why: "The share of calls reached in time measures effectiveness: how far the output meets the service's objective.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-08", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Bracklow Council switched to a cheaper road repair material. Spending on materials fell by 20%, but the repaired roads now need repairing twice as often. What has happened to value for money?",
      options: [
        "Economy and effectiveness have both improved",
        "Efficiency improved and economy worsened",
        "Effectiveness improved and economy worsened",
        "Economy improved but effectiveness worsened"
      ],
      answer: 3,
      wrong: { 0: "Repairs that fail sooner are less effective.", 1: "Cheaper inputs are an improvement in economy, not a worsening.", 2: "The repairs achieve their aim less well, so effectiveness fell." },
      why: "Paying less for inputs is economy; repairs that last only half as long achieve their objective less well. Overall value for money may have fallen.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-09", o: "a4b", type: "num", marks: 2, diff: 2,
      stem: "Fernvalle Care Service budgeted to buy 3,000 hours of agency care at $40.00 an hour. It bought the 3,000 hours at $37.80 an hour. What saving did this economy achieve? Give your answer to the nearest $.",
      answer: { value: 6600, dp: 0, unit: "$" },
      steps: [
        "Saving per hour = $40.00 - $37.80 = $2.20.",
        "Total saving = 3,000 x $2.20 = $6,600."
      ],
      why: "Economy compares the price paid for inputs with the budget; the same hours bought at a lower rate save money.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-10", o: "a4b", type: "mc", marks: 2, diff: 1,
      stem: "________ is concerned with whether the outputs of a service achieve its objectives. Which word correctly completes this sentence?",
      options: ["Economy", "Effectiveness", "Efficiency", "Expenditure"],
      answer: 1,
      wrong: { 0: "Economy is about the cost of inputs.", 2: "Efficiency is about outputs per unit of input.", 3: "Expenditure is the money spent, the input itself, not one of the three Es." },
      why: "Effectiveness links outputs to objectives: did the service achieve what it was for?",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-11", o: "a4b", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about value for money true or false?",
      rows: [
        "Value for money requires economy, efficiency and effectiveness.",
        "Cost per patient treated is a measure of effectiveness.",
        "Spending less always means better value for money.",
        "Comparing results with similar bodies can help judge performance."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Value for money needs all three Es. Cost per patient relates input to output (efficiency). Cheaper inputs can harm results. Benchmarking gives context.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-12", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Larchvane Library made 48,000 loans last year with 12 staff. This year it made 50,400 loans with 14 staff. What was the change in loans made per member of staff?",
      options: ["A rise of 5.0%", "A fall of 16.7%", "A fall of 10.0%", "A rise of 11.1%"],
      answer: 2,
      wrong: { 0: "This is the rise in total loans, ignoring the extra staff.", 1: "This is the rise in staff numbers, shown as a fall.", 3: "This divides last year's figure by this year's, the wrong way round." },
      why: "Loans per staff member fell from 48,000 ÷ 12 = 4,000 to 50,400 ÷ 14 = 3,600: a fall of 400 ÷ 4,000 = 10.0%. Efficiency fell.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-13", o: "a4b", type: "mc", marks: 2, diff: 1,
      stem: "In the public sector, what does 'value for money' mean?",
      options: [
        "Spending as little as possible",
        "Earning the highest possible surplus over the year's spending",
        "Meeting the budget exactly",
        "Achieving economy, efficiency and effectiveness together"
      ],
      answer: 3,
      wrong: { 0: "Low spending alone is economy, and can harm results.", 1: "A surplus is not the aim of a public body.", 2: "Meeting the budget says nothing about what was achieved." },
      why: "Value for money combines buying inputs well, using them well and achieving the objectives.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-14", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Heskavel Hospital reports the number of operations it carries out each year. Its objective is to improve its patients' health. Which of the following is an outcome measure rather than an output measure?",
      options: [
        "Number of operations carried out",
        "Number of beds available",
        "Hours of operating theatre time used in the year",
        "Patients free of symptoms a year after surgery"
      ],
      answer: 3,
      wrong: { 0: "Operations are what the hospital does: an output.", 1: "Beds are an input or capacity measure.", 2: "Theatre time is an input." },
      why: "An outcome measures what the activity achieves for patients; health a year later shows whether the operations met the objective.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-15", o: "a4b", type: "num", marks: 2, diff: 2,
      stem: "Tamberlin Works, a charity, spent $1.35m on a job-training programme for 600 people. After six months, 432 of them were in work. What was the cost per person in work after six months? Give your answer to the nearest $.",
      answer: { value: 3125, dp: 0, unit: "$" },
      steps: [
        "Cost per person in work = $1,350,000 ÷ 432 = $3,125."
      ],
      why: "Dividing cost by successful outcomes, rather than by people trained, links spending to the objective: getting people into work.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-16", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Fenmoor Hospice is a charity that cares for people with terminal illnesses. Its income comes from donations, legacies and a grant from the regional health authority, and it must keep reserves equal to six months' running costs. The trustees are setting objectives for the next five years. Which of the following is most likely to be Fenmoor Hospice's primary objective?",
      options: [
        "To give the most and best care that its funds allow",
        "To make the largest possible surplus each year",
        "To grow its reserves as fast as it can",
        "To maximise the wealth of those who fund it"
      ],
      answer: 0,
      wrong: { 1: "A surplus is a means to an end for a charity; its purpose is the service it gives.", 2: "Reserves are a constraint (six months' costs), not the goal; hoarding funds would cut care.", 3: "Donors and the grant-giver are not owners seeking a return." },
      why: "A not-for-profit body exists to provide a service. Its main objective is to give the best service it can with the funds available (value for money); financial objectives, such as keeping reserves, are constraints that support it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-16", o: "a4b", type: "match", marks: 2, diff: 2,
      stem: "Bretton Council runs the public swimming pools in its area. Its annual report lists the results below. Which of the three Es of value for money does each result best show?",
      rows: [
        "The price paid per litre of pool chemicals fell by 8% after a new supplier was chosen",
        "The cost per swim fell from $3.10 to $2.80 as visits rose with the same staff",
        "The share of local children able to swim 25 metres by age 11 rose from 70% to 82%",
        "Staff hours per 1,000 visits fell from 52 to 46"
      ],
      cols: ["Economy", "Efficiency", "Effectiveness"],
      answer: [0, 1, 2, 1],
      why: "Economy is buying inputs at the lowest cost for the quality (chemicals). Efficiency relates outputs to inputs (cost per swim, staff hours per visit). Effectiveness is how far the objective is met (children who can swim).",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-a4-01", area: "a", o: ["a4a", "a4b"],
      scenario: "Ravelle Community Health Trust is a public body that provides nursing care in people's homes. It is funded by a government grant and must keep its spending within its annual budget. Its board judges performance on value for money and has asked for a comparison of the last two years. In Year 2 it renegotiated its contract for agency nurses, cutting the hourly rate it pays by 4%.",
      table: { caption: "Ravelle Community Health Trust", head: ["", "Year 1", "Year 2"], rows: [["Budget", "$8.0m", "$8.4m"], ["Spending", "$7.8m", "$8.1m"], ["Patients treated", "26,000", "28,350"], ["Nurses employed", "130", "135"], ["Patients recovered within 30 days", "20,800", "23,247"]] },
      items: [
        {
          id: "mtq-a4-01-1", type: "num", marks: 2, diff: 1,
          stem: "What was the trust's spending per patient treated in Year 2? Give your answer in $ to two decimal places.",
          answer: { value: 285.71, dp: 2, unit: "$" },
          steps: [
            "Spending per patient = $8,100,000 ÷ 28,350 = $285.71."
          ],
          why: "Spending per patient relates inputs to outputs, an efficiency measure; it was $300.00 in Year 1.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-01-2", type: "mc", marks: 2, diff: 2,
          stem: "By how much did the number of patients treated per nurse change from Year 1 to Year 2?",
          options: ["A rise of 9.0%", "A rise of 3.8%", "A rise of 5.0%", "A fall of 4.8%"],
          answer: 2,
          wrong: { 0: "This is the rise in total patients, ignoring the extra nurses.", 1: "This is the rise in the number of nurses.", 3: "This divides Year 1's figure by Year 2's, the wrong way round." },
          why: "Patients per nurse rose from 26,000 ÷ 130 = 200 to 28,350 ÷ 135 = 210, a rise of 5.0%.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-01-3", type: "match", marks: 2, diff: 2,
          stem: "Here economy means the cost of inputs, efficiency the output achieved for the inputs used (counted in staff or in money), and effectiveness how far the outputs meet the aim of care. Match each of the trust's measures to the part of value for money it shows.",
          rows: [
            "The hourly rate paid for agency nurses",
            "Patients treated per nurse",
            "Share of patients recovered within 30 days",
            "Spending per patient treated"
          ],
          cols: ["Economy", "Efficiency", "Effectiveness"],
          answer: [0, 1, 2, 1],
          why: "The price of an input is economy; output per input, in staff or in money, is efficiency; recovery against the aim of care is effectiveness.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-01-4", type: "mr", marks: 2, diff: 1,
          stem: "Which TWO statements about the trust's objectives are correct?",
          options: [
            "Its main objective is to provide good care, not to make a profit",
            "Keeping spending within its budget is one of its financial objectives",
            "It should aim to maximise the gap between its budget and its spending",
            "Its success can be judged fully from its spending figures",
            "Its funders receive a return on their investment"
          ],
          answer: [0, 1],
          wrong: { 2: "Unspent budget is care not given; the aim is care within the budget.", 3: "Recovery and other outcomes are needed too.", 4: "A government grant earns no return; it funds the service." },
          why: "A public health body exists to care for patients; staying within budget is a constraint it must meet.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-01-5", type: "num", marks: 2, diff: 1,
          stem: "By what percentage of its budget did the trust underspend in Year 2? Give your answer to one decimal place.",
          answer: { value: 3.6, dp: 1, unit: "%" },
          steps: [
            "Underspend = $8.4m - $8.1m = $0.3m.",
            "As a percentage of budget = $0.3m ÷ $8.4m x 100 = 3.6%."
          ],
          why: "Staying within budget meets the trust's financial constraint. The underspend alone does not show value for money: unspent funds are care not given, so results must be judged too.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
