// ACCA TX-UK part A1: What tax is for. Original content (see acca/tools/FORMAT.md). Finance Act 2025, tax year 2025/26.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).a1 = {
  lessons: {
    a1a: {
      cap: "Why we tax",
      tldr: "Tax pays for public spending, and its design steers behaviour: saving, investing, cleaner cars, less harm and a fairer share of income.",
      icon: "coins",
      points: [
        {
          h: "Raising revenue",
          t: "The first purpose of tax is to **raise revenue** to pay for public services: health, schools, defence, roads and benefits. Income tax, NIC and VAT raise most of the UK's tax."
        },
        {
          h: "Steering the economy",
          t: "Tax is a tool of **fiscal policy**: raising or cutting taxes changes how much people and businesses can spend, which affects demand, growth and inflation."
        },
        {
          h: "Encouraging good choices",
          t: "Reliefs reward behaviour the state wants: **pension contributions** get tax relief, **ISA** income is exempt, the **annual investment allowance** helps businesses invest, and gifts to charity get relief."
        },
        {
          h: "Discouraging harm",
          t: "High duties on tobacco and alcohol discourage harmful use. Company car benefits rise with **CO2 emissions**, and zero-emission cars get the lowest benefit rate and the highest allowances."
        },
        {
          h: "Sharing income fairly",
          t: "A **progressive** income tax takes a larger share of a higher income, which **redistributes** income. The personal allowance keeps the lowest incomes out of tax."
        },
        {
          h: "Three structures",
          t: "**Progressive**: the average rate rises with income (UK income tax). **Proportional**: one rate for all. **Regressive**: a smaller share of a higher income, as a spending tax such as VAT is when set against income."
        },
        {
          h: "Marginal and average rates",
          t: "The **marginal rate** is the tax on the next £1 of income; the **average rate** is total tax ÷ total income. In a progressive tax the marginal rate is above the average rate."
        },
        {
          h: "A hidden 60% band",
          t: "Above £100,000 of adjusted net income the personal allowance falls by £1 for every £2, so each extra £1 there costs 40p plus tax on 50p of lost allowance: **60%**."
        }
      ],
      visual: {
        kind: "compare",
        title: "How a tax can be built",
        cols: ["Share of income taken", "UK example"],
        rows: [
          { h: "Progressive", cells: ["Rises as income rises", "Income tax: 0%, 20%, 40%, 45%"] },
          { h: "Proportional", cells: ["The same at every income", "A flat-rate charge on a base"] },
          { h: "Regressive", cells: ["Falls as income rises", "VAT measured against income"] }
        ]
      },
      terms: [
        { t: "Fiscal policy", d: "The government's use of taxation and public spending to influence the economy." },
        {
          t: "Progressive tax",
          d: "A tax that takes a larger share of income as income rises, so the average rate rises."
        },
        { t: "Regressive tax", d: "A tax that takes a smaller share of income as income rises." },
        { t: "Proportional tax", d: "A tax charged at the same rate whatever the size of the base." },
        { t: "Marginal rate of tax", d: "The rate of tax paid on the next £1 of income." },
        { t: "Average rate of tax", d: "Total tax divided by total income, as a percentage." }
      ],
      example: {
        scenario: "Corin Vale has employment income of £70,000 in 2025/26 and no other income. Work out his income tax, his average rate and his marginal rate.",
        steps: [
          "Taxable income = £70,000 - personal allowance £12,570 = £57,430.",
          "Basic rate: £37,700 x 20% = £7,540.",
          "Higher rate: (£57,430 - £37,700) = £19,730 x 40% = £7,892.",
          "Income tax = £7,540 + £7,892 = £15,432.",
          "Average rate = £15,432 ÷ £70,000 = 22.05%; marginal rate on the next £1 = 40%."
        ],
        answer: "Corin pays £15,432. His average rate (22.05%) is well below his marginal rate (40%): the mark of a progressive tax."
      },
      traps: [
        {
          wrong: "A higher-rate taxpayer pays 40% on all income.",
          right: "Only income in the higher rate band is taxed at 40%; the allowance and basic rate band come first."
        },
        {
          wrong: "VAT is progressive because rich people spend more.",
          right: "VAT takes a smaller share of a higher income, because people on higher incomes spend a smaller share of it."
        },
        {
          wrong: "Tax reliefs exist only to lower tax bills.",
          right: "They are aimed at behaviour: saving, investing, giving to charity."
        },
        {
          wrong: "The highest marginal rate is always 45%.",
          right: "Between £100,000 and £125,140 the loss of the allowance makes the effective marginal rate 60%."
        }
      ],
      check: {
        q: "What is the main purpose of taxation?",
        options: ["To raise revenue for public spending", "To punish high earners", "To fund private businesses"],
        answer: 0,
        why: "Tax raises the revenue that pays for public services; steering behaviour is a second aim."
      }
    },
    a1b: {
      cap: "Kinds of UK tax",
      tldr: "Direct taxes fall on the person charged; indirect ones pass into prices. Capital taxes hit gains and gifts; revenue taxes hit income.",
      icon: "layers",
      points: [
        {
          h: "Direct taxes",
          t: "A **direct tax** is charged on, and borne by, the person whose income, profit or wealth it measures: income tax, NIC, corporation tax, capital gains tax and inheritance tax."
        },
        {
          h: "Indirect taxes",
          t: "An **indirect tax** is charged on spending. The seller collects it and pays it to HMRC, but its cost is **passed on** in the price, so the final consumer bears it. VAT is the main one."
        },
        {
          h: "Who bears VAT",
          t: "A VAT-registered business charges output VAT and reclaims input VAT, so VAT is not a cost to it. A consumer, or a business that cannot reclaim, bears it."
        },
        {
          h: "Revenue taxes",
          t: "**Revenue taxes** are charged on income and profits: **income tax** (individuals), **national insurance contributions** (earnings and trading profits) and **corporation tax** (companies). VAT is also a revenue tax."
        },
        {
          h: "Capital taxes",
          t: "**Capital taxes** are charged on capital: **capital gains tax** on individuals' gains when assets are disposed of, and **inheritance tax** on transfers of wealth, on death and on some lifetime gifts."
        },
        {
          h: "Companies' gains",
          t: "A company never pays capital gains tax: its **chargeable gains** are included in its taxable total profits and charged to **corporation tax**."
        },
        {
          h: "Who pays what",
          t: "Individuals: income tax, NIC, CGT, IHT. Companies: corporation tax and employer NIC. Any registered business, individual or company, accounts for VAT."
        }
      ],
      visual: {
        kind: "compare",
        title: "The UK taxes in TX",
        cols: ["Direct or indirect", "Revenue or capital", "Charged on"],
        rows: [
          { h: "Income tax", cells: ["Direct", "Revenue", "Individuals' income"] },
          { h: "NIC", cells: ["Direct", "Revenue", "Earnings and trading profits"] },
          { h: "Corporation tax", cells: ["Direct", "Revenue", "Companies' profits and gains"] },
          { h: "Capital gains tax", cells: ["Direct", "Capital", "Individuals' gains"] },
          { h: "Inheritance tax", cells: ["Direct", "Capital", "Transfers of wealth"] },
          { h: "VAT", cells: ["Indirect", "Revenue", "Supplies of goods and services"] }
        ]
      },
      terms: [
        {
          t: "Direct tax",
          d: "A tax charged on and borne by the person whose income, profits or wealth it measures."
        },
        {
          t: "Indirect tax",
          d: "A tax on spending, collected by the seller and passed on to the buyer in the price."
        },
        { t: "Revenue tax", d: "A tax charged on income or profits, such as income tax, NIC and corporation tax." },
        {
          t: "Capital tax",
          d: "A tax charged on capital: on gains when assets are disposed of, or on transfers of wealth."
        },
        {
          t: "Incidence of a tax",
          d: "Who finally bears the cost of a tax, which may differ from who pays it to HMRC."
        }
      ],
      example: {
        scenario: "Brenna Holt runs a VAT-registered shop as a sole trader. In 2025/26 she makes a trading profit, sells some quoted shares at a gain and gives a field to her daughter. Which taxes can arise?",
        steps: [
          "Trading profit: income tax and class 4 NIC, both direct revenue taxes, borne by Brenna.",
          "Shop sales: she charges VAT, an indirect tax; her customers bear it and she pays it over to HMRC.",
          "Share sale: a disposal, so capital gains tax, a direct capital tax.",
          "Gift of the field: a disposal for CGT at market value, and a transfer of value for inheritance tax."
        ],
        answer: "Income tax, class 4 NIC and VAT on the business; CGT on the shares and on the field; IHT may arise on the gift of the field."
      },
      traps: [
        {
          wrong: "A business that pays VAT to HMRC bears it.",
          right: "It collects VAT from customers; the final consumer bears it."
        },
        {
          wrong: "Companies pay capital gains tax on their gains.",
          right: "A company's gains are part of its taxable total profits, charged to corporation tax."
        },
        {
          wrong: "NIC is not a tax because it pays for benefits.",
          right: "NIC is a direct tax on earnings and trading profits, administered by HMRC."
        },
        {
          wrong: "A gift cannot be taxed because no money changes hands.",
          right: "A gift is a disposal at market value for CGT and a transfer of value for IHT."
        }
      ],
      check: {
        q: "Which of these is an indirect tax?",
        options: ["Income tax", "Value added tax", "Capital gains tax"],
        answer: 1,
        why: "VAT is charged on spending and passed on in the price, so the consumer bears it: an indirect tax."
      }
    }
  },
  questions: [
    {
      id: "a1a-01", o: "a1a", type: "mr", marks: 2, diff: 1,
      stem: "A government minister lists features of the UK tax system she says are designed to change behaviour. Which TWO are examples of tax being used to encourage saving or investment?",
      options: [
        "Income tax relief on pension contributions",
        "High excise duty on cigarettes",
        "Exempt income from individual savings accounts",
        "The higher rate of income tax at 40%",
        "Charging VAT on most household goods"
      ],
      answer: [0, 2],
      wrong: {
        1: "Duty on cigarettes discourages a harmful activity; it does not encourage saving.",
        3: "The higher rate raises revenue and redistributes income; it does not reward saving.",
        4: "VAT on spending raises revenue; it does not reward saving or investment."
      },
      why: "Relief on pension contributions and tax-free ISA income reward people for saving, so the tax system is steering behaviour.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-02", o: "a1a", type: "num", marks: 2, diff: 2,
      stem: "Petra Adeyinka has employment income of £30,000 in 2025/26 and no other income. What is her average rate of income tax, measured against her total income of £30,000? Give your answer as a percentage to two decimal places.",
      answer: { value: 11.62, dp: 2, unit: "%" },
      steps: [
        "Taxable income = £30,000 - £12,570 = £17,430.",
        "Income tax = £17,430 x 20% = £3,486.",
        "Average rate = £3,486 ÷ £30,000 x 100 = 11.62%."
      ],
      why: "The average rate is total tax divided by total income. It is below the 20% marginal rate because the first £12,570 is covered by the personal allowance.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-03", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Arlo Morimoto has employment income of £110,000 in 2025/26 and no other income. He is offered a bonus of £1,000. By how much will his income tax rise if he takes the bonus?",
      options: ["£400", "£450", "£600", "£200"],
      answer: 2,
      wrong: {
        0: "This taxes the bonus at 40% but forgets that his personal allowance falls by £500.",
        1: "This uses the additional rate of 45%, which starts only above £125,140.",
        3: "This taxes only the £500 of allowance lost, not the bonus itself."
      },
      why: "The bonus is taxed at 40% (£400) and cuts his personal allowance by £1,000 ÷ 2 = £500, which is then taxed at 40% (£200): £600, an effective marginal rate of 60%.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-04", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "A tax that takes a larger share of income as income rises is described as ________. Which word correctly completes this sentence?",
      options: ["proportional", "regressive", "ad valorem", "progressive"],
      answer: 3,
      wrong: {
        0: "A proportional tax takes the same share at every income.",
        1: "A regressive tax takes a smaller share as income rises.",
        2: "Ad valorem describes a tax charged as a percentage of value, such as VAT, not how its share of income moves."
      },
      why: "A progressive tax, such as UK income tax with its rising bands, takes a larger share of a larger income.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-05", o: "a1a", type: "num", marks: 2, diff: 2,
      stem: "Halla Murr earns £25,000 a year and spends £12,000 of it on goods that are all standard-rated for VAT at 20%. The £12,000 includes VAT. What percentage of her income is paid in VAT? Give your answer to the nearest whole number.",
      answer: { value: 8, dp: 0, unit: "%" },
      steps: [
        "VAT in a VAT-inclusive price = 20/120 = 1/6 of the price.",
        "VAT paid = £12,000 x 1/6 = £2,000.",
        "Share of income = £2,000 ÷ £25,000 x 100 = 8%."
      ],
      why: "VAT is one-sixth of a standard-rated VAT-inclusive price. Someone who spends a large share of a low income pays a larger share of income in VAT, which is why VAT is regressive against income.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-06", o: "a1a", type: "match", marks: 2, diff: 2,
      stem: "For each feature of the UK tax system, choose the aim it mainly serves.",
      rows: [
        "Car benefit percentages that rise with CO2 emissions",
        "A 45% additional rate on the highest incomes",
        "Relief for gifts to charity",
        "A 100% allowance on spending on plant up to £1,000,000"
      ],
      cols: [
        "Protecting the environment",
        "Redistributing income",
        "Encouraging giving",
        "Encouraging business investment"
      ],
      answer: [0, 1, 2, 3],
      why: "Emission-based car benefits push towards cleaner cars; a top rate takes more from the highest incomes; charity relief rewards giving; the annual investment allowance rewards investment in plant.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-07", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) In a progressive income tax, a taxpayer's marginal rate is higher than the average rate once income is above the personal allowance. (2) A tax on spending that charges everyone the same rate is progressive when measured against income. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: people on higher incomes spend a smaller share of them, so a flat spending tax is regressive against income.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is correct: income below the allowance and in lower bands pulls the average below the marginal rate."
      },
      why: "With rising bands, the next £1 is taxed at the top rate reached while the average includes income taxed at lower rates. A flat-rate spending tax takes a smaller share of a higher income.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-08", o: "a1a", type: "num", marks: 2, diff: 2,
      stem: "Gideon Mwangi has employment income of £70,000 in 2025/26 and no other income. His income rises to £80,000 in 2026/27, with the same rates and allowances. By how much does his income tax rise? Give your answer to the nearest £.",
      answer: { value: 4000, dp: 0, unit: "£" },
      steps: [
        "Both incomes are above the basic rate band and below £100,000, so the extra £10,000 falls wholly in the higher rate band.",
        "Extra tax = £10,000 x 40% = £4,000.",
        "Check: tax on £70,000 = £15,432; on £80,000: taxable £67,430 = £7,540 + £29,730 x 40% (£11,892) = £19,432; rise £4,000."
      ],
      why: "A rise in income is taxed at the marginal rate. Gideon's whole rise falls in the 40% band, and his personal allowance is untouched below £100,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-09", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is the clearest example of tax being used to discourage an activity harmful to health?",
      options: ["The personal allowance", "Excise duty on tobacco", "Exempt ISA income", "Relief for pension saving"],
      answer: 1,
      wrong: {
        0: "The personal allowance keeps low incomes out of tax; it does not target a harmful activity.",
        2: "Exempt ISA income encourages saving.",
        3: "Pension relief encourages saving for retirement."
      },
      why: "High duties raise the price of tobacco to discourage smoking, while still raising revenue.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-10", o: "a1a", type: "mc", marks: 2, diff: 3,
      stem: "Yusra Kell has employment income of £120,000 in 2025/26 and no other income. What is her personal allowance for 2025/26?",
      options: ["£12,570", "£2,570", "£0", "£7,570"],
      answer: 1,
      wrong: {
        0: "The full allowance is lost in part once adjusted net income passes £100,000.",
        2: "The allowance falls to nil only at £125,140 or more.",
        3: "This reduces the allowance by £1 for every £4 over £100,000; the rule is £1 for every £2."
      },
      why: "Her income is £20,000 over the £100,000 limit, so the allowance falls by £20,000 ÷ 2 = £10,000, leaving £12,570 - £10,000 = £2,570.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-11", o: "a1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the purposes of UK tax true or false?",
      rows: [
        "Cutting income tax rates is one way for the government to increase spending in the economy.",
        "The personal allowance helps keep people on the lowest incomes out of income tax.",
        "Tax reliefs are given only to raise more revenue.",
        "Charging zero-emission company cars at a low benefit percentage is an environmental aim."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Lower tax leaves more to spend (fiscal policy); the allowance shelters low incomes; reliefs cost revenue to reward chosen behaviour; low car benefit rates for clean cars serve the environment.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-12", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Taxable income of £37,700 is taxed at 20% and the next £20,000 at 40%. Fenna Roe has taxable income of £57,700. What is her marginal rate of income tax, and what is her average rate on her taxable income?",
      options: ["40% and 26.93%", "40% and 40%", "20% and 26.93%", "30% and 30%"],
      answer: 0,
      wrong: {
        1: "The average rate includes £37,700 taxed at only 20%, so it must be below 40%.",
        2: "The marginal rate is the rate on her next £1, which falls in the 40% band.",
        3: "This averages the two band rates instead of weighting by the income in each band."
      },
      why: "Tax = £37,700 x 20% + £20,000 x 40% = £7,540 + £8,000 = £15,540. Average = £15,540 ÷ £57,700 = 26.93%. Her next £1 is taxed at 40%.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-13", o: "a1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following features make UK income tax progressive?",
      options: [
        "Rates that rise in bands as taxable income rises",
        "Tax deducted from salaries through PAYE",
        "A personal allowance taxed at 0%",
        "A single tax year from 6 April to 5 April",
        "Returns filed online"
      ],
      answer: [0, 2],
      wrong: {
        1: "PAYE is a way of collecting tax; it does not change the share of income taken.",
        3: "The tax year sets the period, not how the rate moves with income.",
        4: "Online filing is administration, not rate structure."
      },
      why: "A 0% allowance and rising band rates make the average rate rise as income rises, which is what makes a tax progressive.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-14", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an example of tax being used to steer economic or social behaviour?",
      options: [
        "The annual investment allowance for spending on plant",
        "Relief on contributions to a registered pension scheme",
        "Rounding tax workings to the nearest pound",
        "Car benefit percentages set by CO2 emissions"
      ],
      answer: 2,
      wrong: {
        0: "The AIA steers businesses towards investing in plant and machinery.",
        1: "Pension relief steers people towards saving for retirement.",
        3: "Emission-based percentages steer employers and employees towards cleaner cars."
      },
      why: "Rounding to the nearest pound is a working convention. The other three reward a chosen behaviour.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1a-15", o: "a1a", type: "num", marks: 2, diff: 3,
      stem: "Lorcan Ferreira has employment income of £105,000 in 2025/26 and no other income. What is his income tax liability for 2025/26? Give your answer to the nearest £.",
      answer: { value: 30432, dp: 0, unit: "£" },
      steps: [
        "Adjusted net income £105,000 is £5,000 over £100,000, so the allowance falls by £2,500 to £10,070.",
        "Taxable income = £105,000 - £10,070 = £94,930.",
        "Basic rate: £37,700 x 20% = £7,540.",
        "Higher rate: £57,230 x 40% = £22,892.",
        "Income tax = £7,540 + £22,892 = £30,432."
      ],
      why: "Above £100,000 the personal allowance is cut by £1 for each £2 of income; the larger taxable income is then taxed through the bands.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-01", o: "a1b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are direct taxes?",
      options: ["Value added tax", "Excise duty on alcohol", "Inheritance tax", "Corporation tax"],
      answer: [2, 3],
      wrong: {
        0: "VAT is charged on supplies and passed on in the price: an indirect tax.",
        1: "Excise duty is built into the price of the goods and borne by the buyer: an indirect tax."
      },
      why: "Inheritance tax and corporation tax are charged on, and borne by, the person whose wealth or profits they measure, so both are direct taxes.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-02", o: "a1b", type: "match", marks: 2, diff: 1,
      stem: "For each tax, choose whether it is a capital tax or a revenue tax.",
      rows: ["Capital gains tax", "Value added tax", "Inheritance tax", "Class 1 national insurance contributions"],
      cols: ["Capital tax", "Revenue tax"],
      answer: [0, 1, 0, 1],
      why: "Capital taxes fall on gains and transfers of wealth (CGT and IHT). Taxes on income, profits and supplies, such as NIC and VAT, are revenue taxes.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-03", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "Pellard Co, a UK resident company, sells one of its warehouses at a gain in its year ended 31 March 2026. Which tax is charged on the gain?",
      options: ["Capital gains tax at 24%", "Corporation tax", "Inheritance tax", "Value added tax"],
      answer: 1,
      wrong: {
        0: "Companies never pay capital gains tax; the rates of 18% and 24% are for individuals.",
        2: "Inheritance tax is charged on transfers of wealth by individuals, not on a company's gains.",
        3: "VAT is charged on supplies; it is not a tax on the gain."
      },
      why: "A company's chargeable gains form part of its taxable total profits and are charged to corporation tax.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-04", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "VAT is described as an ________ tax because a business collects it from its customers and its cost is borne by the final consumer. Which word correctly completes this sentence?",
      options: ["direct", "capital", "indirect", "proportional"],
      answer: 2,
      wrong: {
        0: "A direct tax is borne by the person charged, which VAT is not.",
        1: "VAT is charged on supplies, a revenue tax, not on capital.",
        3: "Proportional describes a rate structure, not who bears the tax."
      },
      why: "An indirect tax is collected by the seller and passed on in the price, so the consumer bears it, not the business that pays it over.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-05", o: "a1b", type: "mr", marks: 2, diff: 2,
      stem: "Oswin Harte is a self-employed plumber who is not registered for VAT. His trading profit for 2025/26 is £40,000. Which TWO taxes are charged on his trading profit?",
      options: [
        "Income tax",
        "Class 4 national insurance contributions",
        "Corporation tax",
        "Class 1 employer national insurance contributions",
        "Value added tax"
      ],
      answer: [0, 1],
      wrong: {
        2: "Corporation tax is charged on companies, not on a sole trader.",
        3: "Employer class 1 NIC is charged on earnings paid to employees, not on a trader's own profit.",
        4: "VAT is charged on supplies by registered businesses, not on profit; Oswin is not registered."
      },
      why: "A sole trader's trading profit is part of his income, charged to income tax, and is also the base for class 4 NIC.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-06", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A company pays capital gains tax on the gains it makes when it sells investments. (2) An individual who gives an asset to a relative during her lifetime may make a disposal for capital gains tax. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: {
        0: "Statement 1 is wrong: a company's gains are charged to corporation tax.",
        2: "Statement 1 is wrong, so both cannot be correct.",
        3: "Statement 2 is correct: a gift is a disposal, valued at market value."
      },
      why: "Companies pay corporation tax on their chargeable gains. A gift by an individual is a disposal for CGT at market value, even though no money is received.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-07", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a tax on income or profits?",
      options: ["Income tax", "Class 4 national insurance contributions", "Corporation tax", "Inheritance tax"],
      answer: 3,
      wrong: {
        0: "Income tax is charged on individuals' income.",
        1: "Class 4 NIC is charged on a self-employed person's trading profits.",
        2: "Corporation tax is charged on companies' profits."
      },
      why: "Inheritance tax is a capital tax, charged on transfers of wealth on death and on some lifetime gifts.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-08", o: "a1b", type: "match", marks: 2, diff: 2,
      stem: "For each tax, choose which taxpayers must pay it, or account for it to HMRC, as TX-UK teaches it.",
      rows: ["Income tax", "Corporation tax", "Capital gains tax", "Value added tax"],
      cols: ["Individuals", "Companies", "Both individuals and companies"],
      answer: [0, 1, 0, 2],
      why: "Individuals pay income tax and CGT; companies pay corporation tax on their income and gains; any registered business, whether a sole trader or a company, accounts for VAT.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-09", o: "a1b", type: "num", marks: 2, diff: 1,
      stem: "Quelvin Co, a VAT-registered retailer, sells a standard-rated coffee machine to a member of the public for £540, including VAT at 20%. How much VAT does the price include? Give your answer to the nearest £.",
      answer: { value: 90, dp: 0, unit: "£" },
      steps: [
        "VAT in a VAT-inclusive standard-rated price = 20/120 = 1/6.",
        "VAT = £540 x 1/6 = £90.",
        "Quelvin pays the £90 to HMRC; the customer, as final consumer, bears it."
      ],
      why: "An indirect tax is built into the price: the VAT fraction of a standard-rated inclusive price is 1/6, not 20%.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-10", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Kestrel Co is VAT-registered and makes only standard-rated supplies. It buys a machine for £12,000 plus VAT of £2,400 and holds a valid VAT invoice. What is the cost of the machine to Kestrel Co after VAT?",
      options: ["£14,400", "£9,600", "£10,000", "£12,000"],
      answer: 3,
      wrong: {
        0: "This forgets that Kestrel reclaims the £2,400 as input VAT.",
        1: "This deducts the VAT from the net price, counting the reclaim twice.",
        2: "This treats £12,000 as a VAT-inclusive price and removes one-sixth."
      },
      why: "A registered business making taxable supplies reclaims input VAT, so VAT is not its cost: the machine costs £12,000. The final consumer bears VAT.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-11", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Kelda Szabo is an employee of Morrow Co, which provides her with a company car for private use. Which national insurance contribution does Morrow Co pay on the taxable benefit of the car?",
      options: ["Class 1A", "Class 1 employee", "Class 4", "Class 1 employer on cash pay only"],
      answer: 0,
      wrong: {
        1: "Employee class 1 NIC is charged on cash earnings, not on most benefits, and is paid by the employee.",
        2: "Class 4 NIC is charged on the self-employed, not on employers.",
        3: "Employer class 1 NIC is charged on cash earnings; benefits such as a car carry class 1A instead."
      },
      why: "An employer pays class 1A NIC at 15% on taxable benefits such as a company car; it is a direct tax borne by the employer.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-12", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Mervyn Lake dies in March 2026 and leaves his house and shares to his nephew. Which tax may be charged because of his death?",
      options: [
        "Capital gains tax on the growth in value of his assets",
        "Inheritance tax on his estate",
        "Income tax on the value of the estate",
        "Corporation tax on the shares"
      ],
      answer: 1,
      wrong: {
        0: "Death is not a chargeable disposal for CGT; the nephew takes the assets at their value at death.",
        2: "Income tax is charged on income, not on the capital value of an estate.",
        3: "Corporation tax is charged on companies, not on an individual's estate."
      },
      why: "Inheritance tax, a direct capital tax, is charged on the value of a person's estate at death.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-13", o: "a1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about UK taxes true or false?",
      rows: [
        "Inheritance tax is a direct tax.",
        "The cost of VAT is borne in the end by the final consumer.",
        "Capital gains tax is charged on a company's gains.",
        "Class 1 NIC is charged on employees' earnings."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "IHT is borne by the estate or donor, so it is direct; VAT passes to the consumer; companies' gains are charged to corporation tax; class 1 NIC is charged on employment earnings.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-14", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "Which pair of taxes are both capital taxes?",
      options: [
        "Capital gains tax and corporation tax",
        "Inheritance tax and VAT",
        "Income tax and NIC",
        "Capital gains tax and inheritance tax"
      ],
      answer: 3,
      wrong: {
        0: "Corporation tax is a revenue tax, even though it includes companies' gains.",
        1: "VAT is a revenue tax on supplies.",
        2: "Income tax and NIC are both revenue taxes on income."
      },
      why: "CGT (on individuals' gains) and IHT (on transfers of wealth) are the UK's capital taxes.",
      rev: ["solve", "fact"]
    },
    {
      id: "a1b-15", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Sorrel Lindahl, an individual, sells an antique table at a gain in 2025/26 and also receives interest from a bank account. Which describes the taxes on these correctly?",
      options: [
        "Income tax on both, as a revenue tax",
        "Capital gains tax on both, as a capital tax",
        "CGT, a capital tax, on the gain; income tax, a revenue tax, on the interest",
        "VAT on the sale; income tax on the interest"
      ],
      answer: 2,
      wrong: {
        0: "A gain on disposing of an asset is not income; it falls under CGT.",
        1: "Interest is income, charged to income tax, not a capital gain.",
        3: "A private individual selling a personal asset does not charge VAT."
      },
      why: "A gain on the disposal of an asset is charged to CGT, a capital tax; interest is savings income, charged to income tax, a revenue tax.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-a1-01", area: "a",
      o: ["a1a", "a1b"],
      scenario: "Ida and Ravel Osgood are a married couple. In 2025/26 Ida is employed by Quorvane Co on a salary of £58,000, her only income, and she sells some quoted shares at a gain. Ravel runs a furniture workshop as a sole trader, registered for VAT, with a trading profit of £24,000. A newspaper reports that the government is thinking of raising the higher rate of income tax from 40% to 42%. Ida wants to understand the taxes the family pays and how the change would affect her.",
      table: {
        caption: "The Osgoods in 2025/26",
        head: ["Item", "Amount"],
        rows: [
          ["Ida: salary (her only income)", "£58,000"],
          ["Ravel: trading profit", "£24,000"],
          ["Higher rate under the proposal", "42%"]
        ]
      },
      items: [
        {
          id: "mtq-a1-01-1", type: "num", marks: 2, diff: 1,
          stem: "Ravel's trading profit of £24,000 is his only income. What is his income tax liability for 2025/26? Give your answer to the nearest £.",
          answer: { value: 2286, dp: 0, unit: "£" },
          steps: [
            "Taxable income = £24,000 - £12,570 = £11,430.",
            "All of it falls in the basic rate band: £11,430 x 20% = £2,286."
          ],
          why: "A sole trader's profit is his income. The personal allowance is deducted first, and taxable income up to £37,700 is taxed at 20%.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is Ida's average rate of income tax for 2025/26, measured against her salary of £58,000, under the current rates?",
          options: ["23.40%", "18.33%", "40.00%", "20.00%"],
          answer: 1,
          wrong: {
            0: "This divides the tax by taxable income (£45,430) rather than by total income.",
            2: "40% is Ida's marginal rate, the rate on her next £1.",
            3: "20% is the basic rate, which covers only part of her income."
          },
          why: "Tax of £10,632 (£7,540 + £7,730 x 40%) ÷ £58,000 = 18.33%. The average rate is below her 40% marginal rate because the tax is progressive.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a1-01-3", type: "mr", marks: 2, diff: 1,
          stem: "Which TWO taxes are charged on Ravel's trading profit of £24,000?",
          options: [
            "Income tax",
            "Corporation tax",
            "Class 4 national insurance contributions",
            "Inheritance tax",
            "Class 1A national insurance contributions"
          ],
          answer: [0, 2],
          wrong: {
            1: "Ravel is a sole trader, not a company.",
            3: "Inheritance tax is charged on transfers of wealth, not on profit.",
            4: "Class 1A NIC is paid by employers on employees' benefits."
          },
          why: "A sole trader's profit is income charged to income tax and is the base for class 4 NIC.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a1-01-4", type: "match", marks: 2, diff: 2,
          stem: "For each tax arising in the Osgood family, choose how it is classified.",
          rows: [
            "CGT on Ida's sale of shares",
            "Income tax on Ida's salary",
            "VAT charged on Ravel's sales of furniture",
            "Class 4 NIC on Ravel's profit"
          ],
          cols: ["Direct and capital", "Direct and revenue", "Indirect"],
          answer: [0, 1, 2, 1],
          why: "CGT is a direct tax on capital gains. Income tax and NIC are direct taxes on income. VAT on Ravel's sales is collected by him and borne by his customers: an indirect tax.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a1-01-5", type: "mc", marks: 2, diff: 3,
          stem: "If the higher rate rose to 42% with all else unchanged, by how much would Ida's income tax for a year like 2025/26 rise, to the nearest £?",
          options: ["£909", "£1,160", "£155", "£754"],
          answer: 2,
          wrong: {
            0: "This applies the extra 2% to all of her taxable income of £45,430.",
            1: "This applies the extra 2% to her whole salary.",
            3: "This applies the extra 2% to the basic rate band, which stays at 20%."
          },
          why: "Only income in the higher rate band, £45,430 - £37,700 = £7,730, bears the extra 2%: £7,730 x 2% = £154.60, so £155.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
