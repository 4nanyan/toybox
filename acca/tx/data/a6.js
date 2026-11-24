// ACCA TX-UK part A6: Interest and penalties. Original content (see acca/tools/FORMAT.md). Finance Act 2025, tax year 2025/26.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).a6 = {
  lessons: {
    a6a: {
      cap: "Interest and penalties",
      tldr: "Late tax carries interest at 8.5%; late returns, late payment, errors and failing to notify bring penalties, cut by prompt disclosure.",
      icon: "warning",
      points: [
        {
          h: "Interest on late tax",
          t: "Tax paid late carries **interest at 8.5%** a year from the **due date** to the date of payment: POAs, balancing payments, CGT and a company's corporation tax. Interest is a charge for time, not a penalty."
        },
        {
          h: "Repayment interest",
          t: "Tax overpaid earns **3.5%** a year from the **later of the due date and the date paid** until it is repaid. A company's interest paid or received is a non-trading loan relationship item."
        },
        {
          h: "POAs cut too far",
          t: "If POAs were reduced by a claim, interest runs on each POA's shortfall below the **lower of** the original POA and **50% of the final liability**."
        },
        {
          h: "Late payment: individuals",
          t: "On a **balancing payment** or CGT (never a POA): **5%** of tax unpaid 30 days after the due date, **another 5%** at 6 months and **another 5%** at 12 months."
        },
        {
          h: "Late filing: individuals",
          t: "**£100** at once; after 3 months **£10 a day** for up to 90 days (£900); after 6 months **5% of the tax due** (at least £300); after 12 months another 5% (at least £300)."
        },
        {
          h: "Late filing: companies",
          t: "**£100**, or **£200** if more than 3 months late (£500 and £1,000 if late three times running). Over 18 months after the period ends, **10%** of the tax unpaid; over 24 months, **20%**. Late corporation tax brings interest only."
        },
        {
          h: "Errors in returns",
          t: "A penalty is a percentage of the **potential lost revenue (PLR)**, by behaviour: careless up to **30%**, deliberate up to **70%**, deliberate and concealed up to **100%**. Taking reasonable care: no penalty."
        },
        {
          h: "Cutting the penalty",
          t: "Disclosure reduces it to a minimum: **unprompted** (before HMRC has reason to look) 0%, 20%, 30%; **prompted** 15%, 35%, 50%. A careless penalty may be **suspended** for up to 2 years."
        },
        {
          h: "Failing to notify",
          t: "A failure to notify chargeability is penalised on the **tax unpaid on 31 January** after the tax year, on the same behaviour scale. If the failure is **not deliberate**, the minimum is **0% unprompted** or **10% prompted** when HMRC is told within **12 months** of that date, and 10% or 20% when later. A **reasonable excuse** means no penalty."
        }
      ],
      visual: {
        kind: "compare",
        title: "Penalties for errors (% of potential lost revenue)",
        cols: ["Maximum", "Unprompted minimum", "Prompted minimum"],
        rows: [
          { h: "Careless", cells: ["30%", "0%", "15%"] },
          { h: "Deliberate, not concealed", cells: ["70%", "20%", "35%"] },
          { h: "Deliberate and concealed", cells: ["100%", "30%", "50%"] }
        ]
      },
      terms: [
        { t: "Late payment interest", d: "Interest charged at 8.5% a year on tax paid after its due date." },
        {
          t: "Repayment interest",
          d: "Interest paid by HMRC at 3.5% a year on tax overpaid, from the later of the due date and the date paid."
        },
        {
          t: "Potential lost revenue",
          d: "The extra tax due once an error or failure is corrected, on which error and failure penalties are based."
        },
        {
          t: "Unprompted disclosure",
          d: "Telling HMRC of an error when there is no reason to believe HMRC has found it or is about to."
        },
        {
          t: "Prompted disclosure",
          d: "Telling HMRC of an error after HMRC has found it or is about to, for example once a check is opened."
        },
        {
          t: "Suspended penalty",
          d: "A careless error penalty that HMRC holds back for up to 2 years and cancels if set conditions are met."
        }
      ],
      example: {
        scenario: "Teodora Ilić files her 2025/26 return online on 31 October 2027 and on the same day pays the balancing payment of £12,000, due 31 January 2027. The tax liability shown in the return is £12,000. Assume HMRC charges every penalty it can.",
        steps: [
          "Interest: 31 January to 31 October 2027 is 9 months: £12,000 x 8.5% x 9/12 = £765.",
          "Late payment: unpaid more than 6 months but not 12 months after the due date: 5% + 5% = 10% x £12,000 = £1,200.",
          "Late filing: 9 months late: £100 + £10 x 90 days (£900) + 5% of £12,000 (£600, above the £300 minimum) = £1,600.",
          "Total cost of being late = £765 + £1,200 + £1,600 = £3,565."
        ],
        answer: "Being nine months late costs Teodora £3,565 on top of her £12,000 of tax."
      },
      traps: [
        {
          wrong: "Late payment penalties apply to payments on account.",
          right: "POAs paid late carry interest only; penalties apply to the balancing payment and CGT."
        },
        {
          wrong: "Interest is a penalty and can be reduced.",
          right: "Interest compensates for time; it is not reduced for disclosure."
        },
        {
          wrong: "A company pays a 5% penalty on late corporation tax.",
          right: "Late corporation tax carries interest only; companies' penalties are for late filing and errors."
        },
        {
          wrong: "Disclosure always removes the penalty.",
          right: "Only an unprompted disclosure of a careless error can reach 0%; deliberate errors have higher minimums."
        },
        {
          wrong: "Repayment interest runs from the due date.",
          right: "From the later of the due date and the date the tax was paid."
        }
      ],
      check: {
        q: "What is the maximum penalty for a careless error in a return, as a percentage of potential lost revenue?",
        options: ["15%", "30%", "70%"],
        answer: 1,
        why: "Careless errors carry up to 30% of the potential lost revenue; 70% is for deliberate errors that are not concealed."
      }
    }
  },
  questions: [
    {
      id: "a6a-01", o: "a6a", type: "num", marks: 2, diff: 1,
      stem: "Lowell Carne's balancing payment of £8,000 for 2025/26 was due on 31 January 2027. He pays it on 30 April 2027. How much late payment interest is charged? Work in months and give your answer to the nearest £.",
      answer: { value: 170, dp: 0, unit: "£" },
      steps: ["Period late: 31 January to 30 April 2027 = 3 months.", "Interest = £8,000 x 8.5% x 3/12 = £170."],
      why: "Interest on late tax runs at 8.5% a year from the due date until the tax is paid.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-02", o: "a6a", type: "num", marks: 2, diff: 2,
      stem: "Zainab Okoye's balancing payment of £6,400 for 2025/26 was due on 31 January 2027. She pays it on 15 April 2027. What late payment penalty is due? Give your answer to the nearest £.",
      answer: { value: 320, dp: 0, unit: "£" },
      steps: [
        "The tax was still unpaid 30 days after the due date, but was paid within 6 months of it.",
        "Penalty = 5% x £6,400 = £320."
      ],
      why: "A balancing payment unpaid 30 days after the due date carries a 5% penalty; further 5% penalties follow at 6 and 12 months.",
      rev: ["fact"]
    },
    {
      id: "a6a-03", o: "a6a", type: "mc", marks: 2, diff: 1,
      stem: "Della Prynne's 2025/26 return was due online on 31 January 2027. She files it on 15 March 2027. What late filing penalty is charged?",
      options: ["£10 a day", "£300", "£100", "5% of the tax due"],
      answer: 2,
      wrong: {
        0: "Daily penalties start only once a return is more than 3 months late.",
        1: "£300 is the minimum of the 6-month and 12-month penalties.",
        3: "The 5% penalty starts at 6 months late."
      },
      why: "A return filed less than 3 months late carries the fixed penalty of £100.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-04", o: "a6a", type: "num", marks: 2, diff: 2,
      stem: "Alder Quint files his 2025/26 return online on 15 September 2027; it was due on 31 January 2027. The tax due on the return is £4,000. Assuming HMRC charges every penalty it can, what are the total late filing penalties? Give your answer to the nearest £.",
      answer: { value: 1300, dp: 0, unit: "£" },
      steps: [
        "Fixed penalty: £100.",
        "More than 3 months late: £10 a day for the maximum 90 days = £900.",
        "More than 6 months late: 5% x £4,000 = £200, below the £300 minimum, so £300.",
        "Total = £100 + £900 + £300 = £1,300."
      ],
      why: "Late filing penalties build up: £100, then daily penalties of up to £900, then 5% of the tax due at 6 months, at least £300.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-05", o: "a6a", type: "mc", marks: 2, diff: 3,
      stem: "Ines Corlett files her 2025/26 return on 15 March 2028, more than 12 months late. She did not withhold information deliberately. The tax due on the return is £10,000. Assuming HMRC charges every penalty it can, what are her total late filing penalties?",
      options: ["£1,500", "£2,000", "£1,000", "£2,600"],
      answer: 1,
      wrong: {
        0: "This leaves out the second 5% penalty at 12 months.",
        2: "This stops at the daily penalties, leaving out both 5% penalties.",
        3: "This adds £300 to each 5% penalty instead of charging the higher of 5% and £300."
      },
      why: "£100 + £900 (90 days at £10) + 5% x £10,000 at 6 months (£500) + another 5% at 12 months (£500) = £2,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-06", o: "a6a", type: "num", marks: 2, diff: 2,
      stem: "HMRC opens a compliance check into Ravi Selden's return, and he then tells HMRC of a careless error. The potential lost revenue is £6,000 and his disclosure is full. What is the minimum penalty? Give your answer to the nearest £.",
      answer: { value: 900, dp: 0, unit: "£" },
      steps: [
        "The error is careless and the disclosure is prompted (made after HMRC opened a check).",
        "Minimum penalty for a careless error with prompted disclosure = 15% of PLR.",
        "Penalty = 15% x £6,000 = £900."
      ],
      why: "Error penalties are a percentage of potential lost revenue; for careless errors the range is 15% to 30% once disclosure is prompted.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-07", o: "a6a", type: "mc", marks: 2, diff: 2,
      stem: "Orla Kowalczyk deliberately overstated an expense in her return but did not try to hide it. Before HMRC has any reason to look, she tells HMRC in full. The potential lost revenue is £5,000. What is the minimum penalty?",
      options: ["£1,750", "£3,500", "£0", "£1,000"],
      answer: 3,
      wrong: {
        0: "35% is the minimum for prompted disclosure.",
        1: "70% is the maximum for a deliberate, not concealed error.",
        2: "Only careless errors with unprompted disclosure can fall to nil."
      },
      why: "Deliberate, not concealed, with unprompted disclosure: minimum 20% x £5,000 = £1,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-08", o: "a6a", type: "mc", marks: 2, diff: 2,
      stem: "Bastien Moor deliberately hid rental income using false records, and told HMRC only after it opened a compliance check. Within what range will his penalty fall, as a percentage of potential lost revenue?",
      options: ["30% to 100%", "35% to 70%", "15% to 30%", "50% to 100%"],
      answer: 3,
      wrong: {
        0: "30% is the minimum for unprompted disclosure; his was prompted.",
        1: "This is the prompted range for deliberate errors that are not concealed.",
        2: "This is the prompted range for careless errors."
      },
      why: "Deliberate and concealed errors carry up to 100%, reduced by prompted disclosure to no less than 50%.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-09", o: "a6a", type: "match", marks: 2, diff: 2,
      stem: "For each taxpayer's behaviour, choose the maximum penalty for an error in a return, as a percentage of potential lost revenue.",
      rows: [
        "Deliberately understated income but did not hide it",
        "Took reasonable care, but still made an error",
        "Deliberately understated income and destroyed the records",
        "Failed to check a figure that was plainly wrong"
      ],
      cols: ["No penalty", "30%", "70%", "100%"],
      answer: [2, 0, 3, 1],
      why: "Reasonable care: no penalty. Careless: up to 30%. Deliberate, not concealed: up to 70%. Deliberate and concealed: up to 100%.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-10", o: "a6a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about late payment penalties for individuals are correct?",
      options: [
        "They do not apply to payments on account",
        "A penalty of 5% arises on tax unpaid 30 days after the due date",
        "They apply in the same way to corporation tax",
        "They are a fixed £100 whatever the tax",
        "They are reduced to nil if the taxpayer discloses"
      ],
      answer: [0, 1],
      wrong: {
        2: "Late corporation tax carries interest only.",
        3: "Late payment penalties are a percentage of the unpaid tax.",
        4: "Disclosure reductions apply to error and failure-to-notify penalties."
      },
      why: "Late payment penalties apply to balancing payments and CGT: 5% at 30 days, then further 5% charges at 6 and 12 months. POAs bear interest only.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-11", o: "a6a", type: "num", marks: 2, diff: 2,
      stem: "Thomasina Reyes's first payment on account of £5,000 for 2025/26 was due on 31 January 2026. She pays it on 31 May 2026. How much interest is charged? Work in whole months, and round only your final answer to the nearest £.",
      answer: { value: 142, dp: 0, unit: "£" },
      steps: [
        "Period late: 31 January to 31 May 2026 = 4 months.",
        "Interest = £5,000 x 8.5% x 4/12 = £141.67, so £142.",
        "No late payment penalty: penalties do not apply to payments on account."
      ],
      why: "Late POAs carry interest from their due date; they never carry a late payment penalty.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-12", o: "a6a", type: "mc", marks: 2, diff: 3,
      stem: "Hamish Oduya's payments on account for 2025/26 would have been £6,500 each, but he claimed to reduce them to £4,000 each and paid these on time. His final 2025/26 income tax and class 4 NIC, after tax deducted at source, is £12,000; he paid the balancing payment on 31 January 2027. How much interest is charged on the payments on account? Work in months.",
      options: ["£255", "£319", "£340", "£170"],
      answer: 0,
      wrong: {
        1: "This measures the shortfall against the original £6,500, not the lower 50% of the final liability.",
        2: "This charges 12 months on the second POA as well, but it was due on 31 July 2026.",
        3: "This charges interest on the first POA only."
      },
      why: "Correct POA = lower of £6,500 and £12,000 x 50% = £6,000; shortfall £2,000 each. First: £2,000 x 8.5% x 12/12 = £170; second: £2,000 x 8.5% x 6/12 = £85; total £255.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-13", o: "a6a", type: "mc", marks: 2, diff: 1,
      stem: "Velmora Co's return for the year ended 31 March 2026 was due on 31 March 2027. It files on 20 May 2027; its two earlier returns were on time. What late filing penalty is charged?",
      options: ["£100", "£200", "£500", "10% of the unpaid tax"],
      answer: 0,
      wrong: {
        1: "£200 applies when the return is more than 3 months late.",
        2: "£500 applies only when a return is late for the third time running.",
        3: "The 10% penalty applies when the return is more than 18 months after the period ends."
      },
      why: "A company return filed up to 3 months late carries a fixed penalty of £100.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-14", o: "a6a", type: "mc", marks: 2, diff: 2,
      stem: "Draskin Co's return for the year ended 31 December 2025 was due on 31 December 2026. It files on 31 May 2027; its earlier returns were on time. What late filing penalty is charged?",
      options: ["£100", "£1,000", "10% of the unpaid tax", "£200"],
      answer: 3,
      wrong: {
        0: "£100 is for a return up to 3 months late; this is 5 months late.",
        1: "£1,000 applies only to a third successive late return more than 3 months late.",
        2: "The 10% penalty applies only once the return is more than 18 months after the period ends."
      },
      why: "A company return more than 3 months late, but not persistently late, carries a fixed £200.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-15", o: "a6a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A company that pays corporation tax late is charged interest. (2) A company that pays corporation tax late is charged a late payment penalty of 5%. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: late corporation tax carries interest, not a late payment penalty.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is correct: interest runs from the due date."
      },
      why: "Corporation tax paid late carries interest; the 5% late payment penalties apply to individuals' balancing payments and CGT.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-16", o: "a6a", type: "num", marks: 2, diff: 2,
      stem: "Quintaro Co is not a large company. Its corporation tax of £48,000 for the year ended 31 March 2026 is paid on 1 April 2027. How much late payment interest is charged? Work in months and give your answer to the nearest £.",
      answer: { value: 1020, dp: 0, unit: "£" },
      steps: [
        "Due date = 9 months and 1 day after 31 March 2026 = 1 January 2027.",
        "Period late: 1 January to 1 April 2027 = 3 months.",
        "Interest = £48,000 x 8.5% x 3/12 = £1,020."
      ],
      why: "Interest on a company's late corporation tax runs from the normal due date, 9 months and 1 day after the period ends.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-17", o: "a6a", type: "mc", marks: 2, diff: 2,
      stem: "Ayesha Strachan finds a careless error in her return. Before she tells HMRC, she receives a letter saying HMRC is opening a compliance check into that return. She then discloses the error in full. How is her disclosure treated?",
      options: ["Unprompted", "Prompted", "Deliberate", "Not a disclosure"],
      answer: 1,
      wrong: {
        0: "A disclosure made once HMRC has started a check is not unprompted.",
        2: "Deliberate describes the error, not the disclosure; hers was careless.",
        3: "A full disclosure still counts and reduces the penalty."
      },
      why: "A disclosure is prompted when made after the taxpayer has reason to believe HMRC has found, or is about to find, the error; her minimum is 15%.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-18", o: "a6a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following penalties for errors may HMRC suspend for up to 2 years?",
      options: [
        "A penalty for a deliberate and concealed error",
        "A penalty for a deliberate error that is not concealed",
        "Interest on the tax underpaid",
        "A penalty for a careless error"
      ],
      answer: 3,
      wrong: {
        0: "Penalties for deliberate errors cannot be suspended.",
        1: "Penalties for deliberate errors cannot be suspended.",
        2: "Interest is not a penalty and cannot be suspended."
      },
      why: "Only careless error penalties can be suspended; they are cancelled if the taxpayer meets HMRC's conditions during the suspension.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-19", o: "a6a", type: "num", marks: 2, diff: 2,
      stem: "Marlowe Finch's capital gains tax of £10,000 for 2025/26 was due on 31 January 2027. He pays it on 10 September 2027. What late payment penalty is charged? Give your answer to the nearest £.",
      answer: { value: 1000, dp: 0, unit: "£" },
      steps: [
        "The tax was unpaid 30 days after the due date: 5%.",
        "It was still unpaid 6 months after the due date (31 July 2027): a further 5%.",
        "It was paid within 12 months, so no third penalty.",
        "Penalty = 10% x £10,000 = £1,000."
      ],
      why: "Late payment penalties on CGT and balancing payments build up: 5% at 30 days, 5% more at 6 months and 5% more at 12 months.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-20", o: "a6a", type: "num", marks: 2, diff: 3,
      stem: "Selina Hartop paid her 2025/26 balancing payment of £4,000 early, on 1 December 2026; it was due on 31 January 2027. An amendment then showed the £4,000 was not due, and HMRC repaid it on 30 April 2027. How much repayment interest does she receive? Work in months and give your answer to the nearest £.",
      answer: { value: 35, dp: 0, unit: "£" },
      steps: [
        "Repayment interest runs from the later of the due date (31 January 2027) and the date paid (1 December 2026): 31 January 2027.",
        "Period: 31 January to 30 April 2027 = 3 months.",
        "Interest = £4,000 x 3.5% x 3/12 = £35."
      ],
      why: "HMRC pays repayment interest at 3.5% only from the later of the due date and the date of payment, so paying early earns nothing extra.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-21", o: "a6a", type: "mc", marks: 2, diff: 2,
      stem: "Jasper Kell deliberately failed to tell HMRC about a new source of income and hid it. He disclosed it only after HMRC wrote to him about it. The potential lost revenue is £8,000. What is the minimum penalty for failing to notify?",
      options: ["£2,400", "£4,000", "£8,000", "£2,800"],
      answer: 1,
      wrong: {
        0: "30% is the minimum for unprompted disclosure; his was prompted.",
        2: "100% is the maximum, before any reduction for disclosure.",
        3: "35% is the prompted minimum for deliberate behaviour that is not concealed."
      },
      why: "Failure to notify uses the same behaviour scale as errors. Deliberate and concealed with prompted disclosure: minimum 50% x £8,000 = £4,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "a6a-22", o: "a6a", type: "mc", marks: 2, diff: 3,
      stem: "Hana Novotná started letting a flat in 2025/26 but, through an oversight, did not notify HMRC that she was chargeable; her failure was not deliberate. HMRC wrote to her about the rent in November 2027, and she then told HMRC everything. The potential lost revenue, the tax unpaid on 31 January 2027, is £4,000. What is the minimum penalty for failing to notify?",
      options: ["£0", "£400", "£600", "£800"],
      answer: 1,
      wrong: {
        0: "A 0% minimum needs an unprompted disclosure; hers came after HMRC wrote to her.",
        2: "15% is the prompted minimum for a careless error in a return; a failure to notify that is not deliberate has a 10% minimum when HMRC is told within 12 months.",
        3: "20% applies when HMRC is told more than 12 months after the tax was due."
      },
      why: "A failure to notify that is not deliberate, disclosed after HMRC's prompt but within 12 months of the tax falling due (31 January 2027), has a minimum penalty of 10%: £4,000 x 10% = £400.",
      rev: ["fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-a6-01", area: "a",
      o: ["a6a"],
      scenario: "Fennimore Dace is self-employed. His 2025/26 return was due online on 31 January 2027, and his balancing payment for 2025/26 of £9,000 was due the same day. He files the return and pays the £9,000 on 30 September 2027. HMRC then opens a compliance check and finds a careless error: Fennimore had claimed a private expense, which leaves further potential lost revenue of £2,400. The tax liability shown in the return is £9,000, and he had no payments on account to make for 2025/26. Assume HMRC charges every penalty it can, and work interest in months.",
      items: [
        {
          id: "mtq-a6-01-1", type: "num", marks: 2, diff: 2,
          stem: "What are Fennimore's total late filing penalties for the 2025/26 return? Give your answer to the nearest £.",
          answer: { value: 1450, dp: 0, unit: "£" },
          steps: [
            "Fixed penalty: £100.",
            "More than 3 months late: £10 x 90 days = £900.",
            "More than 6 months late: 5% x £9,000 = £450 (above the £300 minimum).",
            "Not 12 months late, so no further penalty. Total = £1,450."
          ],
          why: "Filed 8 months late, the return attracts the fixed, daily and 6-month penalties.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a6-01-2", type: "num", marks: 2, diff: 1,
          stem: "How much late payment interest is charged on the balancing payment? Give your answer to the nearest £.",
          answer: { value: 510, dp: 0, unit: "£" },
          steps: ["31 January to 30 September 2027 = 8 months.", "Interest = £9,000 x 8.5% x 8/12 = £510."],
          why: "Interest runs at 8.5% a year from the due date to the date of payment.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a6-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What late payment penalty is charged on the balancing payment?",
          options: ["£450", "£1,350", "£900", "£300"],
          answer: 2,
          wrong: {
            0: "This stops at the first 5%; the tax was still unpaid 6 months after the due date.",
            1: "This adds the 12-month penalty, but he paid within 12 months.",
            3: "The £300 minimum belongs to late filing penalties, not late payment."
          },
          why: "Unpaid at 30 days (5%) and at 6 months (another 5%), paid before 12 months: 10% x £9,000 = £900.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a6-01-4", type: "mc", marks: 2, diff: 2,
          stem: "Fennimore tells HMRC everything about the private expense once HMRC raises it during the check. What is the range of the penalty for the error?",
          options: ["£0 to £720", "£360 to £720", "£480 to £1,680", "£720 to £2,400"],
          answer: 1,
          wrong: {
            0: "A 0% minimum needs an unprompted disclosure.",
            2: "These are the deliberate, not concealed, percentages (20% to 70%).",
            3: "This runs from the careless maximum to 100%."
          },
          why: "Careless with prompted disclosure: 15% to 30% of £2,400, so £360 to £720.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a6-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Fennimore's position true or false?",
          rows: [
            "Had he had payments on account to make and paid them late, they would have carried interest but no late payment penalty.",
            "The interest on his late balancing payment is reduced because he paid voluntarily.",
            "HMRC may suspend the penalty for his careless error.",
            "His late payment penalty would have been 15% had he paid on 15 March 2028."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 0],
          why: "POAs bear interest only. Interest is never reduced. Careless penalties can be suspended. On 15 March 2028 the tax would be unpaid for over 12 months: 5% + 5% + 5% = 15%.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: []
};
