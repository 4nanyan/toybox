// ACCA FR part B8: Taxation (IAS 12, current and deferred tax). Original content (see acca/tools/FORMAT.md).
(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).b8 = {
  lessons: {
    b8a: {
      cap: "Current tax",
      tldr: "The tax charge is this year's estimate plus last year's under-provision (or less its over-provision); the liability is this year's estimate.",
      icon: "coins",
      points: [
        { h: "An estimate", t: "At the year end the tax on the year's taxable profit is not yet agreed, so the company **estimates** it: Dr income tax expense, Cr current tax liability." },
        { h: "Settling last year", t: "When last year's tax is agreed and paid, the amount often differs from the liability. The difference is left on the tax account in the trial balance." },
        { h: "Under-provision", t: "More was paid than provided: a **debit** balance. It is **added** to this year's tax charge." },
        { h: "Over-provision", t: "Less was paid than provided: a **credit** balance. It is **deducted** from this year's tax charge." },
        { h: "A change in estimate", t: "An under- or over-provision is a change in an accounting estimate, so it goes through **this year's** profit or loss, not back to last year." },
        { h: "The liability", t: "The current tax liability at the year end is **this year's estimate** (less any instalments already paid for this year)." },
        { h: "Where it goes", t: "Tax on items in profit or loss goes in profit or loss; tax on items in other comprehensive income goes in **OCI**." }
      ],
      visual: {
        kind: "flow", title: "The tax charge",
        steps: [
          { h: "This year's estimate", t: "Tax on taxable profit for the year" },
          { h: "Last year's difference", t: "Plus under-provision, or less over-provision" },
          { h: "Deferred tax", t: "Plus or minus the movement (part B8c)" },
          { h: "Income tax expense", t: "Shown in the income taxes category, after financing" }
        ]
      },
      terms: [
        { t: "Current tax", d: "The income tax payable or recoverable on the taxable profit or loss for a period." },
        { t: "Taxable profit", d: "The profit for a period on which income tax is payable, worked out under the tax authority's rules." },
        { t: "Under-provision", d: "The amount by which tax agreed for an earlier year exceeds the liability that was provided for it." },
        { t: "Over-provision", d: "The amount by which the liability provided for an earlier year exceeds the tax finally agreed for it." }
      ],
      example: {
        scenario: "At 31 December 20X4 Hartop Co provided $60,000 for its 20X4 tax. In 20X5 it agreed and paid $64,500 for 20X4. Its estimate of tax on 20X5 profit is $98,000.",
        steps: [
          "Paid $64,500 against a liability of $60,000: a debit balance of $4,500 is left, an under-provision.",
          "Tax charge for 20X5 = $98,000 + $4,500 = $102,500.",
          "Current tax liability at 31 December 20X5 = this year's estimate = $98,000."
        ],
        answer: "Profit or loss: income tax expense $102,500. Statement of financial position: current tax liability $98,000."
      },
      traps: [
        { wrong: "An under-provision is added to the liability.", right: "Last year's tax is already paid; the under-provision only changes this year's charge." },
        { wrong: "An under-provision restates last year.", right: "It is a change in estimate, so it goes in this year's profit or loss." },
        { wrong: "A debit balance on the tax account is an over-provision.", right: "A debit means more was paid than provided: an under-provision." }
      ],
      check: {
        q: "Last year's tax was under-provided by $5,000. How does this affect this year's statements?",
        options: ["It increases this year's tax charge", "It increases the year-end tax liability", "It is adjusted in last year's figures"],
        answer: 0,
        why: "An under-provision is a change in estimate: it is added to this year's tax charge. Last year's tax has been paid, so the liability is unaffected."
      }
    },
    b8b: {
      cap: "Temporary differences",
      tldr: "Where an asset or liability's carrying amount differs from its tax base, the difference reverses later and gives rise to deferred tax.",
      icon: "arrows",
      points: [
        { h: "Two profits", t: "**Accounting profit** follows IFRS; **taxable profit** follows tax law. They differ, so tax paid is not simply the tax rate times accounting profit." },
        { h: "Permanent differences", t: "Items never taxable or never deductible, such as fines or entertaining. They **never reverse** and give **no deferred tax**." },
        { h: "Temporary differences", t: "The difference between an item's **carrying amount** and its **tax base**. It reverses in later years, when the item is recovered or settled." },
        { h: "Tax base", t: "Asset: the amount deductible for tax against the benefits it will bring. Liability: its carrying amount less any amount deductible for tax later." },
        { h: "Taxable differences", t: "An asset's carrying amount **above** its tax base, as with **accelerated capital allowances** or an untaxed revaluation. More tax later: a **deferred tax liability**." },
        { h: "Deductible differences", t: "A liability deductible only when paid, such as a **warranty provision**, or an asset's carrying amount below its tax base. Less tax later: a **deferred tax asset**." }
      ],
      visual: {
        kind: "compare", title: "Which kind of difference?",
        cols: ["Item", "Difference", "Deferred tax"],
        rows: [
          { h: "Tax allowances faster than depreciation", cells: ["Asset above tax base", "Taxable", "Liability"] },
          { h: "Revaluation not taxed until sale", cells: ["Asset above tax base", "Taxable", "Liability"] },
          { h: "Provision deductible when paid", cells: ["Liability, tax base nil", "Deductible", "Asset"] },
          { h: "Fine never deductible", cells: ["Permanent", "None", "None"] }
        ]
      },
      terms: [
        { t: "Accounting profit", d: "Profit or loss for a period before deducting tax expense, as reported under IFRS." },
        { t: "Tax base", d: "The amount attributed to an asset or liability for tax purposes." },
        { t: "Temporary difference", d: "The difference between the carrying amount of an asset or liability and its tax base." },
        { t: "Taxable temporary difference", d: "A temporary difference that will increase taxable profit when the asset is recovered or the liability settled." },
        { t: "Deductible temporary difference", d: "A temporary difference that will reduce taxable profit when the asset is recovered or the liability settled." },
        { t: "Capital allowances", d: "Tax depreciation: the deductions tax law gives for the cost of non-current assets." }
      ],
      example: {
        scenario: "Bramley Co bought a machine for $80,000. After two years its carrying amount is $60,000 (depreciation $10,000 a year), while tax allowances of $44,000 have been claimed.",
        steps: [
          "Tax base = cost less allowances claimed = $80,000 - $44,000 = $36,000.",
          "Temporary difference = carrying amount $60,000 - tax base $36,000 = $24,000.",
          "The asset's carrying amount is above its tax base, so the difference is taxable.",
          "Future depreciation will exceed future allowances, so taxable profit will be higher than accounting profit later."
        ],
        answer: "A taxable temporary difference of $24,000, giving a deferred tax liability."
      },
      traps: [
        { wrong: "Every difference between the two profits gives deferred tax.", right: "Permanent differences never reverse and give none." },
        { wrong: "Accelerated allowances give a deferred tax asset.", right: "Tax is saved now and paid later: a liability." },
        { wrong: "A provision deductible when paid has a tax base equal to its carrying amount.", right: "Its tax base is nil, so the difference is deductible." }
      ],
      check: {
        q: "A machine's carrying amount is $50,000 and its tax base $30,000. What is the difference?",
        options: ["A taxable temporary difference of $20,000", "A deductible temporary difference of $20,000", "A permanent difference of $20,000"],
        answer: 0,
        why: "An asset whose carrying amount exceeds its tax base will lead to more taxable profit later: a taxable temporary difference."
      }
    },
    b8c: {
      cap: "Deferred tax",
      tldr: "Deferred tax is temporary differences times the tax rate; the movement goes to profit or loss, or to OCI where the item went there.",
      icon: "layers",
      points: [
        { h: "Measure the balance", t: "Deferred tax = temporary difference x the tax rate **expected to apply** when it reverses, **enacted or substantively enacted** by the reporting date." },
        { h: "No discounting", t: "Deferred tax balances are **never discounted**." },
        { h: "Record the movement", t: "The **change** in the balance in the year is the deferred tax charge or credit: closing balance less opening balance." },
        { h: "Where it goes", t: "Normally to **profit or loss**, as part of the income tax expense. Deferred tax on a **revaluation** gain goes to **OCI**, reducing the revaluation surplus." },
        { h: "Deferred tax assets", t: "Recognised for deductible differences and unused tax losses only when **future taxable profits** are probable to use them." },
        { h: "Presentation", t: "Deferred tax is shown as a **non-current** item. An asset and a liability are offset only with a legal right to set off and the same tax authority." },
        { h: "The full tax charge", t: "Current year estimate + under-provision (or - over-provision) + increase (or - decrease) in deferred tax in profit or loss." }
      ],
      visual: {
        kind: "flow", title: "Working deferred tax",
        steps: [
          { h: "Temporary difference", t: "Carrying amount less tax base" },
          { h: "Closing balance", t: "Difference x enacted rate" },
          { h: "Movement", t: "Closing less opening balance" },
          { h: "Split it", t: "Revaluation part to OCI" },
          { h: "Rest", t: "To profit or loss in the tax expense" }
        ]
      },
      terms: [
        { t: "Deferred tax liability", d: "Income tax payable in future periods on taxable temporary differences." },
        { t: "Deferred tax asset", d: "Income tax recoverable in future periods on deductible temporary differences, unused tax losses or unused tax credits." },
        { t: "Substantively enacted", d: "A tax rate or law that is certain to apply because the remaining steps to enact it will not change it." }
      ],
      example: {
        scenario: "At 31 December 20X6 Esk Co's taxable temporary differences are $240,000, of which $60,000 arose this year on revaluing land (gain in OCI). The deferred tax liability at 1 January 20X6 was $30,000. The tax rate is 20%.",
        steps: [
          "Closing liability = $240,000 x 20% = $48,000.",
          "Increase in the year = $48,000 - $30,000 = $18,000.",
          "Deferred tax on the revaluation = $60,000 x 20% = $12,000: Dr OCI (revaluation surplus).",
          "Rest of the increase = $18,000 - $12,000 = $6,000: Dr income tax expense in profit or loss.",
          "Cr deferred tax liability $18,000."
        ],
        answer: "Deferred tax liability $48,000; charge to profit or loss $6,000; charge to OCI $12,000."
      },
      traps: [
        { wrong: "The closing balance is the charge.", right: "Only the movement in the year is charged." },
        { wrong: "Deferred tax on a revaluation goes to profit or loss.", right: "It follows the gain into OCI." },
        { wrong: "Use the rate expected in future, even if not yet enacted.", right: "Only rates enacted or substantively enacted by the reporting date." },
        { wrong: "Long-term deferred tax is discounted.", right: "IAS 12 forbids discounting deferred tax." }
      ],
      check: {
        q: "A deferred tax liability rises from $30,000 to $36,000, none of it on revaluations. What is charged to profit or loss?",
        options: ["$36,000", "$6,000", "$66,000"],
        answer: 1,
        why: "The charge is the movement in the liability: $36,000 - $30,000 = $6,000."
      }
    }
  },
  questions: [
    {
      id: "b8a-01", o: "b8a", type: "num", marks: 2, diff: 1,
      stem: "At 31 December 20X4 Calloway Co provided $85,000 for tax on its 20X4 profit. In 20X5 the tax for 20X4 was agreed and paid at $91,000. Calloway estimates the tax on its 20X5 profit at $120,000. What is the income tax expense for 20X5? Give your answer to the nearest $.",
      answer: { value: 126000, dp: 0, unit: "$" },
      steps: [
        "Under-provision for 20X4 = $91,000 - $85,000 = $6,000.",
        "Income tax expense for 20X5 = $120,000 + $6,000 = $126,000."
      ],
      why: "The under-provision for the earlier year is a change in estimate, added to the current year's estimate in profit or loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8a-02", o: "b8a", type: "mc", marks: 2, diff: 2,
      stem: "Branksome Co provided $150,000 for its 20X6 tax, but settled it at $138,000 in 20X7. Its estimate of the tax on its 20X7 profit is $210,000. What is the current tax liability at 31 December 20X7?",
      options: ["$198,000", "$222,000", "$210,000", "$348,000"],
      answer: 2,
      wrong: { 0: "This deducts the over-provision from the liability; it reduces the tax charge, not the amount owed for 20X7.", 1: "This adds the $12,000 over-provision instead of leaving it out of the liability.", 3: "This adds last year's settled amount, which has already been paid." },
      why: "The 20X6 tax has been settled, so the only liability is the estimate for 20X7: $210,000. The $12,000 over-provision reduces the 20X7 tax charge.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8a-03", o: "b8a", type: "mc", marks: 2, diff: 2,
      stem: "Colwyn Co's trial balance at 31 March 20X8 shows a credit balance of $5,000 on the income tax account, left after last year's tax was settled. The estimate of tax for the year to 31 March 20X8 is $64,000. What is the income tax expense for the year?",
      options: ["$69,000", "$59,000", "$64,000", "$5,000"],
      answer: 1,
      wrong: { 0: "This adds the credit balance; a credit is an over-provision, which reduces the charge.", 2: "This ignores last year's over-provision.", 3: "This is the over-provision only." },
      why: "A credit balance means last year's provision exceeded the tax paid: an over-provision. Expense = $64,000 - $5,000 = $59,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8a-04", o: "b8a", type: "match", marks: 2, diff: 2,
      stem: "How does each item affect the company's tax charges for the year?",
      rows: [
        "Estimated tax on this year's taxable profit",
        "An under-provision for last year",
        "An over-provision for last year",
        "Tax on a revaluation gain recognised in other comprehensive income"
      ],
      cols: ["Increases the tax charge in profit or loss", "Reduces the tax charge in profit or loss", "Charged in other comprehensive income"],
      answer: [0, 0, 1, 2],
      why: "The year's estimate and an under-provision increase the tax expense; an over-provision reduces it. Tax follows the item it relates to, so tax on an OCI gain goes to OCI.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8a-05", o: "b8a", type: "mc", marks: 2, diff: 1,
      stem: "After last year's tax was paid, Dovey Co's income tax account shows a debit balance of $8,000. What does this mean?",
      options: [
        "Last year's tax was under-provided by $8,000",
        "Last year's tax was over-provided by $8,000",
        "Dovey owes $8,000 more tax for last year",
        "Dovey has paid $8,000 of this year's tax in advance"
      ],
      answer: 0,
      wrong: { 1: "An over-provision leaves a credit balance: less was paid than provided.", 2: "The tax has been settled; the balance is not an amount still owed.", 3: "The balance relates to last year's tax, not this year's." },
      why: "Paying more than the liability provided leaves a debit balance: an under-provision, which is added to this year's tax charge.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8a-06", o: "b8a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: An under-provision for the previous year is shown as a prior-period adjustment to opening retained earnings. 2: The current tax liability at the year end is normally the estimate of tax for the current year. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: an under-provision is a change in estimate, taken to this year's profit or loss.", 2: "Statement 1 is false: earlier years are not restated for a change in estimate.", 3: "Statement 2 is true: last year's tax has been settled." },
      why: "An under- or over-provision is a change in an accounting estimate, recognised in the current year. The liability is the tax owed for the current year.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8a-07", o: "b8a", type: "num", marks: 2, diff: 2,
      stem: "Elstow Co's current tax liability was $70,000 at 1 January 20X5 and $82,000 at 31 December 20X5. The current tax charged in profit or loss for 20X5, including last year's under-provision, was $95,000. How much income tax did Elstow pay in 20X5? Give your answer to the nearest $.",
      answer: { value: 83000, dp: 0, unit: "$" },
      steps: [
        "Tax paid = opening liability + charge - closing liability.",
        "Tax paid = $70,000 + $95,000 - $82,000 = $83,000."
      ],
      why: "The tax account starts with the opening liability, adds the charge for the year (under-provision included) and is left with the closing liability; the rest was paid.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8a-08", o: "b8a", type: "mc", marks: 2, diff: 1,
      stem: "An under-provision for tax arises when the tax ________ for a year is more than the liability provided for it. Which words correctly complete this sentence?",
      options: ["estimated", "finally agreed", "deferred", "charged in OCI"],
      answer: 1,
      wrong: { 0: "The estimate is the liability provided; the difference is with the amount later agreed.", 2: "Deferred tax is a separate balance and does not create an under-provision.", 3: "Tax in OCI is about where tax is shown, not about settling an estimate." },
      why: "The liability is an estimate; when the tax authority agrees a higher figure, the excess is an under-provision.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8a-09", o: "b8a", type: "mc", marks: 2, diff: 1,
      stem: "Why do under- and over-provisions for tax arise?",
      options: [
        "Because deferred tax is not discounted",
        "Because tax rates change every year",
        "Because tax is paid in instalments",
        "Because the tax liability at the year end is an estimate settled later"
      ],
      answer: 3,
      wrong: { 0: "Discounting relates to deferred tax and does not create differences on current tax.", 1: "A rate change may cause a difference, but the reason is that the year-end figure is an estimate.", 2: "Instalments reduce the liability; they do not cause it to be wrong." },
      why: "The tax for a year is agreed with the tax authority after the year end, so the amount provided is an estimate that usually differs from the final figure.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8a-10", o: "b8a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about current tax are correct?",
      options: [
        "An over-provision for the previous year reduces this year's tax charge",
        "Current tax for the year is recognised as a liability to the extent it is unpaid",
        "An under-provision is added to the current tax liability at the year end",
        "Current tax is always shown in other comprehensive income",
        "The current tax charge equals accounting profit times the tax rate"
      ],
      answer: [0, 1],
      wrong: { 2: "Last year's tax is settled; the under-provision changes the charge, not the liability.", 3: "Current tax is in profit or loss unless it relates to an item in OCI or equity.", 4: "Taxable profit differs from accounting profit, so the charge is not simply profit times the rate." },
      why: "An over-provision is a credit to this year's tax charge, and unpaid tax for the current year is a liability under IAS 12.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8a-11", o: "b8a", type: "mc", marks: 2, diff: 2,
      stem: "Farne Co estimates its tax for the year at $180,000. During the year it paid $120,000 of this year's tax in instalments, charging them to the tax account. What is the current tax liability at the year end?",
      options: ["$180,000", "$300,000", "$120,000", "$60,000"],
      answer: 3,
      wrong: { 0: "This ignores the $120,000 already paid for this year.", 1: "This adds the instalments to the estimate instead of deducting them.", 2: "This is the amount paid, not the amount still owed." },
      why: "The liability is the tax for the year still unpaid: $180,000 - $120,000 = $60,000. The tax charge is the full $180,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8a-12", o: "b8a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about current tax is FALSE?",
      options: [
        "A debit balance left on the tax account after settlement is an under-provision",
        "Income tax expense is shown in its own income taxes category",
        "Tax on a gain in other comprehensive income is shown in OCI",
        "An over-provision is added to this year's tax charge"
      ],
      answer: 3,
      wrong: { 0: "True: more was paid than was provided.", 1: "True: IFRS 18 places income tax expense in the income taxes category, after the financing category.", 2: "True: tax follows the item it relates to." },
      why: "An over-provision means too much was charged last year, so it is deducted from, not added to, this year's tax charge.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8a-13", o: "b8a", type: "mc", marks: 2, diff: 1,
      stem: "Where is a company's current tax liability for the year shown?",
      options: [
        "In current liabilities",
        "In non-current liabilities",
        "In equity",
        "Deducted from property, plant and equipment"
      ],
      answer: 0,
      wrong: { 1: "Current tax is normally paid within a year, so it is current.", 2: "Tax owed is a liability, not part of equity.", 3: "Tax is not netted against assets." },
      why: "Tax on the year's profit is normally payable within twelve months, so the liability is shown in current liabilities.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8a-14", o: "b8a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about current tax true or false?",
      rows: [
        "An under-provision increases this year's income tax expense.",
        "An over-provision is credited to the tax account and reduces this year's charge.",
        "Last year's figures are restated for an under-provision.",
        "The year-end liability includes last year's under-provision."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Under- and over-provisions adjust the current year's charge as changes in estimate. Earlier years are not restated, and last year's tax, already paid, is not in the liability.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8a-15", o: "b8a", type: "mc", marks: 2, diff: 2,
      stem: "Ruth Okafor is preparing the statements of Galton Co. After last year's tax was settled, the tax account shows a debit balance of $3,000. The estimate of tax for this year is $47,000. What are the income tax expense and the current tax liability?",
      options: [
        "Expense $44,000; liability $47,000",
        "Expense $50,000; liability $50,000",
        "Expense $47,000; liability $50,000",
        "Expense $50,000; liability $47,000"
      ],
      answer: 3,
      wrong: { 0: "This deducts the debit balance; a debit is an under-provision, added to the charge.", 1: "The under-provision changes the charge only; the liability is this year's estimate.", 2: "This puts the under-provision in the liability instead of the charge." },
      why: "The $3,000 debit is an under-provision: expense = $47,000 + $3,000 = $50,000. Liability = this year's estimate, $47,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8b-01", o: "b8b", type: "mc", marks: 2, diff: 1,
      stem: "How does IAS 12 define a temporary difference?",
      options: [
        "The difference between accounting profit and taxable profit for a year",
        "The difference between the tax charged and the tax paid in a year",
        "The difference between an asset's or liability's carrying amount and its tax base",
        "The difference between this year's tax estimate and last year's"
      ],
      answer: 2,
      wrong: { 0: "Profit differences include permanent differences; IAS 12 measures temporary differences on the balance sheet.", 1: "Charged less paid gives the change in the current tax liability.", 3: "That would be a year-on-year change in the current tax charge." },
      why: "IAS 12 works from the statement of financial position: a temporary difference is the gap between an item's carrying amount and its tax base.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8b-02", o: "b8b", type: "mc", marks: 2, diff: 2,
      stem: "What is the tax base of an asset?",
      options: [
        "The asset's carrying amount in the financial statements",
        "The amount that will be deductible for tax against the benefits the asset brings",
        "The asset's fair value at the reporting date",
        "The tax payable when the asset is sold"
      ],
      answer: 1,
      wrong: { 0: "The carrying amount is the accounting figure compared with the tax base.", 2: "Fair value is not a tax measure.", 3: "Tax payable on a sale depends on the tax base but is not the tax base." },
      why: "An asset's tax base is the amount deductible for tax against the taxable benefits it brings when recovered, such as cost less tax allowances already claimed.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8b-03", o: "b8b", type: "num", marks: 2, diff: 2,
      stem: "Danby Co bought a machine for $100,000 two years ago. Its carrying amount is now $70,000. Tax allowances of $64,000 have been claimed on it. What is the temporary difference on the machine? Give your answer to the nearest $.",
      answer: { value: 34000, dp: 0, unit: "$" },
      steps: [
        "Tax base = $100,000 - $64,000 = $36,000.",
        "Temporary difference = $70,000 - $36,000 = $34,000 (taxable)."
      ],
      why: "The tax base of the machine is its cost less the allowances already claimed; the temporary difference is the carrying amount less that tax base.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8b-04", o: "b8b", type: "match", marks: 2, diff: 2,
      stem: "What kind of difference does each item create?",
      rows: [
        "Tax allowances on machinery claimed faster than depreciation",
        "A warranty provision that is deductible for tax only when claims are paid",
        "A fine that is never deductible for tax",
        "A revaluation of land, taxed only when the land is sold"
      ],
      cols: ["Taxable temporary", "Deductible temporary", "Permanent"],
      answer: [0, 1, 2, 0],
      why: "Accelerated allowances and an untaxed revaluation put the asset above its tax base: taxable. The provision has a nil tax base: deductible. A fine never reverses: permanent.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8b-05", o: "b8b", type: "mc", marks: 2, diff: 1,
      stem: "A taxable temporary difference gives rise to ________. Which words correctly complete this sentence?",
      options: ["a deferred tax liability", "a deferred tax asset", "a current tax liability", "no deferred tax"],
      answer: 0,
      wrong: { 1: "A deferred tax asset comes from a deductible temporary difference.", 2: "Current tax is the tax on this year's taxable profit.", 3: "Temporary differences reverse, so deferred tax is recognised on them." },
      why: "A taxable temporary difference means more tax will be payable when it reverses, so a deferred tax liability is recognised now.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8b-06", o: "b8b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following give rise to deductible temporary differences?",
      options: [
        "A provision for restructuring costs, deductible for tax only when paid",
        "Accrued interest receivable, taxed only when received",
        "Accelerated tax allowances on plant",
        "An accrued expense for wages, deductible for tax only when paid",
        "Entertaining costs that are never deductible"
      ],
      answer: [0, 3],
      wrong: { 1: "The receivable has a nil tax base and a positive carrying amount: a taxable difference.", 2: "Accelerated allowances make the asset's carrying amount exceed its tax base: taxable.", 4: "Costs that are never deductible are a permanent difference." },
      why: "A liability deductible only when paid has a nil tax base, so its carrying amount gives a deductible temporary difference that reduces tax later.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8b-07", o: "b8b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Permanent differences between accounting profit and taxable profit give rise to deferred tax. 2: Temporary differences reverse in later periods. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: permanent differences never reverse, so no deferred tax arises.", 2: "Statement 1 is false: only temporary differences give deferred tax.", 3: "Statement 2 is true: reversal is what makes a difference temporary." },
      why: "Deferred tax is recognised because temporary differences reverse and change future tax. Permanent differences never reverse.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8b-08", o: "b8b", type: "mc", marks: 2, diff: 2,
      stem: "Hollin Co has interest receivable of $5,000 at its year end. The interest will be taxed only when the cash is received. What is the temporary difference?",
      options: [
        "A deductible temporary difference of $5,000",
        "No temporary difference, as the interest is taxable",
        "A permanent difference of $5,000",
        "A taxable temporary difference of $5,000"
      ],
      answer: 3,
      wrong: { 0: "The receivable will be taxed later, increasing future tax: the difference is taxable.", 1: "The interest is taxable later, but the timing creates a temporary difference now.", 2: "The difference reverses when the cash is received, so it is not permanent." },
      why: "The receivable's tax base is nil and its carrying amount $5,000: a taxable temporary difference, as the interest will be taxed when received.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8b-09", o: "b8b", type: "mc", marks: 2, diff: 2,
      stem: "Iffley Co has a warranty provision of $40,000. Warranty costs are deductible for tax only when paid. What is the tax base of the provision?",
      options: ["$40,000", "$0", "$40,000 less the tax rate", "The amount paid in the year"],
      answer: 1,
      wrong: { 0: "The whole provision will be deductible later, so it is deducted in finding the tax base.", 2: "The tax rate is applied to the difference, not to find the tax base.", 3: "Payments in the year have already been deducted; the tax base is of the year-end liability." },
      why: "A liability's tax base is its carrying amount less amounts deductible in future: $40,000 - $40,000 = $0, giving a deductible temporary difference of $40,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8b-10", o: "b8b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best explains why a company's tax charge is not simply its accounting profit times the tax rate?",
      options: [
        "Tax law treats some items differently from IFRS, permanently or for a time",
        "Taxable profit is always lower than accounting profit",
        "Deferred tax is not part of the tax charge",
        "Tax rates differ between companies of different sizes"
      ],
      answer: 0,
      wrong: { 1: "Taxable profit can be higher or lower than accounting profit.", 2: "Deferred tax is part of the income tax expense.", 3: "A company's own rate would still be applied to its profit; the gap comes from what is taxed and when." },
      why: "Some items are never taxable or deductible (permanent differences) and others are taxed in different periods (temporary differences), so taxable profit differs from accounting profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8b-11", o: "b8b", type: "mc", marks: 2, diff: 1,
      stem: "Deferred tax is recognised on ________ differences. Which word correctly completes this sentence?",
      options: ["permanent", "temporary", "all", "material"],
      answer: 1,
      wrong: { 0: "Permanent differences never reverse, so they give no deferred tax.", 2: "Permanent differences are left out.", 3: "Materiality affects any figure; IAS 12 recognises deferred tax on temporary differences." },
      why: "IAS 12 recognises deferred tax on temporary differences between carrying amounts and tax bases, because they reverse and change future tax.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8b-12", o: "b8b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT create a temporary difference?",
      options: [
        "Tax allowances on equipment claimed faster than depreciation",
        "A provision deductible for tax only when paid",
        "Client entertaining that is never deductible for tax",
        "An upward revaluation of a building with no change to its tax base"
      ],
      answer: 2,
      wrong: { 0: "Accelerated allowances make the carrying amount exceed the tax base.", 1: "The provision's tax base is nil, so a deductible temporary difference arises.", 3: "The revaluation raises the carrying amount above the tax base." },
      why: "An expense that is never deductible is a permanent difference: it changes this year's taxable profit but never reverses.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8b-13", o: "b8b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about temporary differences true or false?",
      rows: [
        "An asset carried above its tax base gives a taxable temporary difference.",
        "Accelerated capital allowances give a deferred tax asset.",
        "A liability deductible only when paid gives a deductible temporary difference.",
        "A permanent difference reverses over the asset's life."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Assets above their tax base and accelerated allowances give taxable differences and liabilities. Liabilities deductible when paid give deductible differences. Permanent differences never reverse.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8b-14", o: "b8b", type: "mc", marks: 2, diff: 2,
      stem: "Juno Laine asks why accelerated tax allowances on Kelso Co's new plant create a deferred tax liability. Which is the best explanation?",
      options: [
        "The plant will be sold for more than its cost",
        "Depreciation is not allowed for tax",
        "Tax is lower now and higher later, when depreciation exceeds the allowances left",
        "The allowances must be repaid to the tax authority"
      ],
      answer: 2,
      wrong: { 0: "The expected selling price is not what creates the difference.", 1: "Although depreciation is replaced by allowances, the point is the timing of the deductions.", 3: "Allowances are not repaid; they are used up sooner." },
      why: "Large early allowances reduce taxable profit now; later the allowances left are smaller than depreciation, so taxable profit is higher. The tax deferred is a liability.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8b-15", o: "b8b", type: "mc", marks: 2, diff: 2,
      stem: "Lydd Co revalues a building upwards by $200,000. The tax base of the building does not change, and tax will be due only on sale. What does the revaluation create?",
      options: [
        "A taxable temporary difference of $200,000",
        "A deductible temporary difference of $200,000",
        "A permanent difference of $200,000",
        "No difference, as nothing is taxed until sale"
      ],
      answer: 0,
      wrong: { 1: "The carrying amount rises above the tax base, so more tax is due later: taxable.", 2: "The gain will be taxed on sale, so it reverses and is not permanent.", 3: "IAS 12 recognises the difference now, even though tax is paid only on sale." },
      why: "The revaluation raises the carrying amount above an unchanged tax base, creating a taxable temporary difference of $200,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8c-01", o: "b8c", type: "num", marks: 2, diff: 1,
      stem: "At 31 December 20X5 Morven Co's property, plant and equipment has a carrying amount of $500,000 and a tax base of $340,000. The tax rate is 25%. What is the deferred tax liability? Give your answer to the nearest $.",
      answer: { value: 40000, dp: 0, unit: "$" },
      steps: [
        "Taxable temporary difference = $500,000 - $340,000 = $160,000.",
        "Deferred tax liability = $160,000 x 25% = $40,000."
      ],
      why: "Deferred tax is the temporary difference times the tax rate expected to apply when it reverses.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8c-02", o: "b8c", type: "mc", marks: 2, diff: 2,
      stem: "Nairn Co's deferred tax liability was $32,000 at 1 January 20X6. At 31 December 20X6 its taxable temporary differences are $180,000 and the tax rate is 20%. No deferred tax relates to items outside profit or loss. What is the deferred tax charge in profit or loss for 20X6?",
      options: ["$36,000", "$4,000", "$32,000", "$68,000"],
      answer: 1,
      wrong: { 0: "This is the closing liability, not the movement in the year.", 2: "This is the opening liability.", 3: "This adds the opening and closing balances." },
      why: "Closing liability = $180,000 x 20% = $36,000. Charge = $36,000 - $32,000 = $4,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8c-03", o: "b8c", type: "mc", marks: 2, diff: 3,
      stem: "Orkney Co's deferred tax liability was $50,000 at the start of the year. At the year end its taxable temporary differences are $400,000, including $120,000 from revaluing land in the year (gain in other comprehensive income). The tax rate is 25%. What is the deferred tax charge in profit or loss?",
      options: ["$50,000", "$30,000", "$100,000", "$20,000"],
      answer: 3,
      wrong: { 0: "This charges the whole increase to profit or loss, including the part on the revaluation.", 1: "This is the deferred tax on the revaluation, which goes to OCI.", 2: "This is the closing liability, not the movement." },
      why: "Closing liability = $400,000 x 25% = $100,000; increase $50,000. Revaluation part = $120,000 x 25% = $30,000 to OCI. Profit or loss = $20,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8c-04", o: "b8c", type: "num", marks: 2, diff: 2,
      stem: "Pentland Co estimates its tax for the year at $90,000. Last year's tax was under-provided by $4,000. Its deferred tax liability rose by $6,000 in the year, none of it relating to items outside profit or loss. What is the income tax expense in profit or loss? Give your answer to the nearest $.",
      answer: { value: 100000, dp: 0, unit: "$" },
      steps: [
        "Current tax = $90,000 + under-provision $4,000 = $94,000.",
        "Deferred tax = increase in the liability $6,000.",
        "Income tax expense = $94,000 + $6,000 = $100,000."
      ],
      why: "The tax expense is current tax (with any under- or over-provision) plus the movement in deferred tax charged to profit or loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8c-05", o: "b8c", type: "mc", marks: 2, diff: 2,
      stem: "Which tax rate is used to measure deferred tax?",
      options: [
        "The rate in force when the temporary difference arose",
        "The rate the directors expect the government to set in future",
        "The rate expected to apply on reversal, enacted or substantively enacted by the reporting date",
        "The average rate paid over the last five years"
      ],
      answer: 2,
      wrong: { 0: "Deferred tax is remeasured at the current enacted rates; the historic rate is not kept.", 1: "Expected rates not yet enacted or substantively enacted are not used.", 3: "IAS 12 uses rates for the future, not an average of the past." },
      why: "IAS 12 measures deferred tax at the rates expected to apply when the asset is recovered or the liability settled, based on rates enacted or substantively enacted by the reporting date.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8c-06", o: "b8c", type: "mc", marks: 2, diff: 1,
      stem: "Under IAS 12, deferred tax assets and liabilities are ________. Which word correctly completes this sentence?",
      options: ["discounted", "revalued to fair value", "amortised", "not discounted"],
      answer: 3,
      wrong: { 0: "IAS 12 forbids discounting deferred tax.", 1: "Deferred tax is remeasured for rate changes, but it is not revalued to fair value.", 2: "Deferred tax is not amortised; the balance follows the temporary differences." },
      why: "IAS 12 prohibits discounting deferred tax, because the timing of each reversal would be impractical to schedule reliably.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8c-07", o: "b8c", type: "match", marks: 2, diff: 2,
      stem: "Quantock Co's deferred tax liability increases because of accelerated tax allowances. Which entries record the increase?",
      rows: ["Income tax expense in profit or loss", "Deferred tax liability", "Current tax liability", "Revaluation surplus"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2, 2],
      why: "Accelerated allowances relate to items in profit or loss: Dr income tax expense, Cr deferred tax liability. Current tax and the revaluation surplus are not affected.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8c-08", o: "b8c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about deferred tax assets are correct?",
      options: [
        "They are recognised only when future taxable profits are probable to absorb them",
        "They can arise from unused tax losses carried forward",
        "They are always recognised in full for every deductible difference",
        "They are shown as current assets",
        "They may be offset against any deferred tax liability"
      ],
      answer: [0, 1],
      wrong: { 2: "Recognition depends on probable future taxable profits.", 3: "Deferred tax is shown as non-current.", 4: "Offset needs a legally enforceable right and the same tax authority." },
      why: "A deferred tax asset arises from deductible differences and unused losses or credits, and is recognised only to the extent future taxable profit is probable.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8c-09", o: "b8c", type: "mc", marks: 2, diff: 3,
      stem: "Rhossili Co's taxable temporary differences were $200,000 at both the start and the end of the year. The deferred tax liability at the start was measured at 30%. During the year a new rate of 25% was enacted, applying from next year. What is the deferred tax effect in profit or loss for the year?",
      options: ["A charge of $10,000", "A credit of $10,000", "Nothing, as the differences did not change", "A credit of $50,000"],
      answer: 1,
      wrong: { 0: "The liability falls, so the entry is a credit to the tax expense, not a charge.", 2: "The liability must be remeasured at the new enacted rate.", 3: "This is the new liability, not the movement." },
      why: "Opening liability = $200,000 x 30% = $60,000; closing = $200,000 x 25% = $50,000. The $10,000 fall is a credit in profit or loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8c-10", o: "b8c", type: "num", marks: 2, diff: 3,
      stem: "At its year end Sedbergh Co has taxable temporary differences of $150,000 on plant and deductible temporary differences of $40,000 on provisions. Future taxable profits are probable, the balances may be offset, and the tax rate is 25%. What is the net deferred tax liability? Give your answer to the nearest $.",
      answer: { value: 27500, dp: 0, unit: "$" },
      steps: [
        "Deferred tax liability = $150,000 x 25% = $37,500.",
        "Deferred tax asset = $40,000 x 25% = $10,000.",
        "Net liability = $37,500 - $10,000 = $27,500."
      ],
      why: "Taxable differences give a liability and deductible ones an asset; with a legal right of set-off against the same tax authority they are shown net.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8c-11", o: "b8c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Deferred tax on a revaluation gain recognised in other comprehensive income is also recognised in other comprehensive income. 2: A deferred tax liability due to reverse in ten years is discounted to present value. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: deferred tax is never discounted.", 2: "Statement 2 is false: IAS 12 forbids discounting.", 3: "Statement 1 is true: tax follows the item into OCI." },
      why: "Tax is recognised where the item it relates to is recognised, so deferred tax on a revaluation goes to OCI. IAS 12 does not allow deferred tax to be discounted.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8c-12", o: "b8c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about deferred tax is FALSE?",
      options: [
        "The charge for the year is the movement in the balance",
        "Deferred tax liabilities are shown as non-current",
        "The closing balance is the year's temporary differences times the tax rate",
        "The whole deferred tax balance is charged to profit or loss each year"
      ],
      answer: 3,
      wrong: { 0: "True: only the change in the balance is recognised.", 1: "True: deferred tax is never classified as current.", 2: "True: the balance is measured on the temporary differences at the year end." },
      why: "Only the movement in the deferred tax balance is recognised each year; charging the whole balance would count earlier years again.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8c-13", o: "b8c", type: "mc", marks: 2, diff: 2,
      stem: "Tolsta Co's deferred tax liability falls from $45,000 to $38,000 in the year, all relating to plant. How does this affect the income tax expense?",
      options: [
        "It increases the expense by $7,000",
        "It reduces the expense by $7,000",
        "It reduces the expense by $38,000",
        "It has no effect, as it is a balance sheet item"
      ],
      answer: 1,
      wrong: { 0: "A fall in the liability is a credit, which reduces the expense.", 2: "Only the movement of $7,000 is recognised, not the closing balance.", 3: "Movements in deferred tax are part of the income tax expense." },
      why: "The liability falls by $7,000: Dr deferred tax liability, Cr income tax expense, which reduces the tax charge.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8c-14", o: "b8c", type: "mc", marks: 2, diff: 3,
      stem: "Using Ullapool Co's figures for its plant (table) and a tax rate of 25%, what is the deferred tax charge in profit or loss for 20X7?",
      table: { caption: "Ullapool Co: plant", head: ["At 31 December", "Carrying amount $", "Tax base $"], rows: [["20X6", 800000, 560000], ["20X7", 900000, 580000]] },
      options: ["$80,000", "$25,000", "$20,000", "$5,000"],
      answer: 2,
      wrong: { 0: "This is the closing liability, not the movement.", 1: "This takes 25% of the rise in carrying amount and ignores the rise in tax base.", 3: "This takes 25% of the rise in tax base only." },
      why: "Opening liability = ($800,000 - $560,000) x 25% = $60,000. Closing = ($900,000 - $580,000) x 25% = $80,000. Charge = $20,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b8c-15", o: "b8c", type: "mc", marks: 2, diff: 1,
      stem: "Where is a deferred tax liability shown in the statement of financial position?",
      options: [
        "In non-current liabilities",
        "In current liabilities, with current tax",
        "In equity, as a reserve",
        "Deducted from the related asset"
      ],
      answer: 0,
      wrong: { 1: "Deferred tax may not be classified as current.", 2: "Deferred tax is a liability, not a reserve.", 3: "Deferred tax is shown separately, not netted against assets." },
      why: "Where assets and liabilities are split into current and non-current, deferred tax balances are never classified as current.",
      rev: ["solve", "fact"]
    },
    // Added 2026-11-24: cases in the specimen's style and TWO of 4
    {
      id: "b8a-16", o: "b8a", type: "num", marks: 2, diff: 2,
      stem: "Carnforth Co prepares its statements to 31 December. In its 20X6 statements it provided $420,000 for the income tax on that year's profit. In September 20X7 it agreed the 20X6 tax with the tax authority at $445,000 and paid that amount. The estimated income tax on the profit for 20X7 is $510,000, to be paid in 20X8. Ignore deferred tax. What is the income tax expense in Carnforth's statement of profit or loss for 20X7? Give your answer to the nearest $.",
      answer: { value: 535000, dp: 0, unit: "$" },
      steps: [
        "Under-provision for 20X6 = $445,000 - $420,000 = $25,000.",
        "Tax expense for 20X7 = current estimate $510,000 + under-provision $25,000 = $535,000.",
        "The liability at 31 December 20X7 is $510,000; the $25,000 does not stay in it, as 20X6 was paid in full."
      ],
      why: "An under-provision for an earlier year is a change in an accounting estimate, added to this year's tax expense; the year's estimate is the current tax liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "b8b-16", o: "b8b", type: "mr", marks: 2, diff: 2,
      stem: "Bexley Co's accountant, Ana Ruiz, is listing the differences between the carrying amounts of Bexley's assets and liabilities and their tax bases at its year end, to find the temporary differences on which deferred tax arises. Which TWO of the following give rise to a taxable temporary difference?",
      options: [
        "A machine with a carrying amount of $340,000 and a tax base of $260,000",
        "A warranty provision of $50,000 whose costs are deductible only when paid",
        "Interest receivable of $12,000, taxed only when the cash is received",
        "A fine of $5,000 for late filing, never deductible for tax"
      ],
      answer: [0, 2],
      wrong: { 1: "A liability whose cost is deductible later has a tax base of nil: a deductible temporary difference, giving a deferred tax asset.", 3: "A cost that is never deductible is a permanent difference; no deferred tax arises." },
      why: "An asset carried above its tax base will be taxed more in future: the machine (tax depreciation ahead of accounting) and the interest receivable (tax base nil) both give taxable temporary differences.",
      rev: ['solve', 'fact']
    },
    {
      id: "b8c-16", o: "b8c", type: "mc", marks: 2, diff: 3,
      stem: "At 31 December 20X6 Darcy Co had taxable temporary differences of $650,000 and a deferred tax liability of $162,500. At 31 December 20X7 its taxable temporary differences are $1,000,000, of which $200,000 arose from revaluing land during 20X7, with the gain in other comprehensive income. The tax rate is 25% in both years. What deferred tax charge appears in Darcy's statement of profit or loss for 20X7?",
      options: ["$87,500", "$37,500", "$250,000", "$137,500"],
      answer: 1,
      wrong: { 0: "This charges the whole increase in the liability to profit or loss, including the part on the revaluation, which goes to OCI.", 2: "This is the closing liability, not the movement in the year.", 3: "This adds the tax on the revaluation to the whole increase, counting it twice." },
      why: "Closing liability = $1,000,000 x 25% = $250,000; increase $87,500. Tax on the revaluation, $200,000 x 25% = $50,000, goes to OCI with the gain, leaving $37,500 in profit or loss.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b8-01", area: "b", o: ["b8a", "b8b", "b8c"],
      scenario: "Rennick Co prepares statements to 31 December 20X6. Its tax liability for 20X5 was $48,000; in 20X6 the tax for 20X5 was agreed and paid at $52,000, and the difference is left as a balance on the tax account. The estimate of tax on the 20X6 profit is $56,000, unpaid at the year end. The deferred tax liability at 1 January 20X6 was $22,000. At 31 December 20X6 Rennick's taxable temporary differences are $160,000: $120,000 from accelerated tax allowances on plant and $40,000 from a revaluation of land in 20X6, recognised in other comprehensive income (the land's tax base did not change). The tax rate is 25%.",
      items: [
        {
          id: "mtq-b8-01-1", type: "mc", marks: 2, diff: 1,
          stem: "What is the current tax liability at 31 December 20X6?",
          options: ["$60,000", "$56,000", "$52,000", "$96,000"],
          answer: 1,
          wrong: { 0: "This adds last year's under-provision, which changes the charge, not the amount owed.", 2: "This deducts the under-provision from this year's estimate.", 3: "This adds the closing deferred tax liability, which is shown separately as non-current." },
          why: "The 20X5 tax has been paid, so the only current tax owed is the 20X6 estimate of $56,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b8-01-2", type: "num", marks: 2, diff: 2,
          stem: "The deferred tax charged in profit or loss for 20X6 is $8,000. What is the income tax expense in profit or loss for 20X6? Give your answer to the nearest $.",
          answer: { value: 68000, dp: 0, unit: "$" },
          steps: [
            "Under-provision for 20X5 = $52,000 - $48,000 = $4,000.",
            "Deferred tax in profit or loss = $8,000 (given); the deferred tax on the revaluation goes to OCI.",
            "Income tax expense = $56,000 + $4,000 + $8,000 = $68,000."
          ],
          why: "The expense is this year's estimate, plus last year's under-provision, plus the deferred tax movement that relates to items in profit or loss.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b8-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the deferred tax liability at 31 December 20X6?",
          options: ["$30,000", "$18,000", "$40,000", "$10,000"],
          answer: 2,
          wrong: { 0: "This leaves out the revaluation; deferred tax is recognised on it even though the gain is in OCI.", 1: "This is the increase in the year, not the closing balance.", 3: "This is the deferred tax on the revaluation only." },
          why: "All taxable temporary differences carry deferred tax: $160,000 x 25% = $40,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b8-01-4", type: "match", marks: 2, diff: 2,
          stem: "Where is each item recognised in Rennick's statement of profit or loss and other comprehensive income for 20X6?",
          rows: [
            "The under-provision for 20X5",
            "Deferred tax on the revaluation of land",
            "Deferred tax on the accelerated allowances",
            "The revaluation gain on the land"
          ],
          cols: ["Profit or loss", "Other comprehensive income"],
          answer: [0, 1, 0, 1],
          why: "The under-provision and deferred tax on plant go to profit or loss. The revaluation gain is in OCI, and the deferred tax on it follows it there.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b8-01-5", type: "mc", marks: 2, diff: 1,
          stem: "How much income tax did Rennick pay in 20X6?",
          options: ["$52,000", "$48,000", "$56,000", "$60,000"],
          answer: 0,
          wrong: { 1: "This is the liability provided for 20X5; the amount agreed and paid was higher.", 2: "This is the 20X6 estimate, which is unpaid at the year end.", 3: "This adds the under-provision to the 20X6 estimate, which is the current tax charge, not the cash paid." },
          why: "The only tax paid in 20X6 was the 20X5 tax, settled at $52,000; the 20X6 tax is still owed.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
