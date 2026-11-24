// ACCA FR part C4: Not-for-profit and public sector entities. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).c4 = {
  lessons: {
    c4a: {
      cap: "Charities and state",
      tldr: "A charity or public body exists to deliver a service, not profit: judge it on how well it uses its funds, not on returns to owners.",
      icon: "handshake",
      points: [
        { h: "Different aims", t: "A charity pursues its **charitable purposes**; a public body delivers services such as health or education. Neither aims to maximise profit for owners." },
        { h: "Different users", t: "Donors, funders, taxpayers, beneficiaries, regulators and government want to know whether money was **used well and as intended**, not what dividend it can pay." },
        { h: "Surplus, not profit", t: "Income over spending is a **surplus**. A small surplus may be healthy; a large one may mean funds are not being spent on the cause." },
        { h: "Business ratios fit badly", t: "ROCE, EPS and P/E have little meaning without owners seeking a return. Liquidity and the ability to keep going still matter." },
        { h: "Value for money", t: "The three Es: **economy** (buying inputs cheaply), **efficiency** (outputs per input, such as cost per patient) and **effectiveness** (meeting the aims)." },
        { h: "Useful measures", t: "Share of spending on the **charitable activities** against fundraising and support costs, cost per beneficiary, results against **budget**, and non-financial outcome measures." },
        { h: "Restricted funds", t: "Money given for a stated purpose can only be spent on it. Total funds may look large while little is free for general use." },
        { h: "Reporting rules", t: "Many public sector bodies use **IPSAS**, based on IFRS; charities follow their own national frameworks. Policies differ, so comparisons need care." }
      ],
      visual: {
        kind: "flow", title: "Value for money: the three Es",
        steps: [
          { h: "Inputs", t: "Money, staff and goods" },
          { h: "Economy", t: "Inputs bought at the lowest cost for the quality" },
          { h: "Efficiency", t: "Most output from those inputs, e.g. cost per meal" },
          { h: "Effectiveness", t: "Outputs achieve the aims, e.g. fewer people hungry" }
        ]
      },
      terms: [
        { t: "Not-for-profit entity", d: "An organisation whose main aim is to provide a service or pursue a cause, not to make profit for owners." },
        { t: "Surplus", d: "The amount by which a not-for-profit entity's income exceeds its spending for a period." },
        { t: "Value for money", d: "Getting the best mix of economy, efficiency and effectiveness from the resources used." },
        { t: "Restricted fund", d: "Money given to a charity that can only be spent on the purpose the giver stated." },
        { t: "IPSAS", d: "International Public Sector Accounting Standards, based on IFRS, used by many public sector bodies." }
      ],
      example: {
        scenario: "Kindle Shelter, a charity, spent $3.4m on running night shelters, $0.45m on fundraising and $0.15m on support and governance. It provided 170,000 bed-nights.",
        steps: [
          "Total spending = $3.4m + $0.45m + $0.15m = $4.0m.",
          "Share spent on charitable activities = $3.4m / $4.0m = 85%.",
          "Cost per bed-night = $3.4m / 170,000 = $20.",
          "Compare these with last year, similar charities and the shelter's own targets, and ask how many guests moved into settled homes (effectiveness)."
        ],
        answer: "85% of spending went on the cause at $20 a bed-night: measures of efficiency and focus, not of profit."
      },
      traps: [
        { wrong: "A big surplus shows a successful charity.", right: "It may mean the charity is not spending its funds on its purpose." },
        { wrong: "ROCE measures a public body's performance.", right: "There are no owners seeking a return; value for money and service outcomes matter." },
        { wrong: "All of a charity's funds can be spent on anything.", right: "Restricted funds can only be used for their stated purpose." },
        { wrong: "Low cost per output means effective.", right: "That is efficiency; effectiveness asks whether the aims were met." }
      ],
      check: {
        q: "Cost per patient treated at a public hospital is a measure of which E?",
        options: ["Economy", "Efficiency", "Effectiveness"],
        answer: 1,
        why: "Efficiency relates outputs (patients treated) to the resources used (cost)."
      }
    }
  },
  questions: [
    {
      id: "c4a-01", o: "c4a", type: "mc", marks: 2, diff: 1,
      stem: "What is the main aim of a charity, against which its financial statements should be read?",
      options: [
        "To earn the highest possible surplus each year",
        "To pursue its charitable purposes with the funds it receives",
        "To pay a return to the people who give it money",
        "To build up its reserves as fast as it possibly can each year"
      ],
      answer: 1,
      wrong: { 0: "A surplus is a means, not the aim; a large one may mean funds are not being used.", 2: "Donors do not receive a return; there are no owners to pay.", 3: "Reserves should be enough to keep going, not grown for their own sake." },
      why: "A charity exists to deliver its purposes. Its statements are read to see how well it raised and used funds for them.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-02", o: "c4a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are typical users of a charity's financial statements?",
      options: [
        "Donors deciding whether to give again",
        "Shareholders deciding whether to sell their shares",
        "A regulator checking that funds are used properly",
        "Investors comparing its earnings per share",
        "Lenders checking its dividend cover"
      ],
      answer: [0, 2],
      wrong: { 1: "A charity has no shareholders.", 3: "A charity issues no shares, so it has no earnings per share.", 4: "A charity pays no dividends." },
      why: "Donors, funders, beneficiaries and regulators use a charity's statements to see whether money is raised and spent well and as intended.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-03", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Why is return on capital employed of little use in judging a public library service?",
      options: [
        "The library has no assets",
        "The library's statements are not audited",
        "The library does not aim to earn a return for owners",
        "The library has no costs that can be measured in money"
      ],
      answer: 2,
      wrong: { 0: "A library has buildings, books and equipment.", 1: "Public bodies are normally audited; that is not the reason.", 3: "A library's costs can be measured and are central to judging it." },
      why: "ROCE measures the return on capital for its providers. A public service aims to serve users within a budget, so value for money and service outcomes are better guides.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-04", o: "c4a", type: "mc", marks: 2, diff: 1,
      stem: "In judging value for money, ________ means achieving the body's aims, such as better health or higher exam results. Which word correctly completes this sentence?",
      options: ["economy", "efficiency", "accountability", "effectiveness"],
      answer: 3,
      wrong: { 0: "Economy is about buying inputs at the lowest cost for the quality needed.", 1: "Efficiency relates outputs to inputs, such as cost per pupil.", 2: "Accountability, answering for the use of funds, matters but is not one of the three Es of value for money." },
      why: "Effectiveness asks whether outputs achieve the intended outcomes; economy and efficiency look at cost and productivity.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-05", o: "c4a", type: "match", marks: 2, diff: 2,
      stem: "Which part of value for money does each measure for a city's bus service test?",
      rows: [
        "Price paid per litre of fuel",
        "Cost per passenger journey",
        "Share of residents who can reach work by bus within 45 minutes",
        "Passenger journeys per driver hour"
      ],
      cols: ["Economy", "Efficiency", "Effectiveness"],
      answer: [0, 1, 2, 1],
      why: "The price of an input is economy. Cost or journeys per hour relate outputs to inputs: efficiency. Getting residents to work is the service's aim: effectiveness.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-06", o: "c4a", type: "num", marks: 2, diff: 1,
      stem: "Kindle Shelter, a charity, spent $3,400,000 on running its night shelters, $450,000 on fundraising and $150,000 on support and governance. What percentage of its total spending went on its charitable activities? Give your answer to the nearest whole number.",
      answer: { value: 85, dp: 0, unit: "%" },
      steps: [
        "Total spending = $3,400,000 + $450,000 + $150,000 = $4,000,000.",
        "Charitable activities / total = $3,400,000 / $4,000,000 x 100 = 85%."
      ],
      why: "The share spent on the cause shows how much of each $1 reaches the charity's purpose; donors and regulators compare it over time and with similar charities.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-07", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Hope Rivers, a charity, reports a surplus equal to 40% of its income for the third year running, and its reserves now cover five years of spending. How might a donor read this?",
      options: [
        "The charity is performing well, as it is highly profitable",
        "The charity may not be spending its funds on its purpose",
        "The charity should pay part of the surplus to its donors",
        "The charity is at risk of failing for lack of funds"
      ],
      answer: 1,
      wrong: { 0: "Profit is not a charity's aim; a large surplus is not a sign of success in itself.", 2: "A charity does not return surpluses to donors.", 3: "Five years of reserves is the opposite of a funding risk." },
      why: "Donors give so that money is spent on the cause. Large, repeated surpluses and high reserves suggest funds are being held, not used.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-08", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "A charity holds total funds of $5m, of which $4m are restricted funds given to build a new clinic. It is struggling to pay its staff. Why?",
      options: [
        "Restricted funds can be used only for the purpose the givers stated",
        "Restricted funds must be returned to donors at the year end",
        "Restricted funds are left out of the financial statements until they are spent",
        "Restricted funds may be spent only after ten years"
      ],
      answer: 0,
      wrong: { 1: "They are kept for their purpose, not returned at the year end.", 2: "Restricted funds are shown, usually separately from unrestricted funds.", 3: "There is no fixed waiting period; they can be spent on their purpose at any time." },
      why: "Only the $1m of unrestricted funds is free for general costs such as wages; the $4m can go only on the clinic.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-09", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A public body's performance is often judged against its budget, as it must account for the use of public money. 2: Non-financial measures, such as waiting times or exam results, matter more for a public body than earnings per share. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: outcomes for service users are central, and a public body has no EPS.", 1: "Statement 1 is also true: spending against budget is a key measure of accountability.", 3: "Both statements are true." },
      why: "Public bodies are accountable to taxpayers through budgets, and their aims are services, so non-financial outcome measures are essential.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-10", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "A city council's leisure department spent 12% less than its budget this year. Which further information is most needed before praising it?",
      options: [
        "Whether service levels held up",
        "Its return on capital employed",
        "Its earnings per share for the year",
        "Whether its assets were revalued"
      ],
      answer: 0,
      wrong: { 1: "ROCE is of little meaning for a public service with no owners.", 2: "A council department has no shares and no EPS.", 3: "A revaluation does not explain spending against budget." },
      why: "Underspending is good economy only if services held up. Cutting opening hours or quality would save money but fail on effectiveness.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-11", o: "c4a", type: "num", marks: 2, diff: 2,
      stem: "Meadow Kitchen, a charity, spent $1,260,000 directly on its meals programme in the year and served 84,000 meals. What was the direct cost per meal served? Give your answer to the nearest $.",
      answer: { value: 15, dp: 0, unit: "$" },
      steps: [
        "Cost per meal = direct cost of the programme / meals served.",
        "= $1,260,000 / 84,000 = $15."
      ],
      why: "Cost per output is a measure of efficiency; it is compared over time and with similar charities, alongside measures of whether hunger was reduced.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-12", o: "c4a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a useful measure of a charity's performance?",
      options: [
        "The share of its spending that goes on charitable activities",
        "The cost of each service it provides, such as per meal",
        "Its spending against the budget its trustees set",
        "Its price/earnings ratio"
      ],
      answer: 3,
      wrong: { 0: "This shows how much of the money reaches the cause.", 1: "Cost per output measures efficiency.", 2: "Results against budget show control of funds." },
      why: "A charity has no shares or market price, so a price/earnings ratio cannot be calculated and would mean nothing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-13", o: "c4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are measures of effectiveness for a state school?",
      options: [
        "The share of pupils reaching the expected exam standard",
        "The cost of each textbook bought",
        "The share of leavers going on to work or further study",
        "The cost per pupil taught",
        "The number of pupils per teacher"
      ],
      answer: [0, 2],
      wrong: { 1: "The price paid for an input measures economy.", 3: "Cost per pupil relates cost to output: efficiency.", 4: "Pupils per teacher relates output to an input: efficiency." },
      why: "Effectiveness asks whether the school achieves its aims: pupils learning and moving on to work or study.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-14", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Most of Harbour Hospice's income comes from a three-year grant from a health authority that ends next year and may not be renewed. What does this most affect when reading its statements?",
      options: [
        "The judgement of whether it can keep operating",
        "Its earnings per share",
        "The value of its restricted funds this year",
        "The depreciation method it uses"
      ],
      answer: 0,
      wrong: { 1: "A hospice charity has no shares or EPS.", 2: "The end of a future grant does not change this year's restricted funds.", 3: "Grant funding has no bearing on the depreciation method." },
      why: "A not-for-profit body relies on continued funding to operate; dependence on one grant that may end is a major risk to its future.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-15", o: "c4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about not-for-profit and public sector entities true or false?",
      rows: [
        "Many public sector bodies prepare their statements under IPSAS, which are based on IFRS.",
        "A charity's surplus is paid out to its members each year as a dividend.",
        "Comparing charities needs care, as their reporting frameworks and policies can differ.",
        "Low fundraising costs alone show that a charity is meeting its aims."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "IPSAS are based on IFRS, and differing frameworks hamper comparison. A charity keeps its surplus for its purposes; low costs say nothing alone about meeting the aims.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-16", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Lowmoor Leisure Trust is a not-for-profit body that runs a town's swimming pools and sports halls under an agreement with the local council, whose aim is to get more residents active at a low cost to the public. This year it made a surplus of $0.2m on income of $9.0m, all of which it keeps for its work. A council officer asks which measure would best show whether the Trust is meeting its aims. Which should be recommended?",
      options: [
        "Its return on capital employed against leisure companies",
        "Its surplus as a percentage of income, the higher the better",
        "Its earnings per share against the previous year",
        "The number of residents' visits and the cost to the council per visit"
      ],
      answer: 3,
      wrong: { 0: "The Trust is not run to earn a return for owners, so a return measure built for companies does not test its aims.", 1: "A not-for-profit body aims to spend its income on its purpose; a large surplus may mean it is doing too little.", 2: "The Trust has no shareholders and no earnings per share." },
      why: "A not-for-profit body is judged on what it achieves with its money: here residents' use of the facilities and the cost of each visit, the council's own aims.",
      rev: []
    }
  ],
  mtq: [
    {
      id: "mtq-c4-01", area: "c", o: ["c4a"],
      scenario: "Hartland Food Trust is a charity that serves hot meals to people in need. Its local government grant is restricted to buying food. A new donor, a business owner, asks for advice on reading the charity's statements before making a large gift.",
      table: {
        caption: "Hartland Food Trust: summary for the years ended 31 March ($'000)",
        head: ["Item", "20X8", "20X7"],
        rows: [
          ["Donations", "2,600", "2,200"],
          ["Local government grant (restricted)", "900", "1,000"],
          ["Charity shop income", "500", "300"],
          ["Spending on charitable activities (meals)", "3,024", "2,800"],
          ["Spending on fundraising", "456", "300"],
          ["Support and governance costs", "120", "100"],
          ["Surplus for the year", "400", "300"],
          ["Meals served", "180,000", "175,000"]
        ]
      },
      items: [
        {
          id: "mtq-c4-01-1", type: "num", marks: 2, diff: 1,
          stem: "What percentage of Hartland's total spending in 20X8 went on charitable activities? Give your answer to the nearest whole number.",
          answer: { value: 84, dp: 0, unit: "%" },
          steps: [
            "Total spending = 3,024 + 456 + 120 = 3,600.",
            "Charitable activities / total = 3,024 / 3,600 x 100 = 84%."
          ],
          why: "In 20X7 the share was 2,800 / 3,200 = 87.5%: more of each $1 now goes on fundraising.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c4-01-2", type: "num", marks: 2, diff: 2,
          stem: "What was Hartland's cost of charitable activities per meal served in 20X8? Give your answer in $ to two decimal places.",
          answer: { value: 16.8, dp: 2, unit: "$" },
          steps: [
            "Cost per meal = spending on charitable activities / meals served.",
            "= $3,024,000 / 180,000 = $16.80."
          ],
          why: "In 20X7 the figure was $2,800,000 / 175,000 = $16.00: each meal cost 5% more, a fall in efficiency unless quality or food prices explain it.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c4-01-3", type: "mc", marks: 2, diff: 2,
          stem: "Which statement about Hartland's fundraising is correct?",
          options: [
            "Each $1 spent on fundraising raised $5.70 of donations in 20X8, against $7.33 in 20X7",
            "Each $1 spent on fundraising raised $7.33 of donations in 20X8, against $5.70 in 20X7",
            "Each $1 spent on fundraising raised $8.77 of donations in 20X8, against $11.67 in 20X7",
            "Fundraising became more efficient, as donations rose by $400,000"
          ],
          answer: 0,
          wrong: { 1: "This swaps the two years: the return on fundraising fell, not rose.", 2: "This divides all income, including the grant and shop income, by fundraising costs; fundraising raised donations.", 3: "Donations rose, but fundraising costs rose by more in proportion, so each $1 raised less." },
          why: "Donations / fundraising costs: 2,600 / 456 = $5.70 in 20X8 and 2,200 / 300 = $7.33 in 20X7. Fundraising brought in more money, but less for each $1 spent.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c4-01-4", type: "match", marks: 2, diff: 2,
          stem: "Which part of value for money does each measure Hartland could report test?",
          rows: [
            "Price paid per kilogram of food bought",
            "Cost of charitable activities per meal served",
            "Share of regular clients who report eating better after six months",
            "Meals served per volunteer hour"
          ],
          cols: ["Economy", "Efficiency", "Effectiveness"],
          answer: [0, 1, 2, 1],
          why: "The price of food bought is economy; cost or meals per hour relate output to input: efficiency; clients eating better is the charity's aim: effectiveness.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c4-01-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following points should the new donor take into account?",
          options: [
            "The grant can be spent only on food, so it cannot pay for staff or premises",
            "The surplus of $400,000 shows that the charity earned a good return on its capital",
            "The value of the work depends also on outcomes the statements do not show, such as clients' health",
            "The charity should be judged mainly on the growth of its surplus",
            "The donor will receive a share of future surpluses in proportion to the gift"
          ],
          answer: [0, 2],
          wrong: { 1: "A charity does not aim for a return on capital; a surplus is kept for its purposes.", 3: "Growth of the surplus is not the aim; spending well on the cause is.", 4: "Donors receive no share of surpluses; a gift is not an investment." },
          why: "Restricted funds limit what the grant can pay for, and the financial statements need non-financial outcome measures beside them to judge effectiveness.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
