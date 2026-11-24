// ACCA FR part B11: Government grants (IAS 20). Original content (see acca/tools/FORMAT.md).
(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).b11 = {
  lessons: {
    b11a: {
      cap: "Government grants",
      tldr: "Recognise a grant once it is reasonably sure, and match it to the costs it pays for: over the asset's life or as costs arise.",
      icon: "coins",
      points: [
        { h: "When to recognise", t: "A grant is recognised only when there is **reasonable assurance** that the entity will meet its conditions and that the grant will be received. Receiving the cash alone is not the test." },
        { h: "Match it to costs", t: "A grant goes to profit or loss on a **systematic basis** over the periods in which the costs it pays for are recognised. It is never credited straight to equity." },
        { h: "Grants for assets", t: "A grant towards a depreciable asset is either shown as **deferred income** and released over the asset's life, or **deducted from the asset's cost**, so that depreciation is lower. The profit effect is the same." },
        { h: "Current and non-current", t: "Under the deferred income method, the amount to be released in the next 12 months is a **current liability**; the rest of the balance is non-current." },
        { h: "Grants for income", t: "A grant towards costs such as wages or training is recognised as those costs are incurred: shown as income in profit or loss or **deducted from the related expense**." },
        { h: "Costs already incurred", t: "A grant that compensates for costs or losses already incurred, with no future costs attached, is recognised in profit or loss **when it becomes receivable**." },
        { h: "Repaying a grant", t: "Income grant: set the repayment against any unreleased deferred income, and expense the rest at once. Asset grant: reduce deferred income or add to the asset's cost, and expense at once the **catch-up** depreciation or release." },
        { h: "Other forms", t: "A non-monetary grant, such as land, is measured at **fair value** or at a nominal amount. A forgivable loan is a grant once forgiveness is reasonably assured. Help that cannot be valued, such as free advice, is only disclosed." }
      ],
      visual: {
        kind: "compare", title: "Two ways to account for an asset grant",
        cols: ["Deferred income", "Deduct from cost"],
        rows: [
          { h: "Asset carried at", cells: ["Full cost less depreciation", "Cost less grant, less depreciation"] },
          { h: "Each year's charge", cells: ["Full depreciation less grant released", "Lower depreciation on the net cost"] },
          { h: "Liability shown", cells: ["Deferred income, current and non-current", "None"] },
          { h: "Total profit over life", cells: ["The same", "The same"] },
          { h: "Repayment", cells: ["Reduce deferred income, expense the excess", "Add to cost, expense catch-up depreciation"] }
        ]
      },
      terms: [
        { t: "Government grant", d: "Help from government in the form of a transfer of resources, in return for meeting conditions about the entity's operations." },
        { t: "Grant related to assets", d: "A grant whose main condition is that the entity buys, builds or otherwise acquires long-term assets." },
        { t: "Grant related to income", d: "A government grant other than one related to assets, such as a grant towards wages or training." },
        { t: "Deferred income", d: "A grant received but not yet recognised in profit or loss, shown as a liability and released over time." },
        { t: "Forgivable loan", d: "A loan the lender agrees not to collect if certain conditions are met." },
        { t: "Reasonable assurance", d: "The level of confidence IAS 20 needs before a grant is recognised: the conditions will be met and the grant received." }
      ],
      example: {
        scenario: "Wenlock Co bought a machine for $450,000 on 1 April 20X5 and received a government grant of $90,000 towards it. The machine has a five-year life and no residual value. Wenlock's year ends on 31 December 20X5.",
        steps: [
          "Deferred income method: depreciation = $450,000 / 5 x 9/12 = $67,500.",
          "Grant released to profit or loss = $90,000 / 5 x 9/12 = $13,500, so the net charge is $67,500 - $13,500 = $54,000.",
          "Deferred income at 31 December = $90,000 - $13,500 = $76,500.",
          "Next year's release is $90,000 / 5 = $18,000: a current liability. The non-current part is $76,500 - $18,000 = $58,500.",
          "Deduction method instead: net cost = $450,000 - $90,000 = $360,000; depreciation = $360,000 / 5 x 9/12 = $54,000.",
          "Carrying amount under the deduction method = $360,000 - $54,000 = $306,000; no deferred income is shown."
        ],
        answer: "Either way, profit is charged $54,000 for 20X5. Deferred income shows the machine at $382,500 with a liability of $76,500; deduction shows it at $306,000."
      },
      traps: [
        { wrong: "Recognise the grant when the cash arrives.", right: "Recognise it when there is reasonable assurance of meeting the conditions and receiving it, and match it to the related costs." },
        { wrong: "Credit an asset grant to equity.", right: "IAS 20 does not allow it: the grant passes through profit or loss over the asset's life." },
        { wrong: "All deferred income is non-current.", right: "Next year's release is a current liability." },
        { wrong: "Repaying an asset grant goes to the asset only.", right: "The depreciation or release that would have been charged without the grant is expensed at once." },
        { wrong: "The two asset methods give different profits.", right: "They give the same profit each year; only the presentation in the statement of financial position differs." }
      ],
      check: {
        q: "A grant of $50,000 towards a machine with a ten-year life is shown as deferred income. How much is released to profit or loss in a full year?",
        options: ["$50,000", "$5,000", "Nil until the machine is sold"],
        answer: 1,
        why: "An asset grant is released over the asset's useful life: $50,000 / 10 = $5,000 a year."
      }
    }
  },
  questions: [
    {
      id: "b11a-01", o: "b11a", type: "mc", marks: 2, diff: 1,
      stem: "Under IAS 20 Accounting for Government Grants and Disclosure of Government Assistance, when should a government grant first be recognised?",
      options: [
        "When the grant has been received in cash",
        "When the government approves the application",
        "When all of the grant's conditions have been met",
        "When it is reasonably assured the conditions will be met and the grant received"
      ],
      answer: 3,
      wrong: { 0: "Cash received is not the test: a grant may be recognised before payment, and cash received with doubtful conditions is not yet income.", 1: "Approval alone does not show that the entity will meet the conditions.", 2: "IAS 20 needs reasonable assurance, not that every condition has already been met." },
      why: "IAS 20 recognises a grant only when there is reasonable assurance both that the entity will comply with the conditions and that the grant will be received.",
      rev: ['solve', 'fact']
    },
    {
      id: "b11a-02", o: "b11a", type: "num", marks: 2, diff: 2,
      stem: "Kestrel Co bought a machine for $800,000 on 1 July 20X6 and received a government grant of $200,000 towards it. The machine is depreciated over eight years on the straight-line basis with no residual value. Kestrel shows the grant as deferred income. How much grant income is recognised in profit or loss for the year ended 31 December 20X6? Give your answer to the nearest $.",
      answer: { value: 12500, dp: 0, unit: "$" },
      steps: [
        "The grant is released over the machine's life: $200,000 / 8 = $25,000 a year.",
        "The machine was held for 6 months of the year: $25,000 x 6/12 = $12,500."
      ],
      why: "An asset grant shown as deferred income is released on the same basis as the asset is depreciated, time-apportioned in the year of purchase.",
      rev: ['solve', 'fact']
    },
    {
      id: "b11a-03", o: "b11a", type: "mc", marks: 2, diff: 2,
      stem: "Larkfield Co received a government grant of $90,000 on 1 January 20X5 towards plant with a six-year life. It uses the deferred income method. How is the deferred income shown in its statement of financial position at 31 December 20X6?",
      options: [
        "Non-current $60,000; current $15,000",
        "Non-current $45,000; current $15,000",
        "Non-current $60,000; current nil",
        "Non-current $45,000; current nil"
      ],
      answer: 1,
      wrong: { 0: "The balance is $60,000 in total; showing all of it as non-current and $15,000 more as current counts next year's release twice.", 2: "The $60,000 balance is not split: next year's release of $15,000 is a current liability.", 3: "The $15,000 to be released next year is still deferred income; it is current, not left out." },
      why: "Two years' release ($15,000 a year) leaves $90,000 - $30,000 = $60,000. Next year's $15,000 is current; the other $45,000 is non-current.",
      rev: ['solve', 'fact']
    },
    {
      id: "b11a-04", o: "b11a", type: "num", marks: 2, diff: 2,
      stem: "Merrow Co bought equipment for $500,000 on 1 January 20X7 and received a government grant of $100,000 towards it. The equipment has a four-year life and no residual value. Merrow deducts grants from the cost of the asset. What is the carrying amount of the equipment at 31 December 20X8? Give your answer to the nearest $.",
      answer: { value: 200000, dp: 0, unit: "$" },
      steps: [
        "Net cost = $500,000 - $100,000 = $400,000.",
        "Depreciation = $400,000 / 4 = $100,000 a year.",
        "Two years have passed: carrying amount = $400,000 - $200,000 = $200,000."
      ],
      why: "Under the deduction method the grant reduces the asset's cost, so depreciation is charged on the net cost and no deferred income appears.",
      rev: ['solve', 'fact']
    },
    {
      id: "b11a-05", o: "b11a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about a grant towards a depreciable asset. 1: The total charged to profit or loss over the asset's life is the same under the deferred income method and the deduction method. 2: The asset's carrying amount is higher under the deduction method than under the deferred income method. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: deducting the grant lowers the asset's carrying amount.", 2: "Statement 2 is false: the deduction method gives the lower carrying amount.", 3: "Statement 1 is true: both methods charge depreciation less grant over the same life." },
      why: "Both methods charge cost less grant over the asset's life, so profit is the same. Only the deduction method nets the grant against the asset, lowering its carrying amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "b11a-06", o: "b11a", type: "num", marks: 2, diff: 2,
      stem: "On 1 October 20X1 Norbury Co was awarded a grant of $60,000 to pay for a staff training programme running for the three years from that date. The training costs are incurred evenly over the programme. How much of the grant is recognised in profit or loss for the year ended 31 December 20X1? Give your answer to the nearest $.",
      answer: { value: 5000, dp: 0, unit: "$" },
      steps: [
        "The grant is matched with the training costs, incurred evenly over 36 months.",
        "Three months fall in 20X1: $60,000 x 3/36 = $5,000."
      ],
      why: "A grant related to income is recognised over the periods in which the costs it pays for are incurred; the rest is deferred income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b11a-07", o: "b11a", type: "num", marks: 2, diff: 3,
      stem: "Ottery Co received a grant of $150,000 on 1 January 20X1 towards an asset with a ten-year life, and showed it as deferred income. On 1 January 20X4 Ottery broke the grant's conditions and had to repay all $150,000. How much is charged as an expense in profit or loss for 20X4 because of the repayment? Give your answer to the nearest $.",
      answer: { value: 45000, dp: 0, unit: "$" },
      steps: [
        "Release each year = $150,000 / 10 = $15,000; three years released by 1 January 20X4 = $45,000.",
        "Deferred income left = $150,000 - $45,000 = $105,000, set against the repayment.",
        "Expense = repayment $150,000 - deferred income $105,000 = $45,000."
      ],
      why: "On repayment, the unreleased deferred income is cancelled first; the rest, equal to the income already released, is an expense at once.",
      rev: ['solve', 'fact']
    },
    {
      id: "b11a-08", o: "b11a", type: "mc", marks: 2, diff: 3,
      stem: "Pennant Co bought plant for $600,000 on 1 January 20X2 and deducted a government grant of $120,000 from its cost. The plant has a six-year life and no residual value. On 1 January 20X4 the grant became repayable in full, and Pennant added the repayment to the plant's carrying amount. What amount is recognised as an expense at once?",
      options: ["$120,000", "$80,000", "$40,000", "Nil"],
      answer: 2,
      wrong: { 0: "This expenses the whole repayment; IAS 20 adds it back to the asset and expenses only the missed depreciation.", 1: "This is the part of the grant still to be used up over the remaining four years, not the catch-up for the past two.", 3: "Adding the whole repayment to the asset leaves out the depreciation that would have been charged on it over the two years." },
      why: "Without the grant, two more years' depreciation of $120,000 / 6 = $20,000 each would have been charged: $40,000 is expensed at once, leaving the plant at $400,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b11a-09", o: "b11a", type: "num", marks: 2, diff: 2,
      stem: "In the year ended 31 December 20X3 Quarry Co received two government grants: $40,000 on 1 March to compensate it for clean-up costs it had already incurred after a flood in 20X2, with no further conditions; and $90,000 on 1 January towards vehicles with a five-year life, shown as deferred income. What total grant income is recognised in profit or loss for 20X3? Give your answer to the nearest $.",
      answer: { value: 58000, dp: 0, unit: "$" },
      steps: [
        "Flood grant: compensation for costs already incurred, recognised in full when receivable: $40,000.",
        "Vehicle grant: $90,000 / 5 = $18,000 for a full year.",
        "Total = $40,000 + $18,000 = $58,000."
      ],
      why: "A grant for costs already incurred, with no future costs attached, is income when receivable; an asset grant is released over the asset's life.",
      rev: ['solve', 'fact']
    },
    {
      id: "b11a-10", o: "b11a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following treatments are allowed by IAS 20?",
      options: [
        "Showing a grant towards an asset as deferred income released over the asset's life",
        "Crediting a grant towards an asset directly to retained earnings",
        "Deducting a grant towards wages from the wages expense",
        "Recognising a grant towards an asset in full as income when it is received",
        "Crediting a grant towards income to a revaluation surplus"
      ],
      answer: [0, 2],
      wrong: { 1: "IAS 20 never allows a grant to be credited directly to equity.", 3: "An asset grant is matched with the asset's depreciation over its life, not taken at once.", 4: "A revaluation surplus is for revaluation gains, not grants; grants go through profit or loss." },
      why: "Asset grants are deferred income or deducted from cost; income grants are shown as income or deducted from the related expense. All pass through profit or loss over time.",
      rev: ['solve', 'fact']
    },
    {
      id: "b11a-11", o: "b11a", type: "mc", marks: 2, diff: 2,
      stem: "A local government gives Rydal Co a plot of land, free of charge, on condition that it builds a factory there. How may Rydal measure the land and the grant under IAS 20?",
      options: [
        "At nil, with the gift disclosed in a note only",
        "At the fair value of the land, or at a nominal amount",
        "At the price the government originally paid for the land",
        "At the fair value of the land, credited to equity"
      ],
      answer: 1,
      wrong: { 0: "Land has a value that can be measured, so the grant is recognised, not only disclosed.", 2: "The government's own historical cost is not a basis IAS 20 uses.", 3: "Fair value may be used, but a grant is never credited to equity." },
      why: "A non-monetary grant is usually measured at the fair value of the asset received; IAS 20 also allows both the asset and the grant to be recorded at a nominal amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "b11a-12", o: "b11a", type: "mc", marks: 2, diff: 3,
      stem: "Ravenscar Co received a grant of $300,000 on 1 January 20X5 on condition that it employs at least 200 staff for four years. It released the grant to profit or loss evenly over the four years. On 31 December 20X6, after recording the grant income for 20X6, Ravenscar cut its staff below 200 and the grant became repayable in full. How should Ravenscar account for this at 31 December 20X6?",
      options: [
        "A liability of $150,000 for the deferred income not yet released, and nothing more",
        "No liability until the cash is paid back; the breach is disclosed in a note",
        "A liability of $300,000: $150,000 taken from deferred income and $150,000 charged to profit",
        "A liability of $300,000 charged in full to profit, with deferred income of $150,000 kept"
      ],
      answer: 2,
      wrong: { 0: "The whole $300,000 is now owed, not only the unreleased part.", 1: "The grant is repayable now: a present obligation is a liability, whether or not it has been paid.", 3: "The unreleased deferred income is cancelled against the repayment, not kept and charged again." },
      why: "Two years have been released ($150,000), leaving $150,000 deferred. The repayment is set first against that balance; the other $150,000 is an expense at once.",
      rev: ['solve', 'fact']
    },
    {
      id: "b11a-13", o: "b11a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about IAS 20 true or false?",
      rows: [
        "Government help that cannot reasonably be valued, such as free advice, is recognised at an estimated amount.",
        "A grant to compensate for costs already incurred is recognised in profit or loss when it becomes receivable.",
        "A forgivable loan from government is treated as a grant when it is reasonably assured that the terms for forgiveness will be met.",
        "A grant is released to profit or loss as the cash is received from the government."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Help that cannot be valued is only disclosed. Compensation for past costs is income when receivable. A forgivable loan becomes a grant once forgiveness is reasonably assured. Release follows the related costs, not the cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "b11a-14", o: "b11a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT an acceptable way to account for a government grant under IAS 20?",
      options: [
        "Deducting a grant for a machine from the machine's cost",
        "Showing a grant for a machine as deferred income",
        "Showing a grant towards training costs as income in profit or loss",
        "Crediting a grant for a machine directly to equity"
      ],
      answer: 3,
      wrong: { 0: "This is the deduction method, one of the two IAS 20 allows for asset grants.", 1: "This is the deferred income method, the other allowed method for asset grants.", 2: "A grant related to income may be shown as income or netted against the related expense." },
      why: "IAS 20 requires grants to pass through profit or loss on a systematic basis; crediting a grant directly to equity is not allowed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b11a-15", o: "b11a", type: "mc", marks: 2, diff: 2,
      stem: "Selby Co bought a machine for $360,000 on 1 October 20X3 and received a grant of 30% of its cost. The machine has a six-year life and no residual value; the grant is shown as deferred income. What is the net charge to profit or loss for the machine and the grant in the year ended 31 March 20X4?",
      options: ["$30,000", "$21,000", "$42,000", "$39,000"],
      answer: 1,
      wrong: { 0: "This is the depreciation alone, with no grant released.", 2: "This uses a full year of depreciation and release, but the machine was held for only six months.", 3: "This adds the grant release to the depreciation instead of deducting it." },
      why: "Depreciation = $360,000 / 6 x 6/12 = $30,000. Grant $108,000 released = $108,000 / 6 x 6/12 = $9,000. Net charge = $30,000 - $9,000 = $21,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b11a-16", o: "b11a", type: "num", marks: 2, diff: 3,
      stem: "Tilford Co received a grant of $72,000 on 1 April 20X8 towards equipment with a four-year life, and shows it as deferred income. What is the non-current deferred income in its statement of financial position at 31 December 20X8? Give your answer to the nearest $.",
      answer: { value: 40500, dp: 0, unit: "$" },
      steps: [
        "Annual release = $72,000 / 4 = $18,000; for nine months of 20X8: $18,000 x 9/12 = $13,500.",
        "Deferred income at 31 December 20X8 = $72,000 - $13,500 = $58,500.",
        "Next year's release of $18,000 is current.",
        "Non-current = $58,500 - $18,000 = $40,500."
      ],
      why: "The deferred income balance is split: the amount to be released in the next 12 months is current, the rest non-current.",
      rev: ['solve', 'fact']
    },
    {
      id: "b11a-17", o: "b11a", type: "mc", marks: 2, diff: 1,
      stem: "A grant towards the cost of a new building is recognised in profit or loss ________. Which words correctly complete this sentence?",
      options: [
        "in full in the year the grant is received",
        "over the building's useful life, as it is depreciated",
        "in full in the year the building is completed",
        "in other comprehensive income over the building's life"
      ],
      answer: 1,
      wrong: { 0: "The grant pays for an asset used over many years, so it is matched with the depreciation, not taken at once.", 2: "Completion does not change the matching: the cost is used up over the building's life.", 3: "Grants are recognised in profit or loss, not other comprehensive income." },
      why: "IAS 20 matches a grant with the costs it compensates; for a depreciable asset that cost is the depreciation charged over its useful life.",
      rev: ['solve', 'fact']
    },
    // Added 2026-11-24: a calculation case in the specimen's style
    {
      id: "b11a-18", o: "b11a", type: "num", marks: 2, diff: 2,
      stem: "On 1 April 20X6 Otterburn Co bought a machine for $2,400,000 with a useful life of 8 years and no residual value, and on the same day received a government grant of $600,000 towards it. Otterburn accounts for grants towards assets as deferred income, released over the asset's life. Its year ends on 31 December. What deferred income is shown under non-current liabilities at 31 December 20X6? Give your answer to the nearest $.",
      answer: { value: 468750, dp: 0, unit: "$" },
      steps: [
        "Release per year = $600,000 / 8 = $75,000; for 20X6 (9 months) = $56,250.",
        "Deferred income at 31 December 20X6 = $600,000 - $56,250 = $543,750.",
        "The release in 20X7, $75,000, is current; non-current = $543,750 - $75,000 = $468,750."
      ],
      why: "IAS 20 lets a grant towards an asset be shown as deferred income released to profit or loss as the asset is depreciated; the part to be released within a year is a current liability.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b11-01", area: "b", o: ["b11a"],
      scenario: "Umberleigh Co prepares financial statements to 31 March 20X6 and shows all grants towards assets as deferred income. (1) On 1 October 20X5 it bought machinery for $1,200,000, with a ten-year life and no residual value, and received a government grant of 20% of the cost. (2) On 1 January 20X6 it received a grant of $50,000 to cover the wages of apprentices for the year to 31 December 20X6; the wages are incurred evenly. (3) On 1 April 20X3 it had received a grant of $90,000 towards a vehicle fleet with a six-year life. On 1 April 20X5 it broke the conditions of that grant and repaid it in full on that day.",
      items: [
        {
          id: "mtq-b11-01-1", type: "num", marks: 2, diff: 2,
          stem: "How much of the machinery grant is recognised in profit or loss for the year ended 31 March 20X6? Give your answer to the nearest $.",
          answer: { value: 12000, dp: 0, unit: "$" },
          steps: [
            "Grant = 20% x $1,200,000 = $240,000.",
            "Annual release = $240,000 / 10 = $24,000.",
            "Six months held (1 October to 31 March): $24,000 x 6/12 = $12,000."
          ],
          why: "An asset grant shown as deferred income is released over the asset's life, time-apportioned from the date the asset is bought.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b11-01-2", type: "mc", marks: 2, diff: 2,
          stem: "How is the deferred income for the machinery grant shown in the statement of financial position at 31 March 20X6?",
          options: [
            "Non-current $204,000; current $24,000",
            "Non-current $228,000; current $24,000",
            "Non-current $216,000; current $12,000",
            "Non-current $228,000; current nil"
          ],
          answer: 0,
          wrong: { 1: "This shows the whole $228,000 balance as non-current and next year's $24,000 again as current, counting it twice.", 2: "Next year's release is a full year, $24,000, not the six months released this year.", 3: "The balance must be split: next year's release is a current liability." },
          why: "Balance = $240,000 - $12,000 = $228,000. The release for the next 12 months, $24,000, is current; $204,000 is non-current.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b11-01-3", type: "num", marks: 2, diff: 1,
          stem: "How much of the apprentice wages grant is recognised in profit or loss for the year ended 31 March 20X6? Give your answer to the nearest $.",
          answer: { value: 12500, dp: 0, unit: "$" },
          steps: [
            "The grant covers wages for 12 months from 1 January 20X6, incurred evenly.",
            "Three months (January to March) fall in the year: $50,000 x 3/12 = $12,500."
          ],
          why: "A grant related to income is matched with the costs it pays for; the $37,500 for wages not yet incurred stays as deferred income.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b11-01-4", type: "num", marks: 2, diff: 3,
          stem: "What expense is recognised in profit or loss for the year ended 31 March 20X6 because the vehicle fleet grant was repaid? Give your answer to the nearest $.",
          answer: { value: 30000, dp: 0, unit: "$" },
          steps: [
            "Annual release = $90,000 / 6 = $15,000; two years (20X4 and 20X5) released by 1 April 20X5 = $30,000.",
            "Deferred income left = $90,000 - $30,000 = $60,000, cancelled against the repayment.",
            "Expense = $90,000 - $60,000 = $30,000."
          ],
          why: "Repaying an asset grant shown as deferred income uses up the unreleased balance first; the excess, the income already released, is expensed at once.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b11-01-5", type: "match", marks: 2, diff: 3,
          stem: "Suppose Umberleigh had instead deducted the machinery grant from the machinery's cost. Are the following statements correct?",
          rows: [
            "The machinery's carrying amount at 31 March 20X6 would be $912,000.",
            "Profit for the year would be higher than under the deferred income method.",
            "No deferred income for the machinery grant would appear in the statement of financial position.",
            "The depreciation charge on the machinery for the year would be $60,000."
          ],
          cols: ["Yes", "No"],
          answer: [0, 1, 0, 1],
          why: "Net cost $960,000 less six months' depreciation of $48,000 gives $912,000. Profit is the same under both methods, and no deferred income arises; $60,000 is the depreciation on the gross cost.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
