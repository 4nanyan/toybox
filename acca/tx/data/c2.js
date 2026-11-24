// ACCA TX-UK part C2: Working out gains and losses. Original content (see acca/tools/FORMAT.md). Finance Act 2025,
// tax year 2025/26.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).c2 = {
  lessons: {
    c2a: {
      cap: "Computing a gain",
      tldr: "Gain = proceeds less selling costs, less cost, buying costs and enhancement; net gains less £3,000 are taxed at 18% or 24%.",
      icon: "coins",
      points: [
        { h: "The layout", t: "**Gross proceeds** (or market value), less **incidental costs of disposal**, gives net proceeds. Deduct the **cost** and **incidental costs of acquisition**, then **enhancement expenditure**. The result is the chargeable gain (or an allowable loss)." },
        { h: "Incidental costs", t: "Fees for legal work, valuation, estate agents, auctioneers and advertising on buying or selling are allowable. A gift's deemed proceeds are its market value; the donor's own costs of transfer are still deducted." },
        { h: "Enhancement expenditure", t: "Capital spending that **adds value** and is still **reflected in the asset** when it is sold, such as an extension. Spending on defending title to the asset is also allowable." },
        { h: "Not allowable", t: "**Repairs, redecoration** and other running costs, insurance, and **interest** on a loan to buy the asset are revenue items, never deducted. Spending on an improvement since removed is not reflected, so not allowed." },
        { h: "No indexation", t: "Individuals get **no indexation allowance**: the full money gain is taxed. (Companies' indexation was frozen at December 2017.)" },
        { h: "From gains to tax", t: "Add the year's gains, deduct losses, then the **annual exempt amount of £3,000**: the rest is **taxable gains**. They are taxed as the top slice above taxable income, not as income." },
        { h: "Rates and payment", t: "Taxable gains within any unused **basic rate band (£37,700)** are taxed at **18%**; the rest at **24%**. CGT on gains of 2025/26 (other than UK residential property) is due by **31 January 2027**." }
      ],
      visual: {
        kind: "flow", title: "Computing a chargeable gain",
        steps: [
          { h: "Proceeds", t: "The price, or market value for a gift or a connected person" },
          { h: "Less selling costs", t: "Agent's, auctioneer's and legal fees on the sale" },
          { h: "Less cost", t: "Purchase price plus legal and other buying fees" },
          { h: "Less enhancement", t: "Improvements still reflected in the asset" },
          { h: "Chargeable gain", t: "Or an allowable loss if negative" }
        ]
      },
      terms: [
        { t: "Chargeable gain", d: "The net proceeds of a disposal less the allowable cost of the asset, charged to capital gains tax." },
        { t: "Incidental costs", d: "Fees paid to buy or sell an asset, such as legal, valuation, agent's or auctioneer's fees; deductible in a gain." },
        { t: "Enhancement expenditure", d: "Capital spending that improves an asset and is still reflected in its state when it is sold." },
        { t: "Annual exempt amount", d: "The first £3,000 of an individual's net chargeable gains each tax year, which is not taxed." },
        { t: "Taxable gains", d: "Net chargeable gains after losses and the annual exempt amount, on which capital gains tax is charged." }
      ],
      example: {
        scenario: "In October 2025 Salome Bergqvist sold a small industrial unit she had let out for £214,000, paying agent's and legal fees of £4,300. She had bought it in 2013 for £118,000 plus legal fees of £2,200, later added a mezzanine floor for £16,500 (still there) and spent £3,800 repainting it. Her taxable income is £52,000 and she made no other disposals.",
        steps: [
          "Net proceeds = £214,000 - £4,300 = £209,700.",
          "Less cost and buying fees: £118,000 + £2,200 = £120,200, leaving £89,500.",
          "Less the mezzanine floor, an enhancement still reflected: £16,500, so the gain is £73,000. Repainting is a revenue cost and is not deducted.",
          "Taxable gains = £73,000 - £3,000 annual exempt amount = £70,000.",
          "Her taxable income uses all of her basic rate band, so CGT = £70,000 x 24% = £16,800, due by 31 January 2027."
        ],
        answer: "Salome's gain is £73,000 and her capital gains tax is £16,800."
      },
      traps: [
        { wrong: "Repairs and redecoration are deductible.", right: "Only capital enhancement still reflected in the asset is deductible." },
        { wrong: "Gains are added to income and taxed at 20% or 40%.", right: "Gains are taxed at 18% or 24%, using what is left of the basic rate band." },
        { wrong: "The annual exempt amount comes off each gain.", right: "It is deducted once, from the year's net gains." },
        { wrong: "Interest on a loan to buy the asset is part of its cost.", right: "Interest is a revenue cost, never part of the gain computation." }
      ],
      check: {
        q: "Which of these costs is deductible in working out a chargeable gain on a building?",
        options: ["Redecorating the offices", "Building an extension still in use", "Interest on the purchase loan"],
        answer: 1,
        why: "An extension still reflected in the asset is enhancement expenditure. Redecorating and interest are revenue costs."
      }
    },
    c2b: {
      cap: "Capital losses",
      tldr: "Current-year losses are set off in full; losses brought forward only bring net gains down to the £3,000 annual exempt amount.",
      icon: "arrows",
      points: [
        { h: "A loss arises", t: "When the allowable cost exceeds the net proceeds, the result is an **allowable loss** (unless the asset is exempt)." },
        { h: "Same year first", t: "Losses of the **same tax year** are set against that year's gains **in full**, even if this wastes some or all of the annual exempt amount. There is no choice." },
        { h: "Then losses brought forward", t: "Unused losses of **earlier years** are set off next, but **only as far as needed** to bring net gains down to **£3,000**, so the annual exempt amount is not wasted." },
        { h: "Carried forward without limit", t: "Any loss still unused is **carried forward indefinitely** against future gains. Capital losses are never carried back (except on death) and never set against income." },
        { h: "Claim the loss", t: "A loss must be **claimed** (reported) within **four years** of the end of the tax year in which it arose." },
        { h: "Connected persons", t: "A loss on a disposal to a **connected person** can only be set against gains on disposals to the **same** connected person." }
      ],
      visual: {
        kind: "flow", title: "Order of set-off in a tax year",
        steps: [
          { h: "Gains of the year", t: "All chargeable gains of the tax year" },
          { h: "Current-year losses", t: "Deducted in full, even below £3,000" },
          { h: "Losses brought forward", t: "Only enough to leave £3,000" },
          { h: "Annual exempt amount", t: "£3,000 deducted" },
          { h: "Taxable gains", t: "Any unused loss is carried forward" }
        ]
      },
      terms: [
        { t: "Allowable loss", d: "A capital loss on a chargeable asset that can be set against chargeable gains." },
        { t: "Current-year loss", d: "A capital loss made in the same tax year as the gains; set against them in full." },
        { t: "Loss brought forward", d: "An unused capital loss of an earlier year, used only to reduce net gains to the annual exempt amount." }
      ],
      example: {
        scenario: "In 2025/26 Barnaby Oyelowo made gains of £16,400 and £5,200 and a loss of £4,100. He has a loss of £22,000 brought forward from 2023/24.",
        steps: [
          "Net gains of the year = £16,400 + £5,200 - £4,100 = £17,500 (the current-year loss is used in full).",
          "Loss brought forward used = £17,500 - £3,000 = £14,500, leaving exactly £3,000 of gains.",
          "Less the annual exempt amount of £3,000: taxable gains are nil.",
          "Loss carried forward to 2026/27 = £22,000 - £14,500 = £7,500."
        ],
        answer: "Barnaby pays no CGT for 2025/26 and carries forward a loss of £7,500."
      },
      traps: [
        { wrong: "A current-year loss can be held back to save the exempt amount.", right: "Current-year losses must be set off in full." },
        { wrong: "Losses brought forward wipe out all gains.", right: "They only reduce net gains to £3,000." },
        { wrong: "A capital loss can be set against salary.", right: "Capital losses are only set against chargeable gains." },
        { wrong: "Unused losses lapse after four years.", right: "Four years is the time to claim; once claimed, losses carry forward without time limit." }
      ],
      check: {
        q: "A loss brought forward is set against net gains of the year only as far as needed to leave how much?",
        options: ["Nil", "£3,000", "£12,570"],
        answer: 1,
        why: "Losses brought forward are used only to bring net gains down to the annual exempt amount of £3,000."
      }
    },
    c2c: {
      cap: "Spouses and partners",
      tldr: "Transfers between spouses or civil partners living together are at no gain, no loss: the receiver takes over the giver's cost.",
      icon: "handshake",
      points: [
        { h: "No gain, no loss", t: "A disposal between **spouses or civil partners living together** is treated as made for whatever proceeds give **neither a gain nor a loss**, whatever is actually paid." },
        { h: "The cost passes over", t: "The receiving spouse takes over the giver's **original cost** (plus any enhancement). The market value at the date of transfer is irrelevant." },
        { h: "Tax on a later sale", t: "When the receiving spouse later sells, the gain is worked out from the **giver's original cost**, so the whole growth in value is taxed then, on the receiver." },
        { h: "Losses too", t: "If the asset has fallen in value, the receiver who sells it makes the **loss**, measured from the giver's cost." },
        { h: "Only married or civil partners", t: "Unmarried couples get no special rule: a gift between them is a disposal at **market value**, like any other gift." },
        { h: "Each spouse is taxed alone", t: "Each spouse or civil partner has their **own annual exempt amount**, basic rate band and losses. Moving assets between them can make use of both (C6)." }
      ],
      visual: {
        kind: "compare", title: "Gift to a spouse or to someone else",
        cols: ["To a spouse or civil partner", "To anyone else"],
        rows: [
          { h: "Giver's proceeds", cells: ["Deemed so no gain or loss arises", "Market value at the gift"] },
          { h: "Giver's gain now", cells: ["None", "Market value less cost"] },
          { h: "Receiver's cost", cells: ["Giver's original cost", "Market value at the gift"] },
          { h: "Growth before the gift", cells: ["Taxed later, on the receiver", "Taxed now, on the giver"] }
        ]
      },
      terms: [
        { t: "No gain, no loss transfer", d: "A disposal treated as made at the giver's cost, so neither a gain nor a loss arises, as between spouses living together." },
        { t: "Civil partner", d: "A partner in a registered civil partnership, treated for tax in the same way as a spouse." }
      ],
      example: {
        scenario: "Leopold Ferrante bought shares for £14,000 in 2016. In 2023, when they were worth £27,000, he gave them to his wife Ines, who lives with him. Ines sold them in December 2025 for £36,500.",
        steps: [
          "Leopold's gift to Ines is at no gain, no loss: he has no gain in 2023.",
          "Ines takes over Leopold's cost of £14,000; the value of £27,000 at the gift is ignored.",
          "Ines's gain in 2025/26 = £36,500 - £14,000 = £22,500."
        ],
        answer: "Ines is taxed on a gain of £22,500, covering the growth in value since Leopold bought the shares."
      },
      traps: [
        { wrong: "The receiving spouse's cost is market value at the transfer.", right: "It is the giver's original cost." },
        { wrong: "A sale to a spouse at full price creates a gain.", right: "Any transfer between spouses living together is at no gain, no loss, whatever is paid." },
        { wrong: "Unmarried partners get the same treatment.", right: "Only spouses and civil partners; others are taxed at market value." },
        { wrong: "Spouses share one annual exempt amount.", right: "Each has their own £3,000." }
      ],
      check: {
        q: "A husband gives his wife, who lives with him, a painting that cost him £8,000 and is now worth £20,000. What is his chargeable gain?",
        options: ["Nil", "£12,000", "£20,000"],
        answer: 0,
        why: "Transfers between spouses living together are at no gain, no loss; the wife takes over his cost of £8,000."
      }
    },
    c2d: {
      cap: "Part disposals",
      tldr: "When part of an asset is sold, the cost given against it is cost x A ÷ (A + B): A the part's proceeds, B the remainder's value.",
      icon: "layers",
      points: [
        { h: "The formula", t: "Cost of the part disposed of = **original cost x A ÷ (A + B)**, where **A** is the gross proceeds (or market value) of the part sold and **B** is the **market value of the part kept**." },
        { h: "Not by area", t: "The cost is shared by **value**, not by size: an acre with a road frontage may be worth far more than the rest." },
        { h: "A is gross", t: "Use the proceeds **before** selling costs in A. The incidental costs of selling the part are then deducted **in full** in its gain." },
        { h: "Costs of the whole", t: "Incidental costs of buying the **whole** asset are added to its cost and shared by the same fraction." },
        { h: "Costs of one part", t: "Spending that relates **only to the part sold** is deducted in full on that disposal; spending only on the part kept is kept for the remainder." },
        { h: "The remainder", t: "The cost not used (original cost less the part's share) is the **cost of the remainder** for a later disposal." }
      ],
      visual: {
        kind: "flow", title: "A part disposal",
        steps: [
          { h: "Find A", t: "Gross proceeds or market value of the part sold" },
          { h: "Find B", t: "Market value of the part kept, at the same date" },
          { h: "Share the cost", t: "Cost x A ÷ (A + B)" },
          { h: "Gain on the part", t: "A less selling costs less the shared cost" },
          { h: "Remainder's cost", t: "Original cost less the shared cost" }
        ]
      },
      terms: [
        { t: "Part disposal", d: "The disposal of part of an asset, such as some acres of a field, with the rest kept." },
        { t: "A ÷ (A + B)", d: "The fraction of an asset's cost given against a part disposal: A is the value of the part sold, B the value of the part kept." }
      ],
      example: {
        scenario: "Rhiannon Batista bought a 20-acre field in 2014 for £84,000, paying legal fees of £1,500. In 2025/26 she sold 5 acres for £48,000, paying selling fees of £1,100. The 15 acres she kept were then worth £112,000.",
        steps: [
          "Cost of the whole = £84,000 + £1,500 = £85,500.",
          "Cost of the part sold = £85,500 x £48,000 ÷ (£48,000 + £112,000) = £85,500 x 0.3 = £25,650.",
          "Gain = £48,000 - £1,100 - £25,650 = £21,250.",
          "Cost of the 15 acres kept = £85,500 - £25,650 = £59,850."
        ],
        answer: "Rhiannon's gain is £21,250; the remaining land carries a cost of £59,850."
      },
      traps: [
        { wrong: "Share the cost by area: 5 of 20 acres is a quarter.", right: "Share it by value, using A ÷ (A + B)." },
        { wrong: "Divide by B, the value kept.", right: "The denominator is A + B, the value of the whole." },
        { wrong: "Use the net proceeds in A.", right: "A is the gross proceeds; selling costs are deducted afterwards." },
        { wrong: "Apportion the selling costs of the part.", right: "They relate wholly to the part sold and are deducted in full." }
      ],
      check: {
        q: "In the part disposal formula cost x A ÷ (A + B), what is B?",
        options: ["The original cost of the whole", "The market value of the part kept", "The selling costs of the part sold"],
        answer: 1,
        why: "B is the market value of the remainder at the date of the part disposal; A is the value of the part sold."
      }
    },
    c2e: {
      cap: "Damaged or destroyed",
      tldr: "Insurance money for a lost asset is a disposal, but if it is used to restore or replace the asset the gain can be put off.",
      icon: "shield",
      points: [
        { h: "Money received", t: "Compensation or insurance money for an asset that is **lost, destroyed or damaged** is a disposal: a capital sum derived from the asset." },
        { h: "Destroyed, not replaced", t: "The gain is the compensation less the asset's cost, taxed in the year the money is received." },
        { h: "Destroyed and replaced", t: "If **all** the money is spent on a **replacement within 12 months**, a claim lets the **gain be deducted from the replacement's cost**: nothing is taxed now." },
        { h: "Part reinvested", t: "If only part is spent, the **amount not reinvested** is taxed now (up to the gain); the rest of the gain is deducted from the replacement's cost." },
        { h: "Damaged and restored", t: "If **all** the compensation is used to **restore** the asset, the taxpayer can elect that there is **no disposal**: the compensation is deducted from cost and the restoration cost is added." },
        { h: "Damaged, not restored", t: "Money kept is a **part disposal**: A is the compensation and B is the value of the asset in its damaged state." }
      ],
      visual: {
        kind: "compare", title: "Compensation for an asset",
        cols: ["What happens", "Gain taxed now", "Effect on cost"],
        rows: [
          { h: "Destroyed, money kept", cells: ["Disposal", "Whole gain", "No asset remains"] },
          { h: "Destroyed, all reinvested in 12 months", cells: ["Disposal, gain deferred", "None", "Replacement cost less gain"] },
          { h: "Destroyed, part reinvested", cells: ["Disposal, part deferred", "Amount not reinvested", "Replacement cost less deferred gain"] },
          { h: "Damaged, all used to restore", cells: ["No disposal, by election", "None", "Cost less money plus restoration"] },
          { h: "Damaged, money kept", cells: ["Part disposal", "Gain on A ÷ (A + B)", "Cost less the part's share"] }
        ]
      },
      terms: [
        { t: "Capital sum derived from an asset", d: "Money received for an asset without selling it, such as insurance for its loss or damage; a disposal for capital gains tax." },
        { t: "Replacement relief for destroyed assets", d: "A claim to deduct the gain on a destroyed asset from the cost of a replacement bought within 12 months with the compensation." }
      ],
      example: {
        scenario: "A painting owned by Clement Abiodun, bought for £31,000, was destroyed in a flood. In August 2025 his insurer paid him £54,000. In March 2026 he bought a replacement painting for £49,000 and made the claim.",
        steps: [
          "Gain on the destroyed painting = £54,000 - £31,000 = £23,000.",
          "Money not reinvested = £54,000 - £49,000 = £5,000: taxed now, as it is less than the gain.",
          "Gain deferred = £23,000 - £5,000 = £18,000.",
          "Cost of the replacement = £49,000 - £18,000 = £31,000."
        ],
        answer: "Clement is taxed on £5,000 in 2025/26, and his new painting carries a cost of £31,000."
      },
      traps: [
        { wrong: "Destruction is not a disposal because it was not chosen.", right: "Receiving compensation for an asset is a disposal." },
        { wrong: "Any replacement, at any time, defers the gain.", right: "The replacement must be bought within 12 months of receiving the money." },
        { wrong: "With part reinvested, all the gain is deferred.", right: "The amount not reinvested is taxed now, up to the gain." },
        { wrong: "Money kept for a damaged asset is set against its whole cost.", right: "Unless used to restore it, it is a part disposal using A ÷ (A + B)." }
      ],
      check: {
        q: "An asset is destroyed and all the insurance money is spent on a replacement within 12 months. What happens to the gain?",
        options: ["It is taxed in full now", "It is deducted from the replacement's cost", "It is exempt for ever"],
        answer: 1,
        why: "On a claim, the gain is deducted from the base cost of the replacement, so it is taxed when the replacement is sold."
      }
    }
  },
  questions: [
    // c2a: computing a gain and how it is taxed
    {
      id: "c2a-01", o: "c2a", type: "num", marks: 2, diff: 1,
      stem: "In 2025/26 Petronella Askew sold a house she had let out for £86,400, paying legal and agent's fees of £1,730. She had bought it in 2011 for £39,500 plus legal fees of £1,120, and in 2017 built an extension, still in place, for £14,600. What is her chargeable gain? Give your answer to the nearest £.",
      answer: { value: 29450, dp: 0, unit: "£" },
      steps: [
        "Net proceeds = £86,400 - £1,730 = £84,670.",
        "Less cost £39,500 and buying fees £1,120 = £40,620, leaving £44,050.",
        "Less enhancement (the extension) £14,600.",
        "Chargeable gain = £29,450."
      ],
      why: "The incidental costs of buying and selling and the enhancement expenditure still reflected in the asset are all deducted from the proceeds.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-02", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Ambrose Nwosu sold a let flat in 2025/26. What is his chargeable gain?",
      table: {
        caption: "Ambrose Nwosu: sale of a flat",
        head: ["Item", "£"],
        rows: [
          ["Sale price", "120,000"],
          ["Estate agent's fee on sale", "2,400"],
          ["Cost in 2015", "55,000"],
          ["Conservatory added in 2019, still in place", "18,000"],
          ["Redecoration between tenants", "3,000"]
        ]
      },
      options: ["£41,600", "£62,600", "£44,600", "£47,000"],
      answer: 2,
      wrong: { 0: "This also deducts the redecoration, a revenue cost that is not allowable.", 1: "This leaves out the conservatory, which is enhancement expenditure.", 3: "This leaves out the estate agent's fee, an incidental cost of disposal." },
      why: "£120,000 - £2,400 - £55,000 - £18,000 = £44,600. The conservatory is enhancement still reflected in the flat; redecoration is not allowable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-03", o: "c2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are deductible in working out the chargeable gain on the sale of a let office?",
      options: [
        "Legal fees paid when the office was bought",
        "Interest on the loan taken out to buy the office",
        "The cost of repainting the office each year",
        "The estate agent's commission on the sale",
        "Buildings insurance paid while the office was owned"
      ],
      answer: [0, 3],
      wrong: { 1: "Interest is a revenue cost, not part of the cost of the asset.", 2: "Regular repainting is maintenance, a revenue cost.", 4: "Insurance is a running cost, not allowable in a gain." },
      why: "Incidental costs of acquisition and disposal, such as legal fees and agent's commission, are allowable; running costs are not.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-04", o: "c2a", type: "match", marks: 2, diff: 2,
      stem: "Hortense Ndiaye sold a commercial building she had let. Is each of the following costs allowable in working out her gain?",
      rows: [
        "A loading bay built in 2018 and still in use",
        "A storage shed built in 2015 and pulled down in 2020",
        "Redecorating the reception area in 2024",
        "Legal costs of a court case defending her title to the land"
      ],
      cols: ["Allowable", "Not allowable"],
      answer: [0, 1, 1, 0],
      why: "Enhancement must still be reflected in the asset when it is sold, so the demolished shed is not allowable; redecoration is revenue. Costs of defending title are allowable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-05", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about the gains of individuals in 2025/26. (1) Enhancement expenditure is allowable only if it is reflected in the state of the asset at the time of disposal. (2) An individual may deduct an indexation allowance for inflation since the asset was bought. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Individuals get no indexation allowance, and statement 1 is right.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: enhancement must still be reflected in the asset." },
      why: "Only enhancement still reflected in the asset is allowable. Individuals are taxed on the full money gain, with no indexation allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-06", o: "c2a", type: "num", marks: 2, diff: 2,
      stem: "In 2025/26 Caspian Rahimi gave a plot of land to his nephew when it was worth £64,000. Caspian paid £800 in legal fees for the transfer. He had bought the land for £23,500. What is Caspian's chargeable gain? Give your answer to the nearest £.",
      answer: { value: 39700, dp: 0, unit: "£" },
      steps: [
        "A gift is a disposal at market value: £64,000.",
        "Less Caspian's legal fees on the transfer, an incidental cost of disposal: £800.",
        "Less cost £23,500.",
        "Chargeable gain = £64,000 - £800 - £23,500 = £39,700."
      ],
      why: "The deemed proceeds of a gift are its market value; the donor's own incidental costs of disposal are still deductible.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-07", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "Delphine Okoye has chargeable gains of £25,600 in 2025/26, no capital losses and taxable income of £20,000. What are her taxable gains?",
      options: ["£13,030", "£22,600", "£25,600", "£10,030"],
      answer: 1,
      wrong: { 0: "This deducts the personal allowance of £12,570, which is set against income, not gains.", 2: "This leaves out the annual exempt amount of £3,000.", 3: "This deducts both the personal allowance and the annual exempt amount." },
      why: "Taxable gains = net chargeable gains less the annual exempt amount: £25,600 - £3,000 = £22,600.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-08", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Tiberius Nakashima has taxable income of £58,000 in 2025/26. His only disposal gave a chargeable gain of £13,000, on quoted shares. What is his capital gains tax liability?",
      options: ["£1,800", "£3,120", "£4,000", "£2,400"],
      answer: 3,
      wrong: { 0: "This uses the 18% rate, but his income uses all his basic rate band.", 1: "This leaves out the annual exempt amount.", 2: "This uses the 40% income tax rate instead of the 24% gains rate." },
      why: "Taxable gains = £13,000 - £3,000 = £10,000. His taxable income exceeds £37,700, so all of it is taxed at 24%: £2,400.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-09", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "Capital gains tax on an individual's gains on quoted shares sold in the tax year 2025/26 is due for payment by ________. Which words correctly complete this sentence?",
      options: ["31 July 2026", "31 January 2027", "31 October 2026", "5 April 2026"],
      answer: 1,
      wrong: { 0: "31 July is the date of the second payment on account of income tax, not the CGT date.", 2: "31 October is the paper return deadline, not a payment date.", 3: "5 April 2026 is the end of the tax year." },
      why: "Capital gains tax is paid in one sum by 31 January following the end of the tax year: 31 January 2027 for 2025/26. It is not part of payments on account.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-10", o: "c2a", type: "num", marks: 2, diff: 2,
      stem: "Philippa Wrenfield sold an antique bureau at auction in 2025/26 for £26,000. The auctioneer deducted commission of 5% of the price. She had bought it for £9,200, including the buyer's premium. What is her chargeable gain? Give your answer to the nearest £.",
      answer: { value: 15500, dp: 0, unit: "£" },
      steps: [
        "Commission = £26,000 x 5% = £1,300, an incidental cost of disposal.",
        "Net proceeds = £26,000 - £1,300 = £24,700.",
        "Gain = £24,700 - £9,200 = £15,500. Cost and proceeds both exceed £6,000, so the chattel rules do not change it."
      ],
      why: "Auctioneer's commission is an incidental cost of disposal; the buyer's premium paid on purchase is part of the cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-11", o: "c2a", type: "mc", marks: 2, diff: 3,
      stem: "Octavian Nakamura sold a house he had let out for £210,000 in 2025/26. It cost £140,000. In 2016 he built a garage for £15,000, which he demolished in 2022, and in 2023 added a conservatory for £22,000, still in place. Ignore selling costs. What is his chargeable gain?",
      options: ["£33,000", "£48,000", "£70,000", "£55,000"],
      answer: 1,
      wrong: { 0: "This also deducts the garage, which is no longer reflected in the house.", 2: "This leaves out the conservatory, which is allowable enhancement.", 3: "This deducts the demolished garage instead of the conservatory." },
      why: "Only enhancement still reflected in the asset at disposal is allowable: £210,000 - £140,000 - £22,000 = £48,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-12", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT deductible in computing the chargeable gain on a painting sold by an individual?",
      options: [
        "The auctioneer's commission on the sale",
        "The cost of a valuation for the sale",
        "The annual premium for insuring the painting",
        "The price paid for the painting"
      ],
      answer: 2,
      wrong: { 0: "Commission on the sale is an incidental cost of disposal.", 1: "A valuation for the sale is an incidental cost of disposal.", 3: "The price paid is the cost of acquisition, the main deduction." },
      why: "Insurance is a running cost of owning the asset, not a cost of acquiring, enhancing or disposing of it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-13", o: "c2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about how an individual's gains are taxed in 2025/26 true or false?",
      rows: [
        "Taxable gains are added to taxable income and taxed at 20%, 40% or 45%",
        "The annual exempt amount is deducted once from the year's net gains",
        "Taxable gains falling within the unused basic rate band are taxed at 18%",
        "Each spouse has an annual exempt amount of their own"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Gains are taxed at capital gains tax rates of 18% and 24%, using what remains of the basic rate band; the £3,000 exempt amount is per person and comes off net gains.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-14", o: "c2a", type: "num", marks: 2, diff: 2,
      stem: "Evander Mokoena sold land in 2025/26 for £150,000, paying selling costs of £3,200. He had bought it for £72,000 and later spent £4,500 on legal costs to defend his title to the land against a neighbour's claim. What is his chargeable gain? Give your answer to the nearest £.",
      answer: { value: 70300, dp: 0, unit: "£" },
      steps: [
        "Net proceeds = £150,000 - £3,200 = £146,800.",
        "Less cost £72,000 = £74,800.",
        "Less costs of defending title £4,500.",
        "Chargeable gain = £70,300."
      ],
      why: "Expenditure on establishing, preserving or defending title to an asset is allowable, like enhancement expenditure.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-15", o: "c2a", type: "mc", marks: 2, diff: 3,
      stem: "Morwenna Sato has taxable income of £30,200 in 2025/26 and taxable gains (after the annual exempt amount) of £12,000, none qualifying for any relief. What is her capital gains tax liability?",
      options: ["£2,160", "£2,880", "£1,350", "£2,430"],
      answer: 3,
      wrong: { 0: "This taxes all the gains at 18%, but only £7,500 of basic rate band is left.", 1: "This taxes all the gains at 24%, ignoring the unused basic rate band.", 2: "This taxes only the gains within the basic rate band and leaves out the rest." },
      why: "Unused basic rate band = £37,700 - £30,200 = £7,500: £7,500 x 18% = £1,350, plus £4,500 x 24% = £1,080. Total £2,430.",
      rev: ['solve', 'fact']
    },
    // c2b: capital losses
    {
      id: "c2b-01", o: "c2b", type: "num", marks: 2, diff: 1,
      stem: "In 2025/26 Lucian Petrov made chargeable gains of £14,000 and £9,500 and a capital loss of £6,200. He has no losses brought forward. What are his taxable gains for 2025/26? Give your answer to the nearest £.",
      answer: { value: 14300, dp: 0, unit: "£" },
      steps: [
        "Net gains = £14,000 + £9,500 - £6,200 = £17,300.",
        "Less annual exempt amount £3,000.",
        "Taxable gains = £14,300."
      ],
      why: "Current-year losses are deducted from current-year gains before the annual exempt amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-02", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Gwendolyn Oakes has a capital loss of £15,000 brought forward from 2023/24. In 2025/26 her only disposal gives a gain of £12,400. How much loss does she carry forward to 2026/27?",
      options: ["£2,600", "£9,400", "£5,600", "£12,000"],
      answer: 2,
      wrong: { 0: "This sets the loss against the whole gain, wasting the annual exempt amount.", 1: "This is the loss used in 2025/26, not the loss carried forward.", 3: "This deducts the annual exempt amount from the loss instead of from the gain." },
      why: "Loss used = £12,400 - £3,000 = £9,400, leaving gains equal to the annual exempt amount. Loss carried forward = £15,000 - £9,400 = £5,600.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-03", o: "c2b", type: "num", marks: 2, diff: 3,
      stem: "In 2025/26 Thorsten Ebbing made a gain of £7,000 and a loss of £5,000. He also has a loss of £4,000 brought forward from 2024/25. How much capital loss does he carry forward to 2026/27? Give your answer to the nearest £.",
      answer: { value: 4000, dp: 0, unit: "£" },
      steps: [
        "The current-year loss is set off in full: £7,000 - £5,000 = £2,000.",
        "Net gains of £2,000 are already below the annual exempt amount, so none of the brought forward loss is used.",
        "Loss carried forward = £4,000 (and £1,000 of the exempt amount is wasted)."
      ],
      why: "Current-year losses must be used in full even if the annual exempt amount is wasted; brought forward losses are used only to reduce gains to £3,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-04", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about capital losses of an individual. (1) A loss of the current tax year may be restricted so that the annual exempt amount is not wasted. (2) A loss brought forward is set off only to the extent needed to reduce net gains to the annual exempt amount. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: current-year losses are set off in full.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: that is how brought forward losses are used." },
      why: "Only brought forward losses are restricted to protect the annual exempt amount; current-year losses are set off in full.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-05", o: "c2b", type: "num", marks: 2, diff: 2,
      stem: "In 2025/26 Seraphina Coldwell made a gain of £21,000 and a loss of £3,500. She has a capital loss of £8,000 brought forward. What are her taxable gains for 2025/26? Give your answer to the nearest £.",
      answer: { value: 6500, dp: 0, unit: "£" },
      steps: [
        "Net gains of the year = £21,000 - £3,500 = £17,500.",
        "Brought forward loss needed to reach £3,000 would be £14,500; only £8,000 is available, so all of it is used: £9,500.",
        "Less annual exempt amount £3,000.",
        "Taxable gains = £6,500."
      ],
      why: "Current-year losses come off first, then brought forward losses (here all of them), then the annual exempt amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-06", o: "c2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about an individual's capital losses true or false?",
      rows: [
        "An unused capital loss can be carried back to the previous tax year",
        "An unused capital loss can be carried forward without any time limit",
        "A capital loss can be set against employment income of the same year",
        "A capital loss must be claimed within four years of the end of the tax year in which it arose"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Capital losses are carried forward indefinitely against future gains, once claimed within four years. They are not carried back during life and not set against income.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-07", o: "c2b", type: "mc", marks: 2, diff: 3,
      stem: "In 2025/26 Corwin Ilunga sold land to his brother, making a loss of £6,000 (worked at market value). He also sold quoted shares through a broker at a gain of £10,000. He made no other disposals. What are his taxable gains for 2025/26?",
      options: ["£1,000", "£4,000", "£10,000", "£7,000"],
      answer: 3,
      wrong: { 0: "This sets the loss against the share gain; a loss on a disposal to a connected person can only be set against gains on disposals to that person.", 1: "This sets the loss against the share gain and leaves out the annual exempt amount.", 2: "This leaves out the annual exempt amount." },
      why: "A loss on a disposal to a connected person is ring-fenced against gains on disposals to the same person. So £10,000 - £3,000 = £7,000; the £6,000 loss is carried forward.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-08", o: "c2b", type: "mr", marks: 2, diff: 2,
      stem: "Rafferty Osei made a capital loss of £12,000 in 2025/26 and gains of £9,000 in the same year. Which TWO of the following statements are correct?",
      options: [
        "His net gains for 2025/26 are nil and his loss to carry forward is £3,000",
        "He can choose to use only £6,000 of the loss to keep his annual exempt amount",
        "His annual exempt amount for 2025/26 is wasted",
        "He can set the unused £3,000 against his income for 2025/26",
        "His loss to carry forward is £6,000"
      ],
      answer: [0, 2],
      wrong: { 1: "Current-year losses must be set off in full; there is no choice.", 3: "Capital losses cannot be set against income.", 4: "This would require him to restrict the current-year loss, which is not allowed." },
      why: "The current-year loss is set against the £9,000 of gains in full, leaving £3,000 of loss to carry forward and no gains for the annual exempt amount to cover.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-09", o: "c2b", type: "num", marks: 2, diff: 2,
      stem: "In 2025/26 Ingrid Halvorsen sold quoted shares for £14,600, paying £300 broker's fees; they had cost £22,100. She also sold a let flat at a gain of £19,000. She has no other gains or losses. What are her taxable gains for 2025/26? Give your answer to the nearest £.",
      answer: { value: 8200, dp: 0, unit: "£" },
      steps: [
        "Loss on the shares = £14,600 - £300 - £22,100 = £(7,800).",
        "Net gains = £19,000 - £7,800 = £11,200.",
        "Less annual exempt amount £3,000.",
        "Taxable gains = £8,200."
      ],
      why: "A loss is worked out like a gain, with selling costs increasing it; it is then set against the year's gains in full.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-10", o: "c2b", type: "mc", marks: 2, diff: 1,
      stem: "When an asset is sold for less than its allowable cost, the incidental costs of selling it ________ the capital loss. Which words correctly complete this sentence?",
      options: [
        "increase",
        "reduce",
        "have no effect on",
        "are carried forward separately from"
      ],
      answer: 0,
      wrong: { 1: "Selling costs are deducted from the proceeds, so they make a loss larger, not smaller.", 2: "Selling costs are allowable in a loss computation just as in a gain.", 3: "They are part of the one computation of the loss, not a separate amount." },
      why: "A loss is worked out like a gain: net proceeds (after selling costs) less allowable cost. Deducting the selling costs lowers the net proceeds, so the loss grows.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-11", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about capital losses is NOT correct?",
      options: [
        "A loss on a disposal to a connected person can be set only against gains on disposals to the same person",
        "A loss on the sale of a private motor car is not allowable",
        "Current-year losses are set against gains before losses brought forward",
        "Losses brought forward are set off before current-year losses"
      ],
      answer: 3,
      wrong: { 0: "This is correct: such losses are ring-fenced.", 1: "This is correct: cars are exempt, so their losses are not allowable.", 2: "This is correct: current-year losses come first." },
      why: "The order is current-year losses first (in full), then losses brought forward (restricted), then the annual exempt amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-12", o: "c2b", type: "mc", marks: 2, diff: 3,
      stem: "Florentyna Gale has an unused capital loss of £10,000 from 2024/25. In 2025/26 she made a gain of £8,500 and a loss of £1,200. How much loss does she carry forward to 2026/27?",
      options: ["£5,700", "£2,700", "£4,300", "£4,500"],
      answer: 0,
      wrong: { 1: "This sets the brought forward loss against all the net gains, wasting the annual exempt amount.", 2: "This is the brought forward loss used, not the loss carried forward.", 3: "This ignores the current-year loss of £1,200." },
      why: "Net gains = £8,500 - £1,200 = £7,300. Brought forward loss used = £7,300 - £3,000 = £4,300. Carried forward = £10,000 - £4,300 = £5,700.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-13", o: "c2b", type: "num", marks: 2, diff: 3,
      stem: "In 2024/25 Desmond Achterberg made a gain of £2,000 and a loss of £9,000. In 2025/26 his only disposal gave a gain of £11,000. What are his taxable gains for 2025/26? Give your answer to the nearest £.",
      answer: { value: 1000, dp: 0, unit: "£" },
      steps: [
        "2024/25: the current-year loss is set off in full: £2,000 - £9,000 = £(7,000), carried forward.",
        "2025/26: gains of £11,000; the brought forward loss could be used up to £8,000, so all £7,000 is used: £4,000.",
        "Less annual exempt amount £3,000.",
        "Taxable gains for 2025/26 = £1,000."
      ],
      why: "In 2024/25 the current-year loss had to be used in full against the £2,000 gain, so only £7,000 was carried forward.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-14", o: "c2b", type: "match", marks: 2, diff: 2,
      stem: "In computing an individual's taxable gains for a tax year, in what order are the following deducted from the year's chargeable gains?",
      rows: [
        "Annual exempt amount",
        "Capital losses brought forward",
        "Capital losses of the same tax year"
      ],
      cols: ["First", "Second", "Third"],
      answer: [2, 1, 0],
      why: "Current-year losses come off first, in full; then brought forward losses, only as far as needed; then the annual exempt amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-15", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Augustin Mabry has a capital loss of £6,000 brought forward. In 2025/26 his only disposal gave a gain of £2,500. How much loss does he carry forward to 2026/27?",
      options: ["£3,500", "£500", "£3,000", "£6,000"],
      answer: 3,
      wrong: { 0: "This sets the loss against the gain, which is already covered by the annual exempt amount.", 1: "This deducts both the gain and the annual exempt amount from the loss.", 2: "This deducts the annual exempt amount from the loss." },
      why: "The gain of £2,500 is below the annual exempt amount, so no brought forward loss is used; all £6,000 is carried forward.",
      rev: ['solve', 'fact']
    },
    // c2c: spouses and civil partners
    {
      id: "c2c-01", o: "c2c", type: "mc", marks: 2, diff: 1,
      stem: "In 2025/26 Hamish Dube gave his wife Moira, who lives with him, shares that cost him £12,000 and were worth £30,000 at the gift. What is Hamish's chargeable gain on the gift?",
      options: ["£18,000", "Nil", "£30,000", "£12,000"],
      answer: 1,
      wrong: { 0: "This treats the gift as made at market value, as for a gift to anyone else.", 2: "This is the market value, not a gain.", 3: "This is his cost, not a gain." },
      why: "Transfers between spouses living together are at no gain, no loss. Moira takes over his cost of £12,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-02", o: "c2c", type: "num", marks: 2, diff: 1,
      stem: "In 2022 Bertrand Kimura gave his wife Agathe, who lives with him, a painting he had bought for £12,000. It was worth £21,000 at the time. In 2025/26 Agathe sold it for £34,500, with no selling costs. What is Agathe's chargeable gain? Give your answer to the nearest £.",
      answer: { value: 22500, dp: 0, unit: "£" },
      steps: [
        "The gift to Agathe was at no gain, no loss: she took over Bertrand's cost of £12,000.",
        "Gain = £34,500 - £12,000 = £22,500."
      ],
      why: "The receiving spouse's cost is the giver's original cost, not the market value at the transfer. Proceeds and cost both exceed £6,000, so the chattel rules do not apply.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-03", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about a gift of shares between spouses who live together. (1) The spouse making the gift has no chargeable gain. (2) The receiving spouse's cost is the market value of the shares at the date of the gift. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct, and statement 2 is wrong: the receiver takes the giver's cost.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the transfer is at no gain, no loss." },
      why: "The gift is at no gain, no loss, so the giver has no gain and the receiver inherits the giver's original cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-04", o: "c2c", type: "mc", marks: 2, diff: 1,
      stem: "Rory Lindholm and Kit Penmarric are civil partners who live together. Rory gives Kit a holiday cottage that cost £140,000 and is now worth £230,000. How is the gift treated for capital gains tax?",
      options: [
        "A disposal at market value, giving Rory a gain of £90,000",
        "An exempt disposal, so Kit's cost is nil",
        "A disposal at no gain, no loss, with Kit taking over a cost of £140,000",
        "A disposal at no gain, no loss, with Kit's cost being £230,000"
      ],
      answer: 2,
      wrong: { 0: "Civil partners living together are treated like spouses, not like other connected persons.", 1: "The transfer is not exempt; Kit takes over Rory's cost.", 3: "The receiving partner takes over the giver's cost, not the market value." },
      why: "Civil partners living together are treated in the same way as spouses: no gain, no loss, with the cost passing over.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-05", o: "c2c", type: "num", marks: 2, diff: 2,
      stem: "Quentin Abara and Harriet Bloom live together but are not married or in a civil partnership. In 2025/26 Quentin gave Harriet shares worth £26,000 that had cost him £9,800. What is Quentin's chargeable gain? Give your answer to the nearest £.",
      answer: { value: 16200, dp: 0, unit: "£" },
      steps: [
        "Unmarried partners get no special treatment: a gift is a disposal at market value.",
        "Gain = £26,000 - £9,800 = £16,200."
      ],
      why: "The no gain, no loss rule applies only to spouses and civil partners. Any other gift is a disposal at market value.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-06", o: "c2c", type: "num", marks: 2, diff: 2,
      stem: "In 2021 Ulrich Brandt sold his wife Liesl, who lives with him, a sculpture for £40,000. It had cost him £25,000 and was then worth £60,000. In 2025/26 Liesl sold it for £66,000, paying £1,000 in selling costs. What is Liesl's chargeable gain? Give your answer to the nearest £.",
      answer: { value: 40000, dp: 0, unit: "£" },
      steps: [
        "A transfer between spouses living together is at no gain, no loss whatever is paid: Liesl's cost is Ulrich's £25,000.",
        "Net proceeds = £66,000 - £1,000 = £65,000.",
        "Gain = £65,000 - £25,000 = £40,000."
      ],
      why: "The price Liesl paid is ignored: she takes over Ulrich's original cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-07", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Imogen Thackery gave her husband, who lives with her, quoted shares that had cost her £20,000 and were worth £12,000 at the gift. He later sold them for £11,000. What is the result of his sale?",
      options: ["A loss of £9,000", "A loss of £1,000", "No gain and no loss", "A loss of £8,000"],
      answer: 0,
      wrong: { 1: "This uses the value at the gift as his cost; he takes over Imogen's cost of £20,000.", 2: "The no gain, no loss rule applies to the gift between them, not to his later sale.", 3: "This is the fall in value up to the gift, which was not a loss to Imogen." },
      why: "Her husband's cost is £20,000, so his sale for £11,000 gives an allowable loss of £9,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-08", o: "c2c", type: "match", marks: 2, diff: 1,
      stem: "Cordelia Venn gave chargeable assets to the following people in 2025/26. For each gift, how is it treated for capital gains tax?",
      rows: [
        "Her husband, who lives with her",
        "Her civil partner's son",
        "Her daughter",
        "Her partner, to whom she is not married"
      ],
      cols: ["No gain, no loss", "Market value"],
      answer: [0, 1, 1, 1],
      why: "Only gifts to a spouse or civil partner living with the giver are at no gain, no loss. Gifts to anyone else, relatives included, are at market value.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-09", o: "c2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about married couples and capital gains tax are correct?",
      options: [
        "Each spouse has their own annual exempt amount",
        "A sale between spouses at full market value gives the seller a gain",
        "Spouses who live together share one basic rate band for gains",
        "The receiving spouse is taxed on the whole growth in value when they later sell",
        "Assets given to a spouse are exempt assets in the spouse's hands"
      ],
      answer: [0, 3],
      wrong: { 1: "Any transfer between spouses living together is at no gain, no loss, whatever the price.", 2: "Each spouse has their own bands; spouses are taxed separately.", 4: "The asset stays chargeable; the receiver takes over the giver's cost." },
      why: "Spouses are taxed separately, each with an annual exempt amount. Because the cost passes over, the whole growth since the giver bought the asset is taxed when the receiver sells.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-10", o: "c2c", type: "mc", marks: 2, diff: 1,
      stem: "The no gain, no loss rule applies to disposals between spouses or civil partners who ________. Which words correctly complete this sentence?",
      options: [
        "have been married for at least a year",
        "both pay tax at the basic rate",
        "each own half of the asset",
        "are living together"
      ],
      answer: 3,
      wrong: { 0: "There is no minimum length of marriage or civil partnership.", 1: "The rule does not depend on the rate of tax either spouse pays.", 2: "Any asset can pass between them, whoever owns it." },
      why: "Disposals between spouses or civil partners living together are at no gain, no loss, whatever their income, the length of the marriage or the asset.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-11", o: "c2c", type: "num", marks: 2, diff: 2,
      stem: "Lavinia Corbett bought land for £18,000 and later spent £7,000 on draining it. In 2022 she gave it to her husband, who lives with her, when it was worth £41,000. In 2025/26 he sold it for £52,000, with no selling costs. What is his chargeable gain? Give your answer to the nearest £.",
      answer: { value: 27000, dp: 0, unit: "£" },
      steps: [
        "The gift is at no gain, no loss: her husband takes over her cost and enhancement, £18,000 + £7,000 = £25,000.",
        "Gain = £52,000 - £25,000 = £27,000."
      ],
      why: "The deemed proceeds on a transfer between spouses equal the giver's total allowable cost, including enhancement, which becomes the receiver's cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-12", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "In 2015 Fergus Okada bought a let flat for £30,000. In 2020, when it was worth £45,000, he gave it to his wife Nell, who lives with him. Nell sold it in 2025/26 for £70,000. Ignore costs. What is Nell's chargeable gain?",
      options: ["£25,000", "£40,000", "£70,000", "£15,000"],
      answer: 1,
      wrong: { 0: "This uses the value at the gift as Nell's cost.", 2: "This deducts no cost at all.", 3: "This is the growth up to the gift, which is not taxed then." },
      why: "Nell takes over Fergus's cost of £30,000, so her gain is £70,000 - £30,000 = £40,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-13", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following transfers is NOT made at no gain, no loss?",
      options: [
        "A husband sells shares to his wife, who lives with him, at full value",
        "A woman gives land to her civil partner, who lives with her",
        "A wife gives a painting to her husband, who lives with her",
        "A man gives shares to his brother"
      ],
      answer: 3,
      wrong: { 0: "A sale between spouses living together is at no gain, no loss, whatever the price.", 1: "Civil partners living together are treated like spouses.", 2: "A gift between spouses living together is at no gain, no loss." },
      why: "A brother is a connected person, but not a spouse: the gift is a disposal at market value.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-14", o: "c2c", type: "num", marks: 2, diff: 3,
      stem: "Edmund Shire gave his wife Pippa, who lives with him, shares that cost him £8,000 and were worth £21,000. In 2025/26 Pippa sold them for £22,000. Pippa has a capital loss of £10,000 brought forward and no other disposals. What are Pippa's taxable gains for 2025/26? Give your answer to the nearest £.",
      answer: { value: 1000, dp: 0, unit: "£" },
      steps: [
        "Pippa's cost is Edmund's cost, £8,000: gain = £22,000 - £8,000 = £14,000.",
        "Loss brought forward could be used up to £11,000; all £10,000 is used, leaving £4,000.",
        "Less annual exempt amount £3,000.",
        "Taxable gains = £1,000."
      ],
      why: "The cost passes to the receiving spouse; her own losses brought forward are then set against her gain, leaving her annual exempt amount to cover most of the rest.",
      rev: ['solve', 'fact']
    },
    // c2d: part disposals
    {
      id: "c2d-01", o: "c2d", type: "num", marks: 2, diff: 1,
      stem: "Bramwell Oxtoby bought a plot of land for £90,000. In 2025/26 he sold part of it for £60,000, when the part he kept was worth £140,000. Ignore incidental costs. What is his chargeable gain? Give your answer to the nearest £.",
      answer: { value: 33000, dp: 0, unit: "£" },
      steps: [
        "Cost of the part sold = £90,000 x £60,000 ÷ (£60,000 + £140,000) = £27,000.",
        "Gain = £60,000 - £27,000 = £33,000."
      ],
      why: "On a part disposal the cost is shared by value: cost x A ÷ (A + B), with A the proceeds of the part sold and B the value of the part kept.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-02", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Cosima Duarte bought a 12-acre field for £72,000. In 2025/26 she sold 4 acres for £45,000, paying selling costs of £1,500. The 8 acres she kept were worth £105,000. What is her chargeable gain?",
      options: ["£19,500", "£22,409", "£12,643", "£21,900"],
      answer: 3,
      wrong: { 0: "This shares the cost by area (4 of 12 acres) instead of by value.", 1: "This uses the net proceeds of £43,500 as A instead of the gross proceeds.", 2: "This divides by B alone instead of by A + B." },
      why: "Cost of the part = £72,000 x 45,000 ÷ 150,000 = £21,600. Gain = £45,000 - £1,500 - £21,600 = £21,900.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-03", o: "c2d", type: "num", marks: 2, diff: 2,
      stem: "Jethro Pellew bought land for £84,000. In 2025/26 he sold part of it for £35,000, when the rest was worth £105,000. What cost will be used for the land he kept when he sells it later? Give your answer to the nearest £.",
      answer: { value: 63000, dp: 0, unit: "£" },
      steps: [
        "Cost of the part sold = £84,000 x £35,000 ÷ (£35,000 + £105,000) = £21,000.",
        "Cost of the remainder = £84,000 - £21,000 = £63,000."
      ],
      why: "The cost not given against the part disposal stays with the remainder for its later disposal.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-04", o: "c2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about a part disposal true or false?",
      rows: [
        "A in the formula is the proceeds of the part sold before deducting selling costs",
        "B in the formula is the market value of the part kept when the whole asset was bought",
        "Selling costs of the part sold are apportioned by A ÷ (A + B)",
        "Legal fees paid on buying the whole asset are apportioned with its cost"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "A is the gross proceeds and B the market value of the part kept at the date of the part disposal. Costs of buying the whole are apportioned; selling costs of the part are deducted in full.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-05", o: "c2d", type: "num", marks: 2, diff: 3,
      stem: "Nerissa Lockyer bought land for £50,000. She later spent £6,000 draining only the part she sold in 2025/26 for £40,000. The part she kept was then worth £80,000. Ignore other costs. What is her chargeable gain? Give your answer to the nearest £.",
      answer: { value: 17333, dp: 0, unit: "£" },
      steps: [
        "Cost of the part sold = £50,000 x £40,000 ÷ (£40,000 + £80,000) = £16,667.",
        "The drainage relates only to the part sold, so it is deducted in full: £6,000.",
        "Gain = £40,000 - £16,667 - £6,000 = £17,333."
      ],
      why: "Only the cost of the whole is apportioned; enhancement wholly on the part sold is deducted in full on that disposal.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-06", o: "c2d", type: "mc", marks: 2, diff: 1,
      stem: "In the part disposal formula, cost x A ÷ (A + B), B is ________. Which words correctly complete this sentence?",
      options: [
        "the original cost of the whole asset",
        "the market value of the part kept",
        "the proceeds of the part sold",
        "the value of the whole when first bought"
      ],
      answer: 1,
      wrong: { 0: "The original cost is the figure being shared out, not B.", 2: "The proceeds of the part sold are A.", 3: "Values at the date of the part disposal are used, not values when bought." },
      why: "B is the market value of the remainder at the date of the part disposal; A + B is then the value of the whole at that date.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-07", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about a part disposal of land. (1) The cost is shared between the part sold and the part kept in proportion to their areas. (2) If the part sold has a road frontage and the rest does not, the part sold may carry more than its share by area of the cost. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the cost is shared by value, and statement 2 is right.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: sharing by value gives more cost to a more valuable part." },
      why: "The A ÷ (A + B) formula shares cost by market value, so a more valuable part carries more of the cost than its area suggests.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-08", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT used in working out the gain on a part disposal of land?",
      options: [
        "The proceeds of the part sold",
        "The market value of the part kept",
        "The original cost of the whole",
        "The area of the part kept"
      ],
      answer: 3,
      wrong: { 0: "The proceeds of the part sold are A.", 1: "The value of the part kept is B.", 2: "The original cost is apportioned by the formula." },
      why: "The cost is apportioned by value using A ÷ (A + B); areas play no part.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-09", o: "c2d", type: "num", marks: 2, diff: 2,
      stem: "Ignatius Fell bought land for £120,000. In 2025/26 he gave part of it to his daughter, when that part was worth £50,000 and the part he kept was worth £200,000. Ignore incidental costs. What is Ignatius's chargeable gain? Give your answer to the nearest £.",
      answer: { value: 26000, dp: 0, unit: "£" },
      steps: [
        "A gift is at market value: A = £50,000.",
        "Cost of the part given = £120,000 x £50,000 ÷ (£50,000 + £200,000) = £24,000.",
        "Gain = £50,000 - £24,000 = £26,000."
      ],
      why: "For a part gift, A is the market value of the part given; the cost is then shared by value as for a sale.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-10", o: "c2d", type: "mc", marks: 2, diff: 3,
      stem: "Marguerite Dancy bought land for £150,000. In 2023/24 she sold part for £40,000, when the rest was worth £160,000. In 2025/26 she sold the rest for £205,000. Ignore incidental costs. What is her chargeable gain in 2025/26?",
      options: ["£55,000", "£175,000", "£85,000", "£165,000"],
      answer: 2,
      wrong: { 0: "This deducts the whole original cost, part of which was used in 2023/24.", 1: "This deducts only the cost given against the 2023/24 part disposal.", 3: "This deducts the 2023/24 proceeds instead of a cost." },
      why: "Cost used in 2023/24 = £150,000 x 40,000 ÷ 200,000 = £30,000, leaving £120,000. Gain = £205,000 - £120,000 = £85,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-11", o: "c2d", type: "mr", marks: 2, diff: 2,
      stem: "Tamsin Oduya sold 3 of her 10 acres of land in 2025/26. Which TWO figures does she need, besides the original cost, to work out the cost of the 3 acres sold?",
      options: [
        "The gross proceeds of the 3 acres",
        "The proceeds of the 3 acres after selling costs",
        "The market value of the 7 acres kept",
        "The value of the 10 acres when first bought",
        "The share of the area sold, 3 of 10 acres"
      ],
      answer: [0, 2],
      wrong: { 1: "A is the gross proceeds; selling costs are deducted afterwards.", 3: "Values at the date of the part disposal are used.", 4: "The cost is shared by value, not by area." },
      why: "Cost of the part sold = cost x A ÷ (A + B): A the gross proceeds of the part sold and B the market value of the remainder at that date.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-12", o: "c2d", type: "num", marks: 2, diff: 2,
      stem: "Wilhelmina Voskuil bought land for £64,000, paying legal fees of £2,000. In 2025/26 she sold part for £33,000, paying selling costs of £900, when the rest was worth £99,000. What is her chargeable gain? Give your answer to the nearest £.",
      answer: { value: 15600, dp: 0, unit: "£" },
      steps: [
        "Cost of the whole = £64,000 + £2,000 = £66,000.",
        "Cost of the part sold = £66,000 x £33,000 ÷ (£33,000 + £99,000) = £16,500.",
        "Gain = £33,000 - £900 - £16,500 = £15,600."
      ],
      why: "Legal fees on buying the whole are part of its cost and are apportioned; the selling costs of the part are deducted in full.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-13", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Why is the cost of land shared by value, not by area, on a part disposal?",
      options: [
        "Because areas cannot be measured accurately",
        "Because HMRC sets the share of the cost",
        "Because different parts of land can differ in value per acre",
        "Because the taxpayer may choose the method"
      ],
      answer: 2,
      wrong: { 0: "Areas can be measured; the point is that value per acre can differ.", 1: "The share follows a statutory formula, not an HMRC decision.", 3: "There is no choice: the formula must be used." },
      why: "A ÷ (A + B) matches the cost to the value given up, so a valuable part, such as one with planning permission, carries more of the cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-14", o: "c2d", type: "mc", marks: 2, diff: 3,
      stem: "Alaric Venner bought land for £200,000. In 2025/26 he sold part of it for £75,000, paying selling costs of £2,000, when the part kept was worth £175,000. What is his chargeable gain?",
      options: ["£15,000", "£13,000", "£14,129", "£(12,714)"],
      answer: 1,
      wrong: { 0: "This leaves out the selling costs of £2,000.", 2: "This uses the net proceeds of £73,000 as A instead of the gross proceeds.", 3: "This divides by B alone instead of A + B, giving a loss." },
      why: "Cost of the part = £200,000 x 75,000 ÷ 250,000 = £60,000. Gain = £75,000 - £2,000 - £60,000 = £13,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-15", o: "c2d", type: "match", marks: 2, diff: 3,
      stem: "Odette Varnier sold part of a plot of land in 2025/26. How is each cost treated in working out the gain on the part sold?",
      rows: [
        "The estate agent's fee on the sale of the part",
        "The price paid for the whole plot",
        "Fencing put up around the part kept only",
        "Survey fees paid when buying the whole plot"
      ],
      cols: ["Deducted in full", "Apportioned", "Not deducted"],
      answer: [0, 1, 2, 1],
      why: "Costs of the whole are apportioned by A ÷ (A + B); costs wholly of the part sold are deducted in full; costs wholly of the part kept wait for its disposal.",
      rev: ['solve', 'fact']
    },
    // c2e: assets damaged, lost or destroyed
    {
      id: "c2e-01", o: "c2e", type: "num", marks: 2, diff: 1,
      stem: "A painting owned by Beatrix Hollins, bought for £28,000, was destroyed by fire. In 2025/26 her insurer paid her £45,000, which she kept. What is her chargeable gain? Give your answer to the nearest £.",
      answer: { value: 17000, dp: 0, unit: "£" },
      steps: [
        "The insurance money is a capital sum derived from the asset: a disposal for £45,000.",
        "Gain = £45,000 - £28,000 = £17,000."
      ],
      why: "With no replacement bought, the compensation is simply the proceeds of the disposal.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-02", o: "c2e", type: "num", marks: 2, diff: 2,
      stem: "An antique cabinet owned by Lorenzo Basset, bought for £31,500, was destroyed in a flood. In June 2025 he received insurance of £52,000 and in November 2025 spent £58,000 on a replacement cabinet. He makes the claim to defer the gain. What is the cost of the replacement cabinet for capital gains tax? Give your answer to the nearest £.",
      answer: { value: 37500, dp: 0, unit: "£" },
      steps: [
        "Gain on the destroyed cabinet = £52,000 - £31,500 = £20,500.",
        "All the insurance was reinvested within 12 months, so the whole gain is deferred.",
        "Cost of the replacement = £58,000 - £20,500 = £37,500."
      ],
      why: "When all the compensation is spent on a replacement within 12 months, the gain is deducted from the replacement's cost and taxed when it is sold.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-03", o: "c2e", type: "num", marks: 2, diff: 2,
      stem: "A sculpture owned by Henrietta Basaran, bought for £21,000, was stolen. In 2025/26 she received insurance of £36,000 and within 12 months bought a replacement for £33,500, claiming relief. What chargeable gain is taxed in 2025/26? Give your answer to the nearest £.",
      answer: { value: 2500, dp: 0, unit: "£" },
      steps: [
        "Gain = £36,000 - £21,000 = £15,000.",
        "Money not reinvested = £36,000 - £33,500 = £2,500.",
        "£2,500 is less than the gain, so £2,500 is taxed now and £12,500 is deferred."
      ],
      why: "With only part of the compensation reinvested, the amount not reinvested is taxed immediately, up to the amount of the gain.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-04", o: "c2e", type: "mc", marks: 2, diff: 3,
      stem: "A painting owned by Aldous Kamara, bought for £35,000, was destroyed. In 2025/26 he received insurance of £60,000 and within 12 months bought a replacement for £52,000, claiming relief. What is the cost of the replacement painting for capital gains tax?",
      options: ["£27,000", "£35,000", "£44,000", "£52,000"],
      answer: 1,
      wrong: { 0: "This deducts the whole gain of £25,000; £8,000 of it was taxed now and is not deferred.", 2: "This deducts only the £8,000 taxed now, not the £17,000 deferred.", 3: "This ignores the deferred gain." },
      why: "Gain £25,000; £8,000 not reinvested is taxed now, so £17,000 is deferred. Replacement cost = £52,000 - £17,000 = £35,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-05", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "An antique dresser owned by Clementine Varela, bought for £18,000, was damaged by a burst pipe. In 2025/26 she received insurance of £7,000 and spent £7,500 on restoring it, electing that there is no disposal. What is the dresser's cost for a later disposal?",
      options: ["£25,500", "£18,000", "£11,000", "£18,500"],
      answer: 3,
      wrong: { 0: "This adds the restoration cost but does not deduct the insurance money.", 1: "This ignores both the insurance money and the restoration.", 2: "This deducts the insurance money but does not add the restoration cost." },
      why: "On the election, the compensation is deducted from cost and the restoration is added as enhancement: £18,000 - £7,000 + £7,500 = £18,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-06", o: "c2e", type: "num", marks: 2, diff: 3,
      stem: "A sculpture owned by Matthias Kerrow, bought for £40,000, was damaged in a storm. In 2025/26 he received insurance of £12,000, which he did not spend on repairs. In its damaged state the sculpture was worth £48,000. What is his chargeable gain? Give your answer to the nearest £.",
      answer: { value: 4000, dp: 0, unit: "£" },
      steps: [
        "The money kept is a part disposal: A = £12,000, B = £48,000.",
        "Cost of the part disposed of = £40,000 x £12,000 ÷ (£12,000 + £48,000) = £8,000.",
        "Gain = £12,000 - £8,000 = £4,000."
      ],
      why: "Compensation for damage that is not used to restore the asset is treated as a part disposal, with B the value of the damaged asset.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-07", o: "c2e", type: "mc", marks: 2, diff: 1,
      stem: "When an asset is destroyed, within what period must the compensation be spent on a replacement for the gain to be deferred?",
      options: [
        "Within 12 months of receiving the compensation",
        "Within 3 years of receiving the compensation",
        "Before the end of the tax year of the loss",
        "Within 1 year before or 3 years after the loss"
      ],
      answer: 0,
      wrong: { 1: "Three years is part of the rollover relief period for business assets, not this relief.", 2: "The period runs from receipt of the money, not to the end of the tax year.", 3: "That is the rollover relief period for business assets." },
      why: "The replacement must be bought within 12 months of receiving the compensation.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-08", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about compensation for a destroyed asset. (1) Compensation received for a destroyed asset is a disposal even though the owner did not choose to part with it. (2) If only part of the compensation is used on a replacement, the whole gain is still deferred. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct, and statement 2 is wrong: the amount not reinvested is taxed now.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: a capital sum derived from an asset is a disposal." },
      why: "Receiving compensation is a disposal. With partial reinvestment, the amount not reinvested is taxed now, up to the gain.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-09", o: "c2e", type: "match", marks: 2, diff: 2,
      stem: "In each case below, insurance money was received in 2025/26 for an asset that had risen in value, and the owner made any claim or election available. Is any gain taxed in 2025/26?",
      rows: [
        "A painting is destroyed and the owner keeps all the money",
        "A painting is destroyed and all the money is spent on a replacement eight months later",
        "A painting is destroyed and a replacement is bought with all the money 20 months later",
        "A painting is damaged and all the money is spent restoring it"
      ],
      cols: ["Gain taxed now", "No gain now"],
      answer: [0, 1, 0, 1],
      why: "A replacement within 12 months defers the gain, and restoring a damaged asset with all the money allows an election for no disposal. Money kept, or a replacement too late, leaves the gain taxed now.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-10", o: "c2e", type: "mc", marks: 2, diff: 1,
      stem: "If an asset is damaged and all the compensation is used to restore it, the owner may elect that the compensation is ________. Which words correctly complete this sentence?",
      options: [
        "taxed as income in the year received",
        "deducted from the cost of the asset",
        "exempt and ignored for ever",
        "treated as a part disposal"
      ],
      answer: 1,
      wrong: { 0: "Compensation for a capital asset is never taxed as income.", 2: "It is not ignored: it reduces the cost, so more gain arises on a later sale.", 3: "A part disposal is the treatment when no election is made." },
      why: "On the election there is no disposal now; the compensation reduces the asset's cost, and the restoration cost is added as enhancement.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-11", o: "c2e", type: "mr", marks: 2, diff: 2,
      stem: "A painting owned by Valentine Rossi, bought for £22,000, was destroyed. In 2025/26 he received £34,000 of insurance and within 12 months bought a replacement for £30,000, claiming relief. Which TWO statements are correct?",
      options: [
        "£4,000 of the gain is taxed in 2025/26",
        "None of the gain is taxed in 2025/26",
        "The replacement's cost is £22,000",
        "The replacement's cost is £18,000",
        "£12,000 of the gain is taxed in 2025/26"
      ],
      answer: [0, 2],
      wrong: { 1: "£4,000 of the money was not reinvested, so £4,000 is taxed now.", 3: "This deducts the whole gain of £12,000; only £8,000 is deferred.", 4: "Only the amount not reinvested is taxed now, not the whole gain." },
      why: "Gain £12,000; £4,000 not reinvested is taxed now; £8,000 is deferred. Replacement cost = £30,000 - £8,000 = £22,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-12", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT correct about compensation received for damage to an asset that is not restored?",
      options: [
        "It is treated as a part disposal of the asset",
        "A in the formula is the compensation received",
        "B in the formula is the value of the asset before the damage",
        "The cost used is deducted from the asset's cost for later"
      ],
      answer: 2,
      wrong: { 0: "This is correct: money kept for damage is a part disposal.", 1: "This is correct: the compensation is A.", 3: "This is correct: the cost given against the part disposal reduces the cost carried forward." },
      why: "B is the value of the asset in its damaged state, the part the owner still has.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-13", o: "c2e", type: "num", marks: 2, diff: 3,
      stem: "An antique vase owned by Phineas Oyama, bought for £25,000, was destroyed. In 2025/26 he received insurance of £30,000 and within 12 months bought a replacement for £20,000, claiming relief. What chargeable gain is taxed in 2025/26? Give your answer to the nearest £.",
      answer: { value: 5000, dp: 0, unit: "£" },
      steps: [
        "Gain = £30,000 - £25,000 = £5,000.",
        "Money not reinvested = £30,000 - £20,000 = £10,000, which is more than the gain.",
        "So the whole gain of £5,000 is taxed now; nothing is deferred."
      ],
      why: "The amount taxed now is the money not reinvested, but never more than the gain; when it exceeds the gain, no relief is available.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-14", o: "c2e", type: "num", marks: 2, diff: 2,
      stem: "A tapestry owned by Rosamund Ivey, bought for £24,000, was damaged. She received insurance of £9,000 and spent £9,600 restoring it, electing for no disposal. In 2025/26 she sold it for £41,000, with no selling costs. What is her chargeable gain? Give your answer to the nearest £.",
      answer: { value: 16400, dp: 0, unit: "£" },
      steps: [
        "Cost after the election = £24,000 - £9,000 + £9,600 = £24,600.",
        "Gain on sale = £41,000 - £24,600 = £16,400."
      ],
      why: "The election reduces the cost by the compensation and adds the restoration as enhancement, so the effect of the insurance is taxed when the asset is sold.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2e-15", o: "c2e", type: "mc", marks: 2, diff: 3,
      stem: "In 2023 Leander Haugen's painting was destroyed and he spent all the insurance money on a replacement costing £50,000, deferring a gain of £17,000. In 2025/26 he sold the replacement for £61,000. Ignore costs of sale. What is his chargeable gain in 2025/26?",
      options: ["£11,000", "£45,000", "£33,000", "£28,000"],
      answer: 3,
      wrong: { 0: "This ignores the deferred gain, which reduced the replacement's cost.", 1: "This adds the deferred gain to the cost instead of deducting it.", 2: "This is the replacement's cost after relief, not the gain." },
      why: "The replacement's cost is £50,000 - £17,000 = £33,000, so the gain is £61,000 - £33,000 = £28,000: the deferred gain is taxed now.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c2-01", area: "c", o: ["c2a", "c2b", "c2c", "c2d", "c2e"],
      scenario: "Gideon Haddad made the disposals below in 2025/26. He has a capital loss of £4,000 brought forward from 2023/24 and taxable income of £50,000. The land was bought as one plot; the part sold was 6 of its 20 acres, and the part he kept was worth £84,000 when he sold. The shares were given to him in 2021 by his wife, who lives with him: they cost her £14,000 and were worth £20,000 at the gift. The desk, bought by Gideon for £12,000, was destroyed in a fire in May 2025; he kept the insurance money. None of the gains qualifies for any relief.",
      table: {
        caption: "Gideon Haddad: disposals in 2025/26",
        head: ["Asset", "Proceeds (£)", "Selling costs (£)", "Cost (£)"],
        rows: [
          ["Part of a plot of land", "36,000", "1,200", "60,000 for the whole plot"],
          ["Quoted shares", "25,500", "Nil", "See scenario"],
          ["Antique desk (insurance)", "19,000", "Nil", "12,000"],
          ["Shares in a listed company", "8,000", "Nil", "13,300"]
        ]
      },
      items: [
        {
          id: "mtq-c2-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is Gideon's chargeable gain on the part disposal of the land? Give your answer to the nearest £.",
          answer: { value: 16800, dp: 0, unit: "£" },
          steps: [
            "Cost of the part sold = £60,000 x £36,000 ÷ (£36,000 + £84,000) = £18,000.",
            "Gain = £36,000 - £1,200 - £18,000 = £16,800."
          ],
          why: "The cost is shared by value, A ÷ (A + B), not by area (6 of 20 acres); the selling costs are deducted in full.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is Gideon's chargeable gain on the quoted shares he received from his wife?",
          options: ["£5,500", "£11,500", "£25,500", "£6,000"],
          answer: 1,
          wrong: { 0: "This uses the value at the gift as his cost.", 2: "This deducts no cost.", 3: "This is the growth up to the gift, which was not taxed then." },
          why: "The gift was at no gain, no loss, so Gideon took over his wife's cost: £25,500 - £14,000 = £11,500.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-01-3", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about the antique desk true or false?",
          rows: [
            "The receipt of the insurance money is a disposal, giving a gain of £7,000",
            "The gain could have been deferred if all the money had been spent on a replacement within 12 months",
            "There is no disposal because the fire was outside Gideon's control",
            "The gain is taxed in 2024/25, the tax year before the fire"
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 1],
          why: "Compensation for a destroyed asset is a disposal in the year it is received (2025/26): £19,000 - £12,000 = £7,000. Spending it all on a replacement within 12 months would defer the gain.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-01-4", type: "num", marks: 2, diff: 3,
          stem: "What are Gideon's taxable gains for 2025/26, after losses and the annual exempt amount? Give your answer to the nearest £.",
          answer: { value: 23000, dp: 0, unit: "£" },
          steps: [
            "Gains: land £16,800 + shares from his wife £11,500 + desk £7,000 = £35,300.",
            "Less current-year loss on the listed shares: £13,300 - £8,000 = £5,300, giving £30,000.",
            "Less loss brought forward, used in full (gains stay above £3,000): £4,000, giving £26,000.",
            "Less annual exempt amount £3,000: taxable gains £23,000."
          ],
          why: "Current-year losses are set off first in full, then brought forward losses as far as needed to leave £3,000, then the annual exempt amount.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c2-01-5", type: "mc", marks: 2, diff: 2,
          stem: "For this task only, assume Gideon's taxable gains for 2025/26, after losses and the annual exempt amount, are £18,500. With his taxable income of £50,000, what would his capital gains tax liability be?",
          options: ["£3,330", "£4,440", "£3,720", "£2,790"],
          answer: 1,
          wrong: { 0: "This taxes the gains at 18%, but his taxable income of £50,000 uses all of the basic rate band.", 2: "This deducts the annual exempt amount a second time; the £18,500 is already after it.", 3: "This deducts the annual exempt amount again and uses 18%." },
          why: "Taxable income of £50,000 exceeds the £37,700 basic rate band, so no band is left and all £18,500 is taxed at 24%: £4,440.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-c2-01", area: "c", o: ["c2a", "c2b", "c2c", "c2d"],
      scenario: "Ottilie Yamamoto is a UK resident employee. Her taxable income for 2025/26, after her personal allowance, is £31,200. During 2025/26 she also paid a personal pension contribution of £2,400 (the amount she paid, after basic rate relief at source). She has a capital loss of £9,800 brought forward from 2024/25 and made the four disposals below in 2025/26, none of which qualifies for any relief.\n\n(1) On 1 July 2025 she sold part of a plot of land for £72,000, paying legal fees of £1,800. She had bought the whole plot in 2016 for £96,000. On 1 July 2025 the part she kept was worth £168,000.\n\n(2) On 15 September 2025 she sold a painting at auction for £26,000. The auctioneer charged commission of 4% of the price. Her husband Lucas, who lives with her, had given her the painting in 2022, when it was worth £15,000; Lucas had bought it in 2012 for £8,500.\n\n(3) On 3 November 2025 she sold her whole holding of shares in a listed company for £13,400. She had bought them in one purchase in 2018 for £19,750. The shares were not held in an ISA.\n\n(4) On 20 February 2026 she sold her classic sports car, which she had bought for £22,000, for £31,000.\n\nOttilie wants to know her capital gains tax liability for 2025/26, how her losses have been treated and when the tax must be paid.",
      table: {
        caption: "Ottilie Yamamoto: disposals in 2025/26",
        head: ["Disposal", "Date", "Proceeds (£)", "Cost (£)"],
        rows: [
          ["Part of a plot of land", "1 July 2025", "72,000", "96,000 for the whole plot"],
          ["Painting", "15 September 2025", "26,000", "8,500 (Lucas's cost)"],
          ["Listed shares", "3 November 2025", "13,400", "19,750"],
          ["Classic sports car", "20 February 2026", "31,000", "22,000"]
        ]
      },
      items: [
        {
          id: "cr-c2-01-1", type: "fill", marks: 7, diff: 2, unit: "£",
          stem: "Complete Ottilie's capital gains tax computation for 2025/26.",
          lines: [
            { t: "Gain on the part disposal of land", gap: { value: 41400, dp: 0 } },
            { t: "Gain on the painting", gap: { value: 16460, dp: 0 } },
            { t: "Classic sports car", gap: { choose: ["Chargeable gain of £9,000", "Exempt"], answer: 1 } },
            { t: "Less: loss on the listed shares", gap: { value: 6350, dp: 0 } },
            { t: "Net chargeable gains for 2025/26", gap: { value: 51510, dp: 0 }, total: true },
            { t: "Less: capital loss brought forward", gap: { value: 9800, dp: 0 } },
            { t: "Less: annual exempt amount", v: 3000 },
            { t: "Taxable gains", gap: { value: 38710, dp: 0 }, total: true },
            { t: "Capital gains tax at 18%", gap: { value: 1710, dp: 0 } },
            { t: "Capital gains tax at 24%", gap: { value: 7010, dp: 0 } },
            { t: "Capital gains tax liability", gap: { value: 8720, dp: 0 }, total: true }
          ],
          steps: [
            "Land: cost of the part sold = £96,000 x £72,000 ÷ (£72,000 + £168,000) = £28,800. Gain = £72,000 - £1,800 - £28,800 = £41,400.",
            "Painting: the gift from Lucas was at no gain, no loss, so Ottilie's cost is £8,500. Commission = £26,000 x 4% = £1,040. Gain = £26,000 - £1,040 - £8,500 = £16,460 (cost and proceeds both exceed £6,000, so the chattel rules do not change it).",
            "Shares: loss = £13,400 - £19,750 = £(6,350), a current-year loss set off in full.",
            "Car: motor cars are exempt assets, so the £9,000 gain is ignored.",
            "Net gains = £41,400 + £16,460 - £6,350 = £51,510.",
            "Loss brought forward: £51,510 - £3,000 = £48,510 could be relieved, so all £9,800 is used: £41,710. Less annual exempt amount £3,000: taxable gains £38,710.",
            "Basic rate band = £37,700 + gross pension contribution (£2,400 x 100/80 = £3,000) = £40,700. Unused = £40,700 - £31,200 = £9,500.",
            "CGT: £9,500 x 18% = £1,710; (£38,710 - £9,500) = £29,210 x 24% = £7,010. Total £8,720."
          ],
          why: "Gains are worked out disposal by disposal, current-year losses and then brought forward losses are deducted, then the annual exempt amount; the gains use what is left of the basic rate band, extended by the gross personal pension contribution.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c2-01-2", type: "write", marks: 3, diff: 2,
          stem: "Explain to Ottilie how her capital losses have been relieved in 2025/26, and state when her capital gains tax for 2025/26 must be paid.",
          guide: [
            { p: "The loss of £6,350 on the listed shares arose in 2025/26, so it must be set against her 2025/26 gains in full before any brought forward loss.", m: 1 },
            { p: "The brought forward loss of £9,800 is only set off as far as needed to reduce net gains to the £3,000 annual exempt amount; her gains are high enough for all of it to be used.", m: 1 },
            { p: "No capital loss is left to carry forward to 2026/27.", m: 1 },
            { p: "The sale of the classic car is exempt, so had it been sold at a loss, that loss would not have been allowable.", m: 1 },
            { p: "The capital gains tax of £8,720 is due by 31 January 2027, in one payment; it is not part of her payments on account.", m: 1 }
          ],
          model: "Ottilie's loss of £6,350 on the listed shares was made in 2025/26, so it has to be set against her gains of the same year in full; there is no choice to restrict it. Her loss of £9,800 brought forward from 2024/25 is used next, but only as far as needed to bring her net gains down to the annual exempt amount of £3,000. Because her net gains of £51,510 are far above that, the whole £9,800 is used and no loss is left to carry forward to 2026/27. Her car is an exempt asset, so its gain is ignored (and a loss on it would not have been allowable). Her capital gains tax of £8,720 for 2025/26 must be paid in one sum by 31 January 2027; capital gains tax is not included in payments on account.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
