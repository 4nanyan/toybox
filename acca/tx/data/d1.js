// ACCA TX-UK part D1: Transfers of value. Original content (see acca/tools/FORMAT.md). Finance Act 2025, tax year 2025/26.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).d1 = {
  lessons: {
    d1a: {
      cap: "Who is chargeable",
      tldr: "Inheritance tax falls on individuals: a long-term UK resident is charged on assets worldwide.",
      icon: "people",
      points: [
        { h: "Individuals only", t: "Inheritance tax (IHT) is charged on **transfers of value made by individuals**: gifts in their lifetime and the estate they leave at death. A company that gives an asset away does not pay IHT." },
        { h: "Two occasions", t: "IHT can arise **in lifetime**, on a gift into a trust when it is made, and **on death**, on the estate and on gifts made in the seven years before death." },
        { h: "Long-term UK residents", t: "From 6 April 2025 the test is **long-term UK residence**, which replaced domicile. A long-term UK resident is charged on **worldwide** assets, wherever they are." },
        { h: "The test itself", t: "Broadly, long-term residence means UK residence in at least 10 of the previous 20 tax years. The detailed rules are outside TX: a question says whether a person is long-term UK resident." },
        { h: "Each person separately", t: "Spouses and civil partners are taxed **separately**: each has an own estate, own exemptions and own nil rate band, though gifts between them are exempt." }
      ],
      visual: {
        kind: "compare", title: "A long-term UK resident's assets",
        cols: ["In the UK", "Abroad"],
        rows: [
          { h: "A house or flat", cells: ["Chargeable", "Chargeable"] },
          { h: "A bank account", cells: ["Chargeable", "Chargeable"] },
          { h: "Shares in a company", cells: ["Chargeable", "Chargeable"] }
        ]
      },
      terms: [
        { t: "Inheritance tax", d: "A tax on gifts made by individuals in their lifetime and on the value of what they leave when they die." },
        { t: "Long-term UK resident", d: "An individual who has been UK resident for long enough (broadly 10 of the last 20 tax years) to be charged to inheritance tax on assets worldwide." },
        { t: "Estate", d: "Everything a person owns, less what they owe, at a given time; on death it is taxed as a final transfer." }
      ],
      example: {
        scenario: "Aurelio died in January 2026. He was long-term UK resident. He owned a flat in the UK worth £380,000, a holiday home abroad worth £210,000, a UK bank account of £45,000 and shares in an overseas company worth £90,000. His wife owns their family home in her own name.",
        steps: [
          "Aurelio is long-term UK resident, so his worldwide assets are within the charge.",
          "UK flat £380,000 + holiday home abroad £210,000 + UK bank account £45,000 + overseas shares £90,000 = £725,000.",
          "His wife's home is in her own estate, not his: spouses are taxed separately."
        ],
        answer: "All £725,000 of Aurelio's own assets are within the charge to inheritance tax."
      },
      traps: [
        { wrong: "Domicile decides whether assets abroad are taxed.", right: "From 6 April 2025 the test is long-term UK residence." },
        { wrong: "Companies pay IHT on gifts they make.", right: "IHT is a tax on individuals' transfers; a company's disposals fall under corporation tax." },
        { wrong: "A married couple has one joint estate.", right: "Each spouse has their own estate and nil rate band." }
      ],
      check: {
        q: "A long-term UK resident dies owning a house abroad. Is the house within the charge to inheritance tax?",
        options: ["Yes, worldwide assets are charged", "No, only UK assets are charged", "Only if it was let out"],
        answer: 0,
        why: "A long-term UK resident is charged to inheritance tax on assets wherever they are situated."
      }
    },
    d1b: {
      cap: "Transfers of value",
      tldr: "A gift that lowers the giver's estate is a transfer of value: exempt, a PET (to a person) or a CLT (into a trust).",
      icon: "arrows",
      points: [
        { h: "Transfer of value", t: "A **transfer of value** is a gift or other disposition that makes the giver's estate worth less. A sale at full market value is not one; a sale for less than market value is, by the shortfall." },
        { h: "Exempt transfers", t: "Some transfers are **exempt** and never taxed, such as gifts to a spouse or civil partner and gifts covered by the annual, small gifts and other exemptions." },
        { h: "Potentially exempt transfers", t: "A lifetime gift by an individual **to another individual** that is not exempt is a **PET**. No tax is due when it is made, and it becomes fully exempt if the giver survives seven years." },
        { h: "PETs that fail", t: "If the giver dies **within seven years**, the PET becomes chargeable: tax is worked out at the death rate, with taper relief if the gift was more than three years before death." },
        { h: "Chargeable lifetime transfers", t: "A lifetime gift that is neither exempt nor a PET is a **CLT**. At TX this means a gift **into a trust**. Lifetime tax at 20% may be due at once, and more if death follows within seven years." },
        { h: "The death estate", t: "On death, the whole estate is treated as a final transfer of value made just before death, and taxed at the death rate after the available bands." }
      ],
      visual: {
        kind: "compare", title: "The three kinds of lifetime transfer",
        cols: ["Exempt", "PET", "CLT"],
        rows: [
          { h: "Example", cells: ["Gift to a spouse", "Gift to a son", "Gift to a trust"] },
          { h: "Tax when made", cells: ["None", "None", "20% above the band"] },
          { h: "Death within 7 years", cells: ["Still none", "Taxed at death rates", "Extra tax at death rates"] },
          { h: "Survives 7 years", cells: ["None", "Fully exempt", "No more tax"] }
        ]
      },
      terms: [
        { t: "Transfer of value", d: "A gift or other disposition by which the value of a person's estate falls." },
        { t: "Potentially exempt transfer", d: "A lifetime gift by an individual to another individual that is taxed only if the giver dies within seven years." },
        { t: "Chargeable lifetime transfer", d: "A lifetime gift that is neither exempt nor a PET, such as a gift into a trust, which may be taxed when made." },
        { t: "Exempt transfer", d: "A transfer on which no inheritance tax is ever charged, such as a gift to a spouse or civil partner." }
      ],
      example: {
        scenario: "On 1 August 2025 Bronwen gave £100,000 to her husband, £60,000 to her daughter and £200,000 into a trust for her grandchildren. She also sold a field worth £90,000 to her nephew for £50,000.",
        steps: [
          "The gift to her husband is exempt: gifts between spouses are not taxed.",
          "The £60,000 to her daughter is a gift to an individual: a PET, with no tax now.",
          "The £200,000 into a trust is a CLT: lifetime tax may be due now.",
          "The field was sold for £40,000 less than its value, so £40,000 is a transfer of value to her nephew, also a PET.",
          "Annual exemptions would then reduce the PETs and the CLT in the order the gifts were made."
        ],
        answer: "One exempt transfer, two PETs (£60,000 and £40,000) and one CLT of £200,000, all before annual exemptions."
      },
      traps: [
        { wrong: "A PET is taxed when made.", right: "It is taxed only if the giver dies within seven years." },
        { wrong: "A gift to a trust is a PET.", right: "At TX a gift into a trust is a chargeable lifetime transfer." },
        { wrong: "Selling an asset to a relative is never a gift.", right: "A sale below market value is a transfer of value of the shortfall." },
        { wrong: "Lifetime tax on a CLT is refunded if the giver survives seven years.", right: "It is never refunded; survival simply means no further tax." }
      ],
      check: {
        q: "Delia gives £50,000 to her nephew. What kind of transfer is this?",
        options: ["An exempt transfer", "A potentially exempt transfer", "A chargeable lifetime transfer"],
        answer: 1,
        why: "A lifetime gift by one individual to another that no exemption covers is a potentially exempt transfer."
      }
    },
    d1c: {
      cap: "Fall in value",
      tldr: "A gift is measured by how much the giver's estate falls, which can be more than the value of what the recipient gets.",
      icon: "chart",
      points: [
        { h: "Loss to the giver", t: "The value transferred is the **fall in value of the giver's estate**: the estate's value just before the gift less its value just after. What the recipient gains does not decide it." },
        { h: "Usually the same", t: "For cash or a single asset such as a painting, the fall in value is simply the **market value** of what is given." },
        { h: "Shares and control", t: "With unquoted shares, a holding that gives **control** is worth more per share. Giving away shares that take the giver below a controlling stake can cut the estate by far more than the shares given are worth." },
        { h: "Working it out", t: "Value the giver's whole holding **before** at the price per share for that size of holding, then the holding left **after** at its own price per share. The difference is the transfer of value." },
        { h: "Sales below value", t: "If the giver receives something, deduct it: the fall is the value given up less the price received. A sale at full value leaves the estate unchanged." },
        { h: "Then exemptions", t: "Exemptions, such as the annual exemption, are deducted from the fall in value to give the **chargeable** amount of the PET or CLT." },
        { h: "Same gift, two values", t: "For **CGT** a gift is a disposal at the **market value of the shares given** (priced for that size of holding). For **IHT** it is the **fall in the estate**. Work out each separately." }
      ],
      visual: {
        kind: "flow", title: "Measuring a gift of shares",
        steps: [
          { h: "Before", t: "Whole holding x price per share for that holding" },
          { h: "After", t: "Holding left x price per share for that holding" },
          { h: "Fall in value", t: "Before less after" },
          { h: "Less exemptions", t: "Annual and any other exemptions" },
          { h: "Chargeable transfer", t: "The PET or CLT that is taxed" }
        ]
      },
      terms: [
        { t: "Diminution in value", d: "The fall in the value of the giver's estate caused by a gift; this is the value transferred for inheritance tax." },
        { t: "Controlling holding", d: "A shareholding of more than half of a company's voting shares, worth more per share than a smaller stake." },
        { t: "Unquoted shares", d: "Shares in a company that are not listed on a stock exchange, valued by the size of the holding." }
      ],
      example: {
        scenario: "Cosmo owns 6,500 of the 10,000 shares in Pellbrook Ltd, an unquoted company. Values per share: a 65% holding £40, a 45% holding £18, a 20% holding £10. He gives 2,000 shares to his son.",
        steps: [
          "Before the gift: 6,500 x £40 = £260,000.",
          "After the gift he holds 4,500 shares (45%): 4,500 x £18 = £81,000.",
          "Fall in value = £260,000 - £81,000 = £179,000.",
          "The shares his son receives are worth only 2,000 x £10 = £20,000, but that is not the measure.",
          "Annual exemptions are then deducted from £179,000."
        ],
        answer: "The transfer of value is £179,000, before exemptions, because Cosmo lost control of Pellbrook."
      },
      traps: [
        { wrong: "The gift is valued at what the recipient receives.", right: "It is the fall in value of the giver's estate." },
        { wrong: "Price the shares given at the price for the giver's whole holding.", right: "Value the holding before and the holding after, each at its own price." },
        { wrong: "Exemptions come off before measuring the fall.", right: "Measure the fall first, then deduct exemptions." },
        { wrong: "A sale to a relative at full value is a gift.", right: "The estate does not fall, so there is no transfer of value." },
        { wrong: "Use one value for the gift for both CGT and IHT.", right: "CGT takes the market value of the shares given; IHT takes the fall in the estate, which can be far larger." }
      ],
      check: {
        q: "Lucan gives his daughter a painting worth £30,000. What is the transfer of value, before exemptions?",
        options: ["£30,000", "£27,000", "£0"],
        answer: 0,
        why: "For a single asset such as a painting, the fall in the giver's estate is its market value, £30,000."
      }
    },
    d1d: {
      cap: "Seven-year look-back",
      tldr: "Each chargeable gift uses the nil rate band left after gross chargeable transfers in the seven years before it.",
      icon: "cycle",
      points: [
        { h: "Look back from each gift", t: "For every chargeable transfer, the nil rate band is reduced by **gross chargeable transfers made in the seven years before that gift**, taken in date order." },
        { h: "Lifetime tax", t: "When lifetime tax on a CLT is worked out, only earlier **CLTs** count: PETs are treated as exempt while the giver is alive." },
        { h: "Tax on death", t: "On death, PETs made in the seven years before death become chargeable, so they **also** count in the look-back for later gifts and for the estate." },
        { h: "Old gifts still count", t: "A CLT made **more than seven years before death** is not taxed again, but it still reduces the band for a later gift made within seven years after it." },
        { h: "Exempt PETs never count", t: "A PET made more than seven years before death is exempt for ever: it never reduces the nil rate band of any later gift." },
        { h: "Which band", t: "**Lifetime tax** uses the band of the year of the gift; **tax on death** uses the band at death (£325,000 in 2025/26, as every year since 2009/10). A question gives any earlier band." },
        { h: "The estate", t: "The band left for the death estate is £325,000 less gross chargeable transfers in the seven years before death." }
      ],
      visual: {
        kind: "flow", title: "Finding the nil rate band for a gift",
        steps: [
          { h: "Pick the band", t: "Year of gift (lifetime) or of death (on death)" },
          { h: "Look back seven years", t: "From the date of this gift" },
          { h: "Add earlier transfers", t: "CLTs, plus failed PETs on death" },
          { h: "Band available", t: "Band less those transfers, never below nil" }
        ]
      },
      terms: [
        { t: "Nil rate band", d: "The amount of chargeable transfers taxed at 0%: £325,000 for 2025/26." },
        { t: "Gross chargeable transfer", d: "The value of a chargeable transfer after exemptions, including any lifetime tax the giver paid on it." },
        { t: "Seven-year accumulation", d: "The rule that each chargeable transfer shares the nil rate band with chargeable transfers made in the seven years before it." }
      ],
      example: {
        scenario: "Dorian made a CLT of £190,000 (gross, after exemptions) on 1 June 2018 and a PET of £240,000 (after exemptions) on 1 September 2022. He died on 1 March 2026.",
        steps: [
          "The CLT was 7 years 9 months before death: it is not taxed again on death.",
          "The PET was 3 years 6 months before death, so it is now chargeable.",
          "Look back seven years from 1 September 2022: the CLT of 1 June 2018 is within that period.",
          "Band for the PET on death = £325,000 - £190,000 = £135,000.",
          "Band for the estate = £325,000 less transfers in the seven years before death (the PET of £240,000) = £85,000."
        ],
        answer: "£135,000 of the band is available against the PET and £85,000 against the estate."
      },
      traps: [
        { wrong: "Look back seven years from the date of death for every gift.", right: "Each gift looks back seven years from its own date." },
        { wrong: "PETs reduce the band for lifetime tax on a later CLT.", right: "While the giver is alive, PETs are treated as exempt." },
        { wrong: "A CLT made more than seven years before death can be ignored.", right: "It can still use up band for a later gift made within seven years of it." },
        { wrong: "Tax on death uses the band in force when the gift was made.", right: "It uses the band at the date of death." }
      ],
      check: {
        q: "When lifetime tax on a CLT is worked out, which earlier gifts reduce the nil rate band?",
        options: ["CLTs in the previous seven years", "All gifts ever made", "PETs in the previous seven years"],
        answer: 0,
        why: "During the giver's life PETs are treated as exempt, so only CLTs in the seven years before the gift count."
      }
    }
  },
  questions: [
    // d1a: who is chargeable
    {
      id: "d1a-01", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "Harriet, who is long-term UK resident, died in December 2025. She owned a house in the UK, a villa abroad and a bank account with an overseas bank. Which of these assets are within the charge to inheritance tax on her death?",
      options: ["The UK house only", "The UK house and the overseas bank account only", "All three assets", "The villa and the overseas bank account only"],
      answer: 2,
      wrong: { 0: "A long-term UK resident is charged on assets abroad too, not just UK assets.", 1: "The villa abroad is also charged: worldwide assets count for a long-term UK resident.", 3: "The UK house is chargeable too: a long-term UK resident is charged on UK assets as well as those abroad." },
      why: "Harriet is long-term UK resident, so her worldwide estate is within the charge to inheritance tax, wherever each asset is situated.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-02", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "Teodor and his wife Amaka are both long-term UK resident. Teodor owns a flat in London in his sole name, and the couple own a house abroad in equal shares. Teodor dies in 2026. Which assets are within the charge to inheritance tax on his death?",
      options: ["The flat and half of the house abroad", "The flat only", "The flat and the whole house abroad", "Half of the house abroad only"],
      answer: 0,
      wrong: { 1: "A long-term UK resident is charged on assets abroad too, so his share of the house counts.", 2: "Amaka's half of the house is in her own estate, not Teodor's.", 3: "The London flat is his and is chargeable as well." },
      why: "Spouses are taxed separately, each on their own estate. As a long-term UK resident Teodor is charged on his worldwide assets: his flat and his half share of the house abroad.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-03", o: "d1a", type: "num", marks: 2, diff: 2,
      stem: "Ilse died in February 2026. She was long-term UK resident. The assets she and her husband owned at her death are shown below. What is the total value of Ilse's assets within the charge to inheritance tax? Give your answer to the nearest £.",
      table: { caption: "Ilse and her husband: assets at her death", head: ["Asset", "Value (£)"], rows: [["Flat in the UK, owned by Ilse", "400,000"], ["House abroad, owned by Ilse", "250,000"], ["Shares in a UK company, owned by Ilse", "60,000"], ["Account with an overseas bank, in Ilse's name", "30,000"], ["Car, owned by her husband", "20,000"]] },
      answer: { value: 740000, dp: 0, unit: "£" },
      steps: [
        "Ilse is long-term UK resident, so all her own assets count, in the UK and abroad.",
        "£400,000 + £250,000 + £60,000 + £30,000 = £740,000.",
        "Her husband's car is in his own estate, not hers."
      ],
      why: "A long-term UK resident is charged on worldwide assets, so the house abroad and the overseas account count. Spouses are taxed separately, so the husband's car is left out.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-04", o: "d1a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following could give rise to a charge to inheritance tax?",
      options: [
        "Kelderwood Ltd gives a building to a local sports club",
        "An individual gives shares into a trust for her grandchildren",
        "An individual dies owning a house and investments",
        "Kelderwood Ltd pays a dividend to its shareholders",
        "An individual sells his car to a stranger at full market value"
      ],
      answer: [1, 2],
      wrong: { 0: "Inheritance tax is charged on transfers by individuals, not by companies.", 3: "A dividend paid by a company is not a transfer of value by an individual.", 4: "A sale at full market value does not reduce the seller's estate, so it is not a transfer of value." },
      why: "Inheritance tax arises on individuals' lifetime gifts, such as a gift into a trust, and on the estate an individual leaves at death.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-05", o: "d1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about who is chargeable to inheritance tax true or false?",
      rows: [
        "A company that gives an asset away pays inheritance tax on it.",
        "A long-term UK resident is charged on assets abroad as well as in the UK.",
        "Inheritance tax can only arise on an individual's death.",
        "A husband and wife each have their own estate for inheritance tax."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Inheritance tax falls on individuals, in lifetime on gifts into trusts as well as on death. Long-term UK residents are charged on worldwide assets. Spouses are taxed separately, each with an own estate.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-06", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Kasimir was born abroad to parents who lived abroad, but he has lived in the UK for the last 15 years and is long-term UK resident. He dies in 2026 owning assets in the UK and abroad. Which assets are within the charge to inheritance tax?",
      options: ["Only his UK assets, as he was born abroad", "Only the assets he brought into the UK", "None, until he has lived in the UK for 20 years", "All his assets, in the UK and abroad"],
      answer: 3,
      wrong: { 0: "Place of birth and domicile no longer decide this: long-term UK residence does.", 1: "There is no rule limiting the charge to assets brought into the UK.", 2: "He is already long-term UK resident; no 20-year wait applies." },
      why: "From 6 April 2025 long-term UK residence, not domicile or place of birth, decides the charge on overseas assets. As a long-term UK resident Kasimir is charged on all his assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-07", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about inheritance tax.\n1. Inheritance tax can be payable while the individual making a gift is still alive.\n2. Inheritance tax is charged on gifts made by companies.\nWhich of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: companies are not chargeable; statement 1 is right.", 2: "Statement 2 is wrong: inheritance tax is a tax on individuals' transfers.", 3: "Statement 1 is right: lifetime tax can be due on a gift into a trust." },
      why: "Lifetime tax can be due when an individual makes a chargeable lifetime transfer, such as a gift into a trust. Companies are not chargeable to inheritance tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-08", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Zelda, a long-term UK resident, gives her holiday flat abroad to her son in October 2025. How is the gift treated for inheritance tax?",
      options: ["It is outside inheritance tax, as the flat is abroad", "It is a potentially exempt transfer", "It is exempt, as it is a gift to her son", "It is a chargeable lifetime transfer"],
      answer: 1,
      wrong: { 0: "A long-term UK resident is charged on assets abroad too.", 2: "There is no exemption for gifts to children; only certain gifts, such as those to a spouse, are exempt.", 3: "A gift to an individual is a PET; a CLT is a gift into a trust." },
      why: "As a long-term UK resident, Zelda's overseas flat is within the charge. A gift to another individual is a potentially exempt transfer.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-09", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Rowan is long-term UK resident. Which of the following is NOT within the charge to inheritance tax on Rowan's death?",
      options: ["A house abroad in Rowan's name", "Shares in an overseas company owned by Rowan", "A house in the UK owned by Rowan's wife alone", "A current account with a UK bank in Rowan's name"],
      answer: 2,
      wrong: { 0: "A long-term UK resident is charged on assets abroad too.", 1: "Overseas shares are part of a long-term UK resident's worldwide estate.", 3: "A UK bank account in his name is part of his estate." },
      why: "Rowan is charged on his own worldwide assets. Spouses are taxed separately, so a house owned by his wife alone is in her estate, not his.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-10", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "Quentin, who is long-term UK resident, dies owning the assets shown below. What is the total value of his assets within the charge to inheritance tax?",
      table: { caption: "Quentin: assets at death", head: ["Asset", "Value (£)"], rows: [["House in the UK", "350,000"], ["Shares in an overseas company", "80,000"], ["Apartment abroad", "120,000"], ["Cash in a UK bank", "15,000"]] },
      options: ["£365,000", "£565,000", "£445,000", "£200,000"],
      answer: 1,
      wrong: { 0: "This counts UK assets only; a long-term UK resident is charged on assets abroad too.", 2: "This leaves out the apartment abroad.", 3: "This counts only the overseas assets." },
      why: "A long-term UK resident is charged on worldwide assets: £350,000 + £80,000 + £120,000 + £15,000 = £565,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-11", o: "d1a", type: "match", marks: 2, diff: 1,
      stem: "Match each of the following to the assets on which it is charged to inheritance tax.",
      rows: ["An individual who is long-term UK resident", "A wife who is long-term UK resident, on assets in her own name", "A UK-resident company"],
      cols: ["Worldwide assets", "Only as part of her husband's estate", "Not chargeable"],
      answer: [0, 0, 2],
      why: "Long-term UK residents are charged on worldwide assets, and a wife is taxed separately on her own estate in the same way, not as part of her husband's. Companies are not chargeable to inheritance tax.",
      rev: ['solve', 'fact']
    },
    // d1b: transfers of value, PETs and CLTs
    {
      id: "d1b-01", o: "d1b", type: "match", marks: 2, diff: 1,
      stem: "During 2025/26 Odile made the following gifts. Classify each one for inheritance tax.",
      rows: ["Cash of £40,000 to her daughter", "Shares worth £90,000 into a trust for her grandchildren", "A painting worth £20,000 to her husband", "Cash of £200 to her neighbour, her only gift to him that year"],
      cols: ["Exempt transfer", "Potentially exempt transfer", "Chargeable lifetime transfer"],
      answer: [1, 2, 0, 0],
      why: "A gift to an individual is a PET and a gift into a trust is a CLT. Gifts to a spouse, and small gifts of up to £250 to one person in a tax year, are exempt.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-02", o: "d1b", type: "mc", marks: 2, diff: 1,
      stem: "On 1 June 2025 Bertil gave £200,000 in cash to his nephew. What are the inheritance tax consequences of the gift?",
      options: ["Lifetime tax at 20% is due on the part above the nil rate band", "It is exempt, as the nephew is a relative", "No tax now; it becomes chargeable only if Bertil dies within seven years", "No tax now or later, whenever Bertil dies"],
      answer: 2,
      wrong: { 0: "Lifetime tax is charged on CLTs (gifts into trusts), not on gifts to individuals.", 1: "There is no exemption for gifts to relatives other than a spouse or civil partner.", 3: "A PET becomes chargeable if the giver dies within seven years." },
      why: "A gift to an individual is a potentially exempt transfer: no tax when made, exempt after seven years, chargeable if Bertil dies before then.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-03", o: "d1b", type: "num", marks: 2, diff: 1,
      stem: "Petra sold a painting worth £85,000 to her son for £30,000. What is the transfer of value, before any exemptions? Give your answer to the nearest £.",
      answer: { value: 55000, dp: 0, unit: "£" },
      steps: [
        "Petra's estate loses the painting (£85,000) and gains the cash (£30,000).",
        "Transfer of value = £85,000 - £30,000 = £55,000."
      ],
      why: "A sale below market value is a transfer of value equal to the shortfall: the fall in the seller's estate.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-04", o: "d1b", type: "mr", marks: 2, diff: 1,
      stem: "Wilma made the following gifts in 2025/26. Which TWO are chargeable lifetime transfers?",
      options: ["Cash into a discretionary trust", "Shares to her son", "A house into a trust for her grandchildren", "£150 to a friend, her only gift to him that year", "Jewellery to her wife"],
      answer: [0, 2],
      wrong: { 1: "A gift to an individual is a potentially exempt transfer.", 3: "A gift of up to £250 to one person in a tax year is an exempt small gift.", 4: "Gifts between spouses are exempt." },
      why: "At TX, a lifetime gift into any trust is a chargeable lifetime transfer, which may bear lifetime tax when it is made.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-05", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A potentially exempt transfer made more than seven years before the giver's death is exempt.\n2. A chargeable lifetime transfer is charged to tax only if the giver dies within seven years.\nWhich of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a CLT can bear lifetime tax when made; statement 1 is right.", 2: "Statement 2 is wrong: lifetime tax may be due on a CLT straight away.", 3: "Statement 1 is right: surviving seven years makes a PET exempt." },
      why: "A PET becomes exempt once the giver survives seven years. A CLT may bear lifetime tax when it is made, whether or not the giver later dies.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-06", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Fergal gave £60,000 to his brother on 5 March 2019 and died on 10 February 2026. How is the gift to his brother treated?",
      options: ["It is exempt, as Fergal lived for more than six years after it", "It was a chargeable lifetime transfer when made", "It is exempt, as gifts to brothers are exempt", "It was a PET that became chargeable on his death"],
      answer: 3,
      wrong: { 0: "Only surviving seven years makes a PET exempt; six years gives taper relief at most.", 1: "A gift to an individual is a PET, not a CLT.", 2: "There is no exemption for gifts to brothers." },
      why: "The gift was a PET. Fergal died 6 years 11 months later, within seven years, so the PET became chargeable.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-07", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Hana gave £400,000 to a trust in 2017 and paid lifetime tax on it at the time. She died in 2026, more than eight years later. What happens to the gift on her death?",
      options: ["The lifetime tax is refunded", "Extra tax is due at the death rate, less 80% taper relief", "No further tax is due on it", "It becomes a PET and is exempt"],
      answer: 2,
      wrong: { 0: "Lifetime tax paid is never refunded.", 1: "Death tax is charged only on gifts in the seven years before death; this one is older.", 3: "A CLT never turns into a PET." },
      why: "Hana survived the CLT by more than seven years, so no further tax arises on it at death, and the lifetime tax already paid stands.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-08", o: "d1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about transfers of value true or false?",
      rows: [
        "A gift to an individual is a potentially exempt transfer unless an exemption covers it.",
        "A PET must be reported and taxed when it is made.",
        "The estate at death is treated as a transfer of value made just before death.",
        "A gift into a trust for grandchildren is a potentially exempt transfer."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Gifts to individuals are PETs, not taxed when made. The death estate is a deemed transfer just before death. A gift into a trust is a CLT.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-09", o: "d1b", type: "mc", marks: 2, diff: 1,
      stem: "On 1 August 2025 Gareth made each of the following gifts of £500,000. Which gift may lead to inheritance tax payable straight away?",
      options: ["The gift to his son", "The gift to a trust for his nieces", "The gift to his civil partner", "The gift to his brother"],
      answer: 1,
      wrong: { 0: "A gift to an individual is a PET, with no tax when made.", 2: "Gifts to a civil partner are exempt.", 3: "A gift to a brother is a PET: tax arises only if Gareth dies within seven years." },
      why: "A gift into a trust is a chargeable lifetime transfer; tax at 20% is due on any part above the available nil rate band.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-10", o: "d1b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a transfer of value by Yvette?",
      options: ["A gift of cash to her grandchild", "A sale of her car to her son for half its value", "A sale of her house to an unconnected buyer at market value", "A gift of shares into a trust"],
      answer: 2,
      wrong: { 0: "A gift of cash reduces her estate: a transfer of value.", 1: "A sale at half value reduces her estate by the shortfall.", 3: "A gift into a trust reduces her estate: a chargeable lifetime transfer." },
      why: "A sale at full market value to an unconnected buyer swaps the house for cash of equal value, so Yvette's estate does not fall.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-11", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "On the same day Bridget sold a field worth £150,000 to her niece for £90,000 and gave £20,000 in cash to her nephew. What is the total of her transfers of value, before exemptions?",
      options: ["£60,000", "£170,000", "£80,000", "£110,000"],
      answer: 2,
      wrong: { 0: "This leaves out the cash gift to her nephew.", 1: "This uses the field's full value, ignoring the £90,000 she received.", 3: "This adds the price paid to the cash gift instead of the shortfall." },
      why: "The field sale transfers £150,000 - £90,000 = £60,000; the cash gift transfers £20,000. Total £80,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-12", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Lorna gave £150,000 to her grandson on 12 March 2019. How long must she live for the gift to fall out of the charge to inheritance tax altogether?",
      options: ["Beyond 5 April 2026", "Beyond 12 March 2024", "Beyond 12 March 2026", "Beyond 12 March 2022"],
      answer: 2,
      wrong: { 0: "The seven years run from the date of the gift, not to the end of a tax year.", 1: "Five years gives taper relief, but the PET is still chargeable.", 3: "Three years is when taper relief starts, not when the gift becomes exempt." },
      why: "A PET becomes exempt if the giver survives seven years from the date of the gift, here to beyond 12 March 2026.",
      rev: ['solve', 'fact']
    },
    // d1c: diminution in value
    {
      id: "d1c-01", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Corin owns 6,000 of the 10,000 shares in Marlwick Ltd, an unquoted company. He gives 2,000 shares to his daughter. The values per share are shown below. What is the transfer of value, before exemptions?",
      table: { caption: "Marlwick Ltd: value per share", head: ["Size of holding", "Value per share (£)"], rows: [["60%", 45], ["40%", 25], ["20%", 12]] },
      options: ["£24,000", "£90,000", "£246,000", "£170,000"],
      answer: 3,
      wrong: { 0: "This is the value of the shares the daughter receives, not the fall in Corin's estate.", 1: "This prices the shares given at the 60% rate instead of measuring the fall.", 2: "This takes the value of the shares given from the value before, instead of the value of the holding left." },
      why: "Before: 6,000 x £45 = £270,000. After: 4,000 x £25 = £100,000. The fall in Corin's estate is £170,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-02", o: "d1c", type: "num", marks: 2, diff: 2,
      stem: "Delphine owns 5,500 of the 10,000 shares in Ravenmoor Ltd, an unquoted company. She gives 1,000 shares to her nephew. A 55% holding is worth £30 a share, a 45% holding £18 a share and a 10% holding £8 a share. What is the transfer of value, before exemptions? Give your answer to the nearest £.",
      answer: { value: 84000, dp: 0, unit: "£" },
      steps: [
        "Before: 5,500 x £30 = £165,000.",
        "After: 4,500 shares (45%) x £18 = £81,000.",
        "Transfer of value = £165,000 - £81,000 = £84,000."
      ],
      why: "The value transferred is the fall in the giver's estate: the whole holding before less the holding left after, each at its own price per share.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-03", o: "d1c", type: "num", marks: 2, diff: 3,
      stem: "On 1 July 2025 Elvar gave 3,500 of his 8,000 shares in Vantrell Ltd, an unquoted company with 10,000 shares, to his son. Values per share are shown below. Elvar had made no other gifts in 2024/25 or 2025/26. What is the potentially exempt transfer after exemptions? Give your answer to the nearest £.",
      table: { caption: "Vantrell Ltd: value per share", head: ["Size of holding", "Value per share (£)"], rows: [["80%", 20], ["45%", 9], ["35%", 7]] },
      answer: { value: 113500, dp: 0, unit: "£" },
      steps: [
        "Before: 8,000 x £20 = £160,000.",
        "After: 4,500 x £9 = £40,500.",
        "Fall in value = £160,000 - £40,500 = £119,500.",
        "Less annual exemptions for 2025/26 and 2024/25: £3,000 x 2 = £6,000.",
        "PET = £119,500 - £6,000 = £113,500."
      ],
      why: "Measure the fall in the giver's estate first, then deduct the annual exemption of the year and the unused exemption brought forward from the year before.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-04", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Ffion owns 3,000 of the 10,000 shares in Copperbeck Ltd, an unquoted company. She gives 1,000 shares to her brother. A 30% holding is worth £6 a share, a 20% holding £5 a share and a 10% holding £4 a share. What is the transfer of value, before exemptions?",
      options: ["£8,000", "£4,000", "£6,000", "£14,000"],
      answer: 0,
      wrong: { 1: "This is the value of the 10% the brother receives, not the fall in Ffion's estate.", 2: "This prices the shares given at the 30% rate.", 3: "This takes the value of the shares given from the value before." },
      why: "Before: 3,000 x £6 = £18,000. After: 2,000 x £5 = £10,000. Fall in value = £8,000, which is more than the £4,000 her brother receives.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-05", o: "d1c", type: "num", marks: 2, diff: 2,
      stem: "On 1 September 2025 Gideon sold his house, worth £420,000, to his granddaughter for £250,000. He had made no other gifts in 2024/25 or 2025/26. What is the potentially exempt transfer after exemptions? Give your answer to the nearest £.",
      answer: { value: 164000, dp: 0, unit: "£" },
      steps: [
        "Fall in value = £420,000 - £250,000 = £170,000.",
        "Less annual exemptions for 2025/26 and 2024/25 = £6,000.",
        "PET = £170,000 - £6,000 = £164,000."
      ],
      why: "A sale below market value reduces the seller's estate by the shortfall; annual exemptions then reduce that value.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-06", o: "d1c", type: "mc", marks: 2, diff: 1,
      stem: "Inheritance tax measures a lifetime gift by ________. Which words correctly complete this sentence?",
      options: ["the value of the asset in the recipient's hands", "the fall in the value of the giver's estate", "the price the asset originally cost the giver", "the gain the giver would make on a sale"],
      answer: 1,
      wrong: { 0: "The recipient's gain does not decide the value transferred.", 2: "The original cost is relevant to capital gains tax, not inheritance tax.", 3: "Gains are a capital gains tax measure." },
      why: "The value transferred is the loss to the giver: the estate's value before the gift less its value after.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-07", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The value transferred by a gift can be more than the value of the asset the recipient receives.\n2. When cash is given, the value transferred is the amount of the cash.\nWhich of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: giving cash reduces the estate by exactly that amount.", 1: "Statement 1 is also right: losing control of a company can make the fall larger.", 3: "Both statements are right." },
      why: "A gift of shares that takes the giver below control can cut the estate by more than the shares are worth. Cash reduces the estate by its amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-08", o: "d1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about measuring a transfer of value true or false?",
      rows: [
        "A gift is measured by what the recipient gains.",
        "Losing control of a company can make the fall in the giver's estate larger than the value of the shares given.",
        "Annual exemptions are deducted from the fall in value.",
        "A sale at full value to a stranger is a transfer of value."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "The measure is the fall in the giver's estate, which can exceed the shares' value when control is lost. Exemptions come off that fall. A full-value sale leaves the estate unchanged.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-09", o: "d1c", type: "mc", marks: 2, diff: 3,
      stem: "Ida owns 5,100 of the 10,000 shares in Wrenfield Ltd, an unquoted company. She gives 200 shares to her nephew. A 51% holding is worth £40 a share, a 49% holding £22 a share and a 2% holding £10 a share. What is the transfer of value, before exemptions?",
      options: ["£2,000", "£96,200", "£8,000", "£202,000"],
      answer: 1,
      wrong: { 0: "This is the value of the 2% her nephew receives.", 2: "This prices the 200 shares at the 51% rate.", 3: "This takes the value of the shares given from the value before." },
      why: "Before: 5,100 x £40 = £204,000. After: 4,900 x £22 = £107,800. The fall is £96,200: giving just 2% cost Ida control of Wrenfield.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-10", o: "d1c", type: "num", marks: 2, diff: 2,
      stem: "Jarek owns 7,500 of the 10,000 shares in Saltmere Ltd, an unquoted company. He gives 1,500 shares into a trust. A 75% holding is worth £16 a share, a 60% holding £12 a share and a 15% holding £5 a share. What is the transfer of value, before exemptions? Give your answer to the nearest £.",
      answer: { value: 48000, dp: 0, unit: "£" },
      steps: [
        "Before: 7,500 x £16 = £120,000.",
        "After: 6,000 x £12 = £72,000.",
        "Transfer of value = £120,000 - £72,000 = £48,000."
      ],
      why: "The value transferred is the fall in Jarek's estate: his holding before less his holding after, each valued at the price for that size of holding.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-11", o: "d1c", type: "num", marks: 2, diff: 3,
      stem: "Kerensa owns 6,000 of the 10,000 shares in Brackenholt Ltd, an unquoted company. She sells 1,000 shares to her son for £5,000. A 60% holding is worth £30 a share, a 50% holding £20 a share and a 10% holding £8 a share. What is the transfer of value, before exemptions? Give your answer to the nearest £.",
      answer: { value: 75000, dp: 0, unit: "£" },
      steps: [
        "Before: 6,000 x £30 = £180,000.",
        "After: 5,000 x £20 = £100,000, plus the £5,000 cash received.",
        "Estate after = £105,000.",
        "Transfer of value = £180,000 - £105,000 = £75,000."
      ],
      why: "The fall in Kerensa's estate allows for the cash she receives: the value of her holding falls by £80,000 and she gains £5,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-12", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Mireille plans to give 25% of the shares in Foxgrove Ltd, an unquoted company, to her son out of her 70% holding. Which values are needed to measure the transfer of value?",
      options: ["The value of a 25% holding only", "The value of a 70% holding and of a 25% holding", "The price she paid for the shares and their value now", "The value of a 70% holding and of a 45% holding"],
      answer: 3,
      wrong: { 0: "The value of the shares given is not the measure; the fall in her estate is.", 1: "The holding left after the gift is 45%, not 25%.", 2: "Cost is a capital gains tax figure, not an inheritance tax one." },
      why: "The fall in value is her 70% holding before the gift less the 45% holding she keeps after it, each at its own value.",
      rev: ['solve', 'fact']
    },
    // d1d: seven-year accumulation and the nil rate band
    {
      id: "d1d-01", o: "d1d", type: "num", marks: 2, diff: 2,
      stem: "Nadia, who was divorced, made a chargeable lifetime transfer of £180,000 (gross, after exemptions) on 10 July 2017 and a potentially exempt transfer of £150,000 (after exemptions) on 20 May 2021. She died on 8 December 2025. How much of the nil rate band is available against the gift of 20 May 2021 when the tax on death is worked out? Give your answer to the nearest £.",
      answer: { value: 145000, dp: 0, unit: "£" },
      steps: [
        "Band at death = £325,000.",
        "Look back seven years from 20 May 2021: the CLT of 10 July 2017 is within that period.",
        "Band available = £325,000 - £180,000 = £145,000."
      ],
      why: "Each gift looks back seven years from its own date. The 2017 CLT is more than seven years before death but within seven years before the 2021 gift.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-02", o: "d1d", type: "mc", marks: 2, diff: 3,
      stem: "Oswin made a gift into a trust of £100,000 (gross, after exemptions) on 1 March 2004 and a second gift into a trust on 15 February 2009. When the lifetime tax on the 2009 gift is worked out, what nil rate band is available? The nil rate bands are shown below.",
      table: { caption: "Nil rate bands", head: ["Tax year", "Nil rate band (£)"], rows: [["2003/04", "255,000"], ["2007/08", "300,000"], ["2008/09", "312,000"], ["2025/26", "325,000"]] },
      options: ["£225,000", "£312,000", "£212,000", "£200,000"],
      answer: 2,
      wrong: { 0: "This uses the 2025/26 band; lifetime tax uses the band of the year of the gift.", 1: "This ignores the earlier CLT, made within seven years before the 2009 gift.", 3: "This uses the 2007/08 band; the gift was made in 2008/09." },
      why: "Lifetime tax uses the band for 2008/09, £312,000, less CLTs in the seven years before 15 February 2009: £312,000 - £100,000 = £212,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-03", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Perpetua made a gift into a trust on 1 May 2019 and a gift to her son on 1 June 2021. On 1 July 2025 she made a second gift into a trust. Which earlier gifts reduce the nil rate band when the lifetime tax on the July 2025 gift is worked out?",
      options: ["The 2019 gift into a trust only", "Both earlier gifts", "The gift to her son only", "Neither earlier gift"],
      answer: 0,
      wrong: { 1: "While Perpetua is alive, the gift to her son is a PET, treated as exempt.", 2: "The PET is ignored for lifetime tax; the earlier CLT counts.", 3: "The 2019 CLT is within seven years before the July 2025 gift, so it counts." },
      why: "For lifetime tax only CLTs in the seven years before the gift count; PETs are treated as exempt until the giver dies.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-04", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the seven-year accumulation.\n1. A PET made more than seven years before death can reduce the nil rate band for a later gift.\n2. A CLT made more than seven years before death can reduce the nil rate band for a later gift.\nWhich of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a PET more than seven years before death is exempt for ever.", 2: "Statement 1 is wrong: only a failed PET counts.", 3: "Statement 2 is right: an old CLT still counts for a later gift within seven years after it." },
      why: "A PET that the giver survives by seven years is exempt and never counts. A CLT, though not taxed again, stays in the look-back of gifts made within seven years after it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-05", o: "d1d", type: "num", marks: 2, diff: 2,
      stem: "Quilla, who was divorced, gave £200,000 (after exemptions) to her son on 12 April 2020 and £180,000 (after exemptions) to her daughter on 30 November 2022. She made no other lifetime gifts and died on 18 January 2026. How much of the nil rate band is available against the gift to her daughter on death? Give your answer to the nearest £.",
      answer: { value: 125000, dp: 0, unit: "£" },
      steps: [
        "Both PETs were made within seven years of death, so both are chargeable.",
        "Look back seven years from 30 November 2022: the PET of 12 April 2020 counts.",
        "Band available = £325,000 - £200,000 = £125,000."
      ],
      why: "On death, failed PETs count as chargeable transfers, so the first PET uses part of the band before the second.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-06", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Radek, who had never married, made a gift into a trust of £300,000 (gross) on 1 May 2015 and a gift of £200,000 (after exemptions) to his son on 1 August 2022. He died on 1 February 2026. What nil rate band is available against the gift to his son?",
      options: ["£25,000", "£125,000", "£0", "£325,000"],
      answer: 3,
      wrong: { 0: "This deducts the 2015 CLT, made more than seven years before the gift to his son.", 1: "This deducts the son's gift from the band, but a gift does not use its own band in advance.", 2: "No earlier transfer within seven years uses the band." },
      why: "Looking back seven years from 1 August 2022 reaches only 1 August 2015, so the May 2015 CLT does not count. The full £325,000 is available.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-07", o: "d1d", type: "mc", marks: 2, diff: 3,
      stem: "Sunniva, who was divorced, made a gift into a trust of £240,000 (gross) on 1 March 2018 and a gift of £120,000 (after exemptions) to her nephew on 1 September 2019. She died on 10 October 2025. What nil rate band is available against the gift to her nephew on death?",
      options: ["£85,000", "£325,000", "£0", "£205,000"],
      answer: 0,
      wrong: { 1: "The 2018 CLT is more than seven years before death but within seven years before the 2019 gift, so it counts.", 2: "The CLT used only £240,000 of the band.", 3: "This deducts the nephew's own gift instead of the earlier CLT." },
      why: "The CLT is not taxed again on death, but it falls within seven years before the 2019 gift: £325,000 - £240,000 = £85,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-08", o: "d1d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the seven-year accumulation true or false?",
      rows: [
        "For lifetime tax on a CLT, earlier PETs are ignored.",
        "For tax on death, the nil rate band used is the one in force when the gift was made.",
        "Each gift looks back seven years from its own date.",
        "Gifts are taken in order of size, largest first."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "PETs are treated as exempt during the giver's life. Tax on death uses the band at death. Each gift looks back seven years from its own date, and gifts are taken in date order.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-09", o: "d1d", type: "num", marks: 2, diff: 2,
      stem: "Tamsin made gifts into trusts of £90,000 (gross) on 1 June 2016 and £110,000 (gross) on 1 December 2019. On 1 July 2025 she made a third gift into a trust. What nil rate band is available when the lifetime tax on the third gift is worked out? Give your answer to the nearest £.",
      answer: { value: 215000, dp: 0, unit: "£" },
      steps: [
        "Look back seven years from 1 July 2025, to 1 July 2018.",
        "The 1 June 2016 gift is outside that period; the 1 December 2019 gift is inside it.",
        "Band available = £325,000 - £110,000 = £215,000."
      ],
      why: "Only chargeable transfers in the seven years before the gift reduce the band; the 2016 gift has dropped out.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-10", o: "d1d", type: "num", marks: 2, diff: 3,
      stem: "Ulric made a gift into a trust of £150,000 (gross) on 1 January 2003. On 20 October 2008 he gave £250,000 (after exemptions) into another trust, the trustees paying any tax. The nil rate band for 2008/09 was £312,000. What lifetime tax was payable on the 2008 gift? Give your answer to the nearest £.",
      answer: { value: 17600, dp: 0, unit: "£" },
      steps: [
        "The 2003 gift is within seven years before 20 October 2008.",
        "Band available = £312,000 - £150,000 = £162,000.",
        "Excess = £250,000 - £162,000 = £88,000.",
        "Lifetime tax at 20% = £17,600."
      ],
      why: "Lifetime tax uses the nil rate band of the year of the gift, reduced by CLTs in the previous seven years; trustees pay at 20% on the excess.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-11", o: "d1d", type: "mr", marks: 2, diff: 3,
      stem: "Vesna died on 1 March 2026. She made the following lifetime gifts. Which TWO are within seven years of her death, so that tax is worked out on them at the death rates?",
      options: ["A gift to her son on 1 February 2018", "A gift into a trust on 1 June 2018", "A gift to her daughter on 1 May 2020", "A gift into a trust on 1 November 2021", "A gift to her husband on 1 April 2023"],
      answer: [2, 3],
      wrong: { 0: "Made more than seven years before death, this PET is exempt.", 1: "Made more than seven years before death, this CLT bears no tax on death, though it counts in the look-back of later gifts.", 4: "Gifts to a spouse are exempt." },
      why: "Only chargeable gifts made in the seven years before death, from 1 March 2019, are taxed at the death rates: the 2020 PET and the 2021 CLT.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-12", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Wendel, who had never married, made a gift into a trust of £100,000 (gross) on 1 March 2018 and a gift of £140,000 (after exemptions) to his niece on 1 February 2021. He died on 2 January 2026. What nil rate band is available against his death estate?",
      options: ["£85,000", "£325,000", "£225,000", "£185,000"],
      answer: 3,
      wrong: { 0: "This also deducts the 2018 CLT, which is more than seven years before death.", 1: "The PET to his niece failed and is in the seven years before death.", 2: "This deducts the old CLT instead of the failed PET." },
      why: "The estate's band is reduced by chargeable transfers in the seven years before death: only the PET of £140,000. £325,000 - £140,000 = £185,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-13", o: "d1c", type: "mc", marks: 2, diff: 3,
      stem: "Cosima Ardley owns 7,000 of the 10,000 ordinary shares in Barrowdene Ltd, an unquoted company that holds let property. On 1 August 2025 she gave 3,000 shares to her son. Values per share at that date: a 70% holding £50, a 40% holding £22 and a 30% holding £15. Which are the deemed proceeds for capital gains tax and the transfer of value for inheritance tax, before any exemptions?",
      options: [
        "CGT £262,000; IHT £45,000",
        "CGT £150,000; IHT £262,000",
        "CGT £45,000; IHT £262,000",
        "CGT £45,000; IHT £45,000"
      ],
      answer: 2,
      wrong: { 0: "The two values are the wrong way round: CGT uses the market value of the shares given, IHT the fall in her estate.", 1: "The 3,000 shares given are a 30% holding and are valued at £15, not at the 70% price of £50.", 3: "IHT does not use the value of the shares given; it uses the fall in value of Cosima's estate." },
      why: "CGT: 3,000 shares (a 30% holding) x £15 = £45,000. IHT: 7,000 x £50 = £350,000 before, less 4,000 x £22 = £88,000 after: a fall of £262,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-14", o: "d1c", type: "num", marks: 2, diff: 3,
      stem: "Lysander Quayle owns 6,000 of the 10,000 ordinary shares in Kelderwick Ltd, an unquoted property investment company; he bought them all in 2010 for £18,000. On 1 November 2025 he gave 1,500 shares to his niece. Values per share at that date: a 60% holding £45, a 45% holding £20 and a 15% holding £8. Gift holdover relief is not available. What is Lysander's chargeable gain on the gift? Give your answer to the nearest £.",
      answer: { value: 7500, dp: 0, unit: "£" },
      steps: [
        "For CGT the gift is a disposal at the market value of the shares given: 1,500 shares, a 15% holding, x £8 = £12,000.",
        "Cost = £18,000 x 1,500 ÷ 6,000 = £4,500.",
        "Gain = £12,000 - £4,500 = £7,500.",
        "The fall in value of his estate (£270,000 - £90,000 = £180,000) is the IHT measure, not the CGT one."
      ],
      why: "Capital gains tax values a gift at the market value of the asset given; the loss of control that makes the estate fall further matters only for inheritance tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-15", o: "d1c", type: "num", marks: 2, diff: 2,
      stem: "On 1 December 2025 Marguerite Oyelaran gave 2,500 of her 5,500 ordinary shares in Thornbury Holdings Ltd, an unquoted company with 10,000 shares, to her son. Values per share: a 55% holding £36, a 30% holding £14 and a 25% holding £10. Her accountant has worked out the deemed proceeds for capital gains tax as £25,000. She made no other gifts in 2024/25 or 2025/26. What is the value of the potentially exempt transfer? Give your answer to the nearest £.",
      answer: { value: 150000, dp: 0, unit: "£" },
      steps: [
        "Before: 5,500 x £36 = £198,000.",
        "After: 3,000 shares (30%) x £14 = £42,000.",
        "Fall in value = £156,000; the £25,000 CGT figure is not used for IHT.",
        "Less annual exemptions for 2025/26 and 2024/25: £156,000 - £6,000 = £150,000."
      ],
      why: "The PET is the fall in value of the giver's estate less exemptions; the market value of the shares given is the capital gains tax measure only.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-16", o: "d1c", type: "match", marks: 2, diff: 2,
      stem: "Tobiah Fennimore is giving part of his controlling holding of unquoted shares to his daughter. Does each of the following apply in working out his capital gains tax or his inheritance tax on the gift?",
      rows: [
        "The value is the fall in the value of his estate",
        "The value is the market value of the shares given",
        "An exemption of £3,000 a tax year reduces the value of the gift",
        "An annual exempt amount of £3,000 reduces the taxable gains"
      ],
      cols: ["Capital gains tax", "Inheritance tax"],
      answer: [1, 0, 1, 0],
      why: "IHT measures a gift by the loss to the giver's estate and gives an annual exemption of £3,000; CGT uses the market value of the asset disposed of and gives an annual exempt amount of £3,000 against total gains.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d1-01", area: "d", o: ["d1a", "d1b", "d1c", "d1d"],
      scenario: "Ottilie, who was long-term UK resident, died on 16 February 2026. On 10 August 2017 she gave cash into a trust for her grandchildren; after exemptions this was a chargeable transfer of £224,000, on which no lifetime tax was due. On 3 June 2019 she gave 3,000 of her 6,000 shares in Brisavel Ltd, an unquoted company with 10,000 shares, to her son; she had made no other gifts in 2018/19 or 2019/20. On 1 December 2022 she gave £120,000 to her husband. Her husband survives her. Her estate at death included a villa abroad. Values of Brisavel shares at June 2019 are shown below.",
      table: { caption: "Brisavel Ltd: value per share, June 2019", head: ["Size of holding", "Value per share (£)"], rows: [["60%", 50], ["30%", 22]] },
      items: [
        {
          id: "mtq-d1-01-1", type: "match", marks: 2, diff: 1,
          stem: "Classify each of Ottilie's lifetime gifts.",
          rows: ["Cash into the trust, 10 August 2017", "Brisavel shares to her son, 3 June 2019", "Cash to her husband, 1 December 2022"],
          cols: ["Exempt transfer", "Potentially exempt transfer", "Chargeable lifetime transfer"],
          answer: [2, 1, 0],
          why: "A gift into a trust is a CLT, a gift to an individual is a PET, and a gift to a spouse is exempt.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d1-01-2", type: "num", marks: 2, diff: 2,
          stem: "What was the transfer of value of the Brisavel shares on 3 June 2019, before exemptions? Give your answer to the nearest £.",
          answer: { value: 234000, dp: 0, unit: "£" },
          steps: [
            "Before: 6,000 x £50 = £300,000.",
            "After: 3,000 x £22 = £66,000.",
            "Transfer of value = £300,000 - £66,000 = £234,000."
          ],
          why: "The value transferred is the fall in Ottilie's estate, not the £66,000 value of the shares her son received.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "How does the gift into the trust on 10 August 2017 affect the inheritance tax on Ottilie's death estate?",
          options: ["It is added back to her death estate", "It reduces the nil rate band available against her estate", "It has no effect on the tax on her estate", "Extra tax on it, less 80% taper relief, is paid out of her estate"],
          answer: 2,
          wrong: { 0: "A lifetime gift has left the estate; it is never added back to it.", 1: "The estate looks back seven years from 16 February 2026, to 16 February 2019, which does not reach August 2017.", 3: "A gift made more than seven years before death bears no tax on death." },
          why: "The estate's nil rate band is reduced only by chargeable transfers in the seven years before death, and a CLT made more than seven years before death is not taxed again.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d1-01-4", type: "num", marks: 2, diff: 3,
          stem: "How much of the nil rate band is available against the gift of Brisavel shares when the tax on Ottilie's death is worked out? Give your answer to the nearest £.",
          answer: { value: 101000, dp: 0, unit: "£" },
          steps: [
            "Band at death = £325,000.",
            "Look back seven years from 3 June 2019: the CLT of £224,000 on 10 August 2017 counts.",
            "Band available = £325,000 - £224,000 = £101,000."
          ],
          why: "Each chargeable transfer shares the band with gross chargeable transfers in the seven years before it.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d1-01-5", type: "mc", marks: 2, diff: 1,
          stem: "How is the villa abroad treated in Ottilie's death estate?",
          options: ["It is included, as she was long-term UK resident", "It is excluded, as it is situated abroad", "It is included only if it was left to a UK resident", "It is excluded, as overseas tax will be paid on it"],
          answer: 0,
          wrong: { 1: "A long-term UK resident is charged on assets abroad too.", 2: "Who inherits the villa does not decide whether it is in the estate.", 3: "Overseas tax does not take an asset out of the estate." },
          why: "A long-term UK resident is chargeable on worldwide assets, so the villa is part of Ottilie's death estate.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-d1-01", area: "d", o: ["d1c", "d2a", "d4a", "c4a", "c5a"],
      scenario: "Rosalind Thackeray, aged 74, is a long-term UK resident consultant whose income, mainly from her salary, is over £180,000 a year and will stay at about that level. She owns 8,000 of the 10,000 ordinary shares in Corbel Estates Ltd, an unquoted company that owns and lets commercial property; she bought them all in 2012 for £64,000. Corbel Estates Ltd pays a dividend of £4 a share each year. Rosalind also receives dividends of about £5,000 a year from quoted shares, which use her dividend nil rate band. On 1 December 2025 Rosalind gave 3,000 of her Corbel Estates Ltd shares to her grandson, Tobias. Values per share of Corbel Estates Ltd on 1 December 2025: an 80% holding £60, a 50% holding £30 and a 30% holding £22. Rosalind's only earlier gifts were £140,000 (gross, after exemptions) to a trust on 1 June 2020, on which no lifetime tax was due, and £3,000 to her son on 1 January 2025, her only gift in 2024/25. She made no other disposals for capital gains tax in 2025/26 and has no capital losses. Rosalind's health is poor, and Tobias has asked what tax he might have to pay if she died within a few years, why the gift is valued at different amounts for capital gains tax and for inheritance tax, and why Rosalind cannot avoid capital gains tax on the gift.",
      items: [
        {
          id: "cr-d1-01-1", type: "num", marks: 3, diff: 2,
          stem: "Calculate Rosalind's capital gains tax liability for 2025/26 on the gift of the Corbel Estates Ltd shares. Give your answer to the nearest £.",
          answer: { value: 9360, dp: 0, unit: "£" },
          steps: [
            "Deemed proceeds: market value of the shares given, a 30% holding: 3,000 x £22 = £66,000.",
            "Cost = £64,000 x 3,000 ÷ 8,000 = £24,000. Gain = £42,000.",
            "Less annual exempt amount £3,000: taxable gain £39,000.",
            "Her income uses all her basic rate band: £39,000 x 24% = £9,360."
          ],
          why: "A gift is a disposal at the market value of the asset given; with no relief available (Corbel Estates Ltd is not a trading company) and income above the basic rate band, the gain after the annual exempt amount is taxed at 24%.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d1-01-2", type: "num", marks: 3, diff: 3,
          stem: "Calculate the inheritance tax that would be payable on the gift of 1 December 2025 if Rosalind died on 1 March 2030. Assume that the 2025/26 rates and allowances still apply. Give your answer to the nearest £.",
          answer: { value: 34080, dp: 0, unit: "£" },
          steps: [
            "The gift to Tobias is a potentially exempt transfer: no tax when made, chargeable if Rosalind dies within 7 years.",
            "Fall in value: before 8,000 x £60 = £480,000; after 5,000 shares (50%) x £30 = £150,000; transfer £330,000.",
            "Annual exemption: 2025/26 £3,000 only (the 2024/25 exemption was used by the gift to her son): PET £327,000.",
            "Nil rate band left = £325,000 - £140,000 (the 2020 chargeable transfer, within the 7 years before 1 December 2025) = £185,000.",
            "Tax = (£327,000 - £185,000) x 40% = £56,800; death 4 to 5 years after the gift, so taper relief of 40%: £56,800 x 60% = £34,080, payable by Tobias."
          ],
          why: "A gift to an individual is a PET measured by the fall in the estate; on death within 7 years it is taxed at 40%, with the nil rate band reduced by chargeable transfers in the 7 years before the gift, and taper relief for a gift more than 3 years before death.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d1-01-3", type: "num", marks: 2, diff: 2,
          stem: "Calculate the reduction in Rosalind's income tax liability for 2026/27 because she no longer receives dividends on the 3,000 shares given away. Assume the 2025/26 rates and allowances apply in 2026/27. Give your answer to the nearest £.",
          answer: { value: 4722, dp: 0, unit: "£" },
          steps: [
            "Dividends given up = 3,000 x £4 = £12,000.",
            "Her dividend nil rate band is used by her other dividends, and her income is above £125,140, so the dividends lost are taxed at the margin at 39.35%.",
            "Reduction = £12,000 x 39.35% = £4,722."
          ],
          why: "Income given up is worked at the margin: these dividends are the top slice of an additional rate taxpayer's income, taxed at the dividend additional rate.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-d1-01-4", type: "write", marks: 2, diff: 2,
          stem: "Explain to Tobias why the gift is valued differently for capital gains tax and inheritance tax, and why gift holdover relief is not available.",
          guide: [
            {
              p: "Capital gains tax values the gift at the market value of the asset given: 3,000 shares, a 30% holding, at £22 a share (£66,000).",
              m: 1
            },
            {
              p: "Inheritance tax values it by the fall in value of Rosalind's estate: she goes from an 80% (controlling) holding to 50%, a fall of £330,000.",
              m: 1
            },
            {
              p: "Gift holdover relief is given only for business assets, such as shares in an unquoted trading company; Corbel Estates Ltd is an investment company, so no relief is available.",
              m: 1
            }
          ],
          model: "For capital gains tax the gift is a disposal at the market value of what Rosalind gave away: 3,000 shares, a 30% minority holding, worth £22 each, or £66,000. Inheritance tax instead measures the gift by how much poorer Rosalind's estate becomes. Before the gift she held 80% of the company, worth £60 a share; after it she holds 50%, worth only £30 a share, so her estate falls by £330,000. Gift holdover relief cannot be claimed, because it applies only to business assets, such as shares in an unquoted trading company, and Corbel Estates Ltd is an investment company that lets property.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
