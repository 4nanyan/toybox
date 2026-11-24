// ACCA TX-UK part C1: What capital gains tax covers. Original content (see acca/tools/FORMAT.md). Finance Act 2025,
// tax year 2025/26.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).c1 = {
  lessons: {
    c1a: {
      cap: "Scope of CGT",
      tldr: "CGT needs a chargeable person making a chargeable disposal of a chargeable asset; miss one and there is no gain to tax.",
      icon: "scale",
      points: [
        { h: "Three conditions", t: "A chargeable gain arises only when a **chargeable person** makes a **chargeable disposal** of a **chargeable asset**. If any of the three is missing, there is no capital gains tax (CGT)." },
        { h: "Chargeable persons", t: "**Individuals** pay CGT. A partnership is not taxed itself: each **partner** pays CGT on their share of a partnership gain. **Companies** pay corporation tax on their gains, not CGT." },
        { h: "Residence", t: "A **UK resident** individual is chargeable on gains on assets anywhere in the world, not only on UK assets." },
        { h: "Chargeable disposals", t: "A **sale**, a **gift**, an exchange, the sale of **part** of an asset, and the **loss or destruction** of an asset are all disposals. So is receiving a capital sum from an asset, such as insurance money." },
        { h: "Exempt disposals", t: "Assets passing on **death** are not a disposal: there is no CGT, and the heirs take the assets at their **probate value**. **Gifts to charities** are also exempt disposals." },
        { h: "Market value", t: "A **gift**, a sale to a **connected person** and any deal not at arm's length are taxed as if the asset were sold for its **market value**, whatever was actually paid." },
        { h: "Connected persons", t: "An individual is connected with their **spouse**, their and their spouse's **relatives** (brothers, sisters, ancestors, lineal descendants) and those relatives' spouses, business partners and companies they control. Cousins and friends are not connected." },
        { h: "Date of disposal", t: "The date the contract becomes **unconditional**, usually exchange of contracts, not completion. For a conditional contract it is the date the **condition is met**. That date decides the tax year." }
      ],
      visual: {
        kind: "flow", title: "Is there a chargeable gain?",
        steps: [
          { h: "Chargeable person?", t: "An individual, or a partner on a share of a gain" },
          { h: "Chargeable disposal?", t: "Sale, gift, part sale, loss or destruction; not death or a gift to charity" },
          { h: "Chargeable asset?", t: "Any asset unless it is exempt" },
          { h: "Gain arises", t: "Proceeds, or market value, less allowable costs" }
        ]
      },
      terms: [
        { t: "Chargeable disposal", d: "A sale, gift, exchange, part disposal, loss or destruction of an asset that can give rise to a chargeable gain." },
        { t: "Exempt disposal", d: "A transfer that is not taxed as a disposal, such as assets passing on death or gifts to a charity." },
        { t: "Connected person", d: "A spouse, a relative or a relative's spouse, a business partner or a controlled company, with whom deals are taxed at market value." },
        { t: "Probate value", d: "The market value of an asset at its owner's death, which becomes the heir's cost for capital gains tax." },
        { t: "Market value", d: "The price an asset would fetch if sold on the open market between unconnected parties." }
      ],
      example: {
        scenario: "Wenna Pellicott gave a painting to her son in May 2025, when it was worth £34,000; she had bought it for £9,000. She also sold land to an unconnected buyer at arm's length for £50,000 under a contract that became unconditional on 28 March 2026, with completion on 20 April 2026.",
        steps: [
          "The gift is a chargeable disposal; her son is a connected person, and a gift is taxed at market value anyway.",
          "Gain on the painting = £34,000 - £9,000 = £25,000, although she received nothing.",
          "The land contract became unconditional on 28 March 2026, which is in the tax year 2025/26.",
          "So the land is disposed of in 2025/26, not in 2026/27 when completion took place, and the actual price of £50,000 is used."
        ],
        answer: "Both disposals fall in 2025/26: the painting at its market value of £34,000, the land at its price of £50,000."
      },
      traps: [
        { wrong: "A gift has no proceeds, so no gain.", right: "A gift is a disposal at market value; the donor pays CGT on the gain." },
        { wrong: "Assets left on death are taxed on the deceased.", right: "Death is not a disposal for CGT; the heirs take the assets at probate value." },
        { wrong: "The disposal date is completion.", right: "It is the date the contract becomes unconditional." },
        { wrong: "Companies pay capital gains tax.", right: "Companies pay corporation tax on their chargeable gains." }
      ],
      check: {
        q: "Which of these is a chargeable disposal for capital gains tax?",
        options: ["Leaving shares to a daughter on death", "Giving shares to a daughter during life", "Giving shares to a registered charity"],
        answer: 1,
        why: "A lifetime gift is a disposal at market value. Death and gifts to charity are exempt disposals."
      }
    },
    c1b: {
      cap: "Exempt assets",
      tldr: "Cars, gilts, qualifying corporate bonds, ISA investments and some chattels are exempt: no tax on gains, no relief for losses.",
      icon: "shield",
      points: [
        { h: "Any asset is chargeable", t: "Every asset is a chargeable asset **unless the law exempts it**: land, buildings, shares, goodwill, antiques and paintings are all chargeable." },
        { h: "Cars", t: "**Motor cars** for private use are exempt, including valuable **vintage** and classic cars." },
        { h: "Government and company stock", t: "**Gilt-edged securities** (UK government stock) and **qualifying corporate bonds** are exempt for individuals." },
        { h: "Tax-free savings", t: "Investments held in an **individual savings account (ISA)**, National Savings & Investments certificates and **premium bonds** (and their prizes) are exempt." },
        { h: "Chattels", t: "**Wasting chattels** (tangible movable property with a life of 50 years or less, such as a racehorse or a boat) are exempt, and so are other chattels sold for **£6,000 or less**. C3 has the detail." },
        { h: "Other exempt items", t: "**Sterling cash**, **foreign currency** for personal spending, **betting winnings** and prizes, and **decorations for valour** unless they were bought, are exempt." },
        { h: "Losses are wasted too", t: "Because an exempt asset is outside CGT, a **loss** on it is **not allowable**: it cannot be set against other gains." },
        { h: "Relief, not exemption", t: "A taxpayer's **home** is a chargeable asset, but private residence relief usually removes most or all of the gain (C3)." }
      ],
      visual: {
        kind: "compare", title: "Chargeable or exempt?",
        cols: ["Exempt", "Chargeable"],
        rows: [
          { h: "Vehicles", cells: ["Motor cars, even vintage ones", "A commercial van used in a trade"] },
          { h: "Securities", cells: ["Gilts, qualifying corporate bonds, ISA shares", "Quoted and unquoted company shares"] },
          { h: "Chattels", cells: ["Wasting chattels; others sold for £6,000 or less", "Antiques sold for more than £6,000"] },
          { h: "Medals", cells: ["Awarded for valour, or inherited", "Medals bought as an investment"] },
          { h: "Money", cells: ["Sterling, currency for personal spending", "Not applicable"] }
        ]
      },
      terms: [
        { t: "Exempt asset", d: "An asset whose gains are not taxed and whose losses are not allowable for capital gains tax." },
        { t: "Gilt-edged securities", d: "Stock issued by the UK government; gains on them are exempt from capital gains tax." },
        { t: "Qualifying corporate bond", d: "A sterling loan stock of a company that is not convertible into shares; exempt from capital gains tax for individuals." },
        { t: "Wasting chattel", d: "Tangible movable property with a predictable life of 50 years or less, such as a racehorse, a boat or a caravan." },
        { t: "Allowable loss", d: "A capital loss that can be set against chargeable gains; a loss on an exempt asset is not allowable." }
      ],
      example: {
        scenario: "In 2025/26 Tobias Ellerdine sold a vintage car at a gain of £22,000, shares held in his stocks and shares ISA at a gain of £6,500, Treasury stock at a loss of £1,800 and quoted shares (not in an ISA) at a gain of £11,200.",
        steps: [
          "The vintage car is a motor car: exempt, so the £22,000 gain is ignored.",
          "Shares in an ISA are exempt: the £6,500 gain is ignored.",
          "Treasury stock is a gilt: exempt, so the £1,800 loss is not allowable either.",
          "The quoted shares outside the ISA are chargeable: £11,200."
        ],
        answer: "Tobias's chargeable gains for 2025/26 are £11,200."
      },
      traps: [
        { wrong: "A valuable vintage car is chargeable.", right: "All motor cars are exempt, whatever their value." },
        { wrong: "A loss on gilts can be set against share gains.", right: "Gilts are exempt, so their losses are not allowable." },
        { wrong: "All medals are exempt.", right: "Only decorations for valour not acquired by purchase; a medal bought is chargeable." },
        { wrong: "A home is an exempt asset.", right: "It is chargeable, but private residence relief usually removes the gain." }
      ],
      check: {
        q: "Which of these assets is exempt from capital gains tax?",
        options: ["A classic sports car", "A painting worth £40,000", "Shares in a listed company"],
        answer: 0,
        why: "Motor cars are exempt assets, whatever their value. The painting and the listed shares are chargeable."
      }
    }
  },
  questions: [
    // c1a: chargeable persons, disposals and assets
    {
      id: "c1a-01", o: "c1a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following pay capital gains tax on their chargeable gains?",
      options: [
        "A UK resident sole trader selling a personal investment",
        "A limited company selling its warehouse",
        "A partner in a partnership, on her share of a partnership gain",
        "A partnership, on the gain it makes as a firm",
        "A registered charity, on a gain applied to its charitable purposes"
      ],
      answer: [0, 2],
      wrong: { 1: "A company pays corporation tax on its chargeable gains, not capital gains tax.", 3: "A partnership is not taxed as a body: its gains are shared among the partners, who pay the tax.", 4: "A charity's gains applied to charitable purposes are exempt." },
      why: "Individuals pay capital gains tax, including a partner on her share of a partnership gain. Companies pay corporation tax on gains.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-02", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "Hesper Okonkwo made the following transfers in 2025/26. Which of them is a chargeable disposal for capital gains tax?",
      options: [
        "A gift of quoted shares to a registered charity",
        "The purchase of a holiday cottage",
        "A gift of a holiday flat to her nephew",
        "The transfer of land to her heirs on her death in March 2026"
      ],
      answer: 2,
      wrong: { 0: "A gift to a charity is an exempt disposal.", 1: "Buying an asset is an acquisition, not a disposal.", 3: "Assets passing on death are not a disposal for capital gains tax." },
      why: "A lifetime gift is a chargeable disposal, taxed at the asset's market value, even though the donor receives nothing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-03", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Lorcan Ferreira sold a plot of land to an unconnected buyer. Contracts were exchanged unconditionally on 24 March 2026 and the sale was completed on 12 April 2026, when he received the money. In which tax year is the disposal, and why?",
      options: [
        "2026/27, because the money was received on completion day",
        "2025/26, because the contract became unconditional then",
        "2026/27, because completion took place in that year",
        "2025/26, because the sale was agreed before completion"
      ],
      answer: 1,
      wrong: { 0: "The date the money is received does not fix the date of disposal.", 2: "Completion is not the date of disposal when the contract was already unconditional.", 3: "The right year, but the rule is the date the contract became unconditional, not when a sale was agreed." },
      why: "The date of disposal is the date the contract becomes unconditional, here 24 March 2026, which falls in the tax year 2025/26 (6 April 2025 to 5 April 2026).",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-04", o: "c1a", type: "mc", marks: 2, diff: 3,
      stem: "On 2 March 2026 Ysolde Marchbank signed a contract to sell a field, on condition that the buyer obtained planning permission. Permission was granted on 18 April 2026 and the sale was completed on 30 May 2026. What is the date of disposal for capital gains tax?",
      options: ["2 March 2026", "5 April 2026", "30 May 2026, on completion", "18 April 2026"],
      answer: 3,
      wrong: { 0: "The contract was conditional, so signing it does not fix the date.", 1: "The end of the tax year has no part in the date of disposal.", 2: "Completion is not the date of disposal; the condition was met earlier." },
      why: "For a conditional contract, the date of disposal is the date the condition is satisfied: 18 April 2026, in the tax year 2026/27.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-05", o: "c1a", type: "num", marks: 2, diff: 1,
      stem: "In June 2025 Garrick Tanaka gave his daughter quoted shares worth £47,500. He had bought them in 2014 for £18,200. What is Garrick's chargeable gain on the gift? Give your answer to the nearest £.",
      answer: { value: 29300, dp: 0, unit: "£" },
      steps: [
        "A gift is a disposal at market value: deemed proceeds £47,500.",
        "Less cost £18,200.",
        "Chargeable gain = £47,500 - £18,200 = £29,300."
      ],
      why: "A gift, and any disposal to a connected person such as a daughter, is treated as a sale at market value, so Garrick is taxed although he received nothing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-06", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "In 2025/26 Imelda Rosscarrock sold a painting to her brother for £21,000, when it was worth £38,000. She had bought it for £14,500. What is her chargeable gain?",
      options: ["£6,500", "£17,000", "£23,500", "£38,000"],
      answer: 2,
      wrong: { 0: "This uses the price her brother paid; a sale to a connected person is taxed at market value.", 1: "This is the undervalue (£38,000 - £21,000), not the gain.", 3: "This is the market value without deducting her cost." },
      why: "Her brother is a connected person, so market value replaces the price paid: £38,000 - £14,500 = £23,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-07", o: "c1a", type: "match", marks: 2, diff: 2,
      stem: "Bastian Corriway sold assets in 2025/26 for less than their market value. For each buyer, is Bastian connected with that person for capital gains tax?",
      rows: [
        "His sister",
        "His cousin",
        "His wife's father",
        "A friend from his rowing club"
      ],
      cols: ["Connected", "Not connected"],
      answer: [0, 1, 0, 1],
      why: "Connected persons include a spouse, the relatives (brothers, sisters, ancestors and lineal descendants) of the individual and of the spouse, and those relatives' spouses. Cousins and friends are not connected.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-08", o: "c1a", type: "num", marks: 2, diff: 2,
      stem: "Aurelie Fenwright's mother bought a cottage for £62,000 and left it to Aurelie on her death in 2019, when its probate value was £118,000. Aurelie sold it in 2025/26 for £131,500, paying selling costs of £2,600. It was never Aurelie's home. What is her chargeable gain? Give your answer to the nearest £.",
      answer: { value: 10900, dp: 0, unit: "£" },
      steps: [
        "Death is not a disposal; Aurelie's cost is the probate value, £118,000.",
        "Net proceeds = £131,500 - £2,600 = £128,900.",
        "Chargeable gain = £128,900 - £118,000 = £10,900."
      ],
      why: "On death there is no capital gains tax and the heir takes the asset at probate value, so the rise in value before death is never taxed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-09", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about capital gains tax for a UK resident individual. (1) A gain on a holiday cottage in the UK, which has never been the owner's home, is chargeable. (2) A lifetime gift to a registered charity is a chargeable disposal at market value. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a gift to a charity is an exempt disposal, and statement 1 is right.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: a second home that was never a main residence is a chargeable asset." },
      why: "A holiday home that was never the owner's main residence gets no private residence relief, so its gain is chargeable. Gifts to charities are exempt disposals, so no gain arises.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-10", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Thaddeus Mwangi sold a sculpture at auction to an unconnected bidder for £16,000, a fair arm's length price on the day. A month later an expert valued it at £29,000. He had bought it for £9,500. What is his chargeable gain?",
      options: ["£19,500", "£13,000", "£6,500", "£29,000"],
      answer: 2,
      wrong: { 0: "Market value replaces the price only for gifts, connected persons and deals not at arm's length; this sale was at arm's length.", 1: "This is the later valuation less the price, not a gain.", 3: "This is the later valuation, neither the proceeds nor a gain." },
      why: "A genuine arm's length sale to an unconnected person uses the actual proceeds, even if it proves a poor bargain: £16,000 - £9,500 = £6,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-11", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "Halvard Ltd, a UK company, sold an office building at a gain of £85,000 in its accounting period to 31 March 2026. How is this gain taxed?",
      options: [
        "Capital gains tax at 24%, payable by the company",
        "Capital gains tax on the shareholders, in proportion to their shares",
        "Income tax on the directors, as part of their earnings",
        "Corporation tax, as part of the company's taxable total profits"
      ],
      answer: 3,
      wrong: { 0: "Companies do not pay capital gains tax.", 1: "Shareholders are taxed only when they dispose of their own shares.", 2: "A company's gain is not the directors' income." },
      why: "A company's chargeable gains are included in its taxable total profits and charged to corporation tax; capital gains tax applies to individuals.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-12", o: "c1a", type: "match", marks: 2, diff: 2,
      stem: "For each of the following events in 2025/26, is there a chargeable disposal for capital gains tax?",
      rows: [
        "A painting owned by Mirela is destroyed by fire and her insurer pays her £12,000",
        "Mirela's father dies and leaves her his share portfolio",
        "Mirela sells a quarter of a field she owns",
        "Mirela exchanges her shares in one unquoted company for land owned by a friend"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 0],
      why: "The destruction of an asset with a capital sum received, a part disposal and an exchange are all disposals. A transfer on death is not a disposal, and Mirela is the one receiving.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-13", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "A gift of a chargeable asset made during the donor's lifetime is treated as a disposal for ________. Which words correctly complete this sentence?",
      options: [
        "nil proceeds, so no gain arises",
        "the price the donor originally paid for the asset",
        "its market value at the date of the gift",
        "the value at the donor's later death"
      ],
      answer: 2,
      wrong: { 0: "A gift is not a disposal for nil: market value is used.", 1: "Cost is deducted from the proceeds; it is not the deemed proceeds.", 3: "Value at death is the heir's cost when assets pass on death, not the value of a lifetime gift." },
      why: "Gifts are deemed disposals at market value at the date of the gift, so the donor pays tax on the growth in value.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-14", o: "c1a", type: "num", marks: 2, diff: 2,
      stem: "Kestrel Vane and Odile Farrant run a partnership, sharing profits and gains equally. In 2025/26 the partnership sold its workshop for £240,000; it had cost £150,000. The partners have made no other disposals. What chargeable gain is taxed on Kestrel, before his annual exempt amount? Give your answer to the nearest £.",
      answer: { value: 45000, dp: 0, unit: "£" },
      steps: [
        "Gain on the workshop = £240,000 - £150,000 = £90,000.",
        "A partnership is not taxed itself; each partner is taxed on a share of the gain.",
        "Kestrel's share = £90,000 x 50% = £45,000."
      ],
      why: "Partnerships are transparent for capital gains tax: each partner is treated as owning a share of the partnership's assets and is taxed on that share of the gain.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-15", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a chargeable disposal for capital gains tax?",
      options: [
        "Receiving insurance money for an antique destroyed by fire",
        "Selling half of a holding of quoted shares",
        "Giving a holiday cottage to a grandson",
        "Leaving a holiday cottage to a grandson in a will"
      ],
      answer: 3,
      wrong: { 0: "Receiving a capital sum for an asset, such as insurance money, is a disposal.", 1: "Selling part of a holding is a disposal of those shares.", 2: "A lifetime gift is a disposal at market value." },
      why: "Assets that pass on death are not disposed of for capital gains tax; the grandson takes the cottage at its probate value.",
      rev: ['solve', 'fact']
    },
    // c1b: exempt assets
    {
      id: "c1b-01", o: "c1b", type: "mr", marks: 2, diff: 1,
      stem: "Rosalind Mbatha sold the following assets in 2025/26, each at a gain. Which TWO of the disposals are exempt from capital gains tax?",
      options: [
        "A classic sports car, sold for £68,000",
        "Shares in an unquoted trading company",
        "Treasury stock (a UK government gilt)",
        "A plot of building land",
        "A painting sold for £24,000"
      ],
      answer: [0, 2],
      wrong: { 1: "Shares, quoted or unquoted, are chargeable assets.", 3: "Land is a chargeable asset.", 4: "A painting is a non-wasting chattel and was sold for more than £6,000, so it is chargeable." },
      why: "Motor cars, of whatever value, and gilt-edged securities are exempt assets for individuals.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-02", o: "c1b", type: "num", marks: 2, diff: 2,
      stem: "Peregrine Szabo made the disposals below in 2025/26. What are his total chargeable gains for the year, before any annual exempt amount? Give your answer to the nearest £.",
      table: {
        caption: "Peregrine Szabo: disposals in 2025/26",
        head: ["Asset", "Gain or (loss)"],
        rows: [
          ["Vintage motor car", "£15,400"],
          ["Shares held in a stocks and shares ISA", "£4,200"],
          ["Quoted shares held outside an ISA", "£12,750"],
          ["Qualifying corporate bonds", "(£2,300)"],
          ["Holiday cottage", "£31,600"]
        ]
      },
      answer: { value: 44350, dp: 0, unit: "£" },
      steps: [
        "Exempt: the motor car, the ISA shares and the qualifying corporate bonds (so the loss on the bonds is not allowable).",
        "Chargeable: quoted shares £12,750 and the cottage £31,600.",
        "Total chargeable gains = £12,750 + £31,600 = £44,350."
      ],
      why: "Gains on exempt assets are ignored, and losses on exempt assets are not allowable, so only the shares outside the ISA and the cottage count.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-03", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Cosmo Prideaux bought a racehorse for £18,000 and sold it in 2025/26 for £45,000. How is the sale treated for capital gains tax?",
      options: [
        "A chargeable gain of £27,000",
        "A chargeable gain restricted by the chattel rules",
        "Exempt, because a racehorse is a wasting chattel",
        "Exempt, because the horse is a business asset"
      ],
      answer: 2,
      wrong: { 0: "A racehorse is not a chargeable asset, so no gain is computed.", 1: "The 5/3 restriction applies to non-wasting chattels; a racehorse is a wasting chattel and fully exempt.", 3: "Business use does not make an asset exempt; the horse is exempt because it is a wasting chattel." },
      why: "A living animal has a predictable life of 50 years or less, so a racehorse is a wasting chattel and exempt, however large the gain.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-04", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about Ottoline Varga, who in 2025/26 sold a car at a loss of £9,000 and gilts at a loss of £1,500. (1) The loss on the car can be set against her gain on quoted shares. (2) The loss on the gilts can be carried forward to later years. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "A car is an exempt asset, so its loss is not allowable.", 1: "Gilts are exempt, so their loss is not an allowable loss to carry forward.", 2: "Both losses are on exempt assets, so neither statement is right." },
      why: "Losses on exempt assets are not allowable: they cannot be set against gains or carried forward. Cars and gilts are both exempt.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-05", o: "c1b", type: "match", marks: 2, diff: 1,
      stem: "Is each of the following assets exempt from capital gains tax or chargeable?",
      rows: [
        "Shares held within a stocks and shares ISA",
        "A seaside holiday flat",
        "The goodwill of a sole trader's business",
        "Premium bonds"
      ],
      cols: ["Exempt", "Chargeable"],
      answer: [0, 1, 1, 0],
      why: "ISA investments and premium bonds are exempt. Land and buildings (other than a home covered by relief) and goodwill are chargeable assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-06", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Lysander Okoro owns two medals for gallantry: one awarded to his grandfather and inherited by Lysander, the other bought by Lysander at auction. He sells both in 2025/26, each at a gain. How are the gains treated?",
      options: [
        "Both are exempt as decorations for valour",
        "Both are chargeable, as the gains are large",
        "The inherited medal is chargeable; the bought one is exempt",
        "The inherited medal is exempt; the bought one is chargeable"
      ],
      answer: 3,
      wrong: { 0: "The exemption does not cover a decoration acquired by purchase.", 1: "The size of a gain has no bearing on the exemption.", 2: "This reverses the rule: purchase removes the exemption, inheritance does not." },
      why: "Decorations for valour are exempt unless acquired by purchase. A medal inherited keeps the exemption; one bought as an investment is chargeable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-07", o: "c1b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following disposals by an individual in 2025/26 is NOT exempt from capital gains tax?",
      options: [
        "Qualifying corporate bonds",
        "Euros bought for a family holiday and sold on return",
        "A winning ticket in a lottery",
        "Shares in a company listed on a stock exchange"
      ],
      answer: 3,
      wrong: { 0: "Qualifying corporate bonds are exempt for individuals.", 1: "Foreign currency for personal spending abroad is exempt.", 2: "Betting and lottery winnings are exempt." },
      why: "Quoted shares are chargeable assets unless held in an ISA; the other three are exempt.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-08", o: "c1b", type: "num", marks: 2, diff: 2,
      stem: "In 2025/26 Marisol Pendragon sold quoted shares at a gain of £16,300 and an office she let out at a gain of £24,800. She also sold her private motor car at a loss of £7,400 and National Savings certificates at no gain or loss. What are her chargeable gains for 2025/26, before the annual exempt amount? Give your answer to the nearest £.",
      answer: { value: 41100, dp: 0, unit: "£" },
      steps: [
        "Quoted shares and the office are chargeable: £16,300 + £24,800 = £41,100.",
        "The car is exempt, so its loss of £7,400 is not allowable.",
        "National Savings certificates are exempt.",
        "Chargeable gains = £41,100."
      ],
      why: "The loss on an exempt asset such as a car cannot be set off; only the chargeable disposals count.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-09", o: "c1b", type: "mc", marks: 2, diff: 1,
      stem: "Because gilt-edged securities are exempt assets for individuals, a loss on selling them is ________. Which words correctly complete this sentence?",
      options: [
        "set against other gains of the same year",
        "carried forward against future gains",
        "not allowable for capital gains tax",
        "set against the individual's income"
      ],
      answer: 2,
      wrong: { 0: "Only allowable losses are set against gains; a loss on an exempt asset is not one.", 1: "There is nothing to carry forward, as the loss is not allowable.", 3: "A capital loss on gilts cannot be set against income." },
      why: "Exemption works both ways: gains on exempt assets are not taxed and losses on them are not allowable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-10", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Juniper Halloran sold a motor cruiser she had used for holidays, with a useful life of about 30 years, at a gain of £14,000. How is the gain treated for capital gains tax?",
      options: [
        "Chargeable in full, as a boat is not a car",
        "Exempt, as a wasting chattel",
        "Chargeable, with the 5/3 chattel limit",
        "Exempt only if it was sold for £6,000 or less"
      ],
      answer: 1,
      wrong: { 0: "Boats are not cars, but the cruiser is still exempt, as a wasting chattel.", 2: "The 5/3 limit is for non-wasting chattels; a boat with a 30-year life is wasting.", 3: "The £6,000 rule is for non-wasting chattels; a wasting chattel is exempt at any price." },
      why: "A chattel with a predictable life of 50 years or less is a wasting chattel and exempt, unless used in a business with capital allowances available.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-11", o: "c1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following disposals in 2025/26 give rise to an allowable loss for capital gains tax?",
      options: [
        "Shares in a listed company sold for less than cost",
        "A vintage car sold for less than cost",
        "An antique table bought for £9,000 and sold for £7,500",
        "Gilt-edged securities sold for less than cost",
        "Shares in a stocks and shares ISA sold for less than cost"
      ],
      answer: [0, 2],
      wrong: { 1: "A car is exempt, so its loss is not allowable.", 3: "Gilts are exempt, so their loss is not allowable.", 4: "ISA investments are exempt, so their loss is not allowable." },
      why: "Losses on chargeable assets are allowable. The listed shares and the antique (a non-wasting chattel, with cost and proceeds over £6,000) are chargeable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-12", o: "c1b", type: "match", marks: 2, diff: 2,
      stem: "Emrys Lindqvist won £8,000 on a horse race and used it, with savings, to buy assets. For each statement, is it true or false?",
      rows: [
        "The £8,000 betting win is exempt from capital gains tax",
        "A later gain on selling a touring caravan, with a useful life of about 20 years, bought with the money is exempt",
        "A later gain on selling quoted shares bought with the money is exempt",
        "A later loss on selling gilts bought with the money is allowable"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Betting winnings are exempt. A caravan with a life of 50 years or less is a wasting chattel, so exempt. Quoted shares are chargeable. Gilts are exempt, so a loss on them is not allowable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-13", o: "c1b", type: "mc", marks: 2, diff: 3,
      stem: "Florian Iwasaki sold the assets below in 2025/26. What are his chargeable gains for the year, before the annual exempt amount?",
      table: {
        caption: "Florian Iwasaki: disposals in 2025/26",
        head: ["Asset", "Gain or (loss)"],
        rows: [
          ["Shares in an unquoted company", "£18,900"],
          ["Qualifying corporate bonds", "£3,600"],
          ["Land held as an investment", "(£4,100)"],
          ["Classic motor car", "(£2,800)"]
        ]
      },
      options: ["£14,800", "£15,600", "£18,400", "£12,000"],
      answer: 0,
      wrong: { 1: "This deducts the car loss as well as the land loss and adds the bond gain; the car and the bonds are both exempt.", 2: "This adds the exempt bond gain and deducts the land loss.", 3: "This deducts the loss on the car, which is exempt, as well as the land loss." },
      why: "Only the shares (£18,900) and the land loss (£4,100) are chargeable; the bonds and the car are exempt. Net gains = £18,900 - £4,100 = £14,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-14", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a chargeable asset, rather than an exempt one, for an individual?",
      options: [
        "Oil paintings sold for £40,000",
        "A premium bond that has won a prize",
        "Sterling cash in a bank account",
        "A medal awarded to the owner for bravery"
      ],
      answer: 0,
      wrong: { 1: "Premium bonds and their prizes are exempt.", 2: "Sterling currency is not a chargeable asset.", 3: "Decorations for valour are exempt unless bought." },
      why: "Paintings are non-wasting chattels; sold for more than £6,000 they are chargeable. The other items are exempt.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-15", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Isadora Quennell sold her home of 20 years, which she had lived in throughout, at a gain of £190,000. Which statement best describes how the gain is treated?",
      options: [
        "The home is an exempt asset, in the same way as a motor car",
        "The gain is taxed in full at the higher rate",
        "The home is chargeable, but private residence relief removes the gain",
        "The gain is exempt only if she buys another home within three years"
      ],
      answer: 2,
      wrong: { 0: "A home is not on the list of exempt assets; the gain is removed by a relief.", 1: "Private residence relief covers the whole period she lived there.", 3: "Private residence relief does not depend on buying another home." },
      why: "A dwelling is a chargeable asset, but private residence relief exempts the gain for periods of occupation; occupied throughout, the whole gain is relieved.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c1-01", area: "c", o: ["c1a", "c1b"],
      scenario: "Cressida Moorvale, a UK resident, made the transfers below in the tax year 2025/26. She has asked which of them are chargeable for capital gains tax and when each disposal took place. Her late aunt had left her the land in July 2021, when its probate value was £72,000; the aunt had bought it for £30,000. The sale of the land was agreed under a contract that became unconditional on 30 March 2026, with completion on 15 April 2026; the buyer is not connected with Cressida.",
      table: {
        caption: "Cressida Moorvale: transfers in 2025/26",
        head: ["Asset", "To", "Received", "Market value", "Cost to Cressida"],
        rows: [
          ["Land", "Unconnected buyer", "£95,000", "£95,000", "See scenario"],
          ["Quoted shares", "Her son, as a gift", "Nil", "£26,000", "£11,500"],
          ["Painting", "Her sister's husband", "£8,000", "£19,000", "£6,000"],
          ["Vintage car", "A dealer", "£52,000", "£52,000", "£30,000"],
          ["Gilts", "Sold through a broker", "£20,000", "£20,000", "£23,400"]
        ]
      },
      items: [
        {
          id: "mtq-c1-01-1", type: "mc", marks: 2, diff: 1,
          stem: "In which tax year is the land disposed of?",
          options: [
            "2025/26, the year the contract became unconditional",
            "2026/27, the year the sale was completed",
            "2026/27, the year Cressida received the money",
            "2021/22, the year Cressida inherited the land from her aunt"
          ],
          answer: 0,
          wrong: { 1: "Completion does not fix the date of disposal under an unconditional contract.", 2: "Receipt of money is not the test.", 3: "Inheriting the land was her acquisition, not a disposal." },
          why: "The date of disposal is the date the contract became unconditional, 30 March 2026, in 2025/26.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-01-2", type: "num", marks: 2, diff: 2,
          stem: "What is Cressida's chargeable gain on the land? Give your answer to the nearest £.",
          answer: { value: 23000, dp: 0, unit: "£" },
          steps: [
            "Cressida's cost is the probate value at her aunt's death: £72,000.",
            "Gain = £95,000 - £72,000 = £23,000."
          ],
          why: "An heir's cost is the probate value; the aunt's original cost of £30,000 is irrelevant, because death is not a disposal.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is Cressida's chargeable gain on the quoted shares given to her son?",
          options: ["Nil", "£11,500", "£14,500", "£26,000"],
          answer: 2,
          wrong: { 0: "A gift is a disposal at market value, not for nil.", 1: "This is her cost, not her gain.", 3: "This is the market value without deducting her cost." },
          why: "A gift to her son, a connected person, is a disposal at market value: £26,000 - £11,500 = £14,500.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-01-4", type: "mc", marks: 2, diff: 2,
          stem: "Which proceeds are used to work out the gain on the painting, and why?",
          options: [
            "£8,000, because only blood relatives are connected persons",
            "£8,000, because the price actually paid is used for any sale",
            "£11,000, the value Cressida gave away to the buyer",
            "£19,000, because her sister's husband is a connected person"
          ],
          answer: 3,
          wrong: { 0: "The spouse of a relative is also a connected person.", 1: "Market value replaces the price for a disposal to a connected person.", 2: "This is the undervalue (£19,000 - £8,000), not the proceeds." },
          why: "Connected persons include a relative's spouse, so the sale to her sister's husband is treated as made at market value, £19,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-01-5", type: "match", marks: 2, diff: 2,
          stem: "How is each of the following treated for capital gains tax?",
          rows: [
            "The gain on the vintage car",
            "The loss on the gilts"
          ],
          cols: ["Chargeable gain", "Allowable loss", "Exempt"],
          answer: [2, 2],
          why: "Motor cars and gilt-edged securities are exempt assets: the car's gain is not taxed and the gilts' loss is not allowable.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
