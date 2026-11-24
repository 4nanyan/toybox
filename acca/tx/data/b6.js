// ACCA TX-UK part B6: National insurance contributions. Original content (see acca/tools/FORMAT.md). Tax year 2025/26,
// Finance Act 2025; rates and thresholds from acca/tx/data/rates.js (class 2 is outside the syllabus and not used).
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).b6 = {
  lessons: {
    b6a: {
      cap: "Class 1 and 1A",
      tldr: "Employees pay 8% on earnings from £12,571 to £50,270 and 2% above; employers pay 15% above £5,000, and 15% class 1A on benefits.",
      icon: "people",
      points: [
        { h: "Earnings", t: "Class 1 is charged on an employee's **cash earnings**: salary, wages, bonuses and commission. Most **benefits in kind** (a company car, medical insurance) are not earnings for class 1." },
        { h: "Employee: primary", t: "The employee pays **8%** on annual earnings from **£12,571 to £50,270** and **2%** on earnings above £50,270. Nothing is due on the first £12,570." },
        { h: "Employer: secondary", t: "The employer pays **15%** on earnings above **£5,000** a year, with no upper limit. It is a cost of the business, deductible for income tax or corporation tax." },
        { h: "Class 1A", t: "The employer (only) pays **class 1A** at **15%** on the **taxable value of benefits** provided to employees. Exempt benefits give no class 1A." },
        { h: "Collected by PAYE", t: "Class 1 is deducted through payroll with income tax. In the exam it is worked out on **annual** figures; class 1A is paid once a year, after the P11D figures are known." },
        { h: "Age", t: "Employees above state pension age pay no primary class 1, but their employer still pays secondary class 1." }
      ],
      visual: {
        kind: "compare", title: "Class 1 and class 1A, 2025/26",
        cols: ["Employee (primary)", "Employer (secondary)"],
        rows: [
          { h: "Starts above", cells: ["£12,570 a year", "£5,000 a year"] },
          { h: "Main rate", cells: ["8% to £50,270", "15%, no upper limit"] },
          { h: "Above £50,270", cells: ["2%", "15%"] },
          { h: "On benefits in kind", cells: ["Nothing", "Class 1A at 15%"] }
        ]
      },
      terms: [
        { t: "Primary class 1 contributions", d: "National insurance paid by an employee on cash earnings above £12,570 a year." },
        { t: "Secondary class 1 contributions", d: "National insurance paid by an employer on an employee's cash earnings above £5,000 a year." },
        { t: "Class 1A contributions", d: "National insurance paid by an employer at 15% on the taxable value of benefits given to employees." }
      ],
      example: {
        scenario: "Inga Svoboda is paid a salary of £56,000 and a bonus of £4,020 in 2025/26, and has a company car with a taxable benefit of £5,200.",
        steps: [
          "Earnings for class 1 = £56,000 + £4,020 = £60,020; the car is not earnings.",
          "Employee: (£50,270 - £12,570) x 8% = £3,016; (£60,020 - £50,270) x 2% = £195; total £3,211.",
          "Employer: (£60,020 - £5,000) x 15% = £8,253.",
          "Employer's class 1A on the car: £5,200 x 15% = £780."
        ],
        answer: "Inga pays £3,211; her employer pays £8,253 of class 1 and £780 of class 1A."
      },
      traps: [
        { wrong: "Class 1 is charged on benefits in kind.", right: "Class 1 is on cash earnings; benefits give class 1A, paid by the employer only." },
        { wrong: "Employer NIC stops at £50,270.", right: "Secondary class 1 is 15% on all earnings above £5,000, with no upper limit." },
        { wrong: "Employees pay class 1A too.", right: "Class 1A is an employer's contribution only." }
      ],
      check: {
        q: "Who pays class 1A contributions?",
        options: ["The employee", "The employer", "Both, equally"],
        answer: 1,
        why: "Class 1A, at 15% on taxable benefits, is paid by the employer only."
      }
    },
    b6b: {
      cap: "Class 4",
      tldr: "The self-employed pay class 4 at 6% on profits from £12,571 to £50,270 and 2% above, with their income tax under self-assessment.",
      icon: "growth",
      points: [
        { h: "Who pays", t: "Self-employed individuals, **sole traders** and **partners** (each on their own share of profits), pay **class 4** on their trading profits." },
        { h: "The profits", t: "Class 4 is charged on the **tax-adjusted trading profit** of the tax year, after deducting trading losses brought forward. Other income, such as interest or rent, is ignored." },
        { h: "The rates", t: "**6%** on profits from **£12,571 to £50,270**, and **2%** on profits above £50,270. Nothing is due on the first £12,570." },
        { h: "Paid with income tax", t: "Class 4 is paid under **self-assessment**, with the income tax on the trader's income: payments on account and a balancing payment." },
        { h: "Employed and self-employed", t: "A person with a job and a business pays class 1 on the salary and class 4 on the profits; the two are worked out separately." },
        { h: "Cheaper than class 1", t: "On the same income, class 4 at 6% costs less than class 1 at 8% and there is no employer's contribution, which matters in choosing a business structure." },
        { h: "Transition profits", t: "For 2025/26 to 2027/28 the profits charged to class 4 include the year's **transition profit** (one fifth of the total), added to the trading profit." }
      ],
      visual: {
        kind: "chart", type: "bar", title: "Class 4 on different profits, 2025/26",
        x: "Trading profit", y: "Class 4 (£)",
        series: [{ label: "Class 4", points: [["£12,570", 0], ["£30,000", 1046], ["£50,270", 2262], ["£75,270", 2762], ["£100,270", 3262]] }],
        note: "6% up to £50,270, then only 2%: the charge grows slowly above the upper limit."
      },
      terms: [
        { t: "Class 4 contributions", d: "National insurance paid by self-employed people on their trading profits above £12,570 a year." }
      ],
      example: {
        scenario: "Vikram Endo, a sole trader, has a tax-adjusted trading profit of £64,270 for 2025/26 and bank interest of £3,000.",
        steps: [
          "Class 4 is on the trading profit only: the interest is ignored.",
          "(£50,270 - £12,570) x 6% = £2,262.",
          "(£64,270 - £50,270) x 2% = £280.",
          "Class 4 = £2,262 + £280 = £2,542."
        ],
        answer: "Vikram's class 4 contributions are £2,542, paid with his income tax under self-assessment."
      },
      traps: [
        { wrong: "Class 4 is charged on total income.", right: "Only trading profits count, not interest, rent or dividends." },
        { wrong: "Class 4 is 8% like class 1.", right: "The main rate of class 4 is 6%." },
        { wrong: "Class 4 is collected by PAYE.", right: "It is paid under self-assessment with income tax." }
      ],
      check: {
        q: "A sole trader's profit is £30,000. On what amount is class 4 at 6% charged?",
        options: ["£30,000", "£17,430", "£25,000"],
        answer: 1,
        why: "Class 4 at 6% is charged on profits above £12,570: £30,000 - £12,570 = £17,430."
      }
    },
    b6c: {
      cap: "Employment allowance",
      tldr: "Employers can reduce their secondary class 1 by up to £10,500 a year, unless a director is the only employee paid above £5,000.",
      icon: "shield",
      points: [
        { h: "What it is", t: "The **employment allowance** lets an employer reduce its **secondary class 1** contributions by up to **£10,500** a tax year." },
        { h: "What it covers", t: "Only the employer's class 1. It cannot be set against **class 1A**, against employees' primary class 1, or against class 4." },
        { h: "Who can claim", t: "Most employers, including **sole traders**, **partnerships** and companies. If the liability is less than £10,500, the allowance stops at the liability; the rest is lost." },
        { h: "One-director companies", t: "A company **cannot** claim if its **only employee paid above £5,000** (the secondary threshold) is a **director**. Two directors, or a director and an employee, both paid above it, can claim." },
        { h: "Effect on planning", t: "The allowance makes small payrolls cheap; a company run by one director with no staff pays employer's NIC in full on any salary above £5,000." }
      ],
      visual: {
        kind: "flow", title: "Employer's NIC after the employment allowance",
        steps: [
          { h: "Secondary class 1", t: "15% on each employee's earnings above £5,000" },
          { h: "Eligible?", t: "Not if the only employee above £5,000 is a director" },
          { h: "Deduct", t: "Up to £10,500, never below nil" },
          { h: "Add class 1A", t: "15% on benefits, with no allowance" }
        ]
      },
      terms: [
        { t: "Employment allowance", d: "A reduction of up to £10,500 a year in an employer's secondary class 1 national insurance." },
        { t: "Secondary threshold", d: "The level of earnings, £5,000 a year, above which the employer pays class 1 at 15%." }
      ],
      example: {
        scenario: "Holvaro Joinery Ltd employs five staff, each paid £27,000, none of them directors. One has private medical insurance with a taxable value of £1,000.",
        steps: [
          "Secondary class 1 per employee = (£27,000 - £5,000) x 15% = £3,300; for five, £16,500.",
          "Less the employment allowance: £16,500 - £10,500 = £6,000.",
          "Class 1A = £1,000 x 15% = £150, with no allowance against it.",
          "Total employer's NIC = £6,000 + £150 = £6,150."
        ],
        answer: "Holvaro Joinery Ltd pays £6,150 of employer's NIC for 2025/26."
      },
      traps: [
        { wrong: "The allowance reduces class 1A.", right: "It is set only against secondary class 1." },
        { wrong: "Any company can claim.", right: "Not one whose only employee paid above £5,000 is a director." },
        { wrong: "Unused allowance carries forward.", right: "It is limited to the year's secondary class 1; any excess is lost." }
      ],
      check: {
        q: "An employer's secondary class 1 for 2025/26 is £14,000. What does it pay after the employment allowance?",
        options: ["£3,500", "£14,000", "Nil"],
        answer: 0,
        why: "£14,000 - £10,500 = £3,500."
      }
    }
  },
  questions: [
    // b6a: class 1 and class 1A
    {
      id: "b6a-01", o: "b6a", type: "num", marks: 2, diff: 1,
      stem: "Orhan Bekele is paid a salary of £42,570 in 2025/26 and has no benefits. How much primary class 1 NIC does he pay? Give your answer to the nearest £.",
      answer: { value: 2400, dp: 0, unit: "£" },
      steps: ["(£42,570 - £12,570) x 8% = £2,400."],
      why: "Employees pay 8% on annual earnings between £12,571 and £50,270; his salary is below the upper limit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-02", o: "b6a", type: "num", marks: 2, diff: 1,
      stem: "Ormavex Ltd pays Qing Fofana a salary of £42,000 in 2025/26. How much secondary class 1 NIC does the company pay on her earnings, before any employment allowance? Give your answer to the nearest £.",
      answer: { value: 5550, dp: 0, unit: "£" },
      steps: ["(£42,000 - £5,000) x 15% = £5,550."],
      why: "Employers pay 15% on each employee's earnings above £5,000 a year, with no upper limit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-03", o: "b6a", type: "mc", marks: 2, diff: 2,
      stem: "Erik Abebe is paid a salary of £60,270 in 2025/26. How much primary class 1 NIC does he pay?",
      options: ["£3,016", "£3,816", "£4,822", "£3,216"],
      answer: 3,
      wrong: { 0: "This leaves out the 2% on the £10,000 above £50,270.", 1: "This charges 8% on all earnings above £12,570, ignoring the 2% rate above £50,270.", 2: "This charges 8% on the whole salary, with no threshold." },
      why: "(£50,270 - £12,570) x 8% = £3,016; (£60,270 - £50,270) x 2% = £200; total £3,216.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-04", o: "b6a", type: "mc", marks: 2, diff: 2,
      stem: "Delvar Motors Ltd provides Rosa Gomez with a company car with a taxable benefit of £6,400 for 2025/26. What national insurance arises on the car benefit?",
      options: [
        "Class 1A of £960, paid by the company",
        "Primary class 1 of £512, paid by Rosa",
        "Class 1A of £960, paid by Rosa",
        "None, as benefits are not earnings"
      ],
      answer: 0,
      wrong: { 1: "Benefits in kind are not earnings for class 1.", 2: "Class 1A is paid by the employer, not the employee.", 3: "Benefits do not give class 1, but they do give class 1A." },
      why: "The employer pays class 1A at 15% on the taxable value of benefits: £6,400 x 15% = £960.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-05", o: "b6a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about class 1A NIC are correct?",
      options: [
        "It is paid by the employer",
        "It is charged on the taxable value of benefits in kind",
        "The employee pays it at 8%",
        "The employment allowance can be set against it",
        "It is charged on cash bonuses"
      ],
      answer: [0, 1],
      wrong: { 2: "Employees pay no class 1A.", 3: "The employment allowance is set against secondary class 1 only.", 4: "Cash bonuses are earnings for class 1, not class 1A." },
      why: "Class 1A is an employer-only contribution at 15% on taxable benefits.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-06", o: "b6a", type: "num", marks: 2, diff: 2,
      stem: "Qintora Ltd pays Tiago Hamdan a salary of £35,000 in 2025/26 and gives him a company car with a taxable benefit of £4,000. What is the company's total NIC on his employment, before any employment allowance? Give your answer to the nearest £.",
      answer: { value: 5100, dp: 0, unit: "£" },
      steps: [
        "Secondary class 1 = (£35,000 - £5,000) x 15% = £4,500.",
        "Class 1A = £4,000 x 15% = £600.",
        "Total = £5,100."
      ],
      why: "The employer pays class 1 on cash earnings above £5,000 and class 1A on the benefit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-07", o: "b6a", type: "mc", marks: 2, diff: 1,
      stem: "Above £50,270 of annual earnings, an employee's class 1 NIC is charged at ________. Which words correctly complete this sentence?",
      options: ["8%", "nil", "15%", "2%"],
      answer: 3,
      wrong: { 0: "8% applies between £12,571 and £50,270.", 1: "Earnings above £50,270 are still charged, at a lower rate.", 2: "15% is the employer's rate." },
      why: "Primary class 1 is 8% on earnings from £12,571 to £50,270 and 2% above that.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-08", o: "b6a", type: "match", marks: 2, diff: 1,
      stem: "Match each kind of national insurance contribution to the person who pays it.",
      rows: ["Primary class 1", "Secondary class 1", "Class 1A", "Class 4"],
      cols: ["Employee", "Employer", "Self-employed person"],
      answer: [0, 1, 1, 2],
      why: "Primary class 1 is the employee's, secondary class 1 and class 1A the employer's, and class 4 the self-employed person's.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-09", o: "b6a", type: "num", marks: 2, diff: 2,
      stem: "Wiktoria Aziz earns a salary of £80,270 in 2025/26. How much primary class 1 NIC does she pay? Give your answer to the nearest £.",
      answer: { value: 3616, dp: 0, unit: "£" },
      steps: [
        "(£50,270 - £12,570) x 8% = £3,016.",
        "(£80,270 - £50,270) x 2% = £600.",
        "Total = £3,616."
      ],
      why: "Earnings above £50,270 are charged at 2%, so primary class 1 rises slowly at higher salaries.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-10", o: "b6a", type: "mc", marks: 2, diff: 2,
      stem: "In 2025/26 Pralto Ltd pays Marisa Petrov a salary of £30,000 and a bonus of £4,000, and gives her a company car with a taxable benefit of £3,500. How much secondary class 1 NIC does the company pay on her earnings, before any employment allowance?",
      options: ["£3,750", "£4,875", "£4,350", "£5,100"],
      answer: 2,
      wrong: { 0: "This leaves out the bonus, which is cash earnings.", 1: "This includes the car benefit, which gives class 1A, not class 1.", 3: "This charges 15% on all earnings, ignoring the £5,000 threshold." },
      why: "Earnings for class 1 are salary plus bonus, £34,000. (£34,000 - £5,000) x 15% = £4,350. The car gives class 1A instead.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-11", o: "b6a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about an employee who is above state pension age. (1) The employee pays no primary class 1 NIC. (2) The employer still pays secondary class 1 NIC on the employee's earnings. Which of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: secondary class 1 continues.", 1: "Statement 1 is also correct.", 3: "Both statements are correct." },
      why: "Primary class 1 stops at state pension age; the employer's secondary class 1 does not.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-12", o: "b6a", type: "num", marks: 2, diff: 2,
      stem: "Zelmora Print Ltd pays Enzo Morozov a salary of £50,000 in 2025/26 and gives him benefits with a taxable value of £2,000. What is the company's total NIC on his employment, before any employment allowance? Give your answer to the nearest £.",
      answer: { value: 7050, dp: 0, unit: "£" },
      steps: [
        "Secondary class 1 = (£50,000 - £5,000) x 15% = £6,750.",
        "Class 1A = £2,000 x 15% = £300.",
        "Total = £7,050."
      ],
      why: "Secondary class 1 on cash earnings above £5,000 plus class 1A on the benefits.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-13", o: "b6a", type: "mc", marks: 2, diff: 2,
      stem: "Quarvis Ltd gives its employees the following. Which of them does NOT give rise to class 1A NIC?",
      options: [
        "A company car available for private use",
        "Private medical insurance",
        "A mobile phone, one per employee",
        "Living accommodation that is a taxable benefit"
      ],
      answer: 2,
      wrong: { 0: "A car available for private use is a taxable benefit, so class 1A arises.", 1: "Medical insurance is a taxable benefit, so class 1A arises.", 3: "Taxable living accommodation gives class 1A." },
      why: "One mobile phone per employee is an exempt benefit; exempt benefits give no class 1A.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-14", o: "b6a", type: "num", marks: 2, diff: 1,
      stem: "Kamala Moreno is paid a salary of £25,070 in 2025/26. How much primary class 1 NIC does she pay? Give your answer to the nearest £.",
      answer: { value: 1000, dp: 0, unit: "£" },
      steps: ["(£25,070 - £12,570) x 8% = £1,000."],
      why: "Primary class 1 is 8% of earnings above £12,570, up to £50,270.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-15", o: "b6a", type: "mc", marks: 2, diff: 3,
      stem: "Jun Gebre earns a salary of £48,000 and his employer gives him a company car with a taxable benefit of £8,000. What is his own primary class 1 NIC for 2025/26?",
      options: ["£2,834", "£3,016", "£3,131", "£3,840"],
      answer: 0,
      wrong: { 1: "This charges 8% up to £50,270 as if the car took his earnings that high.", 2: "This adds the car benefit to earnings, £56,000, charging 8% to £50,270 and 2% above; the car is not earnings.", 3: "This charges 8% on the whole salary, with no threshold." },
      why: "Only cash earnings count: (£48,000 - £12,570) x 8% = £2,834.40, about £2,834. The car gives the employer class 1A.",
      rev: ['solve', 'fact']
    },
    // b6b: class 4
    {
      id: "b6b-01", o: "b6b", type: "num", marks: 2, diff: 1,
      stem: "Ines Kral is a sole trader with a tax-adjusted trading profit of £42,570 for 2025/26. How much class 4 NIC does she pay? Give your answer to the nearest £.",
      answer: { value: 1800, dp: 0, unit: "£" },
      steps: ["(£42,570 - £12,570) x 6% = £1,800."],
      why: "Class 4 is 6% of trading profits between £12,571 and £50,270.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-02", o: "b6b", type: "num", marks: 2, diff: 1,
      stem: "Matteo Mizrahi's tax-adjusted trading profit for 2025/26 is £60,270. How much class 4 NIC does he pay? Give your answer to the nearest £.",
      answer: { value: 2462, dp: 0, unit: "£" },
      steps: [
        "(£50,270 - £12,570) x 6% = £2,262.",
        "(£60,270 - £50,270) x 2% = £200.",
        "Total = £2,462."
      ],
      why: "Class 4 is 6% up to £50,270 and 2% on profits above it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-03", o: "b6b", type: "mc", marks: 2, diff: 1,
      stem: "Thuy Pacheco started a small business in 2025/26 and her tax-adjusted trading profit for the year is £11,000. How much class 4 NIC does she pay?",
      options: ["Nil", "£660", "£220", "£880"],
      answer: 0,
      wrong: { 1: "This charges 6% on the whole profit, ignoring the £12,570 threshold.", 2: "This charges 2% on the whole profit; no class 4 is due below £12,570.", 3: "This uses the class 1 rate of 8%, and there is no charge below £12,570 anyway." },
      why: "Class 4 is due only on profits above £12,570.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-04", o: "b6b", type: "mc", marks: 2, diff: 2,
      stem: "Carlos Dimitriou is a self-employed electrician who also has rental income and bank interest. On what is his class 4 NIC charged?",
      options: [
        "His total income",
        "His taxable income after the personal allowance",
        "His tax-adjusted trading profit",
        "His trading profit plus his rental income"
      ],
      answer: 2,
      wrong: { 0: "Only trading profits count for class 4, not interest or rent.", 1: "Class 4 has its own thresholds; it is not charged on taxable income.", 3: "Property income is not subject to class 4." },
      why: "Class 4 is charged on tax-adjusted trading profits only; investment and property income are ignored.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-05", o: "b6b", type: "mc", marks: 2, diff: 2,
      stem: "Rasa and Javier Marino are partners sharing profits equally. The partnership's tax-adjusted trading profit for 2025/26 is £90,000. How is class 4 worked out?",
      options: [
        "On £90,000, paid by the partnership",
        "On £45,000 for each partner, paid by each",
        "On £90,000, split between the partners after it is worked out",
        "On £45,000 for each partner, paid by the partnership"
      ],
      answer: 1,
      wrong: { 0: "A partnership itself pays no class 4; each partner does.", 2: "Each partner's own share has its own thresholds, so class 4 is not worked out on the total.", 3: "Each partner pays their own class 4 under self-assessment." },
      why: "Each partner pays class 4 on their own share of the profits, with their own £12,570 and £50,270 limits.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-06", o: "b6b", type: "num", marks: 2, diff: 2,
      stem: "Tuva Banerjee's tax-adjusted trading profit for 2025/26 is £30,070. She has a trading loss of £5,000 brought forward from 2024/25, which she sets against this profit. How much class 4 NIC does she pay? Give your answer to the nearest £.",
      answer: { value: 750, dp: 0, unit: "£" },
      steps: [
        "Profit for class 4 = £30,070 - £5,000 = £25,070.",
        "(£25,070 - £12,570) x 6% = £750."
      ],
      why: "Class 4 is charged on trading profits after deducting trading losses relieved against them.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-07", o: "b6b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about class 4 NIC are correct?",
      options: [
        "It is paid under self-assessment, with income tax",
        "It is charged at 8% on profits up to £50,270",
        "A partner pays class 4 on their own share of the profits",
        "It is deducted from the trader's drawings each month",
        "It is charged on interest received by the trader"
      ],
      answer: [0, 2],
      wrong: { 1: "The main rate of class 4 is 6%.", 3: "There is no deduction at source; it is paid with income tax.", 4: "Only trading profits are subject to class 4." },
      why: "Class 4 is self-assessed with income tax, on each self-employed person's own trading profits.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-08", o: "b6b", type: "match", marks: 2, diff: 2,
      stem: "Match each trading profit for 2025/26 to its class 4 NIC.",
      rows: ["£12,000", "£22,570", "£50,270", "£75,270"],
      cols: ["Nil", "£600", "£2,262", "£2,762"],
      answer: [0, 1, 2, 3],
      why: "Nil below £12,570; then 6%: £10,000 x 6% = £600; £37,700 x 6% = £2,262; and 2% above £50,270: £2,262 + £25,000 x 2% = £2,762.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-09", o: "b6b", type: "num", marks: 2, diff: 2,
      stem: "Brigitte Sokolov is a sole trader with a tax-adjusted trading profit of £50,270 for 2025/26 and no other income. What is her total income tax and class 4 NIC for the year? Give your answer to the nearest £.",
      answer: { value: 9802, dp: 0, unit: "£" },
      steps: [
        "Income tax: (£50,270 - £12,570) = £37,700 x 20% = £7,540.",
        "Class 4: £37,700 x 6% = £2,262.",
        "Total = £9,802."
      ],
      why: "The upper limit for class 4, £50,270, is the same as the top of the basic rate band for someone with the full personal allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-10", o: "b6b", type: "mc", marks: 2, diff: 2,
      stem: "Usman Kariuki is a sole trader. When does he pay his class 4 NIC for 2025/26?",
      options: [
        "Monthly, through PAYE",
        "With his income tax, under self-assessment",
        "In one sum when his accounts are drawn up",
        "Quarterly, with his VAT returns"
      ],
      answer: 1,
      wrong: { 0: "PAYE is for employees, not the self-employed.", 2: "The payment dates are those of self-assessment, not the accounts date.", 3: "Class 4 is not collected through VAT returns." },
      why: "Class 4 is included in payments on account and the balancing payment, with income tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-11", o: "b6b", type: "mc", marks: 2, diff: 3,
      stem: "Jasmin Choi earns a salary of £52,570; her friend Rahul Yamamoto has a trading profit of £52,570. How much more NIC does Jasmin pay than Rahul for 2025/26, counting only their own contributions?",
      options: ["£754", "£1,508", "£800", "£2,308"],
      answer: 0,
      wrong: { 1: "This doubles the difference in the main rates over the whole band.", 2: "This charges the 2% difference on the whole earnings above £12,570.", 3: "This is Rahul's class 4, not the difference." },
      why: "Jasmin: £37,700 x 8% + £2,300 x 2% = £3,062. Rahul: £37,700 x 6% + £2,300 x 2% = £2,308. Difference £754, from 8% against 6% on £37,700.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-12", o: "b6b", type: "num", marks: 2, diff: 2,
      stem: "Kaito Karimi's tax-adjusted trading profit for 2025/26 is £100,270. How much class 4 NIC does he pay? Give your answer to the nearest £.",
      answer: { value: 3262, dp: 0, unit: "£" },
      steps: [
        "£37,700 x 6% = £2,262.",
        "(£100,270 - £50,270) x 2% = £1,000.",
        "Total = £3,262."
      ],
      why: "Profits above £50,270 are charged at 2% with no upper limit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-13", o: "b6b", type: "mc", marks: 2, diff: 1,
      stem: "Class 4 NIC is charged at ________ on trading profits between £12,571 and £50,270. Which words correctly complete this sentence?",
      options: ["8%", "2%", "15%", "6%"],
      answer: 3,
      wrong: { 0: "8% is the employee's class 1 rate.", 1: "2% is the class 4 rate above £50,270.", 2: "15% is the employer's class 1 rate." },
      why: "The main rate of class 4 is 6%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-14", o: "b6b", type: "mc", marks: 2, diff: 2,
      stem: "Minh Benitez works part-time for a company, earning £20,000, and also runs a business with a trading profit of £18,000. Which national insurance contributions does Minh pay for 2025/26?",
      options: [
        "Class 4 only, on £38,000",
        "Class 1 on £20,000 and class 4 on £18,000, each with its own threshold",
        "Class 1 only, on £38,000",
        "Class 1 on £20,000 only, as the business is a side line"
      ],
      answer: 1,
      wrong: { 0: "His salary is subject to class 1, not class 4.", 2: "Trading profits are not earnings for class 1.", 3: "A trading profit of £18,000 is above the class 4 threshold." },
      why: "Employment earnings give class 1 and trading profits give class 4, worked out separately.",
      rev: ['solve', 'fact']
    },
    // b6c: the employment allowance
    {
      id: "b6c-01", o: "b6c", type: "mc", marks: 2, diff: 1,
      stem: "Lunetta Garden Supplies Ltd has 12 employees, none of them directors. Its secondary class 1 NIC for 2025/26 is £24,000. How much does it pay after claiming the employment allowance?",
      options: ["£24,000", "£10,500", "£19,500", "£13,500"],
      answer: 3,
      wrong: { 0: "The company is entitled to the employment allowance.", 1: "This is the allowance itself, not what is left to pay.", 2: "This deducts £4,500, not the allowance of £10,500." },
      why: "The employment allowance reduces secondary class 1 by up to £10,500: £24,000 - £10,500 = £13,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-02", o: "b6c", type: "mc", marks: 2, diff: 2,
      stem: "Brisola Bakery, a partnership, employs two bakers. Its secondary class 1 NIC for 2025/26 is £8,200. How much does it pay after the employment allowance?",
      options: ["Nil", "£8,200", "A repayment of £2,300", "Nil, with £2,300 carried forward"],
      answer: 0,
      wrong: { 1: "Partnerships can claim the employment allowance.", 2: "The allowance cannot exceed the liability, so no repayment arises.", 3: "Unused employment allowance is not carried forward." },
      why: "The allowance covers the whole £8,200 liability; the unused £2,300 is lost.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-03", o: "b6c", type: "mc", marks: 2, diff: 2,
      stem: "Vexilo Consulting Ltd's only employee is its director, Valentina Sepulveda, who is paid a salary of £40,000. What secondary class 1 NIC does the company pay for 2025/26?",
      options: ["Nil, after the employment allowance", "£5,250 less £10,500, so nil", "£4,500", "£5,250"],
      answer: 3,
      wrong: { 0: "A company whose only employee paid above £5,000 is a director cannot claim the employment allowance.", 1: "The employment allowance is not available to this company.", 2: "This uses a threshold of £10,000; the secondary threshold is £5,000." },
      why: "No employment allowance is due, so the company pays (£40,000 - £5,000) x 15% = £5,250.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-04", o: "b6c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about the employment allowance are correct?",
      options: [
        "It is set against the employer's secondary class 1 NIC",
        "It can be set against class 1A NIC",
        "It is claimed by the employer",
        "It reduces employees' primary class 1 NIC",
        "It is available to a company whose only employee is a director paid £30,000"
      ],
      answer: [0, 2],
      wrong: { 1: "It cannot be set against class 1A.", 3: "Employees' own contributions are not reduced.", 4: "A company whose only employee paid above £5,000 is a director cannot claim." },
      why: "The employment allowance is an employer's claim against its secondary class 1 contributions only.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-05", o: "b6c", type: "num", marks: 2, diff: 2,
      stem: "Tandrix Freight Ltd employs four drivers, none of them directors, each paid £30,000 in 2025/26. How much secondary class 1 NIC does the company pay after claiming the employment allowance? Give your answer to the nearest £.",
      answer: { value: 4500, dp: 0, unit: "£" },
      steps: [
        "Per driver: (£30,000 - £5,000) x 15% = £3,750; for four: £15,000.",
        "Less the employment allowance: £15,000 - £10,500 = £4,500."
      ],
      why: "The allowance is a single £10,500 a year for the employer, not one per employee.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-06", o: "b6c", type: "mc", marks: 2, diff: 3,
      stem: "Okavel Ltd has two directors, Ignacio and Elif Quispe, each paid a salary of £20,000, and no other employees. Can the company claim the employment allowance for 2025/26?",
      options: [
        "No, as all its employees are directors",
        "Yes, as more than one employee is paid above £5,000",
        "No, as directors' salaries never qualify",
        "Yes, but only against class 1A"
      ],
      answer: 1,
      wrong: { 0: "The exclusion applies only where a single director is the only employee paid above £5,000.", 2: "Directors' salaries count towards secondary class 1 against which the allowance is set.", 3: "The allowance is never set against class 1A." },
      why: "The company is excluded only if its only employee paid above the secondary threshold is a director. Here two people are, so it can claim.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-07", o: "b6c", type: "num", marks: 2, diff: 3,
      stem: "Mirvelle Pottery Ltd employs two staff, neither a director, each paid £40,000 in 2025/26. It also provides them with benefits with a total taxable value of £6,000. What is the company's total employer's NIC for the year after the employment allowance? Give your answer to the nearest £.",
      answer: { value: 900, dp: 0, unit: "£" },
      steps: [
        "Secondary class 1 = 2 x (£40,000 - £5,000) x 15% = £10,500.",
        "Less the employment allowance of £10,500: nil.",
        "Class 1A = £6,000 x 15% = £900, which the allowance cannot reduce. Total £900."
      ],
      why: "The employment allowance wipes out secondary class 1 up to £10,500, but class 1A on benefits is always payable.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-08", o: "b6c", type: "match", marks: 2, diff: 2,
      stem: "Castrino Joinery Ltd has six employees, none of them directors. Are the following statements true or false?",
      rows: [
        "It could still claim the allowance if one of the six employees were made a director.",
        "Its employees' primary class 1 is also reduced.",
        "If its secondary class 1 is only £7,000, the unused £3,500 is lost.",
        "Its class 1A on company cars is reduced by any unused allowance."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The exclusion is only for a company whose only employee paid above £5,000 is a director. The allowance is set against secondary class 1 only; any part not used in the year is lost and cannot reduce class 1A.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-09", o: "b6c", type: "mc", marks: 2, diff: 2,
      stem: "Gustavo Pillai is a sole trader who employs a shop assistant. Can he claim the employment allowance?",
      options: [
        "No, it is only for companies",
        "Yes, against his own class 4 NIC",
        "Yes, against the secondary class 1 on the assistant's wages",
        "No, as he has only one employee"
      ],
      answer: 2,
      wrong: { 0: "Sole traders and partnerships can claim too.", 1: "It is never set against class 4.", 3: "One employee is enough; the one-director exclusion applies to companies." },
      why: "Any employer, including a sole trader, may set the allowance against its secondary class 1.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-10", o: "b6c", type: "mc", marks: 2, diff: 1,
      stem: "The employment allowance for 2025/26 reduces an employer's ________ by up to £10,500. Which words correctly complete this sentence?",
      options: [
        "secondary class 1 NIC",
        "class 1A NIC",
        "PAYE income tax",
        "corporation tax"
      ],
      answer: 0,
      wrong: { 1: "Class 1A is not reduced by the allowance.", 2: "It is a national insurance relief, not an income tax one.", 3: "It does not reduce corporation tax." },
      why: "The employment allowance is set against the employer's secondary class 1 contributions.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-11", o: "b6c", type: "mc", marks: 2, diff: 2,
      stem: "Pebblon Crafts Ltd employs three staff, none of them directors, paid £22,000, £18,000 and £9,000 in 2025/26. How much secondary class 1 NIC does it pay after the employment allowance?",
      options: ["£5,100", "Nil", "£7,350", "£5,400"],
      answer: 1,
      wrong: { 0: "This is the liability before the employment allowance.", 2: "This charges 15% on all wages with no threshold.", 3: "This is the unused part of the allowance, not a liability." },
      why: "Secondary class 1 = (£17,000 + £13,000 + £4,000) x 15% = £5,100, all covered by the £10,500 allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-12", o: "b6c", type: "num", marks: 2, diff: 2,
      stem: "Arvento Studio Ltd's only employee is its director, Carmen Owusu, paid a salary of £30,000 in 2025/26. She also has a company car with a taxable benefit of £2,000. What is the company's total employer's NIC for the year? Give your answer to the nearest £.",
      answer: { value: 4050, dp: 0, unit: "£" },
      steps: [
        "No employment allowance: the only employee paid above £5,000 is a director.",
        "Secondary class 1 = (£30,000 - £5,000) x 15% = £3,750.",
        "Class 1A = £2,000 x 15% = £300. Total £4,050."
      ],
      why: "A one-director company cannot claim the employment allowance, so it pays the full secondary class 1 and the class 1A.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-15", o: "b6b", type: "num", marks: 2, diff: 2,
      stem: "Rhiannon Teague is a self-employed photographer. Her trading profit for 2025/26 is £47,270, and one fifth of her transition profits, £7,000, is also taxable in 2025/26. She has bank interest of £1,200 and rental profit of £5,000. She has no trading losses brought forward. What is her class 4 NIC liability for 2025/26? Give your answer to the nearest £.",
      answer: { value: 2342, dp: 0, unit: "£" },
      steps: ["Profits for class 4 = £47,270 + £7,000 transition profit = £54,270; interest and rent are ignored.", "(£50,270 - £12,570) x 6% = £37,700 x 6% = £2,262.", "(£54,270 - £50,270) x 2% = £4,000 x 2% = £80.", "Total = £2,342."],
      why: "For 2025/26 to 2027/28 the profits charged to class 4 NIC include the year's transition profit; other income is ignored.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b6-01", area: "b", o: ["b6a", "b6b", "b6c"],
      scenario: "Fernanda Jensen is a sole trader running a florist's shop. Her tax-adjusted trading profit for 2025/26 is £64,270. She employs two staff, neither related to her: Thabo, paid a salary of £28,020 with private medical insurance that has a taxable value of £1,200, and Mustafa, paid £15,000. Fernanda claims every relief available to her.",
      items: [
        {
          id: "mtq-b6-01-1", type: "num", marks: 2, diff: 1,
          stem: "How much class 4 NIC does Fernanda pay for 2025/26? Give your answer to the nearest £.",
          answer: { value: 2542, dp: 0, unit: "£" },
          steps: [
            "(£50,270 - £12,570) x 6% = £2,262.",
            "(£64,270 - £50,270) x 2% = £280.",
            "Total = £2,542."
          ],
          why: "Class 4 is 6% on profits from £12,571 to £50,270 and 2% above.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-01-2", type: "num", marks: 2, diff: 1,
          stem: "How much primary class 1 NIC does Thabo pay for 2025/26? Give your answer to the nearest £.",
          answer: { value: 1236, dp: 0, unit: "£" },
          steps: ["(£28,020 - £12,570) x 8% = £1,236; the medical insurance is not earnings."],
          why: "Primary class 1 is charged on cash earnings only; the benefit gives class 1A for the employer.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-01-3", type: "mc", marks: 2, diff: 2,
          stem: "How much secondary class 1 NIC does Fernanda pay for 2025/26 on her staff's earnings?",
          options: ["£4,953", "£3,453", "Nil", "£5,133"],
          answer: 2,
          wrong: { 0: "This is the liability before the employment allowance, which Fernanda, as an employer, can claim.", 1: "This is the liability on Thabo alone, before the allowance.", 3: "This adds class 1A on the medical insurance to the class 1 before the allowance." },
          why: "Secondary class 1 = (£23,020 + £10,000) x 15% = £4,953, all covered by the employment allowance of £10,500.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-01-4", type: "mc", marks: 2, diff: 2,
          stem: "What class 1A NIC is due on Thabo's medical insurance for 2025/26?",
          options: ["Nil, as the employment allowance covers it", "£96, paid by Thabo", "£180, paid by Fernanda", "£1,200, paid by Fernanda"],
          answer: 2,
          wrong: { 0: "The employment allowance cannot be set against class 1A.", 1: "Class 1A is paid by the employer, at 15%.", 3: "This is the value of the benefit, not the NIC on it." },
          why: "Class 1A = £1,200 x 15% = £180, payable by the employer in full.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Fernanda's national insurance true or false?",
          rows: [
            "Fernanda pays class 1 NIC on her own trading profit.",
            "Fernanda, a sole trader, may claim the employment allowance.",
            "Fernanda's class 4 is paid with her income tax under self-assessment.",
            "Mustafa pays primary class 1 at 8% on his earnings above £12,570."
          ],
          cols: ["True", "False"],
          answer: [1, 0, 0, 0],
          why: "A self-employed person pays class 4, not class 1, on profits, under self-assessment. Any employer, including a sole trader, can claim the employment allowance. Mustafa pays 8% above £12,570.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-b6-01", area: "b", o: ["b6a", "b6c", "b7c"],
      scenario: "Uma Sultani owns all the shares of Nyrelle Ltd, a design company with a year ending 31 March 2026. She is its only director and its only employee; the company has no associated companies. Each year Uma takes a salary of £12,520, which she does not intend to change, and she has no other income. After her salary and the employer's NIC on it, the company expects taxable total profits of £23,000 for the year ending 31 March 2026, all of which Uma wants to take out of the company in 2025/26. She is considering two ways of doing so. Option 1: the company pays her a bonus of £20,000, on which it will also pay employer's class 1 NIC of 15%, so that the total cost to the company is the whole £23,000. Option 2: the company pays corporation tax on its profits of £23,000 at 19%, the small profits rate, and pays her a dividend of everything left. Uma's accountant has told her that dividends are 'always better', but she is not sure, and she would like to know how much cash she would keep under each option and whether there is anything else she should take into account. She has asked you to set out the figures for 2025/26, ignoring any pension contributions.",
      items: [
        {
          id: "cr-b6-01-1", type: "fill", marks: 5, diff: 2, unit: "£",
          stem: "Option 1 (bonus): complete the figures for 2025/26. Work to the nearest £.",
          lines: [
            { t: "Bonus paid to Uma", v: 20000 },
            { t: "Employer's class 1 NIC on the bonus", gap: { value: 3000, dp: 0 } },
            { t: "Corporation tax payable on the £23,000 of profits", gap: { value: 0, dp: 0 } },
            { t: "Uma: income tax on the bonus", gap: { value: 3990, dp: 0 } },
            { t: "Uma: employee's class 1 NIC on the bonus", gap: { value: 1596, dp: 0 } },
            { t: "Uma: cash kept from the bonus", gap: { value: 14414, dp: 0 }, total: true }
          ],
          steps: [
            "Employer's NIC = £20,000 x 15% = £3,000 (her salary is already above £5,000). No employment allowance: Uma, a director, is the only employee paid above £5,000.",
            "The bonus and its NIC (£23,000) are deductible, so taxable profits and corporation tax are nil.",
            "Income tax: employment income £32,520 - £12,570 = £19,950 taxable, all from the bonus, at 20% = £3,990.",
            "Employee's NIC: (£32,520 - £12,570) x 8% = £1,596 (her salary alone is below £12,570).",
            "Cash kept = £20,000 - £3,990 - £1,596 = £14,414."
          ],
          why: "A bonus is deductible for the company but bears employer's and employee's class 1 NIC as well as income tax at Uma's basic rate.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b6-01-2", type: "fill", marks: 5, diff: 2, unit: "£",
          stem: "Option 2 (dividend): complete the figures for 2025/26. Work to the nearest £.",
          lines: [
            { t: "Company's taxable total profits", v: 23000 },
            { t: "Corporation tax at 19%", gap: { value: 4370, dp: 0 } },
            { t: "Dividend paid to Uma", gap: { value: 18630, dp: 0 } },
            { t: "Uma: NIC on the dividend", gap: { value: 0, dp: 0 } },
            { t: "Uma: income tax on the dividend", gap: { value: 1582, dp: 0 } },
            { t: "Uma: cash kept from the dividend", gap: { value: 17048, dp: 0 }, total: true }
          ],
          steps: [
            "Corporation tax = £23,000 x 19% = £4,370; dividend = £23,000 - £4,370 = £18,630.",
            "Dividends carry no NIC.",
            "Her salary uses £12,520 of the allowance, so £50 is set against the dividend: taxable dividend £18,580.",
            "£500 at 0%; £18,080 x 8.75% = £1,582 (all within the basic rate band).",
            "Cash kept = £18,630 - £1,582 = £17,048."
          ],
          why: "A dividend is paid from profits taxed at 19%, but bears no NIC and is taxed at the dividend rates, with the £500 nil rate band.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b6-01-3", type: "write", marks: 5, diff: 2,
          stem: "Using the figures for both options, advise Uma which option is better for 2025/26, explaining the reasons for the difference and other matters she should take into account.",
          guide: [
            { p: "Option 2 leaves Uma £17,048 against £14,414 under option 1: £2,634 more (credit the learner's own figures).", m: 1 },
            { p: "The total tax and NIC cost is £8,586 for the bonus (£3,000 + £3,990 + £1,596) against £5,952 for the dividend (£4,370 + £1,582).", m: 1 },
            { p: "The main reason is NIC: a bonus bears employer's NIC at 15% and employee's NIC at 8%; dividends bear no NIC at all.", m: 1 },
            { p: "Nyrelle cannot claim the employment allowance, as Uma, a director, is its only employee paid above £5,000, so the £3,000 of employer's NIC is payable in full.", m: 1 },
            { p: "Although the bonus saves corporation tax at 19%, the dividend's lower income tax rate (8.75% against 20%) and the absence of NIC outweigh it.", m: 1 },
            { p: "Dividends can be paid only out of distributable profits, and must be paid to shareholders in proportion to their shares; Uma owns them all, so this is not a problem now.", m: 1 },
            { p: "A salary or bonus counts as relevant earnings for personal pension relief and builds entitlement to the state pension; dividends do not.", m: 1 },
            { p: "Income tax on the dividend is paid under self-assessment, by 31 January 2027, whereas tax and NIC on a bonus are deducted under PAYE when it is paid: a cash flow advantage for the dividend.", m: 1 },
            { p: "The 'always better' claim is too strong: if profits were higher, corporation tax could rise to the main rate of 25% (with marginal relief), and dividends in the higher rate band are taxed at 33.75%, so the comparison should be redone each year.", m: 1 }
          ],
          model: "Option 2 is better for 2025/26. Under option 1 Uma keeps £14,414 of the £20,000 bonus; under option 2 she keeps £17,048 of the dividend, £2,634 more. Taking the company and Uma together, the bonus costs £8,586 in tax and NIC (employer's NIC £3,000, income tax £3,990 and employee's NIC £1,596), while the dividend costs £5,952 (corporation tax £4,370 and income tax £1,582). The main reason is national insurance. A bonus bears employer's class 1 at 15% and employee's class 1 at 8%, whereas dividends carry no NIC at all. Nyrelle cannot reduce its employer's NIC with the employment allowance, because Uma is a director and its only employee paid above £5,000. The bonus does save corporation tax, as it is deductible, but only at 19%, and the dividend is taxed on Uma at 8.75% (after the £500 nil rate band) rather than 20%. Before deciding, Uma should note that a dividend can be paid only out of distributable profits, which Nyrelle will have. A bonus counts as relevant earnings for pension contributions and builds her state pension record, while a dividend does not; her salary of £12,520 may already protect the second point. Her accountant's view that dividends are always better is too broad: at higher profits, corporation tax rises towards 25% and dividends above the basic rate band are taxed at 33.75%, so the figures should be checked each year.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-b6-02", area: "b", o: ["b3a", "b6b", "b6c", "b2d", "f1a"],
      scenario: "Saoirse Delahunt has run a catering business as a sole trader for many years, making up accounts to 31 October. Her tax-adjusted trading profits are £57,600 for the year ended 31 October 2025 and £63,000 for the year ended 31 October 2026. Her transition profits from the change of basis in 2023/24 were £21,000, and she has made no election about them. Saoirse was not registered for VAT. Until May 2025 her standard-rated sales were £6,200 a month; from 1 June 2025 a contract with a conference centre lifted them to £9,800 a month, and she does not expect them to rise further. She has made no other supplies. On 6 April 2025 Saoirse took on her first two employees, a chef and a kitchen assistant, each paid £24,000 a year, and she runs payroll for them herself. She also received bank interest of £900 in 2025/26. Saoirse has no class 4 NIC losses or trading losses brought forward and has always paid her tax on time.",
      items: [
        {
          id: "cr-b6-02-1", type: "num", marks: 3, diff: 2,
          stem: "Calculate Saoirse's trading income (trading profit and transition profit) taxable in 2025/26. Give your answer to the nearest £.",
          answer: { value: 64050, dp: 0, unit: "£" },
          steps: ["April to October 2025 (7 months) from the year to 31 October 2025: 7/12 x £57,600 = £33,600.", "November 2025 to March 2026 (5 months) from the year to 31 October 2026: 5/12 x £63,000 = £26,250.", "Transition profit = £21,000 / 5 = £4,200.", "Total = £33,600 + £26,250 + £4,200 = £64,050."],
          why: "The tax year basis apportions the two sets of accounts by months, and one fifth of the transition profits is taxed as a separate line in each of 2023/24 to 2027/28.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b6-02-2", type: "num", marks: 2, diff: 2,
          stem: "For this task only, take Saoirse's trading income for 2025/26, including her transition profit, as £62,270. Calculate her class 4 NIC for 2025/26. Give your answer to the nearest £.",
          answer: { value: 2502, dp: 0, unit: "£" },
          steps: ["Class 4 is charged on the trading income including the transition profit; the bank interest is ignored.", "(£50,270 - £12,570) x 6% = £2,262.", "(£62,270 - £50,270) x 2% = £12,000 x 2% = £240.", "Total = £2,502."],
          why: "Class 4 is 6% between £12,570 and £50,270 and 2% above, on trading profits including transition profit for 2025/26 to 2027/28.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b6-02-3", type: "write", marks: 3, diff: 3,
          stem: "Explain from what date Saoirse was required to be registered for VAT.",
          guide: [
            {
              p: "Historic test: she must register when taxable supplies in the previous 12 months (or since starting, if shorter) exceed £90,000 at the end of a month.",
              m: 1
            },
            {
              p: "Working: to 30 September 2025, 8 x £6,200 + 4 x £9,800 = £88,800, not over the limit; to 31 October 2025, 7 x £6,200 + 5 x £9,800 = £92,400, over £90,000.",
              m: 1
            },
            {
              p: "She had to notify HMRC within 30 days, by 30 November 2025, and is registered from 1 December 2025 (the first day of the second month after the limit was passed).",
              m: 1
            },
            {
              p: "The future test does not apply: she did not expect supplies of more than £90,000 in the next 30 days alone (£9,800 a month).",
              m: 1
            }
          ],
          model: "Saoirse must register for VAT under the historic test when her taxable supplies for the previous 12 months exceed the registration limit of £90,000 at the end of any month. For the 12 months to 30 September 2025 her supplies were 8 x £6,200 + 4 x £9,800 = £88,800, under the limit. For the 12 months to 31 October 2025 they were 7 x £6,200 + 5 x £9,800 = £92,400, so the limit was passed at the end of October 2025. She had to notify HMRC within 30 days, by 30 November 2025, and she is registered from 1 December 2025, from when she must charge output VAT. The future test does not catch her earlier, because she never expected her supplies in the next 30 days alone to exceed £90,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b6-02-4", type: "write", marks: 2, diff: 2,
          stem: "Explain how Saoirse must report the class 1 NIC on her employees' pay to HMRC, and to what extent the employment allowance benefits her for 2025/26.",
          guide: [
            {
              p: "Class 1 NIC is reported through PAYE real time information: a full payment submission sent electronically on or before each payday.",
              m: 1
            },
            {
              p: "Her employer's class 1 NIC is 2 x (£24,000 - £5,000) x 15% = £5,700, which the £10,500 employment allowance covers in full, so she pays none.",
              m: 1
            },
            {
              p: "The unused £4,800 is lost: the allowance cannot be set against the employees' class 1, class 1A or her own class 4 NIC.",
              m: 1
            }
          ],
          model: "Saoirse reports her employees' pay, the tax deducted and the class 1 NIC through PAYE real time information: she sends a full payment submission to HMRC electronically on or before each payday. Her employer's class 1 NIC for 2025/26 is 2 x (£24,000 - £5,000) x 15% = £5,700. The employment allowance of up to £10,500 covers all of it, so she pays no employer's class 1 NIC. The unused £4,800 is simply lost: the allowance reduces only employer's class 1 NIC, so it cannot be used against the employees' own contributions, class 1A or her class 4 NIC.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
