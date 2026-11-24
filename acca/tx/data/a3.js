// ACCA TX-UK part A3: Self-assessment and tax returns. Original content (see acca/tools/FORMAT.md). Finance Act 2025, tax year 2025/26.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).a3 = {
  lessons: {
    a3a: {
      cap: "Individuals' returns",
      tldr: "An individual reports income and gains in a return and works out the tax, unless HMRC does it for a paper return filed early.",
      icon: "people",
      points: [
        {
          h: "Who files",
          t: "Anyone HMRC sends a **notice to file** must file a return, even if no tax is due. Employees whose tax is all collected under **PAYE** usually get no notice and file nothing."
        },
        {
          h: "Telling HMRC",
          t: "A person with income or gains to tax who has not received a notice must **notify chargeability** by **5 October** after the tax year: for 2025/26, by 5 October 2026."
        },
        {
          h: "What the return covers",
          t: "One return reports the year's income, gains and reliefs, and works out **income tax, class 4 NIC and CGT**, less tax already paid at source such as PAYE."
        },
        {
          h: "Who does the sums",
          t: "The taxpayer **self-assesses**: online software works the tax out. If a **paper** return is filed by **31 October**, HMRC will calculate the tax instead."
        },
        {
          h: "Filing dates",
          t: "Paper: **31 October** after the tax year; online: **31 January**. If the notice is issued late, the date is 3 months after the notice if that is later."
        },
        {
          h: "Amending and correcting",
          t: "The taxpayer may **amend** a return within **12 months of the filing date** (31 January). HMRC may **correct** obvious errors within **9 months** of the day the return is filed; the taxpayer can reject a correction."
        },
        {
          h: "No return filed",
          t: "If a return is not filed, HMRC may issue a **determination** of the tax due. There is no appeal against it; it is replaced when the taxpayer files the return."
        },
        {
          h: "Partnerships",
          t: "A partnership files a **partnership return** showing the profit and each partner's share; each partner then reports that share in **their own** return."
        }
      ],
      visual: {
        kind: "flow",
        title: "A self-assessment year, 2025/26",
        steps: [
          { h: "5 April 2026", t: "Tax year ends" },
          { h: "5 October 2026", t: "Last day to notify chargeability" },
          { h: "31 October 2026", t: "Paper return due; HMRC can do the sums" },
          { h: "31 January 2027", t: "Online return due" },
          { h: "31 January 2028", t: "Last day to amend the return" }
        ]
      },
      terms: [
        {
          t: "Self-assessment",
          d: "The system in which taxpayers report their income and gains and work out the tax due."
        },
        { t: "Notice to file", d: "HMRC's notice requiring a person to file a tax return for a tax year." },
        {
          t: "Notifying chargeability",
          d: "Telling HMRC that one has income or gains to tax when no notice to file has been received."
        },
        { t: "Filing date", d: "The last day on which a tax return can be filed without a penalty." },
        {
          t: "Determination",
          d: "HMRC's estimate of the tax due when a return has not been filed, replaced once the return is filed."
        },
        {
          t: "Partnership return",
          d: "The return a partnership files showing its profit and how it is shared between the partners."
        }
      ],
      example: {
        scenario: "Odile Varga is employed on a salary of £45,000, from which her employer deducted PAYE of £6,486 in 2025/26. She also has rental profit of £5,000, taxed at source by no one. HMRC issued her a notice to file in April 2026.",
        steps: [
          "Total income = £45,000 + £5,000 = £50,000; taxable income = £50,000 - £12,570 = £37,430.",
          "All of it is in the basic rate band: income tax = £37,430 x 20% = £7,486.",
          "Less PAYE already paid: £7,486 - £6,486 = £1,000 payable through self-assessment.",
          "Her return is due by 31 October 2026 on paper (HMRC then works out the tax) or 31 January 2027 online."
        ],
        answer: "Odile's self-assessment shows income tax of £7,486, of which £1,000 is still to pay; she can amend the return until 31 January 2028."
      },
      traps: [
        {
          wrong: "Only people who owe tax must file.",
          right: "Anyone sent a notice to file must file, even if nothing is due."
        },
        {
          wrong: "The deadline to notify chargeability is 31 January.",
          right: "It is 5 October after the end of the tax year."
        },
        {
          wrong: "HMRC always calculates the tax.",
          right: "Only for a paper return filed by 31 October; otherwise the taxpayer does, usually through the software."
        },
        {
          wrong: "A taxpayer can appeal against a determination.",
          right: "There is no appeal; filing the return replaces the determination."
        }
      ],
      check: {
        q: "By when must a person who starts trading in 2025/26, with no notice to file, notify HMRC?",
        options: ["5 October 2026", "31 October 2026", "31 January 2027"],
        answer: 0,
        why: "Chargeability must be notified by 5 October following the end of the tax year."
      }
    },
    a3b: {
      cap: "Company tax returns",
      tldr: "A company works out its own corporation tax and files its return online, with accounts and computations in iXBRL, within 12 months.",
      icon: "building",
      points: [
        {
          h: "Starting out",
          t: "A new company must tell HMRC within **3 months** of the start of its **first accounting period**, usually when it starts to trade."
        },
        {
          h: "Notifying chargeability",
          t: "A company with taxable profits that has not received a **notice to deliver** a return must tell HMRC within **12 months** of the end of the accounting period."
        },
        {
          h: "The return",
          t: "The company files a **CT600** return with its accounts and tax computations and **works out its own corporation tax**. It must file once HMRC issues a notice, even if no tax is due."
        },
        {
          h: "Online and iXBRL",
          t: "Every company files **online**. The accounts and computations must be in **iXBRL**, a format whose tags let HMRC's computers read each figure. HMRC's free software tags simple accounts automatically."
        },
        {
          h: "Filing date",
          t: "The return is due **12 months after the end of the period of account**, or 3 months after the notice to deliver if later."
        },
        {
          h: "Long periods",
          t: "A period of account over 12 months is split into **two accounting periods**: the first 12 months and the rest. Each needs a return, and **both** are due 12 months after the **period of account** ends."
        },
        {
          h: "Amending and correcting",
          t: "The company may **amend** its return within **12 months of the filing date**; HMRC may **correct** obvious errors within **9 months** of filing. After that, an **overpayment relief** claim has 4 years from the period's end."
        }
      ],
      visual: {
        kind: "compare",
        title: "Individuals and companies",
        cols: ["Individual", "Company"],
        rows: [
          { h: "Tell HMRC", cells: ["By 5 October after the tax year", "3 months after first period starts"] },
          { h: "Return due", cells: ["31 Oct paper, 31 Jan online", "12 months after period of account"] },
          { h: "Format", cells: ["Paper or online", "Online, accounts in iXBRL"] },
          { h: "Amend within", cells: ["12 months of filing date", "12 months of filing date"] }
        ]
      },
      terms: [
        {
          t: "Corporation tax self-assessment",
          d: "The system in which a company works out its own corporation tax in its return."
        },
        { t: "CT600", d: "The corporation tax return form a company files online." },
        {
          t: "iXBRL",
          d: "Inline eXtensible Business Reporting Language: a format that tags each figure so a computer can read it."
        },
        { t: "Accounting period", d: "The period, at most 12 months long, for which corporation tax is charged." },
        {
          t: "Period of account",
          d: "The period for which a company prepares its accounts, which may be longer or shorter than 12 months."
        },
        { t: "Notice to deliver", d: "HMRC's notice requiring a company to file a corporation tax return." }
      ],
      example: {
        scenario: "Quarrel Co starts trading on 1 October 2024 and prepares its first accounts for the 15 months to 31 December 2025.",
        steps: [
          "It must tell HMRC its first accounting period has started by 31 December 2024 (3 months after 1 October 2024).",
          "The 15-month period of account splits into two accounting periods: 1 October 2024 to 30 September 2025 (12 months) and 1 October to 31 December 2025 (3 months).",
          "Two CT600 returns are needed, each with iXBRL accounts and computations.",
          "Both are due 12 months after the period of account ends: 31 December 2026."
        ],
        answer: "Quarrel Co files two returns, both by 31 December 2026, and may amend each until 31 December 2027."
      },
      traps: [
        {
          wrong: "A 15-month period gives a 15-month accounting period.",
          right: "An accounting period is never over 12 months: the first 12 months, then the rest."
        },
        {
          wrong: "Each return is due 12 months after its own accounting period.",
          right: "Both are due 12 months after the end of the period of account."
        },
        {
          wrong: "Small companies may file on paper.",
          right: "All companies file online, with iXBRL accounts and computations."
        },
        { wrong: "HMRC calculates a company's tax.", right: "The company self-assesses its own liability." }
      ],
      check: {
        q: "When is the corporation tax return for the year ended 31 March 2026 due?",
        options: ["31 December 2026", "1 January 2027", "31 March 2027"],
        answer: 2,
        why: "A company's return is due 12 months after the end of its period of account."
      }
    }
  },
  questions: [
    {
      id: "a3a-01", o: "a3a", type: "mr", marks: 2, diff: 2,
      stem: "None of the following people has received a notice to file a 2025/26 return. Which TWO must notify HMRC that they are chargeable to tax for 2025/26?",
      options: [
        "Kasimir Brandt, who started self-employment as a photographer in June 2025",
        "Imre Sallow, who first let a house in September 2025 and made a rental profit of £8,000",
        "Ines Garrow, an employee whose only income is a salary taxed in full under PAYE",
        "Bastian Okoro, whose only income is interest on a cash ISA",
        "Coralie Fenn, who has no income other than a state pension below her personal allowance"
      ],
      answer: [0, 1],
      wrong: {
        2: "All her tax is collected under PAYE, so she has nothing further to report.",
        3: "ISA interest is exempt, so there is nothing to tax.",
        4: "Income covered by the personal allowance creates no liability to notify."
      },
      why: "New trading income and new rental profit are not taxed at source, so each person must tell HMRC by 5 October 2026.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-02", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Thandiwe Mokoena starts trading on 1 August 2025 and has not received a notice to file. By when must she notify HMRC that she is chargeable for 2025/26?",
      options: ["31 October 2025", "5 April 2026", "5 October 2026", "31 January 2027"],
      answer: 2,
      wrong: {
        0: "There is no deadline three months after starting to trade for an individual's income tax.",
        1: "The tax year ends on 5 April 2026; notification is due six months later.",
        3: "31 January 2027 is the online filing date, not the notification date."
      },
      why: "Chargeability must be notified by 5 October following the end of the tax year: 5 October 2026 for 2025/26.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-03", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Talwyn Rees files a paper tax return for 2025/26 on 12 October 2026 and does not work out her tax. What happens?",
      options: [
        "HMRC calculates the tax for her",
        "The return is rejected as incomplete",
        "She must file again online",
        "She is charged a late filing penalty"
      ],
      answer: 0,
      wrong: {
        1: "A paper return filed by 31 October need not include the calculation.",
        2: "A paper return filed on time is valid.",
        3: "She filed before the paper deadline of 31 October 2026."
      },
      why: "If a paper return is filed by 31 October after the tax year, HMRC will compute the tax on the taxpayer's behalf.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-04", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Priya Raghunathan files her 2025/26 return online on 20 November 2026. What is the last date on which she can amend it?",
      options: ["20 November 2027", "31 January 2027", "20 August 2027", "31 January 2028"],
      answer: 3,
      wrong: {
        0: "The 12 months run from the filing date (31 January 2027), not from the day she filed.",
        1: "31 January 2027 is the filing date itself, not the end of the amendment window.",
        2: "Nine months after filing is HMRC's limit for correcting obvious errors."
      },
      why: "A taxpayer may amend a return within 12 months of the filing date; the online filing date for 2025/26 is 31 January 2027.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-05", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Vesna Kolar files her 2025/26 return online on 14 December 2026. It contains an obvious arithmetical error. By when can HMRC correct it?",
      options: ["14 September 2027", "31 October 2027", "31 January 2028", "14 December 2027"],
      answer: 0,
      wrong: {
        1: "This is nine months after the filing date, not after the day she filed.",
        2: "This is the taxpayer's amendment deadline, not HMRC's.",
        3: "Twelve months after filing is the compliance check limit, not the correction limit."
      },
      why: "HMRC may correct obvious errors and omissions within 9 months of the day the return is actually filed.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-06", o: "a3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about self-assessment for individuals true or false?",
      rows: [
        "An employee whose only income is taxed under PAYE, and who has no notice to file, must still submit a return.",
        "A person who receives a notice to file must file even if no tax is due.",
        "Online filing software works out the tax as the return is completed.",
        "A partnership's profits are reported only in the partners' own returns."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Without a notice, an employee taxed fully under PAYE need not file. A notice must always be answered. Online returns calculate the tax. A partnership files its own return as well.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-07", o: "a3a", type: "mc", marks: 2, diff: 3,
      stem: "Aiko Hirano does not file her return, and HMRC issues a determination of her tax. Consider these two statements. (1) The determination is replaced by her self-assessment when she files the return. (2) She can appeal against the determination to the First-tier Tribunal. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: there is no right of appeal against a determination.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is correct: filing the return displaces the determination."
      },
      why: "A determination is HMRC's estimate when no return has been filed; it cannot be appealed, and the remedy is to file the return.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-08", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Under self-assessment, the ________ is responsible for reporting income and gains and for the figures in the return. Which word correctly completes this sentence?",
      options: ["employer", "taxpayer", "tax tribunal", "HMRC officer"],
      answer: 1,
      wrong: {
        0: "An employer runs PAYE but is not responsible for an employee's return.",
        2: "The tribunal hears appeals; it does not report income.",
        3: "HMRC checks returns but does not prepare them."
      },
      why: "Self-assessment puts the duty on the taxpayer to report income and gains and work out the tax, even if an agent prepares the return.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-09", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Hesper Quill and Jonah Dray trade in partnership as Quill & Dray. How are the partnership's profits for 2025/26 reported?",
      options: [
        "Only in a partnership return; the partners file nothing",
        "Only in each partner's own return",
        "In a partnership return, and each partner reports their share in their own return",
        "In a corporation tax return, as the partnership is a separate person"
      ],
      answer: 2,
      wrong: {
        0: "Each partner is taxed on their share, so each must report it.",
        1: "The partnership also files a return showing the profit and how it is shared.",
        3: "A partnership is not a company and does not pay corporation tax."
      },
      why: "The partnership return shows the profit and its division; each partner's own return then includes their share, on which they pay income tax and class 4 NIC.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-10", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT worked out in a self-employed individual's self-assessment return for 2025/26?",
      options: [
        "Capital gains tax",
        "Class 4 national insurance contributions",
        "Income tax on savings income",
        "VAT on the business's sales"
      ],
      answer: 3,
      wrong: {
        0: "Gains and CGT are reported in the self-assessment return.",
        1: "Class 4 NIC on trading profits is collected through self-assessment.",
        2: "Savings income is part of the income tax computation."
      },
      why: "VAT is accounted for on separate VAT returns; the self-assessment return covers income tax, class 4 NIC and CGT.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-11", o: "a3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO taxes may be included in the tax payable shown by an individual's self-assessment for 2025/26?",
      options: ["Income tax", "Capital gains tax", "Class 1 employer NIC", "VAT", "Corporation tax"],
      answer: [0, 1],
      wrong: {
        2: "Employer NIC is paid by employers through PAYE.",
        3: "VAT is accounted for on VAT returns.",
        4: "Corporation tax is paid by companies."
      },
      why: "An individual's self-assessment covers income tax and CGT (and class 4 NIC for the self-employed).",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-12", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "HMRC corrects what it thinks is an obvious error in Saanvi Raman's return. Saanvi believes the original figure was right. What can she do?",
      options: [
        "Nothing: HMRC's corrections are final",
        "Reject the correction, so that it has no effect",
        "Wait for a compliance check to reverse it",
        "Apply to the Upper Tribunal straight away"
      ],
      answer: 1,
      wrong: {
        0: "A correction can be rejected by the taxpayer.",
        2: "A compliance check is HMRC's enquiry, not a way to reject a correction.",
        3: "No appeal is needed: she can simply reject the correction."
      },
      why: "A correction under the obvious-error power can be rejected by the taxpayer, and it is then void; HMRC would need a compliance check to pursue the point.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-13", o: "a3a", type: "mc", marks: 2, diff: 3,
      stem: "HMRC issues Halcyon Price a notice to file his 2025/26 return on 10 December 2026. What is the last date for filing the return online?",
      options: ["31 January 2027", "31 October 2026", "10 March 2027", "10 December 2027"],
      answer: 2,
      wrong: {
        0: "When the notice is issued after 31 October, the online date is pushed back to 3 months after the notice.",
        1: "This is the normal paper date, already passed when the notice is issued.",
        3: "There is no 12-month period from the notice."
      },
      why: "The filing date is the later of the normal date (31 January 2027) and 3 months after the notice is issued (10 March 2027).",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-14", o: "a3a", type: "num", marks: 2, diff: 2,
      stem: "Odile Varga's salary for 2025/26 is £45,000, from which PAYE of £6,486 was deducted. She also has a rental profit of £5,000, on which no tax was deducted. She has no other income. How much income tax is payable through her self-assessment for 2025/26? Give your answer to the nearest £.",
      answer: { value: 1000, dp: 0, unit: "£" },
      steps: [
        "Total income = £45,000 + £5,000 = £50,000.",
        "Taxable income = £50,000 - £12,570 = £37,430, all within the basic rate band.",
        "Income tax = £37,430 x 20% = £7,486.",
        "Payable through self-assessment = £7,486 - £6,486 PAYE = £1,000."
      ],
      why: "The return works out the whole year's income tax and deducts tax already collected at source under PAYE.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-15", o: "a3a", type: "mc", marks: 2, diff: 3,
      stem: "Leander Holm's salary for 2025/26 is £60,000, with PAYE of £11,432 deducted. He also has a rental profit of £6,000 with no tax deducted, and no other income. How much income tax is payable through his self-assessment for 2025/26?",
      options: ["£1,200", "£2,400", "£13,832", "£0"],
      answer: 1,
      wrong: {
        0: "This taxes the rental profit at 20%, but his salary already uses the basic rate band.",
        2: "This is his total income tax, before deducting PAYE.",
        3: "Rental profit is not taxed at source, so tax is due on it."
      },
      why: "Taxable income £53,430: £7,540 + £15,730 x 40% (£6,292) = £13,832. Less PAYE £11,432 = £2,400, the rent taxed at 40%.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-01", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Ondrexa Co is incorporated in March 2025 and starts trading on 1 June 2025. By when must it tell HMRC that its first accounting period has begun?",
      options: ["31 May 2026", "31 August 2025", "1 June 2026", "5 October 2026"],
      answer: 1,
      wrong: {
        0: "12 months is the time limit for notifying chargeability where no notice has been received, measured from the end of the period.",
        2: "There is no 12-month period from the start of trading.",
        3: "5 October is the individuals' notification date."
      },
      why: "A company must notify HMRC within 3 months of the start of its first accounting period, which begins when it starts to trade.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-02", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "Rennick Co prepares accounts for the year ended 31 March 2026 and received its notice to deliver a return in April 2026. When is its corporation tax return due?",
      options: ["1 January 2027", "31 January 2027", "31 December 2026", "31 March 2027"],
      answer: 3,
      wrong: {
        0: "This is the normal payment date (9 months and 1 day), not the filing date.",
        1: "31 January is an individuals' self-assessment date.",
        2: "Nine months after the year end is not a filing date."
      },
      why: "A company's return is due 12 months after the end of its period of account: 31 March 2027.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-03", o: "a3b", type: "mc", marks: 2, diff: 3,
      stem: "Tamberlin Co prepares accounts for the 18 months from 1 January 2025 to 30 June 2026. Which describes its corporation tax returns?",
      options: [
        "One return for 18 months, due 30 June 2027",
        "Two returns, for the 12 months to 31 December 2025 and the 6 months to 30 June 2026, both due 30 June 2027",
        "Two returns, due 31 December 2026 and 30 June 2027",
        "Two returns, for two periods of 9 months each, both due 30 June 2027"
      ],
      answer: 1,
      wrong: {
        0: "An accounting period cannot exceed 12 months.",
        2: "Both returns are due 12 months after the period of account ends, not after each accounting period.",
        3: "The first accounting period is the first 12 months; the period is not split evenly."
      },
      why: "A long period of account splits into the first 12 months and the remainder; both returns are due 12 months after the end of the period of account.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-04", o: "a3b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following must a company file with its CT600 return in iXBRL format?",
      options: ["Its accounts", "Its tax computations", "Its board minutes", "Its VAT invoices", "Its payroll records"],
      answer: [0, 1],
      wrong: {
        2: "Board minutes are not filed with the return.",
        3: "VAT invoices are records to keep, not filed with the CT return.",
        4: "Payroll records are kept for PAYE, not filed with the CT return."
      },
      why: "The return is filed online with the accounts and the corporation tax computations, both tagged in iXBRL.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-05", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Stellan Co's return for the year ended 31 December 2025 is due on 31 December 2026, and it files on 15 October 2026. What is the last date on which Stellan Co can amend the return?",
      options: ["31 December 2027", "15 October 2027", "15 July 2027", "31 December 2029"],
      answer: 0,
      wrong: {
        1: "The 12 months run from the filing date, not the date of filing.",
        2: "Nine months from filing is HMRC's limit for correcting obvious errors.",
        3: "Four years from the end of the period is the limit for an overpayment relief claim, not an amendment."
      },
      why: "A company may amend its return within 12 months of the filing date, here 31 December 2026, so by 31 December 2027.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-06", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "A company's accounts and tax computations filed with its corporation tax return must be tagged in ________ format. Which word correctly completes this sentence?",
      options: ["PDF", "iXBRL", "CSV", "paper"],
      answer: 1,
      wrong: {
        0: "A PDF cannot be read figure by figure by HMRC's systems.",
        2: "CSV is not the format HMRC requires.",
        3: "Companies must file online."
      },
      why: "iXBRL tags each figure so HMRC's computers can read and analyse the accounts and computations.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-07", o: "a3b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about corporation tax self-assessment true or false?",
      rows: [
        "A company calculates its own corporation tax liability in its return.",
        "A small company may choose to file its return on paper.",
        "A company with a 15-month period of account files two returns.",
        "HMRC can correct obvious errors within 9 months of the day the return is filed."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Companies self-assess; all must file online; a long period gives two accounting periods and two returns; HMRC's correction power lasts 9 months from filing.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-08", o: "a3b", type: "mc", marks: 2, diff: 3,
      stem: "Orrin Co prepares accounts for the year ended 31 March 2025. HMRC issues its notice to deliver a return for that period on 1 March 2026. When is the return due?",
      options: ["31 March 2026", "1 March 2027", "1 June 2026", "31 December 2025"],
      answer: 2,
      wrong: {
        0: "When the notice is late, the date becomes 3 months after the notice if that is later.",
        1: "There is no 12-month period from the notice.",
        3: "Nine months after the year end is not a filing date."
      },
      why: "The filing date is the later of 12 months after the period of account (31 March 2026) and 3 months after the notice (1 June 2026).",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-09", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Fyndra Co is a small company with simple accounts. How can it most easily meet the iXBRL requirement?",
      options: [
        "By posting printed accounts to HMRC",
        "By using HMRC's free online software, which tags the accounts automatically",
        "By emailing a spreadsheet to its HMRC officer",
        "It is exempt because it is small"
      ],
      answer: 1,
      wrong: {
        0: "Paper filing is not allowed for corporation tax returns.",
        2: "A spreadsheet by email does not meet the online filing rules.",
        3: "No company is exempt from online filing in iXBRL."
      },
      why: "HMRC's own filing software produces iXBRL for simple accounts; others use commercial software or a tagging service.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-10", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A company must notify HMRC within 3 months of the start of its first accounting period. (2) A company with taxable profits that has received no notice to deliver a return must notify HMRC within 12 months of the end of the accounting period. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct.", 1: "Statement 1 is also correct.", 3: "Both statements are correct." },
      why: "The 3-month rule tells HMRC that a new company has come within the charge; the 12-month rule catches profits where no return has been asked for.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-11", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT part of a company's corporation tax return filing?",
      options: [
        "The CT600 form",
        "The accounts in iXBRL",
        "The tax computations in iXBRL",
        "The directors' personal tax returns"
      ],
      answer: 3,
      wrong: {
        0: "The CT600 is the return form itself.",
        1: "Accounts are filed with the return in iXBRL.",
        2: "Computations are filed with the return in iXBRL."
      },
      why: "Directors file their own self-assessment returns; they are not part of the company's filing.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-12", o: "a3b", type: "mc", marks: 2, diff: 3,
      stem: "Quarrel Co prepares accounts for the 15 months from 1 October 2024 to 31 December 2025. When is the return for its second accounting period due?",
      options: ["30 September 2026", "31 March 2027", "1 October 2026", "31 December 2026"],
      answer: 3,
      wrong: {
        0: "This is 12 months after the first accounting period ends; both returns follow the period of account.",
        1: "This adds 15 months to the end of the first accounting period.",
        2: "No filing date falls on 1 October 2026."
      },
      why: "The second accounting period runs from 1 October to 31 December 2025; like the first, its return is due 12 months after the period of account ends: 31 December 2026.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-13", o: "a3b", type: "match", marks: 2, diff: 1,
      stem: "Under corporation tax self-assessment, who carries out each task?",
      rows: [
        "Working out the corporation tax liability",
        "Correcting an obvious arithmetical error in the return",
        "Opening a compliance check into the return",
        "Tagging the accounts in iXBRL"
      ],
      cols: ["The company", "HMRC"],
      answer: [0, 1, 1, 0],
      why: "The company prepares the return, the liability and the iXBRL accounts; HMRC corrects obvious errors and may open a compliance check.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-14", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Pelvanto Co receives a notice to deliver a corporation tax return for the year ended 31 March 2026. It made a trading loss and owes no tax. What must it do?",
      options: [
        "Nothing, because no tax is due",
        "File the return by 31 March 2027",
        "Write to HMRC asking to be excused",
        "File only if HMRC opens a compliance check"
      ],
      answer: 1,
      wrong: {
        0: "A notice to deliver must be answered even when no tax is due.",
        2: "There is no process to be excused from a notice.",
        3: "The duty to file comes from the notice, not from a check."
      },
      why: "Once a notice to deliver is issued, the company must file by the filing date, 12 months after the period of account, whatever its result.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-15", o: "a3b", type: "mc", marks: 2, diff: 3,
      stem: "Orvantis Co filed its return for the year ended 31 March 2025 on time. In May 2027 it finds that it overpaid corporation tax because of an error in that return. How can it recover the tax?",
      options: [
        "By amending the return, which it may do until 31 March 2028",
        "By appealing to the First-tier Tribunal",
        "By an overpayment relief claim, made by 31 March 2029",
        "It cannot recover the tax"
      ],
      answer: 2,
      wrong: {
        0: "The amendment window closed 12 months after the filing date of 31 March 2026, on 31 March 2027.",
        1: "There is no HMRC decision to appeal against.",
        3: "Overpayment relief is still available."
      },
      why: "Once the 12-month amendment window has closed, an overpayment relief claim can be made within 4 years of the end of the accounting period.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-a3-01", area: "a",
      o: ["a3a", "a3b"],
      scenario: "Ezra Lindell is employed, with all his salary taxed under PAYE. In 2025/26 he also begins freelance design work, and in April 2026 he tells HMRC, which issues him a notice to file his 2025/26 return on 15 April 2026. He also forms Lindell Designs Co, which starts trading on 1 May 2025 and prepares its first accounts for the 15 months to 31 July 2026; HMRC's notice to deliver a return arrives in August 2026.",
      items: [
        {
          id: "mtq-a3-01-1", type: "mc", marks: 2, diff: 1,
          stem: "Had Ezra not told HMRC, what was the last date by which he had to notify chargeability for 2025/26?",
          options: ["31 October 2026", "5 October 2026", "31 January 2027", "5 April 2026"],
          answer: 1,
          wrong: {
            0: "31 October is the paper filing date.",
            2: "31 January is the online filing date.",
            3: "5 April 2026 is the end of the tax year."
          },
          why: "A person with new untaxed income and no notice to file must notify by 5 October following the tax year.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a3-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Ezra wants HMRC to work out his tax for 2025/26. By when must he file a paper return?",
          options: ["31 January 2027", "15 July 2026", "5 October 2026", "31 October 2026"],
          answer: 3,
          wrong: {
            0: "31 January 2027 is the online date; HMRC computes the tax only for paper returns filed by 31 October.",
            1: "The notice was issued well before 31 July, so the normal date applies.",
            2: "5 October is the notification date."
          },
          why: "With a notice issued in April, the paper return is due by 31 October 2026, and HMRC will compute the tax if it is filed by then.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a3-01-3", type: "mc", marks: 2, diff: 2,
          stem: "By when must Lindell Designs Co tell HMRC that its first accounting period has started?",
          options: ["31 July 2025", "30 April 2026", "31 July 2026", "5 October 2026"],
          answer: 0,
          wrong: {
            1: "There is no 12-month period from the start for this notice.",
            2: "This is the end of the period of account.",
            3: "5 October is an individuals' date."
          },
          why: "A company must notify HMRC within 3 months of the start of its first accounting period: 1 May 2025 plus 3 months.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a3-01-4", type: "match", marks: 2, diff: 3,
          stem: "For each item about Lindell Designs Co's first period of account, choose the correct date.",
          rows: [
            "End of the first accounting period",
            "End of the second accounting period",
            "Filing date for the first accounting period's return",
            "Filing date for the second accounting period's return"
          ],
          cols: ["30 April 2026", "31 July 2026", "30 April 2027", "31 July 2027"],
          answer: [0, 1, 3, 3],
          why: "The 15 months split into 12 months to 30 April 2026 and 3 months to 31 July 2026; both returns are due 12 months after the period of account ends, on 31 July 2027.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a3-01-5", type: "mc", marks: 2, diff: 2,
          stem: "Suppose Ezra instead files his 2025/26 return online on 12 January 2027. What is the last date on which he can amend it?",
          options: ["12 January 2028", "12 October 2027", "31 January 2028", "31 January 2027"],
          answer: 2,
          wrong: {
            0: "The 12 months run from the filing date, 31 January 2027, not from the day he filed.",
            1: "Nine months from filing is HMRC's limit for correcting obvious errors.",
            3: "This is the filing date itself."
          },
          why: "An individual may amend within 12 months of the filing date: 31 January 2027 plus 12 months.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: []
};
