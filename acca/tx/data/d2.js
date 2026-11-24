// ACCA TX-UK part D2: Tax on lifetime gifts and on death. Original content (see acca/tools/FORMAT.md). Finance Act 2025, tax year 2025/26.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).d2 = {
  lessons: {
    d2a: {
      cap: "Lifetime gifts taxed",
      tldr: "CLTs bear 20% above the band when made; gifts within seven years of death are taxed again at 40%, less taper and lifetime tax.",
      icon: "coins",
      points: [
        { h: "Lifetime tax on a CLT", t: "Deduct exemptions, then the nil rate band left after CLTs in the previous seven years. The excess is taxed at the **lifetime rate of 20%** if the trustees pay." },
        { h: "When the giver pays", t: "If the **giver** pays, the estate falls by the gift and the tax, so gross up: tax = excess x **20/80** (25%). The **gross** chargeable transfer is the net gift plus that tax." },
        { h: "Tax on death", t: "A CLT or PET made within seven years of death is taxed at the **death rate of 40%** on its gross value above the band at death, less chargeable transfers in the seven years before it." },
        { h: "Taper relief", t: "If the gift was **more than three years** before death, the death tax is cut by taper relief: 20% (3-4 years), 40% (4-5), 60% (5-6), 80% (6-7). It reduces the tax, not the value." },
        { h: "Less lifetime tax paid", t: "For a CLT, deduct the lifetime tax already paid from the death tax after taper. If the lifetime tax is higher, nothing more is due, and **nothing is repaid**." },
        { h: "PETs on death", t: "A failed PET had no lifetime tax, so the death tax after taper is all payable, by the recipient." },
        { h: "Order matters", t: "Work through lifetime gifts **in date order**: each uses the band left after earlier chargeable gifts in its own seven-year look-back." }
      ],
      visual: {
        kind: "chart", type: "bar", title: "Share of death tax payable after taper relief",
        x: "Years between gift and death", y: "% of death tax payable",
        series: [{ label: "Payable", points: [["0-3", 100], ["3-4", 80], ["4-5", 60], ["5-6", 40], ["6-7", 20], ["Over 7", 0]] }],
        note: "Taper relief reduces the tax on a gift, not the value of the gift."
      },
      terms: [
        { t: "Lifetime rate", d: "The 20% rate of inheritance tax on chargeable lifetime transfers above the available nil rate band." },
        { t: "Death rate", d: "The 40% rate of inheritance tax on transfers above the available nil rate band on or within seven years before death." },
        { t: "Grossing up", d: "Adding the lifetime tax to a gift when the giver pays it, because the giver's estate falls by both." },
        { t: "Taper relief", d: "A cut in the death tax on a gift made more than three years before death, from 20% to 80%." }
      ],
      example: {
        scenario: "On 10 October 2021 Saskia, who was divorced, gave £405,000 (after annual exemptions) into a trust and paid the tax herself. She had made no earlier gifts. She died on 14 January 2026.",
        steps: [
          "Lifetime: excess over the band = £405,000 - £325,000 = £80,000.",
          "Saskia pays, so tax = £80,000 x 20/80 = £20,000; gross chargeable transfer = £405,000 + £20,000 = £425,000.",
          "On death: £425,000 - £325,000 = £100,000 x 40% = £40,000.",
          "The gift was 4 years 3 months before death: taper relief 40%, so £40,000 x 60% = £24,000.",
          "Less lifetime tax paid £20,000: £4,000 more is payable, by the trustees."
        ],
        answer: "Lifetime tax was £20,000; on Saskia's death a further £4,000 is due on the gift."
      },
      traps: [
        { wrong: "The giver pays: tax = 20% of the excess.", right: "Gross up: 20/80 of the excess, so the gross transfer includes the tax." },
        { wrong: "Taper relief reduces the value of the gift.", right: "It reduces the death tax worked out on the gift." },
        { wrong: "Lifetime tax above the death tax is repaid.", right: "Nothing is repaid; the extra due is simply nil." },
        { wrong: "Use the band of the year of the gift on death.", right: "On death, use the band at the date of death." }
      ],
      check: {
        q: "A gift was made 4 years 6 months before death. What taper relief applies to the death tax on it?",
        options: ["20%", "40%", "60%"],
        answer: 1,
        why: "Gifts more than 4 but less than 5 years before death get 40% taper relief."
      }
    },
    d2b: {
      cap: "The death estate",
      tldr: "Assets at death less debts, funeral costs and exempt legacies give the chargeable estate, taxed at 40% above the bands left.",
      icon: "layers",
      points: [
        { h: "What is in it", t: "Everything the person owned at death at **market value**: homes, investments, cash, cars, and the proceeds of a policy on their own life paid to the estate. A long-term UK resident's assets abroad are included." },
        { h: "Debts", t: "Deduct debts owed at death, such as a mortgage on the home, a credit card balance or **income tax owed**. A debt secured on a property comes off that property's value." },
        { h: "Funeral expenses", t: "Deduct **reasonable funeral expenses**. Costs of administering the estate after death, such as legal and probate fees, are **not** deductible." },
        { h: "Exempt legacies", t: "Legacies to a **spouse or civil partner** are exempt, whatever their size. Legacies to anyone else, children included, are chargeable. What is left is the chargeable estate." },
        { h: "Bands for the estate", t: "Set the residence nil rate band (if the home goes to direct descendants) first, then the nil rate band left after **gross chargeable transfers in the seven years before death**." },
        { h: "Tax", t: "The chargeable estate above the bands is taxed at **40%**. There is no taper relief and no annual exemption on the death estate." },
        { h: "Only enforceable debts", t: "A debt is deducted only if it is **legally enforceable**. A **promise** to pay someone, made without receiving anything in return, is not, so it is **not deducted**." },
        { h: "Mortgages and savings", t: "Repayment and interest-only mortgages are deducted; an **endowment mortgage** is not, as its policy repays it at death. **ISAs** and **NS&I** savings, though free of income tax, are **in the estate**." }
      ],
      visual: {
        kind: "flow", title: "From assets to tax on the estate",
        steps: [
          { h: "Assets at death", t: "At market value, worldwide if long-term UK resident" },
          { h: "Less debts and funeral", t: "Mortgages, taxes owed, reasonable funeral costs" },
          { h: "Less exempt legacies", t: "To a spouse or civil partner" },
          { h: "Less bands", t: "Residence band, then nil rate band left" },
          { h: "Tax at 40%", t: "On what remains" }
        ]
      },
      terms: [
        { t: "Death estate", d: "Everything a person owned at death, less debts and funeral expenses, taxed as a final transfer of value." },
        { t: "Chargeable estate", d: "The death estate after deducting exempt legacies, before the nil rate bands." },
        { t: "Legacy", d: "A gift of money or property left to someone in a will." },
        { t: "Personal representatives", d: "The people who deal with a dead person's estate: executors named in a will, or administrators if there is none." }
      ],
      example: {
        scenario: "Tobiah died on 20 January 2026; his wife survives him. He owned a house worth £600,000 with a mortgage of £100,000, shares of £250,000 and cash of £60,000. He owed £8,000 and his funeral cost £5,000. He left £100,000 to his wife and the rest, including the house, to his niece. He gave £120,000 (after exemptions) to his niece in 2022.",
        steps: [
          "Assets less mortgage: £600,000 - £100,000 + £250,000 + £60,000 = £810,000.",
          "Less debts £8,000 and funeral £5,000 = £797,000.",
          "Less the exempt legacy to his wife, £100,000: chargeable estate £697,000.",
          "The house goes to his niece, not a direct descendant: no residence nil rate band.",
          "Nil rate band = £325,000 - £120,000 (the 2022 PET) = £205,000.",
          "Tax = (£697,000 - £205,000) x 40% = £196,800."
        ],
        answer: "Inheritance tax on Tobiah's estate is £196,800."
      },
      traps: [
        { wrong: "Probate and legal fees reduce the estate.", right: "Only debts owed at death and reasonable funeral costs are deducted." },
        { wrong: "The annual exemption reduces the estate.", right: "Annual exemptions apply only to lifetime gifts." },
        { wrong: "A legacy to a child is exempt.", right: "Only legacies to a spouse or civil partner are exempt." },
        { wrong: "Lifetime gifts do not affect the estate's tax.", right: "Chargeable gifts in the seven years before death use up the nil rate band first." },
        { wrong: "ISAs and NS&I savings are left out of the estate.", right: "They are exempt from income tax only: include them at their value at death." },
        { wrong: "Deduct an endowment mortgage from the home.", right: "The endowment policy repays it at death, so it is not deducted; other mortgages are." },
        { wrong: "A promise to give money is a debt of the estate.", right: "A promise made for nothing in return is not legally enforceable, so it is not deducted." }
      ],
      check: {
        q: "Which of these reduces the chargeable death estate?",
        options: ["A legacy to the deceased's son", "A legacy to the deceased's wife", "The executors' legal fees"],
        answer: 1,
        why: "A legacy to a spouse is exempt; legacies to children are chargeable and administration costs are not deductible."
      }
    },
    d2c: {
      cap: "Transferred band",
      tldr: "The unused share of a late spouse's nil rate band, as a percentage, is added to the survivor's band at the survivor's death.",
      icon: "handshake",
      points: [
        { h: "Why it exists", t: "Legacies to a spouse or civil partner are exempt, so the first to die often **leaves part of the nil rate band unused**. That unused part can pass to the survivor." },
        { h: "What uses the band", t: "The first spouse's band is used by **chargeable legacies** (to children, friends and others) and by **chargeable transfers in the seven years before that death**. Exempt legacies to the survivor use none." },
        { h: "As a percentage", t: "Work out the **unused percentage** of the band in force at the first death. That percentage is applied to the band **at the survivor's death**: £325,000 in 2025/26." },
        { h: "Up to double", t: "If none was used, the survivor gets 100% more: a band of up to **£650,000** on death." },
        { h: "A claim", t: "The survivor's personal representatives must **claim** it. It is available only between spouses and civil partners, not unmarried partners." },
        { h: "Where it counts", t: "It increases the band on the survivor's death; it never reduces lifetime tax on gifts the survivor makes while alive." }
      ],
      visual: {
        kind: "flow", title: "Working out the transferred band",
        steps: [
          { h: "Band at first death", t: "Given in the question, or £325,000" },
          { h: "Less band used", t: "Chargeable legacies and gifts in the last seven years" },
          { h: "Unused percentage", t: "Unused ÷ band at first death" },
          { h: "Apply to £325,000", t: "The band at the survivor's death" },
          { h: "Add to own band", t: "Up to £650,000 in all" }
        ]
      },
      terms: [
        { t: "Transferable nil rate band", d: "The unused share of a dead spouse's or civil partner's nil rate band, added to the survivor's band on the survivor's death." },
        { t: "Civil partner", d: "A person in a registered civil partnership, treated like a spouse for inheritance tax." }
      ],
      example: {
        scenario: "Una died in 2014, when the nil rate band was £325,000. She left £97,500 to her son and the rest to her husband, Victor. She made no lifetime gifts. Victor died in January 2026 leaving shares and cash of £700,000 to his nephew.",
        steps: [
          "Band used by Una = £97,500, so unused = £325,000 - £97,500 = £227,500.",
          "Unused percentage = £227,500 ÷ £325,000 = 70%.",
          "Transferred to Victor = 70% x £325,000 = £227,500.",
          "Victor's band = £325,000 + £227,500 = £552,500.",
          "Tax = (£700,000 - £552,500) x 40% = £59,000."
        ],
        answer: "Victor's personal representatives claim £227,500 of Una's band, and the tax on his estate is £59,000."
      },
      traps: [
        { wrong: "Transfer the unused amount in pounds.", right: "Transfer the unused percentage, applied to the band at the survivor's death." },
        { wrong: "Legacies to the survivor use the first spouse's band.", right: "They are exempt and use none of it." },
        { wrong: "It happens automatically.", right: "The survivor's personal representatives must claim it." },
        { wrong: "Unmarried partners can transfer the band.", right: "Only spouses and civil partners can." }
      ],
      check: {
        q: "A wife died leaving everything to her husband. What share of her nil rate band can pass to him?",
        options: ["None", "Half", "All of it"],
        answer: 2,
        why: "A legacy to a spouse is exempt, so her whole band was unused and 100% can be transferred."
      }
    },
    d2d: {
      cap: "Residence band",
      tldr: "On death, a home lived in and left to direct descendants gets an extra band: the lower of £175,000 and its value.",
      icon: "building",
      points: [
        { h: "What it is", t: "The **residence nil rate band** (RNRB) of £175,000 is extra to the nil rate band, available **only on death**, never against lifetime gifts." },
        { h: "Conditions", t: "The estate must include a **residence the deceased lived in** at some time, and it must pass to **direct descendants**. A buy-to-let flat never lived in does not qualify." },
        { h: "Direct descendants", t: "Children and grandchildren, including **step-, adopted and foster children**, and their spouses or civil partners. Nephews, nieces, brothers, sisters and friends do not count." },
        { h: "How much", t: "The RNRB is the **lower of £175,000 and the value of the home** passing to descendants, after deducting any mortgage on it." },
        { h: "Part shares", t: "If only part of the home goes to descendants, only that part's value counts towards the £175,000." },
        { h: "Order", t: "Set the RNRB against the estate **first**, then the nil rate band left after lifetime gifts. Lifetime gifts never use the RNRB." },
        { h: "From a late spouse", t: "A late spouse's or civil partner's **unused RNRB** can be claimed on the survivor's death, as a percentage, like the nil rate band: up to £350,000 in all, still capped at the home's value." }
      ],
      visual: {
        kind: "flow", title: "Is the residence nil rate band available?",
        steps: [
          { h: "A home in the estate?", t: "Lived in by the deceased at some time" },
          { h: "Left to descendants?", t: "Children, grandchildren, step, adopted, foster, and spouses" },
          { h: "Value net of mortgage", t: "Only the part going to descendants" },
          { h: "Band", t: "Lower of £175,000 and that value" }
        ]
      },
      terms: [
        { t: "Residence nil rate band", d: "An extra band of up to £175,000 on death when a home the deceased lived in passes to direct descendants." },
        { t: "Direct descendant", d: "A child or grandchild, including step-, adopted and foster children, and their spouses or civil partners." }
      ],
      example: {
        scenario: "Esme, who was divorced, died in February 2026. She left her home, worth £420,000 with a mortgage of £60,000, and other assets of £350,000 to her daughter. She made no lifetime gifts.",
        steps: [
          "Chargeable estate = £420,000 - £60,000 + £350,000 = £710,000.",
          "Home passing to her daughter, net of the mortgage = £360,000.",
          "RNRB = lower of £175,000 and £360,000 = £175,000.",
          "Nil rate band = £325,000 (no lifetime gifts).",
          "Tax = (£710,000 - £175,000 - £325,000) x 40% = £84,000."
        ],
        answer: "Inheritance tax on Esme's estate is £84,000, after a residence nil rate band of £175,000."
      },
      traps: [
        { wrong: "The RNRB covers any property left to anyone.", right: "Only a home the deceased lived in, left to direct descendants." },
        { wrong: "The RNRB is always £175,000.", right: "It is capped at the home's value, net of any mortgage." },
        { wrong: "A nephew or niece is a direct descendant.", right: "Only children, grandchildren and so on, with step-, adopted and foster children and their spouses." },
        { wrong: "It can reduce tax on lifetime gifts.", right: "It is available only against the death estate." }
      ],
      check: {
        q: "A home worth £150,000, with no mortgage, is left to the deceased's son. What residence nil rate band is available?",
        options: ["£150,000", "£175,000", "£0"],
        answer: 0,
        why: "The RNRB is the lower of £175,000 and the value of the home passing to descendants: £150,000."
      }
    }
  },
  questions: [
    // d2a: tax on lifetime transfers, in lifetime and on death
    {
      id: "d2a-01", o: "d2a", type: "num", marks: 2, diff: 1,
      stem: "On 1 July 2025 Abigail gave £420,000 (after exemptions) into a trust. The trustees agreed to pay any tax. She had made no earlier gifts. What lifetime inheritance tax is payable? Give your answer to the nearest £.",
      answer: { value: 19000, dp: 0, unit: "£" },
      steps: [
        "Nil rate band available = £325,000.",
        "Excess = £420,000 - £325,000 = £95,000.",
        "Trustees pay, so tax = £95,000 x 20% = £19,000."
      ],
      why: "Lifetime tax on a CLT is 20% of the excess over the available nil rate band when the trustees pay.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-02", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "On 15 September 2025 Bastian gave £365,000 (after exemptions) into a trust and paid the tax himself. On 1 March 2021 he had made a gift into another trust of £85,000 (gross). What lifetime tax is payable on the 2025 gift?",
      options: ["£25,000", "£31,250", "£10,000", "£50,000"],
      answer: 1,
      wrong: { 0: "This charges 20% without grossing up, though Bastian pays the tax.", 2: "This ignores the 2021 CLT, which is within seven years.", 3: "This uses the death rate of 40%." },
      why: "Band = £325,000 - £85,000 = £240,000. Excess = £125,000. Bastian pays, so tax = £125,000 x 20/80 = £31,250.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-03", o: "d2a", type: "num", marks: 2, diff: 2,
      stem: "On 1 November 2025 Clementine gave £345,000 (after exemptions) into a trust and paid the tax herself. She had made no earlier gifts. What is the gross chargeable transfer? Give your answer to the nearest £.",
      answer: { value: 350000, dp: 0, unit: "£" },
      steps: [
        "Excess = £345,000 - £325,000 = £20,000.",
        "Clementine pays: tax = £20,000 x 20/80 = £5,000.",
        "Gross chargeable transfer = £345,000 + £5,000 = £350,000."
      ],
      why: "When the giver pays the lifetime tax, her estate falls by the gift and the tax, so the gross transfer is the net gift plus the tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-04", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Dmitri, who had never married, gave £475,000 (after exemptions) to his daughter on 20 June 2021. He made no other gifts and died on 3 December 2025. What inheritance tax is payable on the gift because of his death?",
      options: ["£24,000", "£60,000", "£48,000", "£36,000"],
      answer: 3,
      wrong: { 0: "This pays 40% of the tax, as if taper relief were 60%.", 1: "This gives no taper relief, though the gift was over four years before death.", 2: "This uses 20% taper relief, for 3-4 years." },
      why: "(£475,000 - £325,000) x 40% = £60,000. The gift was 4 years 5 months before death: taper relief 40%, so £60,000 x 60% = £36,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-05", o: "d2a", type: "num", marks: 2, diff: 1,
      stem: "Elspeth, who was divorced, gave £400,000 (after exemptions) to her son on 1 September 2023. She made no other gifts and died on 10 January 2026. What inheritance tax is payable on the gift? Give your answer to the nearest £.",
      answer: { value: 30000, dp: 0, unit: "£" },
      steps: [
        "The PET was made within seven years of death, so it is chargeable.",
        "Excess = £400,000 - £325,000 = £75,000; tax at 40% = £30,000.",
        "Gift 2 years 4 months before death: no taper relief."
      ],
      why: "A failed PET is taxed at the death rate on the excess over the band; taper relief applies only to gifts more than three years before death.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-06", o: "d2a", type: "mc", marks: 2, diff: 3,
      stem: "On 1 February 2020 Fabian, who had never married, made a gift into a trust of £390,000 (gross). The trustees paid lifetime tax of £13,000. He made no other gifts and died on 5 November 2025. What additional tax is payable on the gift because of his death?",
      options: ["£10,400", "£0", "£13,000", "£2,600"],
      answer: 1,
      wrong: { 0: "This forgets to deduct the lifetime tax already paid.", 2: "This gives no taper relief.", 3: "This uses 40% taper relief instead of 60%." },
      why: "(£390,000 - £325,000) x 40% = £26,000; 5 years 9 months: taper 60%, leaving £10,400. Less lifetime tax £13,000: nothing more is due, and nothing is repaid.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-07", o: "d2a", type: "num", marks: 2, diff: 2,
      stem: "On 1 March 2022 Gisela, who was divorced, made a gift into a trust of £460,000 (gross). The trustees paid lifetime tax of £27,000. She made no other gifts and died on 15 December 2025. What additional tax is payable on the gift because of her death? Give your answer to the nearest £.",
      answer: { value: 16200, dp: 0, unit: "£" },
      steps: [
        "Death tax = (£460,000 - £325,000) x 40% = £54,000.",
        "Gift 3 years 9 months before death: taper relief 20%, so £54,000 x 80% = £43,200.",
        "Less lifetime tax paid £27,000 = £16,200."
      ],
      why: "On death a CLT is taxed again at 40% on the band at death, less taper relief, then less the lifetime tax already paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-08", o: "d2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the tax on lifetime gifts true or false?",
      rows: [
        "When the trustees pay, lifetime tax on a CLT is 20% of the excess over the available nil rate band.",
        "Taper relief reduces the value of the gift.",
        "Taper relief can turn lifetime tax already paid into a repayment.",
        "A PET made two years before death gets no taper relief."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Trustees pay 20% of the excess. Taper relief reduces the death tax, not the gift, and lifetime tax is never repaid. Taper starts only for gifts more than three years before death.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-09", o: "d2a", type: "num", marks: 2, diff: 3,
      stem: "Horatio, who was divorced, made a gift into a trust of £150,000 (gross) on 1 July 2019, on which no lifetime tax was due, and gave £290,000 (after exemptions) to his son on 1 November 2021. He died on 1 February 2026. What inheritance tax is payable on the gift to his son? Give your answer to the nearest £.",
      answer: { value: 27600, dp: 0, unit: "£" },
      steps: [
        "Band for the PET = £325,000 - £150,000 (CLT within seven years before it) = £175,000.",
        "Taxable = £290,000 - £175,000 = £115,000; at 40% = £46,000.",
        "Gift 4 years 3 months before death: taper relief 40%, so £46,000 x 60% = £27,600."
      ],
      why: "The earlier CLT uses part of the band first; the PET's death tax is then reduced by taper relief for four to five years.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-10", o: "d2a", type: "mc", marks: 2, diff: 3,
      stem: "Isadora, who was divorced, gave £260,000 (after exemptions) to her son on 10 April 2019 and £180,000 (after exemptions) to her daughter on 5 January 2023. She died on 20 March 2026. What inheritance tax is payable on the gift to her daughter?",
      options: ["£0", "£46,000", "£36,800", "£27,600"],
      answer: 2,
      wrong: { 0: "The 2019 PET was made 6 years 11 months before death, so it failed and uses part of the band.", 1: "This gives no taper relief, though the gift was over three years before death.", 3: "This uses 40% taper relief instead of 20%." },
      why: "Band left = £325,000 - £260,000 = £65,000. (£180,000 - £65,000) x 40% = £46,000. Gift 3 years 2 months before death: 20% taper, so £36,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-11", o: "d2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about taper relief are correct?",
      options: [
        "A gift made 5 years 2 months before death gets 60% taper relief",
        "Taper relief applies to the death estate",
        "Taper relief reduces the death tax, not the value transferred",
        "Taper relief is given on gifts made within three years of death",
        "A gift made 4 years 2 months before death gets 80% taper relief"
      ],
      answer: [0, 2],
      wrong: { 1: "Taper relief applies only to lifetime gifts taxed on death.", 3: "Gifts within three years of death get no taper relief.", 4: "Four to five years gives 40% taper relief; 80% is for six to seven years." },
      why: "Taper relief cuts the death tax on gifts made more than three years before death: 60% for five to six years.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-12", o: "d2a", type: "num", marks: 2, diff: 3,
      stem: "On 1 December 2020 Jolyon, who had never married, gave £385,000 (after exemptions) into a trust and paid the lifetime tax himself. He had made no earlier gifts. He died on 1 October 2025. What additional tax is payable on the gift because of his death? Give your answer to the nearest £.",
      answer: { value: 3000, dp: 0, unit: "£" },
      steps: [
        "Lifetime tax = (£385,000 - £325,000) x 20/80 = £15,000; gross transfer = £400,000.",
        "Death tax = (£400,000 - £325,000) x 40% = £30,000.",
        "Gift 4 years 10 months before death: taper relief 40%, so £30,000 x 60% = £18,000.",
        "Less lifetime tax paid £15,000 = £3,000."
      ],
      why: "Gross up for lifetime tax paid by the giver, then tax the gross transfer at 40% on death, less taper relief and the lifetime tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-13", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. When the giver pays the lifetime tax on a CLT, the tax is added to the gift because the giver's estate falls by both.\n2. The tax on death on a CLT is worked out using the nil rate band at the date of death.\nWhich of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: death tax uses the band at death.", 1: "Statement 1 is also right: this is why the gift is grossed up.", 3: "Both statements are right." },
      why: "Grossing up reflects the fall in the giver's estate by the gift and the tax. Tax on death always uses the band in force at death.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-14", o: "d2a", type: "num", marks: 2, diff: 2,
      stem: "On 10 June 2025 Katya gave £340,000 in cash into a trust; the trustees agreed to pay any tax. Her only earlier gift was £40,000 (gross) into another trust on 1 May 2023. She made no gifts in 2024/25. What lifetime tax is payable on the 2025 gift? Give your answer to the nearest £.",
      answer: { value: 9800, dp: 0, unit: "£" },
      steps: [
        "Less annual exemptions for 2025/26 and 2024/25: £340,000 - £6,000 = £334,000.",
        "Band = £325,000 - £40,000 = £285,000.",
        "Excess = £334,000 - £285,000 = £49,000; at 20% = £9,800."
      ],
      why: "Annual exemptions come off first, then the band left after CLTs in the previous seven years; the trustees pay at 20%.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-15", o: "d2a", type: "mc", marks: 2, diff: 3,
      stem: "Leopold, who was divorced, made a gift into a trust of £100,000 (gross) on 1 January 2019, with no lifetime tax due, and gave £400,000 (after exemptions) to his son on 25 May 2020. He died on 2 February 2026. What inheritance tax is payable on the gift to his son?",
      options: ["£42,000", "£12,000", "£28,000", "£70,000"],
      answer: 2,
      wrong: { 0: "This uses 40% taper relief; 5 to 6 years gives 60%.", 1: "This ignores the 2019 CLT, which is within seven years before the gift.", 3: "This gives no taper relief." },
      why: "Band = £325,000 - £100,000 = £225,000. (£400,000 - £225,000) x 40% = £70,000. 5 years 8 months: taper 60%, so £70,000 x 40% = £28,000.",
      rev: ['solve', 'fact']
    },
    // d2b: the death estate
    {
      id: "d2b-01", o: "d2b", type: "num", marks: 2, diff: 1,
      stem: "Magnus died in January 2026, leaving £15,000 to his wife, who survives him, and the rest of his estate to his brother. His assets and liabilities at death are shown below. What is his chargeable estate? Give your answer to the nearest £.",
      table: { caption: "Magnus: estate at death", head: ["Item", "£"], rows: [["House", "450,000"], ["Shares", "120,000"], ["Bank account", "35,000"], ["Car", "12,000"], ["Credit card balance owed", "3,000"], ["Funeral expenses", "6,000"]] },
      answer: { value: 593000, dp: 0, unit: "£" },
      steps: [
        "Assets = £450,000 + £120,000 + £35,000 + £12,000 = £617,000.",
        "Less debts and funeral: £3,000 + £6,000 = £9,000, leaving £608,000.",
        "Less exempt legacy to his wife £15,000 = £593,000."
      ],
      why: "The chargeable estate is the assets at death less debts, reasonable funeral costs and exempt legacies, such as a legacy to a spouse.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-02", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Nerys died in February 2026 with assets of £740,000. She owed £14,000 and her funeral cost £4,000. She left £200,000 to her civil partner and the rest to her sister. She made no lifetime gifts. What inheritance tax is payable on her estate?",
      options: ["£158,800", "£86,000", "£78,800", "£39,400"],
      answer: 2,
      wrong: { 0: "This treats the legacy to her civil partner as chargeable.", 1: "This forgets to deduct her debts and funeral costs.", 3: "This uses the lifetime rate of 20% instead of 40%." },
      why: "Chargeable estate = £740,000 - £14,000 - £4,000 - £200,000 = £522,000. Tax = (£522,000 - £325,000) x 40% = £78,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-03", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Orrin, who had never married, died in December 2025 with a chargeable estate of £480,000, left to his nephew. Two years earlier he had given £180,000 (after exemptions) to his niece. He made no other gifts. What inheritance tax is payable on his estate? Give your answer to the nearest £.",
      answer: { value: 134000, dp: 0, unit: "£" },
      steps: [
        "The gift to his niece is a failed PET within seven years of death.",
        "Band left for the estate = £325,000 - £180,000 = £145,000.",
        "Tax = (£480,000 - £145,000) x 40% = £134,000."
      ],
      why: "Chargeable transfers in the seven years before death use the nil rate band before the estate does.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-04", o: "d2b", type: "mr", marks: 2, diff: 1,
      stem: "Philippa died in January 2026. Which TWO of the following are deducted in working out her chargeable estate?",
      options: ["Her reasonable funeral expenses", "A legacy of £50,000 to her son", "The mortgage on her house", "The executors' fees for administering the estate", "A gift of £20,000 to her son two years earlier"],
      answer: [0, 2],
      wrong: { 1: "A legacy to a son is chargeable; only legacies to a spouse or civil partner are exempt.", 3: "Costs of administering the estate after death are not deductible.", 4: "A lifetime gift is not part of the estate; it uses the nil rate band instead." },
      why: "Debts owed at death, such as a mortgage, and reasonable funeral expenses are deducted from the estate.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-05", o: "d2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the death estate true or false?",
      rows: [
        "The assets abroad of a long-term UK resident are included in the estate.",
        "A legacy to a civil partner reduces the chargeable estate.",
        "Probate and legal fees reduce the estate.",
        "The annual exemption can be set against the death estate."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Worldwide assets count for a long-term UK resident and legacies to a civil partner are exempt. Administration costs are not deductible, and annual exemptions apply only to lifetime gifts.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-06", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Rosamund, who was divorced, died in March 2026 leaving her whole estate to her nephew. She made no lifetime gifts. Her assets and liabilities at death are shown below. What inheritance tax is payable on her estate? Give your answer to the nearest £.",
      table: { caption: "Rosamund: estate at death", head: ["Item", "£"], rows: [["House", "300,000"], ["Investments", "190,000"], ["Policy on her own life, paid to the estate", "80,000"], ["Income tax owed", "4,500"], ["Funeral expenses", "3,500"]] },
      answer: { value: 94800, dp: 0, unit: "£" },
      steps: [
        "Estate = £300,000 + £190,000 + £80,000 - £4,500 - £3,500 = £562,000.",
        "No residence nil rate band: the house goes to her nephew.",
        "Tax = (£562,000 - £325,000) x 40% = £94,800."
      ],
      why: "Life policy proceeds paid to the estate are part of it, and income tax owed at death is a deductible debt.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-07", o: "d2b", type: "mc", marks: 2, diff: 3,
      stem: "Sylvester, who had never married, made a gift into a trust of £350,000 (gross) on 1 June 2020. He died on 1 January 2026, leaving a chargeable estate of £400,000 to his friend. What inheritance tax is payable on his estate?",
      options: ["£30,000", "£160,000", "£80,000", "£12,000"],
      answer: 1,
      wrong: { 0: "This ignores the CLT, which used all of the nil rate band.", 2: "This uses the lifetime rate of 20%.", 3: "This ignores the CLT and applies taper relief, which is never given on the death estate." },
      why: "The CLT within seven years before death used the whole £325,000 band, so all £400,000 is taxed at 40% = £160,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-08", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Tarquin died in January 2026; his husband survives him. He owned a house worth £520,000 with a repayment mortgage of £170,000, and other assets of £210,000. His funeral cost £6,000. He left £60,000 to his husband and the rest to his nephew. He made no lifetime gifts. What inheritance tax is payable on his estate? Give your answer to the nearest £.",
      answer: { value: 67600, dp: 0, unit: "£" },
      steps: [
        "Estate = £520,000 - £170,000 + £210,000 - £6,000 = £554,000.",
        "Less exempt legacy to his husband £60,000 = £494,000.",
        "Tax = (£494,000 - £325,000) x 40% = £67,600."
      ],
      why: "The mortgage is deducted from the house, funeral costs are deducted, and the legacy to his husband is exempt.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-09", o: "d2b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following does NOT reduce Ulla's chargeable death estate?",
      options: ["A legacy to her wife", "Her reasonable funeral expenses", "Income tax she owed at her death", "A legacy to her daughter"],
      answer: 3,
      wrong: { 0: "Legacies to a spouse are exempt.", 1: "Reasonable funeral expenses are deducted from the estate.", 2: "Tax owed at death is a deductible debt." },
      why: "A legacy to a daughter is chargeable; it may qualify for the residence nil rate band if it is the home, but it does not reduce the chargeable estate.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-10", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the nil rate band available against a death estate.\n1. Chargeable gifts made within seven years before death reduce it.\n2. A potentially exempt transfer made eight years before death reduces it.\nWhich of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a PET survived by seven years is exempt; statement 1 is right.", 2: "Statement 2 is wrong: the PET is exempt and uses no band.", 3: "Statement 1 is right: gifts in the seven years before death come first." },
      why: "The estate's band is reduced by gross chargeable transfers in the seven years before death; a PET older than seven years is exempt.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-11", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Valentin died in February 2026 with assets of £900,000 and debts of £20,000. He left £150,000 to his son and the rest to his wife. He made no lifetime gifts, and his home passed to his wife. What inheritance tax is payable on his estate?",
      options: ["£222,000", "£60,000", "£230,000", "£0"],
      answer: 3,
      wrong: { 0: "This treats the residue left to his wife as chargeable.", 1: "This taxes the son's legacy without the nil rate band.", 2: "This ignores both the wife's exemption and the debts." },
      why: "The residue to his wife is exempt, so the chargeable estate is the £150,000 legacy to his son, which is within the £325,000 nil rate band.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-12", o: "d2b", type: "num", marks: 2, diff: 3,
      stem: "Wilhelmina, who was divorced, died on 9 March 2026. On 1 April 2022 she gave £95,000 (after exemptions) to her brother. At death she owned shares and cash of £610,000; she owed £27,000 and her funeral cost £5,000. She left her whole estate to her cousin. What inheritance tax is payable on her estate? Give your answer to the nearest £.",
      answer: { value: 139200, dp: 0, unit: "£" },
      steps: [
        "Chargeable estate = £610,000 - £27,000 - £5,000 = £578,000.",
        "Band left = £325,000 - £95,000 (failed PET) = £230,000.",
        "Tax = (£578,000 - £230,000) x 40% = £139,200."
      ],
      why: "Deduct debts and funeral costs; the failed PET uses part of the band before the estate.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-13", o: "d2b", type: "match", marks: 2, diff: 2,
      stem: "Xavier, who was long-term UK resident, died in January 2026. How is each of the following treated in working out the tax on his death estate?",
      rows: ["His holiday home abroad", "His reasonable funeral costs", "A gift to his son made nine years before death", "The proceeds of a policy on his own life, paid to his estate"],
      cols: ["Included in the estate", "Deducted from the estate", "Not taken into account"],
      answer: [0, 1, 2, 0],
      why: "Worldwide assets and life policy proceeds paid to the estate are included; funeral costs are deducted; a PET survived by seven years is exempt and ignored.",
      rev: ['solve', 'fact']
    },
    // d2c: transferred nil rate band
    {
      id: "d2c-01", o: "d2c", type: "num", marks: 2, diff: 1,
      stem: "Annika died in 2016, when the nil rate band was £325,000. She left £130,000 to her son and the rest of her estate to her husband, Bjorn. She made no lifetime gifts. Bjorn dies in January 2026. How much of Annika's nil rate band can be transferred to Bjorn's estate? Give your answer to the nearest £.",
      answer: { value: 195000, dp: 0, unit: "£" },
      steps: [
        "Band used by Annika = £130,000; unused = £195,000.",
        "Unused percentage = £195,000 ÷ £325,000 = 60%.",
        "Transferred = 60% x £325,000 = £195,000."
      ],
      why: "The unused percentage of the first spouse's band is applied to the band at the survivor's death.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-02", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Cosima died in 2007/08, when the nil rate band was £300,000. She left £30,000 to her children and the rest to her husband, Dashiell. She made no lifetime gifts. Dashiell dies in February 2026. How much of Cosima's band can be transferred to him?",
      options: ["£270,000", "£295,000", "£325,000", "£292,500"],
      answer: 3,
      wrong: { 0: "This transfers the unused amount in pounds instead of the unused percentage.", 1: "This deducts Cosima's legacies from the current band instead of working out a percentage.", 2: "Part of her band was used by the legacies to her children." },
      why: "Unused = (£300,000 - £30,000) ÷ £300,000 = 90%. Transferred = 90% x £325,000, the band at Dashiell's death = £292,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-03", o: "d2c", type: "num", marks: 2, diff: 2,
      stem: "Wilfred died in January 2026, leaving shares and cash of £700,000 (his chargeable estate) to his nephew. He made no lifetime gifts. His wife died in 2018 leaving her whole estate to him, and his personal representatives claim her unused nil rate band. What inheritance tax is payable on Wilfred's estate? Give your answer to the nearest £.",
      answer: { value: 20000, dp: 0, unit: "£" },
      steps: [
        "His wife's band was 100% unused: transferred £325,000.",
        "Wilfred's band = £325,000 + £325,000 = £650,000.",
        "Tax = (£700,000 - £650,000) x 40% = £20,000."
      ],
      why: "A legacy to a spouse is exempt, so the whole of the first spouse's band is unused and can double the survivor's band.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-04", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Xanthe lived with her partner Yorick for 30 years but they never married or formed a civil partnership. Yorick died in 2019, leaving his estate of £100,000 to his brother. Xanthe dies in 2026. Can her personal representatives claim Yorick's unused nil rate band?",
      options: ["Yes, 100% of it, as he left nothing to her", "No, as the band can pass only between spouses or civil partners", "Yes, the unused part, as they lived together", "Yes, but only half of it, as they were unmarried"],
      answer: 1,
      wrong: { 0: "An unmarried partner cannot receive a transferred band, however much is unused.", 2: "Living together does not qualify; marriage or a civil partnership is needed.", 3: "There is no partial transfer for unmarried partners." },
      why: "The unused nil rate band can be transferred only to a surviving spouse or civil partner.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-05", o: "d2c", type: "mc", marks: 2, diff: 3,
      stem: "Zara died in 2020, when the nil rate band was £325,000. In 2017 she had made a gift into a trust of £65,000 (gross). She left £97,500 to her daughter and the rest to her husband. How much of her nil rate band can be transferred to her husband's estate when he dies in 2026?",
      options: ["£227,500", "£260,000", "£162,500", "£325,000"],
      answer: 2,
      wrong: { 0: "This ignores the CLT, made within seven years before Zara's death.", 1: "This ignores the legacy to her daughter.", 3: "Part of her band was used by the CLT and the legacy." },
      why: "Band used = £65,000 + £97,500 = £162,500, half of £325,000. Unused 50% x £325,000 = £162,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-06", o: "d2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the transfer of an unused nil rate band true or false?",
      rows: [
        "The unused percentage of the first spouse's band is applied to the band at the survivor's death.",
        "Assets left by the first spouse to the survivor use up part of the first spouse's band.",
        "Unmarried partners living together can transfer the band.",
        "With a full transfer, the survivor's estate can have a nil rate band of £650,000."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "The unused percentage is applied to the current band. Legacies to the survivor are exempt and use none of it. Only spouses and civil partners qualify; a full transfer doubles the band.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-07", o: "d2c", type: "num", marks: 2, diff: 2,
      stem: "Abel died in 2015, when the nil rate band was £325,000, leaving £65,000 to his son and the rest to his wife, Briony. He made no lifetime gifts. Briony died in February 2026 leaving investments and cash of £800,000 (her chargeable estate) to her grandchildren. She made no lifetime gifts. What inheritance tax is payable on Briony's estate, after the claim for Abel's unused band? Give your answer to the nearest £.",
      answer: { value: 86000, dp: 0, unit: "£" },
      steps: [
        "Abel's unused band = (£325,000 - £65,000) ÷ £325,000 = 80%.",
        "Transferred = 80% x £325,000 = £260,000; Briony's band = £585,000.",
        "Tax = (£800,000 - £585,000) x 40% = £86,000."
      ],
      why: "The unused percentage of Abel's band is applied to the band at Briony's death and added to her own.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-08", o: "d2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following reduce the nil rate band that a first spouse to die can pass to the survivor?",
      options: ["A legacy to a child", "A legacy to the surviving spouse", "A gift into a trust three years before death", "Gifts of £200 to each of five friends in the year before death", "A gift to a friend ten years before death"],
      answer: [0, 2],
      wrong: { 1: "Legacies to a spouse are exempt and use no band.", 3: "Gifts of up to £250 to one person in a tax year are exempt small gifts and use no band.", 4: "A PET made more than seven years before death is exempt." },
      why: "The band is used by chargeable legacies and by chargeable transfers in the seven years before the first spouse's death.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-09", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The unused percentage is found by comparing the band used with the band in force at the first spouse's death.\n2. The transfer is automatic and needs no claim.\nWhich of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the survivor's personal representatives must claim; statement 1 is right.", 2: "Statement 2 is wrong: a claim is needed.", 3: "Statement 1 is right: the percentage is based on the band at the first death." },
      why: "The percentage is measured against the band at the first death, then applied to the band at the survivor's death, and must be claimed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-10", o: "d2c", type: "mc", marks: 2, diff: 3,
      stem: "Cedric died in January 2026 with a chargeable estate of £560,000, left to his brother. He made no lifetime gifts. His late wife left 40% of her nil rate band unused, and his personal representatives claim it. How much inheritance tax does the claim save?",
      options: ["£130,000", "£52,000", "£42,000", "£26,000"],
      answer: 1,
      wrong: { 0: "This is the band transferred, not the tax it saves.", 2: "This is the tax payable after the claim.", 3: "This values the saving at 20% instead of 40%." },
      why: "Transferred band = 40% x £325,000 = £130,000. Without it tax = £235,000 x 40% = £94,000; with it £105,000 x 40% = £42,000. Saving £52,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-11", o: "d2c", type: "num", marks: 2, diff: 2,
      stem: "Edmund died in 2008/09, when the nil rate band was £312,000. He left £78,000 to his daughter and the rest to his wife. He made no lifetime gifts. His wife dies in March 2026. How much of Edmund's band can be transferred to her estate? Give your answer to the nearest £.",
      answer: { value: 243750, dp: 0, unit: "£" },
      steps: [
        "Unused = (£312,000 - £78,000) ÷ £312,000 = 75%.",
        "Transferred = 75% x £325,000 = £243,750."
      ],
      why: "The unused share is measured against the band at the first death (£312,000) and applied to the band at the survivor's death (£325,000).",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-12", o: "d2c", type: "mc", marks: 2, diff: 1,
      stem: "Delia died in 2019 leaving her estate of £400,000, made up of shares and cash, to her children. She made no lifetime gifts. How much of her nil rate band can be transferred to her husband's estate when he dies?",
      options: ["£0", "£325,000", "£75,000", "£162,500"],
      answer: 0,
      wrong: { 1: "Her legacies to her children used the whole band.", 2: "This is the part of her estate above the band, which was taxed.", 3: "There is no automatic half share; the band was all used." },
      why: "Chargeable legacies of £400,000 used all of Delia's £325,000 band, so nothing is left to transfer.",
      rev: ['solve', 'fact']
    },
    // d2d: residence nil rate band
    {
      id: "d2d-01", o: "d2d", type: "num", marks: 2, diff: 1,
      stem: "Fenwick, a widower whose late wife's bands were fully used on her death, died in February 2026. He left his home, worth £280,000, and other assets of £400,000 to his son. He made no lifetime gifts. What inheritance tax is payable on his estate? Give your answer to the nearest £.",
      answer: { value: 72000, dp: 0, unit: "£" },
      steps: [
        "Chargeable estate = £280,000 + £400,000 = £680,000.",
        "Residence nil rate band = lower of £175,000 and £280,000 = £175,000.",
        "Tax = (£680,000 - £175,000 - £325,000) x 40% = £72,000."
      ],
      why: "A home left to a child qualifies for the residence nil rate band, set against the estate before the nil rate band.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-02", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Greta, who had never married, died in January 2026. She left her home, worth £300,000, and other assets of £450,000 to her niece. She made no lifetime gifts. What inheritance tax is payable on her estate?",
      options: ["£100,000", "£170,000", "£85,000", "£230,000"],
      answer: 1,
      wrong: { 0: "This gives the residence nil rate band, but a niece is not a direct descendant.", 2: "This uses the lifetime rate of 20%.", 3: "This deducts the residence band and leaves out the nil rate band." },
      why: "A niece is not a direct descendant, so there is no residence nil rate band. Tax = (£750,000 - £325,000) x 40% = £170,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-03", o: "d2d", type: "num", marks: 2, diff: 2,
      stem: "Hamish, who was divorced, died in March 2026. He left his flat, worth £140,000, where he had lived for 20 years, to his granddaughter and other assets of £520,000 to his son. He made no lifetime gifts. What inheritance tax is payable on his estate? Give your answer to the nearest £.",
      answer: { value: 78000, dp: 0, unit: "£" },
      steps: [
        "Chargeable estate = £140,000 + £520,000 = £660,000.",
        "Residence nil rate band = lower of £175,000 and £140,000 = £140,000.",
        "Tax = (£660,000 - £140,000 - £325,000) x 40% = £78,000."
      ],
      why: "The residence nil rate band cannot exceed the value of the home passing to direct descendants.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-04", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Imelda, who was divorced, died in December 2025. She left her home, worth £400,000 with a mortgage of £290,000 secured on it, to her son. What residence nil rate band is available?",
      options: ["£175,000", "£110,000", "£290,000", "£400,000"],
      answer: 1,
      wrong: { 0: "The band is capped at the home's value net of the mortgage.", 2: "This is the mortgage, not the value of the home passing.", 3: "The band is at most £175,000 and uses the value net of the mortgage." },
      why: "The home passing to her son is worth £400,000 - £290,000 = £110,000, which is below £175,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-05", o: "d2d", type: "mr", marks: 2, diff: 2,
      stem: "Jocasta died in 2026 and left her home to one of the following. Which TWO would allow the residence nil rate band to be claimed?",
      options: ["Her stepdaughter", "Her nephew", "Her brother", "Her grandson's wife", "Her best friend's son"],
      answer: [0, 3],
      wrong: { 1: "A nephew is not a direct descendant.", 2: "A brother is not a direct descendant.", 4: "A friend's child is not a direct descendant." },
      why: "Direct descendants include step-children and the spouses of children and grandchildren.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-06", o: "d2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the residence nil rate band true or false?",
      rows: [
        "It can be set against a gift made three years before death.",
        "The home must have been lived in by the deceased at some time.",
        "It is set against the estate before the ordinary nil rate band.",
        "A buy-to-let flat the deceased never lived in qualifies."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "The residence band is available only against the death estate, comes before the nil rate band, and needs a home the deceased lived in at some time.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-07", o: "d2d", type: "num", marks: 2, diff: 3,
      stem: "Kieran, who was divorced, died in January 2026. He left his home, worth £300,000, in equal shares to his son and his nephew, and the rest of his estate, worth £400,000, to his son. He made no lifetime gifts. What inheritance tax is payable on his estate? Give your answer to the nearest £.",
      answer: { value: 90000, dp: 0, unit: "£" },
      steps: [
        "Chargeable estate = £300,000 + £400,000 = £700,000.",
        "Home passing to his son = 50% x £300,000 = £150,000; residence band = £150,000.",
        "Tax = (£700,000 - £150,000 - £325,000) x 40% = £90,000."
      ],
      why: "Only the share of the home passing to a direct descendant counts towards the residence nil rate band.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-08", o: "d2d", type: "mc", marks: 2, diff: 3,
      stem: "Lavinia, who was divorced, gave £200,000 (after exemptions) to her son in 2023 and died in February 2026. She left her home, worth £350,000, and other assets of £300,000 to her daughter. What inheritance tax is payable on her estate?",
      options: ["£140,000", "£60,000", "£210,000", "£70,000"],
      answer: 0,
      wrong: { 1: "This ignores the failed PET, which uses part of the nil rate band.", 2: "This leaves out the residence nil rate band.", 3: "This uses the lifetime rate of 20%." },
      why: "The PET uses £200,000 of the nil rate band, leaving £125,000; it cannot use the residence band. Tax = (£650,000 - £175,000 - £125,000) x 40% = £140,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-09", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the residence nil rate band.\n1. A home left to the deceased's son-in-law can qualify.\n2. A home left to the deceased's sister can qualify.\nWhich of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a sister is not a direct descendant; statement 1 is right.", 2: "Statement 2 is wrong: a sister is not a direct descendant.", 3: "Statement 1 is right: the spouse of a child counts." },
      why: "Direct descendants include the spouses of children, so a son-in-law qualifies; brothers and sisters do not.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-10", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "In 2022 Mortimer gave his home, where he had lived for 30 years, to his daughter and moved into rented accommodation. He died in February 2026 owning only investments, which he left to his nephew. Is a residence nil rate band available?",
      options: ["Yes, £175,000 against the gift of the home", "Yes, £175,000 against his estate", "No, as the home is not part of his estate at death", "Yes, but only after seven years"],
      answer: 2,
      wrong: { 0: "The residence band is never available against lifetime gifts.", 1: "His estate contains no residence, so there is nothing for the band to apply to.", 3: "Survival does not create a residence band; it makes the PET exempt." },
      why: "Mortimer's estate at death holds no home, and all of it passes to his nephew, who is not a direct descendant, so there is nothing for a residence nil rate band to apply to.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-11", o: "d2d", type: "num", marks: 2, diff: 2,
      stem: "Nesta, who was divorced, died in January 2026. She left her home, worth £450,000 with a mortgage of £320,000, to her son and other assets of £500,000 to her daughter. She made no lifetime gifts. What inheritance tax is payable on her estate? Give your answer to the nearest £.",
      answer: { value: 70000, dp: 0, unit: "£" },
      steps: [
        "Chargeable estate = £450,000 - £320,000 + £500,000 = £630,000.",
        "Residence band = lower of £175,000 and £130,000 (home net of mortgage) = £130,000.",
        "Tax = (£630,000 - £130,000 - £325,000) x 40% = £70,000."
      ],
      why: "The mortgage reduces both the estate and the value of the home that the residence band can cover.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-12", o: "d2d", type: "match", marks: 2, diff: 2,
      stem: "Philomena left her home to each of the following people in turn, in four different versions of her will. In which versions would the residence nil rate band be available?",
      rows: ["Her foster daughter", "Her cousin", "Her daughter's husband", "Her unmarried partner"],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Foster children and the spouses of children count as direct descendants; cousins and unmarried partners do not.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-13", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT affect the amount of the residence nil rate band on Rupert's death?",
      options: ["A mortgage secured on his home", "The value of his home", "Who inherits his home", "Gifts he made in the seven years before death"],
      answer: 3,
      wrong: { 0: "The band is capped at the home's value net of the mortgage.", 1: "The band cannot exceed the value of the home.", 2: "The home must pass to direct descendants." },
      why: "Lifetime gifts use the ordinary nil rate band, never the residence band, so they do not change the residence band.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-14",
      o: "d2b",
      type: "num",
      marks: 2,
      diff: 3,
      stem: "Bertrand Okafor, who was divorced, died on 12 February 2026, leaving his whole estate to his sister. He made no lifetime gifts. At death he owned a house worth £380,000, bought with an endowment mortgage of £90,000, ISAs of £46,000, NS&I savings certificates of £20,000, bank deposits of £14,000 and a car of £9,000. He owed £2,000 on a credit card and income tax of £3,400. He had also promised his nephew £12,000 towards university fees, receiving nothing in return; nothing had been paid. His funeral cost £4,600. What is the inheritance tax payable on Bertrand's estate? Give your answer to the nearest £.",
      answer: { value: 53600, dp: 0, unit: "£" },
      steps: [
        "Assets: £380,000 + ISAs £46,000 + NS&I £20,000 + bank £14,000 + car £9,000 = £469,000; the endowment mortgage is not deducted, as the policy repays it.",
        "Deduct credit card £2,000, income tax £3,400 and funeral £4,600: chargeable estate £459,000. The promise is not an enforceable debt.",
        "No residence nil rate band: the house goes to his sister. Nil rate band £325,000.",
        "Tax = (£459,000 - £325,000) x 40% = £53,600."
      ],
      why: "ISAs and NS&I savings are in the estate; an endowment mortgage and a promise made for nothing in return are not deducted; debts owed and reasonable funeral costs are.",
      rev: []
    },
    {
      id: "d2b-15",
      o: "d2b",
      type: "mc",
      marks: 2,
      diff: 3,
      stem: "Cordelia Vance died on 10 November 2025, leaving her whole estate to her son. She owned her home, worth £450,000, with a repayment mortgage of £120,000, and a let flat worth £210,000 with an interest-only mortgage of £80,000. She also held ISAs of £35,000 and quoted shares of £60,000. She owed £1,200 for household bills, her funeral cost £3,800, and the executors' legal and probate fees came to £6,000. What is the value of Cordelia's chargeable estate?",
      options: ["£515,000", "£544,000", "£630,000", "£550,000"],
      answer: 3,
      wrong: {
        "0": "This leaves out the ISAs; they are free of income tax but are part of the estate.",
        "1": "This also deducts the executors' fees; costs of administering the estate are not deductible.",
        "2": "This leaves the interest-only mortgage undeducted; only an endowment mortgage is not deducted."
      },
      why: "Home £330,000 net + flat £130,000 net + ISAs £35,000 + shares £60,000 = £555,000, less bills £1,200 and funeral £3,800 = £550,000.",
      rev: []
    },
    {
      id: "d2b-16",
      o: "d2b",
      type: "mr",
      marks: 2,
      diff: 2,
      stem: "Emrys Lloyd-Baines died on 2 January 2026. Which TWO of the following are deducted in working out his chargeable estate?",
      options: [
        "An endowment mortgage on his flat, repaid at death by its policy",
        "A repayment mortgage on his home",
        "A promise to give £10,000 to his godson, made as a gift",
        "Fees of the solicitor administering the estate",
        "Income tax he owed for 2025/26"
      ],
      answer: [1, 4],
      wrong: {
        "0": "The endowment policy repays the loan at death, so it is not deducted.",
        "2": "A promise made for nothing in return is not legally enforceable, so it is not deducted.",
        "3": "Costs of administering the estate arise after death and are not deductible."
      },
      why: "Legally enforceable debts owed at death, such as a repayment mortgage and income tax owed, are deducted.",
      rev: []
    },
    {
      id: "d2b-17",
      o: "d2b",
      type: "match",
      marks: 2,
      diff: 2,
      stem: "Fenwick Mabry died on 20 March 2026. Are the following statements about his death estate true or false?",
      rows: [
        "His NS&I savings certificates are left out, as their interest is free of income tax",
        "His ISA investments are included at their value at death",
        "£5,000 he had promised a friend, for nothing in return, is deducted as a debt",
        "A loan secured on his house is deducted from the value of the house"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Freedom from income tax does not take savings out of the estate. A promise made without consideration is not an enforceable debt. A debt secured on a property is deducted from that property's value.",
      rev: []
    },
    {
      id: "d2b-18",
      o: "d2b",
      type: "num",
      marks: 2,
      diff: 3,
      stem: "Gwendolen Ashby, who never married, died on 5 March 2026 and left her whole estate to her daughter. She made no lifetime gifts. Her home, worth £420,000, had an endowment mortgage of £100,000, which the endowment policy repaid on her death. She also owned ISAs of £60,000 and bank deposits of £45,000. Her funeral cost £5,000. What is the inheritance tax payable on Gwendolen's estate? Give your answer to the nearest £.",
      answer: { value: 8000, dp: 0, unit: "£" },
      steps: [
        "Estate: home £420,000 (the endowment mortgage is not deducted) + ISAs £60,000 + bank £45,000 = £525,000; less funeral £5,000 = £520,000.",
        "The home goes to her daughter, a direct descendant: residence nil rate band = lower of £175,000 and £420,000 = £175,000.",
        "Nil rate band £325,000. Taxable = £520,000 - £175,000 - £325,000 = £20,000.",
        "Tax = £20,000 x 40% = £8,000."
      ],
      why: "An endowment mortgage is repaid by its policy, so it is not deducted; the ISAs are part of the estate; the residence nil rate band is set first, then the nil rate band.",
      rev: []
    },
    {
      id: "d2b-19",
      o: "d2b",
      type: "mc",
      marks: 2,
      diff: 2,
      stem: "Hallam Pryce died on 3 March 2026. His home, worth £500,000, was bought with an endowment mortgage of £150,000, and the endowment policy, payable on his death, repays the loan in full. His executors are preparing the inheritance tax account. How is the mortgage treated in working out his chargeable estate?",
      options: [
        "It is deducted from the home's value of £500,000",
        "It is not deducted, as the policy repays it at death",
        "Half of it is deducted, as the policy covers the rest",
        "It is deducted from the estate as a whole, not the home"
      ],
      answer: 1,
      wrong: {
        "0": "Only a mortgage the estate must repay, such as a repayment or interest-only mortgage, is deducted.",
        "2": "There is no partial deduction: the policy repays the whole loan.",
        "3": "A secured debt that is deducted comes off the property it is secured on; this one is not deducted at all."
      },
      why: "An endowment mortgage is repaid from the life policy at death, so the estate bears no debt and nothing is deducted.",
      rev: []
    }
  ],
  mtq: [
    {
      id: "mtq-d2-01", area: "d", o: ["d2a", "d2b", "d2d"],
      scenario: "Halvard, who was divorced, died on 12 February 2026. On 1 September 2019 he made a gift into a trust of £210,000 (gross, after exemptions); no lifetime tax was due. On 5 October 2022 he gave £160,000 (after exemptions) to his son. At his death he owned his home, worth £380,000, which he left to his daughter, and investments of £420,000. He owed £40,000 and his funeral cost £5,000. He left everything else to his son.",
      items: [
        {
          id: "mtq-d2-01-1", type: "num", marks: 2, diff: 3,
          stem: "What inheritance tax is payable on the gift of 5 October 2022 because of Halvard's death? Give your answer to the nearest £.",
          answer: { value: 14400, dp: 0, unit: "£" },
          steps: [
            "Band = £325,000 - £210,000 (CLT within seven years before the gift) = £115,000.",
            "(£160,000 - £115,000) x 40% = £18,000.",
            "Gift 3 years 4 months before death: taper relief 20%, so £18,000 x 80% = £14,400."
          ],
          why: "The 2019 CLT uses part of the band before the PET; taper relief for three to four years then cuts the tax by 20%.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What additional inheritance tax is payable on the gift into the trust of 1 September 2019 because of Halvard's death?",
          options: ["£42,000", "£84,000", "£16,800", "£0"],
          answer: 3,
          wrong: { 0: "This charges 20% on the whole gift; the gift is within the nil rate band.", 1: "This charges 40% on the whole gift, ignoring the nil rate band.", 2: "This applies 80% taper to a charge that does not arise." },
          why: "The CLT of £210,000 was within seven years of death but is covered by the £325,000 band at death, so no tax arises on it.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-01-3", type: "num", marks: 2, diff: 1,
          stem: "What is Halvard's chargeable death estate, before any nil rate bands? Give your answer to the nearest £.",
          answer: { value: 755000, dp: 0, unit: "£" },
          steps: [
            "Assets = £380,000 + £420,000 = £800,000.",
            "Less debts £40,000 and funeral £5,000 = £755,000.",
            "No legacy is exempt: none goes to a spouse."
          ],
          why: "Debts owed at death and reasonable funeral costs are deducted from the assets at death.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-01-4", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Halvard's death estate true or false?",
          rows: [
            "A residence nil rate band is available because his home passes to his daughter.",
            "The residence nil rate band can reduce the tax on the 2022 gift to his son.",
            "His funeral costs are deducted in working out his chargeable estate.",
            "The residence nil rate band is set against his estate after the ordinary nil rate band."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "The home passes to a direct descendant, so the residence band applies, to the estate only, and is set against it before the nil rate band. Reasonable funeral costs are deducted.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-01-5", type: "mc", marks: 2, diff: 3,
          stem: "What inheritance tax is payable on Halvard's death estate?",
          options: ["£186,000", "£232,000", "£302,000", "£116,000"],
          answer: 1,
          wrong: { 0: "This gives the estate the £115,000 band left for the 2022 gift, but that gift used it.", 2: "This leaves out the residence nil rate band.", 3: "This uses the lifetime rate of 20%." },
          why: "Chargeable estate £755,000 less residence band £175,000 = £580,000. Lifetime gifts of £370,000 in the seven years before death use the whole nil rate band. Tax = £580,000 x 40% = £232,000.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d2-02",
      area: "d",
      o: ["d2a", "d2b", "d2d", "d4a"],
      scenario: "Ottoline Brackenbury, who was long-term UK resident and divorced many years ago, died on 14 January 2026. She had made two lifetime gifts. On 1 May 2019 she gave £190,000 (after exemptions) into a trust for her grandchildren; no lifetime tax was due, as she had made no earlier gifts. On 1 August 2023 she gave £100,000 (after exemptions) to her son, Piers. At her death Ottoline owned the assets in the table. Her home had been bought with an endowment mortgage of £60,000, which the endowment policy repaid on her death. She owed £1,500 on a credit card and income tax of £2,700, and her funeral cost £4,800. In 2024 she had told her neighbour that she would give him £5,000 towards a new car; she received nothing in return and had not paid it. The executors' legal and probate fees are expected to be £7,000. Under her will, her home passes to her granddaughter, Imogen, Piers's daughter, and the rest of her estate to Piers. Piers, who is an executor, wants to know what is included in the estate, which nil rate bands are available, and when the tax must be paid. The estate is well under £2,000,000.",
      table: {
        caption: "Ottoline Brackenbury: assets at death",
        head: ["Asset", "Value (£)"],
        rows: [
          ["Home", "360,000"],
          ["Stocks and shares ISAs", "48,000"],
          ["NS&I premium bonds", "25,000"],
          ["Quoted shares", "140,000"],
          ["Bank deposits", "22,000"]
        ]
      },
      items: [
        {
          id: "mtq-d2-02-1",
          type: "mc",
          marks: 2,
          diff: 1,
          stem: "How are Ottoline's ISAs and NS&I premium bonds treated in her death estate?",
          options: [
            "Both are excluded, as their income is free of income tax",
            "Both are included at their value at death",
            "The ISAs are excluded; the premium bonds are included",
            "The premium bonds are excluded; the ISAs are included"
          ],
          answer: 1,
          wrong: {
            "0": "Freedom from income tax does not make an asset exempt from inheritance tax.",
            "2": "ISAs are exempt from income tax and capital gains tax only; they are in the estate.",
            "3": "NS&I products, like ISAs, are part of the estate."
          },
          why: "Everything the deceased owned at death is in the estate at market value; ISAs and NS&I savings are not exempt from inheritance tax.",
          rev: []
        },
        {
          id: "mtq-d2-02-2",
          type: "num",
          marks: 2,
          diff: 3,
          stem: "What is the value of Ottoline's chargeable estate? Give your answer to the nearest £.",
          answer: { value: 586000, dp: 0, unit: "£" },
          steps: [
            "Assets: £360,000 + £48,000 + £25,000 + £140,000 + £22,000 = £595,000; the endowment mortgage is not deducted.",
            "Deduct credit card £1,500, income tax £2,700 and funeral £4,800: £9,000.",
            "The promise to the neighbour is not an enforceable debt, and the executors' fees are not deductible.",
            "Chargeable estate = £586,000; no legacy is to a spouse."
          ],
          why: "Debts owed at death and reasonable funeral costs are deducted; an endowment mortgage, a promise made for nothing in return and administration costs are not.",
          rev: []
        },
        {
          id: "mtq-d2-02-3",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "What residence nil rate band is available against Ottoline's estate?",
          options: ["£0", "£175,000", "£300,000", "£360,000"],
          answer: 1,
          wrong: {
            "0": "A granddaughter is a direct descendant, so the band is available.",
            "2": "£300,000 is the home less the endowment mortgage; the band is capped at £175,000 in any case.",
            "3": "The band is the lower of the home's value and £175,000."
          },
          why: "The home passes to a direct descendant and the estate is under £2,000,000, so the band is the lower of £175,000 and the home's value of £360,000.",
          rev: []
        },
        {
          id: "mtq-d2-02-4",
          type: "mc",
          marks: 2,
          diff: 3,
          stem: "How much of the nil rate band is available against Ottoline's death estate?",
          options: ["£135,000", "£225,000", "£325,000", "£35,000"],
          answer: 3,
          wrong: {
            "0": "This deducts only the 2019 gift; the 2023 gift to Piers became chargeable on her death and also uses the band.",
            "1": "This deducts only the gift to Piers; the 2019 gift was made within 7 years before death.",
            "2": "Chargeable transfers in the 7 years before death reduce the band."
          },
          why: "Both gifts were within 7 years before death and are chargeable on death: £325,000 - £190,000 - £100,000 = £35,000.",
          rev: []
        },
        {
          id: "mtq-d2-02-5",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "By when must the inheritance tax on Ottoline's estate be paid, and by whom?",
          options: [
            "By 14 July 2026, by her personal representatives",
            "By 31 July 2026, by her personal representatives",
            "By 31 July 2026, by Piers and Imogen",
            "By 31 January 2027, by her personal representatives"
          ],
          answer: 1,
          wrong: {
            "0": "The due date is six months after the end of the month of death, not six months after the date of death.",
            "2": "The beneficiaries bear the tax, but the personal representatives pay it.",
            "3": "31 January is the self-assessment date; it does not apply to inheritance tax on an estate."
          },
          why: "Tax on a death estate is paid by the personal representatives by six months after the end of the month of death: 31 July 2026.",
          rev: []
        }
      ],
      rev: []
    }
  ],
  cr: [
    {
      id: "cr-d2-01", area: "d", o: ["d2a", "d1c", "d1d", "d4a"],
      scenario: "Marguerite died on 18 January 2026. She was long-term UK resident and had been divorced for many years. Her executors have asked for the inheritance tax on the lifetime gifts she made in the years before her death, set out below. She made no other lifetime gifts, and none at all before 10 May 2018.\n\nGift 1. On 10 May 2018 she gave £400,000 in cash into a trust for her grandchildren. Marguerite agreed to pay any lifetime tax herself, and paid it on time.\n\nGift 2. On 20 November 2021 she gave cash into a second trust, for her nieces and nephews. After the annual exemptions for 2021/22 and 2020/21, this was a chargeable transfer of £300,000. The trustees agreed to pay any lifetime tax, and paid it on time.\n\nGift 3. On 1 March 2022 she gave 3,000 of her 7,000 shares in Corbelle Ltd, an unquoted property investment company with 10,000 shares, to her daughter. Values per share in Corbelle Ltd on that date are shown in the table.\n\nThe nil rate band was £325,000 in every tax year from 2009/10 to 2025/26.",
      table: { caption: "Corbelle Ltd: value per share, 1 March 2022", head: ["Size of holding", "Value per share (£)"], rows: [["70%", 36], ["40%", 14], ["30%", 12]] },
      items: [
        {
          id: "cr-d2-01-1", type: "fill", marks: 3, diff: 2, unit: "£",
          stem: "Complete the lifetime inheritance tax computation for gift 1, made on 10 May 2018.",
          lines: [
            { t: "Value of gift", v: 400000 },
            { t: "Less: annual exemptions (2018/19 and 2017/18)", gap: { value: 6000, dp: 0 } },
            { t: "Net chargeable transfer", gap: { value: 394000, dp: 0 } },
            { t: "Nil rate band available, after gross chargeable transfers in the previous seven years", gap: { value: 325000, dp: 0 } },
            { t: "Lifetime inheritance tax payable by Marguerite", gap: { value: 17250, dp: 0 } },
            { t: "Gross chargeable transfer", gap: { value: 411250, dp: 0 }, total: true }
          ],
          steps: [
            "Marguerite made no gifts before 10 May 2018, so the annual exemptions for 2018/19 and 2017/18 are both available: £3,000 x 2 = £6,000.",
            "Net chargeable transfer = £400,000 - £6,000 = £394,000.",
            "No chargeable transfers in the seven years before the gift: the whole £325,000 band is available.",
            "Excess = £394,000 - £325,000 = £69,000; Marguerite pays, so tax = £69,000 x 20/80 = £17,250.",
            "Gross chargeable transfer = £394,000 + £17,250 = £411,250. Made 7 years 8 months before her death, gift 1 bears no further tax on death."
          ],
          why: "Annual exemptions come off first; the lifetime tax is grossed up at 20/80 because the giver pays it, and the gross transfer is the net gift plus that tax.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d2-01-2", type: "fill", marks: 3, diff: 3, unit: "£",
          stem: "Complete the computation of the additional inheritance tax payable on gift 2 as a result of Marguerite's death.",
          lines: [
            { t: "Chargeable transfer (the trustees paid the lifetime tax)", v: 300000 },
            { t: "Nil rate band available, after gross chargeable transfers in the seven years before the gift", gap: { value: 0, dp: 0 } },
            { t: "Inheritance tax at 40%, before taper relief", gap: { value: 120000, dp: 0 } },
            { t: "Taper relief percentage", gap: { choose: ["20%", "40%", "60%", "80%"], answer: 1 } },
            { t: "Inheritance tax after taper relief", gap: { value: 72000, dp: 0 } },
            { t: "Less: lifetime tax paid by the trustees", gap: { value: 60000, dp: 0 } },
            { t: "Additional inheritance tax payable", gap: { value: 12000, dp: 0 }, total: true }
          ],
          steps: [
            "Gift 1 was made within seven years before 20 November 2021. Its gross transfer (at least the £394,000 net gift) exceeds the £325,000 band at death, so no band is left for gift 2.",
            "Death tax = £300,000 x 40% = £120,000.",
            "Gift 2 was 4 years 1 month before death: taper relief 40%, so £120,000 x 60% = £72,000.",
            "Lifetime tax: gift 1 had also used the whole band in lifetime, and the trustees paid, so no grossing up: £300,000 x 20% = £60,000.",
            "Additional tax = £72,000 - £60,000 = £12,000."
          ],
          why: "On death the gift is taxed at 40% using the band at death less earlier chargeable gifts in its seven-year look-back, then taper relief, then the lifetime tax is deducted.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d2-01-3", type: "fill", marks: 2, diff: 3, unit: "£",
          stem: "Complete the computation of the inheritance tax payable on gift 3 as a result of Marguerite's death.",
          lines: [
            { t: "Transfer of value of the Corbelle Ltd shares", gap: { value: 196000, dp: 0 } },
            { t: "Less: annual exemptions", gap: { value: 0, dp: 0 } },
            { t: "Nil rate band available", gap: { value: 0, dp: 0 } },
            { t: "Inheritance tax payable, after taper relief", gap: { value: 62720, dp: 0 }, total: true }
          ],
          steps: [
            "Before: 7,000 x £36 = £252,000; after: 4,000 x £14 = £56,000; fall in value = £196,000.",
            "The annual exemptions for 2021/22 and 2020/21 were used by gift 2, so none is left.",
            "Gifts 1 and 2 are within seven years before 1 March 2022 and use the whole band.",
            "Tax = £196,000 x 40% = £78,400; gift 3 years 10 months before death: taper relief 20%, so £78,400 x 80% = £62,720."
          ],
          why: "The PET is measured by the fall in Marguerite's estate; it failed on her death, found no band left, and gets 20% taper relief.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d2-01-4", type: "write", marks: 2, diff: 2,
          stem: "State who must pay the inheritance tax arising on Marguerite's death on gifts 2 and 3, and the date by which it is due.",
          guide: [
            { p: "The trustees of the second trust pay the additional £12,000 on gift 2.", m: 1 },
            { p: "Marguerite's daughter, the recipient of the shares, pays the £62,720 on gift 3.", m: 1 },
            { p: "Both amounts are due by 31 July 2026, six months after the end of the month of death.", m: 1 },
            { p: "The executors do not pay this tax out of the estate; they pay only the tax on the death estate.", m: 1 }
          ],
          model: "The tax arising on death on lifetime gifts is paid by the recipients, not by the executors, who pay only the tax on the death estate. So the trustees of the second trust must pay the additional £12,000 on gift 2, and Marguerite's daughter must pay the £62,720 on the Corbelle Ltd shares she received (gift 3). Both amounts are due six months after the end of the month of death, which is by 31 July 2026.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-d2-02", area: "d", o: ["d2b", "d2c", "d2d", "d3a", "d3b"],
      scenario: "Ambrose died on 25 January 2026. He was long-term UK resident. His wife, Imogen, had died on 14 May 2021, when the nil rate band was £325,000 and the residence nil rate band £175,000. In her will Imogen left her half share of the family home, valued at £215,000, to their son; this used all of her residence nil rate band and £40,000 of her nil rate band. She also left cash of £57,500 to her sister, and everything else to Ambrose. She had made no lifetime gifts. Ambrose's personal representatives will claim any unused nil rate band of Imogen's; none of her residence nil rate band is left to transfer.\n\nOn 8 September 2022 Ambrose gave £53,000 in cash to his granddaughter on her wedding day. He made no other lifetime gifts.\n\nAt his death Ambrose owned the assets shown in the table. He owed income tax of £3,200 and £10,000 on a personal loan, and his funeral cost £5,800. In his will he left his half share of the family home, where he lived until his death, to his daughter, and the rest of his estate to his son.\n\nAmbrose's son has asked how his father could have lowered the inheritance tax on his estate, as he is thinking about his own plans.",
      table: { caption: "Ambrose: assets at death", head: ["Asset", "Value (£)"], rows: [["Half share of the family home", "230,000"], ["Investment portfolio", "610,000"], ["Bank accounts", "48,000"], ["Policy on his own life, paid to his estate", "36,000"], ["Car", "14,000"]] },
      items: [
        {
          id: "cr-d2-02-1", type: "fill", marks: 7, diff: 3, unit: "£",
          stem: "Complete the inheritance tax computation on Ambrose's death estate, including the nil rate band transferred from Imogen and the gift to his granddaughter. Imogen's nil rate band was used only by the £40,000 of her home share above her residence nil rate band and by her legacy to her sister.",
          lines: [
            { t: "Nil rate band transferred from Imogen", head: true },
            { t: "Imogen's nil rate band at her death", v: 325000 },
            { t: "Nil rate band used by Imogen", gap: { value: 97500, dp: 0 } },
            { t: "Unused percentage of her nil rate band (%)", gap: { value: 70, dp: 0 } },
            { t: "Nil rate band transferred to Ambrose", gap: { value: 227500, dp: 0 } },
            { t: "Gift to his granddaughter, 8 September 2022", head: true },
            { t: "Value of gift", v: 53000 },
            { t: "Less: marriage exemption", gap: { value: 2500, dp: 0 } },
            { t: "Less: annual exemptions (2022/23 and 2021/22)", gap: { value: 6000, dp: 0 } },
            { t: "Chargeable transfer (a failed potentially exempt transfer)", gap: { value: 44500, dp: 0 } },
            { t: "Death estate", head: true },
            { t: "Assets at death", v: 938000 },
            { t: "Less: income tax, loan and funeral expenses", v: 19000 },
            { t: "Chargeable estate", gap: { value: 919000, dp: 0 } },
            { t: "Less: residence nil rate band", gap: { value: 175000, dp: 0 } },
            { t: "Less: nil rate band available (own and transferred, less the chargeable transfer above)", gap: { value: 508000, dp: 0 } },
            { t: "Inheritance tax payable at 40%", gap: { value: 94400, dp: 0 }, total: true }
          ],
          steps: [
            "Imogen's band used = £40,000 (the part of the home share above her residence band) + £57,500 (legacy to her sister) = £97,500; the residue to Ambrose was exempt and used none.",
            "Unused = (£325,000 - £97,500) ÷ £325,000 = 70%; transferred = 70% x £325,000 (the band at Ambrose's death) = £227,500.",
            "Wedding gift: £53,000 - £2,500 (marriage, grandparent) - £3,000 (2022/23) - £3,000 (2021/22) = £44,500, a PET that failed on his death; it is within the band, so no tax arises on it.",
            "Chargeable estate = £938,000 - £3,200 - £10,000 - £5,800 = £919,000; no legacy is exempt.",
            "Residence band = lower of £175,000 and £230,000 (the home share passing to his daughter) = £175,000.",
            "Nil rate band = £325,000 + £227,500 - £44,500 = £508,000.",
            "Tax = (£919,000 - £175,000 - £508,000) x 40% = £236,000 x 40% = £94,400."
          ],
          why: "The first spouse's unused percentage is applied to the band at the survivor's death; the residence band comes first, then the nil rate band, reduced by chargeable transfers in the seven years before death.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d2-02-2", type: "write", marks: 3, diff: 2,
          stem: "Explain briefly how Ambrose could have reduced the inheritance tax on his estate by planning in his lifetime.",
          guide: [
            { p: "Lifetime gifts to his son or grandchildren of part of the £610,000 portfolio, survived by seven years, would have left the estate entirely: each £1 given would save 40p of tax.", m: 1 },
            { p: "Giving about £236,000 more in this way, early enough, would have removed the whole £94,400 of tax.", m: 1 },
            { p: "Even if he died within seven years, gifts more than three years before death would get taper relief, and their value is frozen at the date of the gift, so later growth stays out of the estate.", m: 1 },
            { p: "He could have used his £3,000 annual exemption every year (and the year before's unused one), saving £1,200 of tax for each £3,000 given, and made small gifts of up to £250 a person each year.", m: 1 },
            { p: "Regular gifts out of surplus income would have been exempt at once, with no seven-year wait.", m: 1 },
            { p: "Gifts to his grandchildren rather than his son would skip a generation, so the same wealth is not taxed again on the son's death.", m: 1 },
            { p: "Leaving his home share to his daughter already secures the £175,000 residence nil rate band, saving £70,000; leaving it to anyone other than a direct descendant would have lost it.", m: 1 },
            { p: "Writing the life policy in trust for his children would have kept its £36,000 proceeds out of his estate, saving £14,400.", m: 1 },
            { p: "Lifetime gifts of investments are disposals for capital gains tax, which is not charged on death, so the tax saved should be weighed against any gains.", m: 1 }
          ],
          model: "Ambrose's estate paid £94,400 because £236,000 of it was above his bands. He could have reduced this by giving away part of his £610,000 investment portfolio during his life. A gift to an individual is a potentially exempt transfer: if he had survived it by seven years, it would have left his estate entirely, saving 40% of its value, so gifts of about £236,000 made early enough would have removed the whole charge. If he died within seven years, gifts made more than three years before death would still get taper relief, and their value would be frozen at the date of the gift. Giving to his grandchildren rather than his son would also stop the same wealth being taxed again on his son's death. He could have used his £3,000 annual exemption every year, saving £1,200 of tax on each, and made regular gifts out of surplus income, which are exempt at once. Leaving his home share to his daughter was right, as it secured the residence nil rate band. Against these savings, lifetime gifts of investments are disposals for capital gains tax, which death does not trigger, so any gains should be checked first.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
