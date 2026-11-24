// ACCA TX-UK part A4: Deadlines, payments and records. Original content (see acca/tools/FORMAT.md). Finance Act 2025, tax year 2025/26.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).a4 = {
  lessons: {
    a4a: {
      cap: "Filing and claim dates",
      tldr: "Returns are due on fixed dates after the year ends, and each claim has its own time limit, most often 4 years from the end of the year.",
      icon: "flag",
      points: [
        {
          h: "Individuals' returns",
          t: "For 2025/26: notify chargeability by **5 October 2026**; paper return by **31 October 2026**; online by **31 January 2027**. A late notice to file moves the date to 3 months after the notice, if later."
        },
        {
          h: "Companies' returns",
          t: "Due **12 months after the end of the period of account**, or 3 months after the notice to deliver if later."
        },
        {
          h: "The general rule for claims",
          t: "Where no other limit is set, a claim must be made within **4 years of the end of the tax year** (individuals) or **of the accounting period** (companies). Overpayment relief follows this rule."
        },
        {
          h: "Individuals' 4-year claims",
          t: "For 2025/26 the 4-year limit ends on **5 April 2030**: overpayment relief, gift relief, carrying forward a trading loss, rollover relief (from the later year of sale or purchase) and the marriage allowance."
        },
        {
          h: "Individuals' shorter claims",
          t: "Relief for a trading loss against **total income**, and **business asset disposal relief**, must be claimed within **12 months of 31 January after the tax year**: for 2025/26, by **31 January 2028**."
        },
        {
          h: "Companies' loss claims",
          t: "A company's claim to set a trading loss against total profits of the same period, or to carry it back, must be made within **2 years** of the end of the loss-making accounting period."
        }
      ],
      visual: {
        kind: "compare",
        title: "Time limits for 2025/26 (individuals)",
        cols: ["Rule", "Last date"],
        rows: [
          { h: "Notify chargeability", cells: ["5 October after the year", "5 October 2026"] },
          { h: "Paper return", cells: ["31 October after the year", "31 October 2026"] },
          { h: "Online return", cells: ["31 January after the year", "31 January 2027"] },
          {
            h: "Amend return; loss against total income; BADR",
            cells: ["12 months after 31 January", "31 January 2028"]
          },
          {
            h: "Overpayment relief; gift relief; loss carried forward",
            cells: ["4 years after the year ends", "5 April 2030"]
          }
        ]
      },
      terms: [
        { t: "Claim", d: "A request to HMRC for a relief or allowance that must be made within a time limit." },
        {
          t: "Overpayment relief",
          d: "A claim to recover tax overpaid because of an error in a return, within 4 years of the end of the period."
        },
        {
          t: "Business asset disposal relief",
          d: "A relief that taxes qualifying business gains at 14%, claimed within 12 months of 31 January after the tax year."
        }
      ],
      example: {
        scenario: "Mireille Dorne makes a trading loss in 2025/26 and also sells qualifying business assets in October 2025. HMRC issued her notice to file in April 2026.",
        steps: [
          "Return: paper by 31 October 2026 or online by 31 January 2027.",
          "Loss relief against total income: claim within 12 months of 31 January 2027, so by 31 January 2028.",
          "Business asset disposal relief on the October 2025 sale: same limit, 31 January 2028.",
          "If she instead carries the loss forward, the claim to establish it is due within 4 years of the end of 2025/26: 5 April 2030."
        ],
        answer: "Two claims share the 31 January 2028 limit; the general 4-year rule ends on 5 April 2030."
      },
      traps: [
        {
          wrong: "Every claim has 4 years.",
          right: "Loss relief against total income and BADR have only 12 months from 31 January after the tax year."
        },
        {
          wrong: "A company has 4 years to claim relief for a trading loss against its profits.",
          right: "It has 2 years from the end of the loss-making accounting period."
        },
        {
          wrong: "The 4 years run from the filing date.",
          right: "They run from the end of the tax year or accounting period."
        }
      ],
      check: {
        q: "What is the last date to file a 2025/26 return online, if the notice was issued in April 2026?",
        options: ["31 October 2026", "31 January 2027", "5 April 2027"],
        answer: 1,
        why: "The online filing date is 31 January after the end of the tax year."
      }
    },
    a4b: {
      cap: "Payments on account",
      tldr: "Two payments on account, each half of last year's income tax and class 4 NIC after PAYE, then a balancing payment with any CGT.",
      icon: "money",
      points: [
        {
          h: "Three dates",
          t: "For 2025/26: **first payment on account 31 January 2026**, **second 31 July 2026**, **balancing payment 31 January 2027**. The first POA for 2026/27 is also due on 31 January 2027."
        },
        {
          h: "How much on account",
          t: "Each POA is **50% of the relevant amount** for the previous year: income tax plus class 4 NIC, **less tax deducted at source** (PAYE, for example)."
        },
        {
          h: "CGT is not in the POAs",
          t: "Capital gains tax is left out of the relevant amount. It is normally paid with the **balancing payment** on 31 January after the tax year; UK residential property is the exception."
        },
        {
          h: "UK residential property: 60 days",
          t: "A UK resident selling **UK residential property** with CGT to pay (a let house, say) files a **CGT return** and pays the CGT **on account within 60 days** of completion. Any balance is paid on 31 January."
        },
        {
          h: "When no POA is due",
          t: "No payments on account are needed if last year's relevant amount was **under £1,000**, or if **more than 80%** of last year's income tax and class 4 NIC was deducted at source."
        },
        {
          h: "The balancing payment",
          t: "Balancing payment = this year's income tax + class 4 NIC + CGT, less tax deducted at source, less the POAs and any 60-day CGT paid. If negative, HMRC **repays** the difference."
        },
        {
          h: "Claiming to reduce",
          t: "A taxpayer who expects a lower liability can **claim to reduce** the POAs. If the final liability is higher, **interest** runs on the shortfall; a penalty applies only to a fraudulent or negligent claim."
        },
        {
          h: "A late notice",
          t: "If the taxpayer notified chargeability by 5 October but HMRC issues the notice to file after 31 October following the tax year, the balancing payment is due **3 months after the notice**."
        }
      ],
      visual: {
        kind: "flow",
        title: "Paying tax for 2025/26",
        steps: [
          { h: "31 January 2026", t: "First POA: 50% of 2024/25 relevant amount" },
          { h: "31 July 2026", t: "Second POA: the same again" },
          { h: "31 January 2027", t: "Balancing payment, with the CGT" },
          { h: "Same day", t: "First POA for 2026/27, based on 2025/26" }
        ]
      },
      terms: [
        {
          t: "Payment on account",
          d: "An advance payment of income tax and class 4 NIC, half of the previous year's relevant amount, due 31 January and 31 July."
        },
        { t: "Relevant amount", d: "The previous year's income tax and class 4 NIC, less tax deducted at source." },
        {
          t: "Balancing payment",
          d: "The final payment for a tax year, due 31 January after it ends, including all CGT."
        },
        { t: "Tax deducted at source", d: "Tax taken before income reaches the taxpayer, such as PAYE on a salary." }
      ],
      example: {
        scenario: "Freya Holm is self-employed. For 2024/25 her income tax was £12,400 and class 4 NIC £2,100, with no tax deducted at source. For 2025/26 her income tax is £16,800, class 4 NIC £2,300 and CGT £3,400 on a sale of quoted shares.",
        steps: [
          "Relevant amount for 2024/25 = £12,400 + £2,100 = £14,500.",
          "Each 2025/26 POA = £14,500 x 50% = £7,250, due 31 January 2026 and 31 July 2026.",
          "2025/26 total due = £16,800 + £2,300 + £3,400 = £22,500.",
          "Balancing payment = £22,500 - £14,500 = £8,000, due 31 January 2027.",
          "First POA for 2026/27 = (£16,800 + £2,300) x 50% = £9,550, also due 31 January 2027."
        ],
        answer: "Freya pays £7,250 twice during 2026, then £8,000 + £9,550 = £17,550 on 31 January 2027."
      },
      traps: [
        { wrong: "CGT is included in payments on account.", right: "CGT is left out of the POAs: it is paid with the balancing payment, or within 60 days of completion for UK residential property." },
        {
          wrong: "POAs are based on the current year's liability.",
          right: "They are based on the previous year's relevant amount."
        },
        {
          wrong: "PAYE is ignored when working out POAs.",
          right: "Tax deducted at source is taken off the relevant amount."
        },
        {
          wrong: "Paying less after a claim to reduce brings a penalty.",
          right: "It brings interest; a penalty only if the claim was fraudulent or negligent."
        }
      ],
      check: {
        q: "When is the second payment on account for 2025/26 due?",
        options: ["31 January 2026", "31 July 2026", "31 January 2027"],
        answer: 1,
        why: "The second POA is due on 31 July after the end of the tax year."
      }
    },
    a4c: {
      cap: "Quarterly instalments",
      tldr: "A large company pays corporation tax in quarterly instalments from month 7; others pay 9 months and 1 day after the period ends.",
      icon: "growth",
      points: [
        {
          h: "Normal due date",
          t: "A company that is not large pays its corporation tax **9 months and 1 day** after the end of the accounting period: for the year to 31 March 2026, on **1 January 2027**."
        },
        {
          h: "Who is large",
          t: "A company is **large** if its **augmented profits** exceed **£1,500,000**: taxable total profits plus **exempt dividends** from companies that are not its 51% group companies."
        },
        {
          h: "Sharing the threshold",
          t: "The £1,500,000 is divided by the number of **related 51% group companies** plus one, counted at the **end of the previous accounting period**, and cut for a short period (x months ÷ 12)."
        },
        {
          h: "A first year's grace",
          t: "A company that is large for the first time is **not** required to pay instalments if its augmented profits are **£10 million or less** (shared the same way)."
        },
        {
          h: "Four instalments",
          t: "For a 12-month period each instalment is **25%** of the estimated liability, due on the **14th** of months **7, 10, 13 and 16**, counted from the start of the period."
        },
        {
          h: "Short periods",
          t: "Each instalment is **3/n** of the liability (n = months in the period). The first is in month 7, then every 3 months; the last falls on the 14th of the **4th month after** the period ends."
        },
        {
          h: "Getting it wrong",
          t: "Instalments rest on the company's own estimate; **interest** runs on any shortfall from each instalment's due date."
        }
      ],
      visual: {
        kind: "flow",
        title: "Instalments for the year to 31 March 2026",
        steps: [
          { h: "14 October 2025", t: "Month 7: 25%" },
          { h: "14 January 2026", t: "Month 10: 25%" },
          { h: "14 April 2026", t: "Month 13: 25%" },
          { h: "14 July 2026", t: "Month 16: 25%" }
        ]
      },
      terms: [
        {
          t: "Large company",
          d: "For instalments, a company whose augmented profits exceed £1,500,000, shared among related 51% group companies."
        },
        {
          t: "Augmented profits",
          d: "Taxable total profits plus exempt dividends received from companies that are not 51% group companies."
        },
        {
          t: "Related 51% group company",
          d: "A company in a group linked by more than 50% ownership, counted at the end of the previous accounting period."
        },
        {
          t: "Quarterly instalments",
          d: "Payments of a large company's estimated corporation tax on the 14th of months 7, 10, 13 and 16."
        }
      ],
      example: {
        scenario: "Varnholt Co has taxable total profits of £2,400,000 for the year ended 31 March 2026, receives no dividends, has no related 51% group companies and was large in the previous year too.",
        steps: [
          "Augmented profits £2,400,000 exceed £1,500,000, and it was large last year, so instalments apply.",
          "Corporation tax = £2,400,000 x 25% = £600,000 (profits above £250,000, so the main rate).",
          "Each instalment = £600,000 x 25% = £150,000.",
          "Due 14 October 2025, 14 January 2026, 14 April 2026 and 14 July 2026."
        ],
        answer: "Varnholt Co pays four instalments of £150,000; half of its tax is paid before the year ends."
      },
      traps: [
        {
          wrong: "Corporation tax is charged on augmented profits.",
          right: "Augmented profits only test the size; tax is on taxable total profits."
        },
        {
          wrong: "Every large company pays instalments.",
          right: "Not in its first year as large if augmented profits are £10 million or less."
        },
        {
          wrong: "The threshold is shared by companies joining during the year.",
          right: "Related 51% group companies are counted at the end of the previous accounting period."
        },
        {
          wrong: "A short period still has four instalments.",
          right: "Instalments run only up to the 4th month after the period ends, each 3/n of the tax."
        }
      ],
      check: {
        q: "What is the profit threshold for instalments for a company with no related 51% group companies and a 12-month period?",
        options: ["£250,000", "£1,500,000", "£10,000,000"],
        answer: 1,
        why: "A company is large if its augmented profits exceed £1,500,000."
      }
    },
    a4d: {
      cap: "Keeping records",
      tldr: "Business and letting records: 5 years from 31 January after the tax year; others 1 year; companies 6 years. Penalty: up to £3,000.",
      icon: "book",
      points: [
        {
          h: "In business or letting",
          t: "An individual in **business** or with **property income** keeps records for the year until **5 years after 31 January** following the tax year: for 2025/26, until **31 January 2032**."
        },
        {
          h: "Everyone else",
          t: "Other individuals keep records until **1 year after 31 January** following the tax year: for 2025/26, until **31 January 2028**."
        },
        {
          h: "Companies",
          t: "A company keeps records for **6 years from the end of the accounting period**: for the year to 31 March 2026, until **31 March 2032**."
        },
        {
          h: "Checks in progress",
          t: "If a **compliance check** is open at the end of the period, the records must be kept until it is **completed**."
        },
        {
          h: "What to keep",
          t: "Records of **all receipts and expenses**, sales and purchases, with the supporting documents (invoices, bank statements). Records may be kept on paper or **electronically**; they are not sent in with the return."
        },
        {
          h: "The penalty",
          t: "Failing to keep or preserve records can bring a penalty of up to **£3,000 for each tax year or accounting period**."
        }
      ],
      visual: {
        kind: "compare",
        title: "How long to keep records",
        cols: ["Keep until", "2025/26 or year to 31 March 2026"],
        rows: [
          {
            h: "Individual in business or letting",
            cells: ["5 years after 31 January following", "31 January 2032"]
          },
          { h: "Other individual", cells: ["1 year after 31 January following", "31 January 2028"] },
          { h: "Company", cells: ["6 years after the period ends", "31 March 2032"] }
        ]
      },
      terms: [
        { t: "Records", d: "The documents behind a return: receipts, invoices, bank statements and accounts." },
        { t: "Retention period", d: "How long records must be kept after the period they relate to." }
      ],
      example: {
        scenario: "Callum Breck is employed and also lets a flat. His sister Isla is employed with savings interest only. Their family company, Breck Tools Co, has a year ended 31 December 2025.",
        steps: [
          "Callum has property income, so he keeps his 2025/26 records until 5 years after 31 January 2027: 31 January 2032.",
          "Isla has no business or letting income: 1 year after 31 January 2027, so 31 January 2028.",
          "Breck Tools Co keeps records for 6 years after 31 December 2025: 31 December 2031."
        ],
        answer: "31 January 2032, 31 January 2028 and 31 December 2031, longer for any of them if a compliance check is still open."
      },
      traps: [
        { wrong: "A company keeps records for 5 years.", right: "Six years from the end of the accounting period." },
        {
          wrong: "The 5 years run from the end of the tax year.",
          right: "They run from 31 January after the tax year."
        },
        { wrong: "Records must be sent with the return.", right: "They are kept, and produced if HMRC asks." }
      ],
      check: {
        q: "Until when must a sole trader keep the records for 2025/26?",
        options: ["31 January 2028", "5 April 2031", "31 January 2032"],
        answer: 2,
        why: "A person in business keeps records until 5 years after 31 January following the tax year."
      }
    }
  },
  questions: [
    {
      id: "a4a-01", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "HMRC issues Rowan Tesk a notice to file her 2025/26 return on 20 August 2026. By when must she file a paper return?",
      options: ["31 October 2026", "20 November 2026", "31 January 2027", "20 February 2027"],
      answer: 1,
      wrong: {
        0: "A notice issued after 31 July moves the paper date to 3 months after the notice.",
        2: "31 January 2027 is the online date.",
        3: "This is 6 months after the notice; the rule is 3 months."
      },
      why: "The paper filing date is the later of 31 October 2026 and 3 months after the notice (20 November 2026).",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-02", o: "a4a", type: "match", marks: 2, diff: 1,
      stem: "For each step for the tax year 2025/26, choose its last date. The notice to file was issued in April 2026.",
      rows: ["Filing the return online", "Notifying chargeability", "Amending the online return", "Filing a paper return"],
      cols: ["5 October 2026", "31 October 2026", "31 January 2027", "31 January 2028"],
      answer: [2, 0, 3, 1],
      why: "Notification by 5 October, paper by 31 October, online by 31 January after the tax year; amendments within 12 months of the filing date.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-03", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Aldous Wyn overpaid income tax for 2025/26 because of an error in his return, which he cannot now amend. What is the last date for an overpayment relief claim?",
      options: ["31 January 2028", "5 April 2029", "31 January 2030", "5 April 2030"],
      answer: 3,
      wrong: {
        0: "This is the amendment deadline, which has passed.",
        1: "This is only three years after the tax year ends.",
        2: "The 4 years run from the end of the tax year, not from 31 January."
      },
      why: "Overpayment relief must be claimed within 4 years of the end of the tax year: 5 April 2030 for 2025/26.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-04", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Selwyn Pike makes a trading loss in 2025/26 and wants to set it against his total income. By when must he claim?",
      options: ["5 April 2030", "31 January 2027", "31 January 2028", "5 April 2028"],
      answer: 2,
      wrong: {
        0: "4 years is the general rule; this relief has a shorter limit.",
        1: "This is the filing date, not the claim limit.",
        3: "The 12 months run from 31 January after the tax year, not 2 years from 5 April."
      },
      why: "A claim against total income must be made within 12 months of 31 January following the tax year of the loss: 31 January 2028.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-05", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Petronel Ash sells her trading business on 10 October 2025 and wants business asset disposal relief. By when must she claim?",
      options: ["31 January 2028", "10 October 2026", "31 January 2027", "5 April 2030"],
      answer: 0,
      wrong: {
        1: "The limit is not measured from the date of sale.",
        2: "31 January 2027 is the filing date; the claim has 12 months more.",
        3: "4 years is the general rule; BADR has a shorter limit."
      },
      why: "BADR must be claimed within 12 months of 31 January following the tax year of the disposal (2025/26): 31 January 2028.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-06", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Torvald Inge gives business assets to his son in December 2025, and they want to claim gift relief. What is the last date for the claim?",
      options: ["31 January 2027", "31 January 2028", "5 April 2030", "5 April 2029"],
      answer: 2,
      wrong: {
        0: "This is the filing date for 2025/26.",
        1: "12 months from 31 January applies to BADR and loss relief, not gift relief.",
        3: "This is 3 years, not 4, after the end of the tax year."
      },
      why: "Gift relief falls under the general 4-year rule: within 4 years of the end of 2025/26, so by 5 April 2030.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-07", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Delvane Co makes a trading loss in its year ended 31 March 2026 and wants to set it against its total profits of that year and carry it back. By when must it claim?",
      options: ["31 March 2027", "31 March 2030", "1 January 2027", "31 March 2028"],
      answer: 3,
      wrong: {
        0: "This is the filing date; the claim has 2 years from the end of the period.",
        1: "4 years is the general rule; this claim has 2 years.",
        2: "This is the normal payment date."
      },
      why: "A company's claim against total profits, including carry back, is due within 2 years of the end of the loss-making accounting period.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-08", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Ruvello Co prepares accounts for the year ended 30 September 2025 and received its notice to deliver in October 2025. When is its corporation tax return due?",
      options: ["30 September 2026", "1 July 2026", "31 January 2027", "30 June 2026"],
      answer: 0,
      wrong: {
        1: "This is the normal payment date, 9 months and 1 day after the year end.",
        2: "31 January is an individuals' date.",
        3: "Nine months is not a filing period."
      },
      why: "A company's return is due 12 months after the end of its period of account.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-09", o: "a4a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements about the tax year 2025/26. (1) A claim to carry forward a trading loss must be made by 5 April 2030. (2) An overpayment relief claim must be made by 31 January 2028. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: overpayment relief has 4 years from the end of the tax year.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is correct: the general 4-year rule applies."
      },
      why: "Both claims fall under the 4-year rule, ending on 5 April 2030; 31 January 2028 is the amendment deadline.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-10", o: "a4a", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO of the following for the tax year 2025/26 have a last date of 31 January 2028?",
      options: [
        "Amending a return filed online",
        "Claiming relief for a trading loss against total income",
        "Claiming overpayment relief",
        "Notifying chargeability",
        "Claiming gift relief"
      ],
      answer: [0, 1],
      wrong: {
        2: "Overpayment relief runs to 5 April 2030.",
        3: "Chargeability must be notified by 5 October 2026.",
        4: "Gift relief runs to 5 April 2030."
      },
      why: "An amendment and a claim against total income both have 12 months from the 31 January 2027 filing date.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-11", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Pindrell Co filed its return for the year ended 31 December 2025 on time. It later finds an error that made it overpay corporation tax. What is the last date for an overpayment relief claim?",
      options: ["31 December 2027", "31 December 2029", "31 December 2026", "31 March 2030"],
      answer: 1,
      wrong: {
        0: "This is the amendment deadline, 12 months after the filing date.",
        2: "This is the filing date.",
        3: "The 4 years run from the end of the accounting period, not from 31 March."
      },
      why: "A company's overpayment relief claim is due within 4 years of the end of the accounting period.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-12", o: "a4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about time limits true or false?",
      rows: [
        "An individual's paper return for 2025/26 is normally due on 31 January 2027.",
        "Rollover relief on an individual's disposal can be claimed up to 4 years after the end of the later tax year of the sale or the purchase.",
        "An individual must notify chargeability by 31 January after the tax year.",
        "A company has 2 years from the end of a loss-making period to claim relief against its total profits."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "The paper date is 31 October and the notification date 5 October. Rollover relief takes the general 4-year rule from the later year; a company's loss claim has 2 years.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-13", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Branwen Coy wants to transfer part of her personal allowance to her husband for 2025/26 under the marriage allowance. What is the last date for the election?",
      options: ["31 January 2027", "5 April 2026", "31 January 2028", "5 April 2030"],
      answer: 3,
      wrong: {
        0: "The election is not tied to the filing date.",
        1: "It can be made after the tax year ends.",
        2: "12 months from 31 January is for loss relief and BADR."
      },
      why: "The marriage allowance election may be made up to 4 years after the end of the tax year.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-14", o: "a4a", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following for the tax year 2025/26 does NOT have a time limit of 5 April 2030?",
      options: [
        "An overpayment relief claim",
        "A gift relief claim",
        "A claim to carry forward a trading loss",
        "A claim for a trading loss against total income"
      ],
      answer: 3,
      wrong: {
        0: "Overpayment relief has 4 years from the end of the tax year.",
        1: "Gift relief has the general 4-year limit.",
        2: "Carrying a loss forward has the general 4-year limit."
      },
      why: "Relief against total income must be claimed within 12 months of 31 January following the tax year: 31 January 2028.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4a-15", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "A company's corporation tax return is due ________ after the end of its period of account. Which words correctly complete this sentence?",
      options: ["9 months and 1 day", "12 months", "6 months", "18 months"],
      answer: 1,
      wrong: {
        0: "9 months and 1 day is the normal payment date.",
        2: "There is no 6-month filing period.",
        3: "18 months is too long; it matters only for the tax-geared late filing penalty."
      },
      why: "The CT return is due 12 months after the end of the period of account (or 3 months after a late notice, if later).",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-01", o: "a4b", type: "num", marks: 2, diff: 1,
      stem: "Bryony Tull is self-employed. Her income tax for 2024/25 was £10,900 and her class 4 NIC £1,700; no tax was deducted at source. What is each of her payments on account for 2025/26? Give your answer to the nearest £.",
      answer: { value: 6300, dp: 0, unit: "£" },
      steps: [
        "Relevant amount for 2024/25 = £10,900 + £1,700 = £12,600.",
        "Each payment on account = £12,600 x 50% = £6,300."
      ],
      why: "Each POA is half of the previous year's income tax and class 4 NIC, less tax deducted at source.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-02", o: "a4b", type: "mc", marks: 2, diff: 1,
      stem: "When are the two payments on account for 2025/26 due?",
      options: [
        "31 July 2025 and 31 January 2026",
        "31 January 2026 and 31 July 2026",
        "31 January 2027 and 31 July 2027",
        "31 October 2026 and 31 January 2027"
      ],
      answer: 1,
      wrong: {
        0: "These are the second POA for 2024/25 and the first for 2025/26.",
        2: "These are the POAs for 2026/27.",
        3: "31 October is a filing date, not a payment date."
      },
      why: "POAs are due on 31 January in the tax year and 31 July after it ends.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-03", o: "a4b", type: "num", marks: 2, diff: 2,
      stem: "Haruto Sasaki paid two payments on account of £5,900 each for 2025/26. His 2025/26 income tax is £13,200, class 4 NIC £1,900 and capital gains tax on a sale of quoted shares £2,750, with no tax deducted at source. What is his balancing payment for 2025/26? Give your answer to the nearest £.",
      answer: { value: 6050, dp: 0, unit: "£" },
      steps: [
        "Total due for 2025/26 = £13,200 + £1,900 + £2,750 = £17,850.",
        "Less payments on account = 2 x £5,900 = £11,800.",
        "Balancing payment = £17,850 - £11,800 = £6,050, due 31 January 2027."
      ],
      why: "The balancing payment brings in the rest of the income tax and class 4 NIC and all the CGT on the shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-04", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "For 2024/25 Godric Halvorsen's income tax was £9,800, of which £3,000 was deducted under PAYE. His class 4 NIC was £1,400 and his capital gains tax £2,600. What is each of his payments on account for 2025/26?",
      options: ["£5,400", "£5,600", "£4,100", "£8,200"],
      answer: 2,
      wrong: {
        0: "This includes CGT, which is never paid on account.",
        1: "This ignores the PAYE already deducted.",
        3: "This is the whole relevant amount; each POA is half of it."
      },
      why: "Relevant amount = £9,800 - £3,000 + £1,400 = £8,200; PAYE is only 27% of £11,200, so POAs are due: £8,200 x 50% = £4,100 each.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-05", o: "a4b", type: "mc", marks: 2, diff: 3,
      stem: "For 2024/25 Marisol Etxeberria's income tax was £20,000, of which £17,000 was deducted under PAYE. She has no class 4 NIC. What is each of her payments on account for 2025/26?",
      options: ["£1,500", "£10,000", "£0", "£8,500"],
      answer: 2,
      wrong: {
        0: "Half the relevant amount would be £1,500, but the 80% test removes the need for POAs.",
        1: "This ignores the PAYE deducted.",
        3: "This halves the PAYE, not the tax still due."
      },
      why: "PAYE covered £17,000 ÷ £20,000 = 85% of her liability, more than 80%, so no payments on account are required.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-06", o: "a4b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are included in the relevant amount used to work out payments on account?",
      options: [
        "Income tax less tax deducted at source",
        "Class 4 national insurance contributions",
        "Capital gains tax",
        "Class 1 employee national insurance contributions",
        "Class 1 employer national insurance contributions"
      ],
      answer: [0, 1],
      wrong: {
        2: "CGT is paid with the balancing payment only.",
        3: "Employee class 1 NIC is collected under PAYE.",
        4: "Employer NIC is the employer's cost, collected under PAYE."
      },
      why: "The relevant amount is income tax and class 4 NIC, less tax deducted at source.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-07", o: "a4b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about paying tax under self-assessment true or false?",
      rows: [
        "Capital gains tax for 2025/26 is paid in two payments on account.",
        "Payments on account for 2025/26 are based on the 2024/25 relevant amount.",
        "No payments on account are needed if last year's relevant amount was under £1,000.",
        "The balancing payment for 2025/26 is due on 31 July 2026."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "CGT is paid with the balancing payment on 31 January 2027. POAs follow the previous year; a relevant amount under £1,000 needs none.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-08", o: "a4b", type: "num", marks: 2, diff: 3,
      stem: "Dunstan Rook paid payments on account of £8,500 each for 2025/26. His 2025/26 income tax is £18,000, class 4 NIC £2,000 and CGT £1,500 on a share sale, with no tax deducted at source. How much must he pay on 31 January 2027 in total? Give your answer to the nearest £.",
      answer: { value: 14500, dp: 0, unit: "£" },
      steps: [
        "Balancing payment for 2025/26 = £18,000 + £2,000 + £1,500 - £17,000 = £4,500.",
        "First POA for 2026/27 = (£18,000 + £2,000) x 50% = £10,000 (CGT excluded).",
        "Total on 31 January 2027 = £4,500 + £10,000 = £14,500."
      ],
      why: "31 January brings both the balancing payment for the year just ended and the first POA for the current year.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-09", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Saffron Wild paid payments on account of £6,500 each for 2025/26. Her final 2025/26 income tax and class 4 NIC total £11,000, with no tax deducted at source and no CGT. What happens on 31 January 2027 for 2025/26?",
      options: ["She pays a balancing payment of £2,000", "HMRC repays £2,000", "She pays £11,000", "HMRC repays £13,000"],
      answer: 1,
      wrong: {
        0: "She paid more on account than her liability, so she is owed money.",
        2: "The POAs already paid are deducted.",
        3: "Only the excess over the liability is repaid."
      },
      why: "She paid £13,000 against a liability of £11,000, so £2,000 is repaid.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-10", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Gwilym Hart expects his 2025/26 profits to fall sharply, and claims to reduce his payments on account. His final liability turns out higher than the reduced payments. What follows?",
      options: [
        "Nothing, as the claim was accepted",
        "Interest on the shortfall in the payments on account",
        "A penalty equal to the whole shortfall in every case",
        "The claim is treated as tax evasion"
      ],
      answer: 1,
      wrong: {
        0: "Interest runs on POAs paid short of the correct amount.",
        2: "A penalty applies only if the claim was fraudulent or negligent.",
        3: "An honest estimate that proves wrong is not evasion."
      },
      why: "A claim to reduce is allowed, but if the reduced POAs were too low, interest is charged on the shortfall from the POA due dates.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-11", o: "a4b", type: "num", marks: 2, diff: 2,
      stem: "For 2024/25 Ferelith Oake's income tax was £15,600, of which £9,600 was deducted under PAYE. She has no class 4 NIC. What is her first payment on account for 2025/26? Give your answer to the nearest £.",
      answer: { value: 3000, dp: 0, unit: "£" },
      steps: [
        "PAYE covered £9,600 ÷ £15,600 = 61.5%, not more than 80%, so POAs are due.",
        "Relevant amount = £15,600 - £9,600 = £6,000.",
        "First POA = £6,000 x 50% = £3,000, due 31 January 2026."
      ],
      why: "Tax deducted at source is taken off before halving; the 80% and £1,000 tests do not remove the POAs here.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-12", o: "a4b", type: "mc", marks: 2, diff: 3,
      stem: "Ulric Szymanski told HMRC of his new source of income by 5 October 2026, as the rules require, and HMRC issues him a notice to file his 2025/26 return on 1 December 2026. When is his balancing payment for 2025/26 due?",
      options: ["31 January 2027", "1 March 2027", "1 December 2026", "31 July 2027"],
      answer: 1,
      wrong: {
        0: "A notice issued after 31 October moves the balancing payment to 3 months after the notice.",
        2: "Payment is not due on the day of the notice.",
        3: "31 July is a POA date."
      },
      why: "Where the taxpayer notified chargeability by 5 October but the notice to file is issued after 31 October following the tax year, the balancing payment is due 3 months after the notice.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-13", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Juniper Vale, a higher rate taxpayer, sells quoted shares at a gain in October 2025. When is the capital gains tax due?",
      options: ["31 January 2026", "31 July 2026", "31 January 2027", "In two equal payments on account"],
      answer: 2,
      wrong: {
        0: "31 January 2026 is the first POA date for income tax.",
        1: "31 July 2026 is the second POA date for income tax.",
        3: "CGT is never paid on account."
      },
      why: "CGT on a share disposal is paid with the balancing payment, on 31 January following the tax year of the disposal.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-14", o: "a4b", type: "num", marks: 2, diff: 2,
      stem: "For 2025/26 Pascoe Grey's income tax is £21,300, his class 4 NIC £2,900 and his CGT £4,000. PAYE of £1,800 was deducted from a part-time salary. What is each of his payments on account for 2026/27? Give your answer to the nearest £.",
      answer: { value: 11200, dp: 0, unit: "£" },
      steps: [
        "Relevant amount for 2025/26 = £21,300 + £2,900 - £1,800 = £22,400 (CGT left out).",
        "PAYE is only about 7% of £24,200, so the 80% test does not apply.",
        "Each POA for 2026/27 = £22,400 x 50% = £11,200."
      ],
      why: "POAs for 2026/27 are half of the 2025/26 income tax and class 4 NIC after tax at source; CGT is excluded.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-15", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) No payments on account are required if more than 80% of the previous year's income tax and class 4 NIC was deducted at source. (2) A taxpayer who claims to reduce payments on account is always charged a penalty if the final liability is higher. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: interest is charged; a penalty only for a fraudulent or negligent claim.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is correct: it is one of the two tests."
      },
      why: "The 80% test removes POAs; an honest claim to reduce that proves too low costs interest, not a penalty.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-16", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Anouk Visser, a UK resident higher rate taxpayer, sells a house in the UK that she has always let to tenants. Completion is on 14 September 2025, and the sale gives her a chargeable gain with capital gains tax to pay. When must she first pay CGT on this gain?",
      options: [
        "Within 60 days of completion, with a CGT return",
        "On 31 January 2027, with her balancing payment",
        "In two payments on account, in January and July 2026",
        "Within 12 months of the date of completion"
      ],
      answer: 0,
      wrong: {
        1: "That is the date for most gains, such as on shares; a gain on UK residential property needs a payment within 60 days.",
        2: "CGT is never part of the income tax payments on account due on 31 January and 31 July.",
        3: "There is no 12-month rule; the limit is 60 days from completion."
      },
      why: "A UK resident who disposes of UK residential property with CGT to pay must file a CGT return and pay CGT on account within 60 days of completion; any balance is due on 31 January 2027.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-01", o: "a4c", type: "num", marks: 2, diff: 1,
      stem: "Kestavan Co has taxable total profits of £3,200,000 for the year ended 31 March 2026. It receives no dividends, has no related 51% group companies and was large in the previous year. What is each quarterly instalment? Give your answer to the nearest £.",
      answer: { value: 200000, dp: 0, unit: "£" },
      steps: [
        "Augmented profits £3,200,000 exceed £1,500,000, so the company is large.",
        "Corporation tax = £3,200,000 x 25% = £800,000.",
        "Each instalment = £800,000 x 25% = £200,000."
      ],
      why: "A large company with a 12-month period pays a quarter of its estimated liability in each of four instalments.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-02", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "Zanthe Co is a large company with a year ended 31 December 2025. When are its quarterly instalments due?",
      options: [
        "14 July 2025, 14 October 2025, 14 January 2026, 14 April 2026",
        "14 April 2025, 14 July 2025, 14 October 2025, 14 January 2026",
        "1 October 2026 in a single payment",
        "14 October 2025, 14 January 2026, 14 April 2026, 14 July 2026"
      ],
      answer: 0,
      wrong: {
        1: "The first instalment is in month 7 of the period, not month 4.",
        2: "A single payment 9 months and 1 day after the year end is for companies that are not large.",
        3: "These are the dates for a year ending 31 March 2026."
      },
      why: "Instalments fall on the 14th of months 7, 10, 13 and 16 from the start of the period: July, October, January and April.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4c-03", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "Morvessa Co has two related 51% group companies at the end of its previous accounting period. What is its profit threshold for quarterly instalments for the year ended 31 March 2026?",
      options: ["£1,500,000", "£750,000", "£500,000", "£375,000"],
      answer: 2,
      wrong: {
        0: "The threshold is shared among related 51% group companies.",
        1: "This divides by two, leaving out the company itself.",
        3: "This divides by four; there are three companies in all."
      },
      why: "£1,500,000 ÷ (2 related companies + 1) = £500,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4c-04", o: "a4c", type: "mc", marks: 2, diff: 3,
      stem: "Talquin Co has no related 51% group companies. Its augmented profits were £900,000 for the year ended 31 March 2025 and £3,000,000 for the year ended 31 March 2026. When is its corporation tax for the year ended 31 March 2026 due?",
      options: ["In four instalments from 14 October 2025", "1 January 2027", "31 March 2027", "1 October 2026"],
      answer: 1,
      wrong: {
        0: "A company large for the first time, with augmented profits of £10 million or less, need not pay instalments.",
        2: "31 March 2027 is the filing date, not the payment date.",
        3: "This is six months after the year end, not nine months and a day."
      },
      why: "Talquin was not large last year and its profits are within £10 million, so it pays 9 months and 1 day after the year end.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4c-05", o: "a4c", type: "num", marks: 2, diff: 3,
      stem: "Elvaro Co, a large company in previous years with no related 51% group companies, prepares accounts for the nine months to 31 December 2025, with taxable total profits of £1,800,000 and no dividends. What is each of its quarterly instalments? Give your answer to the nearest £.",
      answer: { value: 150000, dp: 0, unit: "£" },
      steps: [
        "Threshold = £1,500,000 x 9/12 = £1,125,000; profits exceed it, so the company is large.",
        "Upper limit = £250,000 x 9/12 = £187,500, so the main rate applies: £1,800,000 x 25% = £450,000.",
        "Each instalment = £450,000 x 3/9 = £150,000."
      ],
      why: "For a short period each instalment is 3/n of the liability, n being the months in the period.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4c-06", o: "a4c", type: "mc", marks: 2, diff: 3,
      stem: "Ystrel Co is a large company whose accounting period runs from 1 July 2025 to 31 March 2026. When are its quarterly instalments due?",
      options: [
        "14 January 2026, 14 April 2026, 14 July 2026",
        "14 January 2026, 14 April 2026, 14 July 2026, 14 October 2026",
        "14 October 2025, 14 January 2026, 14 April 2026",
        "1 January 2027"
      ],
      answer: 0,
      wrong: {
        1: "No instalment falls after the 14th of the 4th month after the period ends (14 July 2026).",
        2: "The first instalment is in month 7 from the start of the period, January 2026, not month 4.",
        3: "This is the normal date for a company that is not large."
      },
      why: "First instalment in month 7 (January 2026), then every 3 months up to the 14th of the 4th month after the period ends (July 2026): three instalments, each 3/9 of the liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-07", o: "a4c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are included in a company's augmented profits?",
      options: [
        "Taxable total profits",
        "Exempt dividends from companies that are not 51% group companies",
        "Dividends from a 51% subsidiary",
        "Dividends the company pays to its own shareholders",
        "Gains made by the company's directors on their own shares"
      ],
      answer: [0, 1],
      wrong: {
        2: "Dividends from 51% group companies are left out.",
        3: "Dividends paid are distributions of profit, not income.",
        4: "Directors' own gains are taxed on them, not the company."
      },
      why: "Augmented profits are taxable total profits plus exempt dividends received from companies outside the 51% group.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4c-08", o: "a4c", type: "match", marks: 2, diff: 3,
      stem: "None of these companies has related 51% group companies, and each has a 12-month period. Must each pay quarterly instalments for the current period?",
      rows: [
        "Augmented profits £1,800,000 this year; large last year",
        "Augmented profits £1,200,000 this year; large last year",
        "Augmented profits £4,000,000 this year; £800,000 last year",
        "Augmented profits £12,000,000 this year; £800,000 last year"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 1, 0],
      why: "Only profits above £1,500,000 make a company large. In the first year as large, instalments are needed only if profits exceed £10 million.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4c-09", o: "a4c", type: "num", marks: 2, diff: 2,
      stem: "Hollovar Co has two related 51% group companies and was large in the previous year. Its taxable total profits for the year ended 31 March 2026 are £700,000 and it receives no dividends. What is each quarterly instalment? Give your answer to the nearest £.",
      answer: { value: 43750, dp: 0, unit: "£" },
      steps: [
        "Threshold = £1,500,000 ÷ 3 = £500,000; profits of £700,000 exceed it, so the company is large.",
        "Upper limit = £250,000 ÷ 3 = £83,333, so the main rate applies: £700,000 x 25% = £175,000.",
        "Each instalment = £175,000 x 25% = £43,750."
      ],
      why: "Sharing the threshold among related 51% group companies can make a company with moderate profits large.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4c-10", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "Ulvenna Co, large last year, has taxable total profits of £1,900,000 for the year ended 31 March 2026 and receives exempt dividends of £100,000 from companies outside its group. It has no related 51% group companies. What is each quarterly instalment?",
      options: ["£125,000", "£118,750", "£158,333", "£475,000"],
      answer: 1,
      wrong: {
        0: "This charges tax on augmented profits; the dividends are exempt and only test size.",
        2: "This divides into three instalments; a 12-month period has four.",
        3: "This is the whole liability, not one instalment."
      },
      why: "Tax is on taxable total profits: £1,900,000 x 25% = £475,000; each instalment = £475,000 ÷ 4 = £118,750.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4c-11", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "Marquell Co, a large company, underpays its first quarterly instalment for the year ended 31 March 2026. From when does interest run on the shortfall?",
      options: ["1 January 2027", "31 March 2026", "14 October 2025", "31 March 2027"],
      answer: 2,
      wrong: {
        0: "This is the normal due date for a company that is not large.",
        1: "Interest does not wait for the year end.",
        3: "This is the filing date."
      },
      why: "Interest on an underpaid instalment runs from that instalment's due date, here 14 October 2025.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4c-12", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A large company's instalments are based on its estimate of the liability for the current period. (2) A company with two related 51% group companies has an instalment threshold of £750,000. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: £1,500,000 is divided by 3, giving £500,000.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is correct: instalments rest on the current-period estimate."
      },
      why: "Instalments are paid on the estimated current liability; the threshold is divided by the related 51% group companies plus one.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4c-13", o: "a4c", type: "num", marks: 2, diff: 3,
      stem: "Tarnside Co, large in previous years with no related 51% group companies, prepares accounts for the six months to 30 June 2025, with taxable total profits of £1,600,000 and no dividends. What is each of its quarterly instalments? Give your answer to the nearest £.",
      answer: { value: 200000, dp: 0, unit: "£" },
      steps: [
        "Threshold = £1,500,000 x 6/12 = £750,000; profits exceed it.",
        "Corporation tax = £1,600,000 x 25% = £400,000 (well above the shortened upper limit of £125,000).",
        "Each instalment = £400,000 x 3/6 = £200,000, due 14 July 2025 and 14 October 2025."
      ],
      why: "With n = 6 months, each instalment is 3/6 of the liability; the last falls on the 14th of the 4th month after the period ends.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4c-14", o: "a4c", type: "mc", marks: 2, diff: 3,
      stem: "Dovecote Co has no related 51% group companies at 31 March 2025. On 1 June 2025 it buys 80% of another company. For its year ended 31 March 2026, what is its instalment threshold?",
      options: ["£1,500,000", "£750,000", "£1,250,000", "£500,000"],
      answer: 0,
      wrong: {
        1: "The new subsidiary is not counted until the end of the previous period at which it is related.",
        2: "There is no time apportionment for a company joining during the year.",
        3: "This counts two related companies; there are none at the end of the previous period."
      },
      why: "Related 51% group companies are counted at the end of the previous accounting period (31 March 2025), when Dovecote had none.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4c-15", o: "a4c", type: "mc", marks: 2, diff: 1,
      stem: "A company that is not large pays its corporation tax ________ after the end of its accounting period. Which words correctly complete this sentence?",
      options: ["12 months", "9 months and 1 day", "6 months", "3 months and 14 days"],
      answer: 1,
      wrong: {
        0: "12 months is the filing date.",
        2: "There is no 6-month payment date.",
        3: "There is no such payment date; instalments use the 14th of set months."
      },
      why: "The normal due date is 9 months and 1 day after the end of the accounting period.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4d-01", o: "a4d", type: "mc", marks: 2, diff: 1,
      stem: "Nyla Strand is a self-employed caterer. Until when must she keep her records for 2025/26?",
      options: ["31 January 2028", "5 April 2031", "31 January 2032", "5 April 2032"],
      answer: 2,
      wrong: {
        0: "This is the limit for people with no business or letting income.",
        1: "The 5 years run from 31 January after the tax year, not from 5 April.",
        3: "The limit is 31 January, not 5 April."
      },
      why: "A person in business keeps records until 5 years after 31 January following the tax year: 31 January 2032.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4d-02", o: "a4d", type: "mc", marks: 2, diff: 1,
      stem: "Eamon Price is an employee with savings interest and no business or letting income. He files a 2025/26 return. Until when must he keep the records for it?",
      options: ["31 January 2028", "31 January 2032", "5 April 2027", "5 April 2031"],
      answer: 0,
      wrong: {
        1: "This is the limit for people in business or with property income.",
        2: "The limit runs from 31 January after the tax year.",
        3: "There is no 5-year rule for him."
      },
      why: "Individuals without business or letting income keep records until 1 year after 31 January following the tax year.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4d-03", o: "a4d", type: "mc", marks: 2, diff: 1,
      stem: "Breck Tools Co prepares accounts for the year ended 31 December 2025. Until when must it keep its records for that period?",
      options: ["31 December 2030", "31 January 2032", "31 December 2029", "31 December 2031"],
      answer: 3,
      wrong: {
        0: "This is 5 years; companies keep records for 6.",
        1: "31 January dates apply to individuals.",
        2: "This is 4 years after the period ends."
      },
      why: "A company keeps records for 6 years from the end of the accounting period.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4d-04", o: "a4d", type: "mc", marks: 2, diff: 1,
      stem: "What is the maximum penalty for failing to keep the records for one tax year?",
      options: ["£100", "£300", "£3,000", "100% of the tax"],
      answer: 2,
      wrong: {
        0: "£100 is the first late filing penalty.",
        1: "£300 is a minimum late filing penalty.",
        3: "Percentage penalties apply to errors and late payment, not to record keeping."
      },
      why: "The penalty for failing to keep or preserve records is up to £3,000 for each tax year or accounting period.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4d-05", o: "a4d", type: "match", marks: 2, diff: 2,
      stem: "For each taxpayer, choose the last date to which the records shown must be kept.",
      rows: [
        "A landlord's 2025/26 records",
        "An employee's 2025/26 records (salary and interest only)",
        "A company's records for the year ended 31 March 2026",
        "A sole trader's 2024/25 records"
      ],
      cols: ["31 January 2028", "31 January 2031", "31 January 2032", "31 March 2032"],
      answer: [2, 0, 3, 1],
      why: "Letting or business: 5 years after 31 January following (2032 for 2025/26, 2031 for 2024/25). Others: 1 year after. Companies: 6 years from the period's end.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4d-06", o: "a4d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following should a sole trader keep as business records?",
      options: [
        "Sales invoices and purchase receipts",
        "Business bank statements",
        "Receipts for the family's weekly groceries",
        "HMRC's general guidance leaflets",
        "Holiday photographs"
      ],
      answer: [0, 1],
      wrong: {
        2: "Private spending is not a business record.",
        3: "Guidance is not a record of the business's transactions.",
        4: "Personal items are not business records."
      },
      why: "Records must show all business receipts and expenses, with the supporting documents.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4d-07", o: "a4d", type: "mc", marks: 2, diff: 3,
      stem: "Rhiannon Oyelaran is an employee with no business or letting income. For 2024/25 her record-keeping period ends on 31 January 2027, but HMRC opened a compliance check into her 2024/25 return in November 2026 and has not closed it. What should she do with the 2024/25 records?",
      options: [
        "Destroy them on 31 January 2027",
        "Keep them until 31 January 2031",
        "Send them to HMRC and keep no copies",
        "Keep them until the compliance check is completed"
      ],
      answer: 3,
      wrong: {
        0: "Records must be kept while a check is open.",
        1: "The 5-year rule is for people in business or letting.",
        2: "Records are kept by the taxpayer; HMRC asks for what it needs."
      },
      why: "When a compliance check is still open at the end of the normal period, records must be kept until it is completed.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4d-08", o: "a4d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A taxpayer's records must be sent to HMRC with the tax return. (2) Records may be kept electronically. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: {
        0: "Statement 1 is wrong: records are kept, and produced only if HMRC asks.",
        2: "Statement 1 is wrong, so both cannot be correct.",
        3: "Statement 2 is correct: electronic records are acceptable."
      },
      why: "Records are not filed with the return; they may be kept in paper or electronic form.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4d-09", o: "a4d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a record that a landlord needs to keep for his letting business?",
      options: [
        "Records of rent received",
        "Invoices for repairs to the let property",
        "Statements of mortgage interest on the let property",
        "Receipts for his own weekly shopping"
      ],
      answer: 3,
      wrong: {
        0: "Rent received is the income of the letting business.",
        1: "Repair invoices support deductible expenses.",
        2: "Finance costs on the let property affect the tax."
      },
      why: "Private spending has nothing to do with the letting business; the others support figures in the return.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4d-10", o: "a4d", type: "mc", marks: 2, diff: 2,
      stem: "Ottoline Breeze has been a partner in a trading partnership for many years. Until when must she keep her records for 2024/25?",
      options: ["31 January 2027", "31 January 2031", "5 April 2030", "31 January 2030"],
      answer: 1,
      wrong: {
        0: "This is the 1-year limit, for people not in business.",
        2: "The 5 years run from 31 January after the tax year.",
        3: "This is 5 years from 31 January 2025, the wrong 31 January."
      },
      why: "For 2024/25 the filing date is 31 January 2026; a person in business keeps records until 5 years after it: 31 January 2031.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4d-11", o: "a4d", type: "mc", marks: 2, diff: 1,
      stem: "A company must keep its records for ________ years from the end of the accounting period. Which word correctly completes this sentence?",
      options: ["four", "five", "six", "seven"],
      answer: 2,
      wrong: {
        0: "Four years is the normal time limit for claims and discovery, not records.",
        1: "Five years (from 31 January) is the rule for individuals in business.",
        3: "Seven years is not the statutory period."
      },
      why: "Companies keep records for 6 years from the end of the accounting period.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4d-12", o: "a4d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about keeping records true or false?",
      rows: [
        "A self-employed person keeps 2025/26 records until 31 January 2032.",
        "A company keeps records for 4 years from the end of the accounting period.",
        "The maximum penalty for failing to keep records is £3,000 for each tax year.",
        "An employee with only a salary keeps 2025/26 records until 31 January 2028."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Businesses: 5 years after 31 January following; others: 1 year; companies: 6 years (not 4). The penalty is up to £3,000 per year.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4d-13", o: "a4d", type: "mc", marks: 2, diff: 2,
      stem: "Callum Breck is employed and also lets out a flat. Until when must he keep his 2025/26 records?",
      options: ["31 January 2028", "31 January 2032", "5 April 2031", "31 March 2032"],
      answer: 1,
      wrong: {
        0: "His property income brings in the longer 5-year rule.",
        2: "The period runs from 31 January after the tax year.",
        3: "31 March dates are for companies with a March year end."
      },
      why: "Anyone with property income keeps the year's records until 5 years after 31 January following the tax year.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4d-14", o: "a4d", type: "num", marks: 2, diff: 2,
      stem: "Thaddeus Wren, a sole trader, failed to keep any records for 2023/24 and 2024/25. What is the maximum total penalty HMRC can charge for these failures? Give your answer to the nearest £.",
      answer: { value: 6000, dp: 0, unit: "£" },
      steps: ["The penalty is up to £3,000 for each tax year.", "Two tax years: 2 x £3,000 = £6,000."],
      why: "The record-keeping penalty applies separately to each tax year (or accounting period) for which records were not kept.",
      rev: ["solve", "fact"]
    },
    {
      id: "a4b-17", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Hollis Brandreth ran a printing business as a sole trader for many years. His income tax liability for 2025/26 was £18,400 and his class 4 NIC £2,600, with no tax deducted at source. He sold the business on 31 March 2026 and on 1 April 2026 became a salaried employee of Carvelle plc, earning £70,000 a year; this salary, taxed under PAYE, will be his only income in 2026/27. Which statement about his payments on account for 2026/27 is correct?",
      options: ["He must pay £10,500 on each of 31 January 2027 and 31 July 2027", "He must pay £9,200 on each date, as class 4 NIC is left out", "None are due, as over 80% of his 2026/27 tax is deducted at source", "He may claim to reduce both to nil, as PAYE collects his tax"],
      answer: 3,
      wrong: {
        "0": "This is 50% of last year's £21,000 with no claim: the payments are due unless he claims, but a claim to reduce them to nil is open to him.",
        "1": "Class 4 NIC is part of the relevant amount, and in any case he can claim to reduce the payments.",
        "2": "The 80% test looks at the previous year, 2025/26, when nothing was deducted at source, so it does not remove the payments."
      },
      why: "Payments on account start from last year's relevant amount, but a taxpayer who expects no self-assessment liability (all 2026/27 tax collected by PAYE) may claim to reduce them to nil, with no risk of interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-18", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Marisol Quayle is employed and also runs a small bicycle repair trade on the side as a sole trader. For 2025/26 her income tax liability was £9,500, of which £7,200 was deducted under PAYE, and her class 4 NIC was £600. She also paid capital gains tax of £1,800 on a sale of shares. She makes no claim to reduce her payments. What are her payments on account for 2026/27?",
      options: ["None: more than 80% of her liability was deducted at source", "£1,450 on each of 31 January 2027 and 31 July 2027", "£1,150 on each of 31 January 2027 and 31 July 2027", "£2,350 on each of 31 January 2027 and 31 July 2027"],
      answer: 1,
      wrong: {
        "0": "PAYE of £7,200 is under 80% (76% of her income tax, 71% of her income tax and class 4 NIC), and the relevant amount is over £1,000.",
        "2": "This leaves out the class 4 NIC: (£9,500 - £7,200) / 2.",
        "3": "This includes the capital gains tax, which is never part of payments on account."
      },
      why: "Relevant amount = £9,500 + £600 - £7,200 = £2,900 (over £1,000; 71% deducted at source, not over 80%). Each payment on account is half: £1,450. CGT is left out.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-19", o: "a4b", type: "match", marks: 2, diff: 3,
      stem: "Four clients of Penhallow Tax ask whether they must make payments on account for 2026/27. Their 2025/26 figures are below; none had capital gains. For each client, are payments on account due for 2026/27?",
      rows: ["Ama: income tax £12,000, PAYE £10,000, no class 4 NIC", "Bram: income tax £3,100, PAYE £2,250, no class 4 NIC", "Dev: income tax £6,000, PAYE £4,900, no class 4 NIC", "Esi: income tax £4,000, PAYE £3,300, no class 4 NIC"],
      cols: ["Yes", "No"],
      answer: [1, 1, 1, 1],
      why: "None is due. Ama (83%) and Dev (82%) had more than 80% deducted at source; Bram's (£850) and Esi's (£700) relevant amounts are under £1,000. Every row must be checked on both tests; an all-No grid is possible.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-a4-01", area: "a",
      o: ["a4b", "a4c"],
      scenario: "Corvina Hale is a self-employed engineer who also has a small part-time salary. She is the sole director of Tidewell Co, which prepares accounts for the year ended 31 December 2025, has no related 51% group companies and was large in its previous year. Figures are shown below.",
      table: {
        caption: "Corvina Hale and Tidewell Co",
        head: ["Item", "2024/25", "2025/26"],
        rows: [
          ["Corvina: income tax", "£18,600", "£22,100"],
          ["Corvina: class 4 NIC", "£2,400", "£2,700"],
          ["Corvina: PAYE deducted", "£1,000", "£1,200"],
          ["Corvina: capital gains tax (quoted shares)", "Nil", "£3,600"],
          ["Tidewell Co: taxable total profits, year to 31 December 2025", "", "£2,000,000"]
        ]
      },
      items: [
        {
          id: "mtq-a4-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is each of Corvina's payments on account for 2025/26? Give your answer to the nearest £.",
          answer: { value: 10000, dp: 0, unit: "£" },
          steps: [
            "Relevant amount for 2024/25 = £18,600 + £2,400 - £1,000 = £20,000.",
            "PAYE is under 5% of £21,000, so POAs are due: £20,000 x 50% = £10,000."
          ],
          why: "Each POA is half of the previous year's income tax and class 4 NIC, less tax deducted at source.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a4-01-2", type: "num", marks: 2, diff: 2,
          stem: "Corvina claimed to reduce her payments on account for 2025/26 and paid £9,000 on each due date. What is her balancing payment for 2025/26? Give your answer to the nearest £.",
          answer: { value: 9200, dp: 0, unit: "£" },
          steps: [
            "Income tax and class 4 NIC less PAYE = £22,100 + £2,700 - £1,200 = £23,600.",
            "Add CGT £3,600 = £27,200.",
            "Less payments on account paid 2 x £9,000 = £18,000: balancing payment £9,200, due 31 January 2027."
          ],
          why: "The balancing payment settles the rest of the income tax and class 4 NIC, and all the CGT on the shares, after deducting what was actually paid on account.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is Corvina's first payment on account for 2026/27, due on 31 January 2027?",
          options: ["£12,400", "£11,800", "£13,600", "£10,000"],
          answer: 1,
          wrong: {
            0: "This leaves out the PAYE deducted, which reduces the relevant amount.",
            2: "This includes the CGT, which is never paid on account.",
            3: "This repeats the 2025/26 POA; the 2026/27 POAs are based on the 2025/26 figures."
          },
          why: "Relevant amount for 2025/26 = £22,100 + £2,700 - £1,200 = £23,600; PAYE is far below 80% of the liability, so each 2026/27 POA is £23,600 x 50% = £11,800.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-01-4", type: "num", marks: 2, diff: 1,
          stem: "What is each of Tidewell Co's quarterly instalments for the year ended 31 December 2025? Give your answer to the nearest £.",
          answer: { value: 125000, dp: 0, unit: "£" },
          steps: [
            "Profits exceed £1,500,000 and the company was large last year, so instalments apply.",
            "Corporation tax = £2,000,000 x 25% = £500,000.",
            "Each instalment = £500,000 x 25% = £125,000."
          ],
          why: "A large company with a 12-month period pays four equal instalments of its estimated liability.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a4-01-5", type: "mc", marks: 2, diff: 2,
          stem: "When is Tidewell Co's final quarterly instalment for the year ended 31 December 2025 due?",
          options: ["14 January 2026", "1 October 2026", "14 April 2026", "31 December 2026"],
          answer: 2,
          wrong: {
            0: "14 January 2026 is the third instalment (month 13).",
            1: "This is the normal date for a company that is not large.",
            3: "This is the filing date."
          },
          why: "Instalments fall in months 7, 10, 13 and 16 from 1 January 2025: the last is 14 April 2026.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
