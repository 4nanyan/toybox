// ACCA TX-UK part E5: Groups of companies. Original content (see acca/tools/FORMAT.md).
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).e5 = {
  lessons: {
    e5a: {
      cap: "Group relief",
      tldr: "In a 75% group, a company's current-period loss can be surrendered to fellow members, best to those paying the highest marginal rate.",
      icon: "layers",
      points: [
        { h: "The 75% test", t: "Two companies are in a **group relief group** if one holds at least **75%** of the other's ordinary shares (with 75% of profits and assets on a winding up), or a third company holds 75% of both." },
        { h: "Indirect holdings", t: "Multiply down the chain: the parent's **effective interest** must be at least 75%. 90% of 80% is 72%, so that sub-subsidiary is outside the parent's group." },
        { h: "Overseas companies", t: "A group can be traced through a company resident overseas, but only **UK resident** companies (in TX) can surrender or claim." },
        { h: "What can be surrendered", t: "**Current-period** trading losses, excess property losses and excess qualifying charitable donations. **Capital losses cannot** be group relieved." },
        { h: "Surrender and claim", t: "The loss company may surrender **any amount**, without using it against its own profits first. The claimant sets it against its TTP after its own current-period losses." },
        { h: "Overlapping periods", t: "Only the **overlap** of the two accounting periods counts, and only time spent in the group: apportion both the loss and the profits, then take the lower." },
        { h: "Making the claim", t: "The claimant claims in its return, with the surrendering company's consent, within **2 years** of the end of the claimant's period. A payment for the loss, up to its amount, is ignored for tax." },
        { h: "Best use", t: "Surrender first to a company in the **marginal relief band** (26.5%), down to its lower limit; then to main-rate companies (25%); last to those at 19%. Limits are shared by all related 51% companies." }
      ],
      visual: {
        kind: "compare", title: "Three group tests",
        cols: ["Holding needed", "What it does"],
        rows: [
          { h: "Related 51% companies", cells: ["More than 50%, direct or indirect", "Shares the rate limits"] },
          { h: "Group relief group", cells: ["75% effective interest", "Surrender current-period losses"] },
          { h: "Chargeable gains group", cells: ["75% each level, over 50% effective", "No gain, no loss transfers; rollover"] }
        ]
      },
      terms: [
        { t: "Group relief", d: "The surrender of a company's current-period loss to another company in the same 75% group, to set against that company's profits." },
        { t: "75% group", d: "Companies where one holds at least 75% of another's shares, directly or indirectly, or a third company holds 75% of both." },
        { t: "Corresponding accounting period", d: "The part of the surrendering and claimant companies' accounting periods that overlap; group relief is limited to it." },
        { t: "Effective interest", d: "A parent's share in a sub-subsidiary, found by multiplying the holdings down the chain." }
      ],
      example: {
        scenario: "Pevrano Ltd owns 100% of Quelvara Ltd and Rovanta Ltd, all trading, all with years to 31 March 2026. Quelvara has a trading loss of £40,000. Pevrano's TTP is £300,000 and Rovanta's £60,000. No company receives dividends.",
        steps: [
          "Three related 51% group companies share the limits: upper £83,333, lower £16,667.",
          "Pevrano is above the upper limit (25%). Rovanta is in the marginal band (26.5%) and can absorb up to £60,000 - £16,667 = £43,333 at that rate.",
          "Surrender all £40,000 to Rovanta: its TTP falls to £20,000, still above the lower limit.",
          "Rovanta's tax falls from £14,650 to £4,050: a saving of £10,600 (£40,000 x 26.5%), against £10,000 if surrendered to Pevrano."
        ],
        answer: "Quelvara should surrender its whole loss to Rovanta, saving £10,600 of corporation tax."
      },
      traps: [
        { wrong: "A 70% subsidiary can surrender losses to its parent.", right: "Group relief needs 75%; at 70% the company is only a related 51% company." },
        { wrong: "The loss company must use the loss itself first.", right: "It may surrender any amount of its current-period loss." },
        { wrong: "Capital losses can be group relieved.", right: "Only an election to move gains or losses in a gains group matches capital losses." },
        { wrong: "Surrender to the company with the biggest profits.", right: "Surrender to the company paying the highest marginal rate." },
        { wrong: "Use the whole year's loss when periods do not match.", right: "Apportion to the overlapping period." },
        { wrong: "An 80% subsidiary surrenders only 80% of its loss.", right: "The holding only decides who is in the group: a 75% or more subsidiary can surrender all of its loss." }
      ],
      check: {
        q: "Halquin Ltd owns 80% of Inzora Ltd. Can Inzora surrender its trading loss to Halquin as group relief?",
        options: ["Yes, as Halquin holds at least 75%", "No, as group relief needs 100%", "No, as Halquin holds more than 50% only"],
        answer: 0,
        why: "An 80% holding meets the 75% test, so Halquin and Inzora are a group relief group."
      }
    },
    e5b: {
      cap: "Gains groups",
      tldr: "In a gains group, assets move at no gain, no loss, gains and losses can be matched by election, and rollover relief works across members.",
      icon: "arrows",
      points: [
        { h: "The gains group test", t: "Each company in the chain is held at least **75%** by the one above, and the top company's **effective interest** in every member is **more than 50%**." },
        { h: "One group only", t: "A company can belong to only one gains group. A 75% subsidiary cannot head a gains group of its own below the principal company." },
        { h: "No gain, no loss", t: "An asset moved between members is treated as sold for **cost plus indexation** to the transfer date (indexation stops at December 2017), whatever was actually paid." },
        { h: "The later sale", t: "When the receiving company sells outside the group, its cost is that deemed figure; any gain or loss arises then, in that company." },
        { h: "Matching gains and losses", t: "Two members may **jointly elect** to treat a gain or loss as made by another member, so one company's capital loss covers another's gain. Elect within **2 years** of the end of the period of the disposal." },
        { h: "Group rollover relief", t: "Gains on qualifying assets sold by one member can be rolled over into qualifying assets bought by another, within **1 year before to 3 years after** the sale." },
        { h: "Qualifying assets", t: "Land and buildings and fixed plant and machinery used in the trade; **goodwill does not qualify** for companies. Fixed plant (life **60 years or less**) is a depreciating asset: its gain is **held over**, frozen for up to 10 years." },
        { h: "Partial reinvestment", t: "If not all the proceeds are reinvested, the gain chargeable now is the **lower of the gain and the proceeds not reinvested**; the rest reduces the new asset's cost." }
      ],
      visual: {
        kind: "flow", title: "An asset moved within a gains group",
        steps: [
          { h: "Bought by A", t: "Cost, with indexation to December 2017 at most" },
          { h: "Moved to B", t: "Deemed proceeds = cost + indexation; no gain for A" },
          { h: "B holds it", t: "B's cost is A's deemed proceeds" },
          { h: "Sold outside", t: "Gain or loss arises in B, or is moved by election" }
        ]
      },
      terms: [
        { t: "Chargeable gains group", d: "Companies linked by 75% holdings at each level, in which the principal company has an effective interest of more than 50%." },
        { t: "No gain, no loss transfer", d: "A transfer between gains group members treated as made for cost plus indexation, so no gain or loss arises." },
        { t: "Reallocation election", d: "A joint election to treat a gain or loss made by one group member as made by another." },
        { t: "Group rollover relief", d: "Deferral of a gain on a qualifying asset sold by one group member against a qualifying asset bought by another." }
      ],
      example: {
        scenario: "Ezmira Ltd bought a warehouse in May 2010 for £160,000 and transferred it to Fevrolo Ltd, a member of its gains group, in October 2025 for £300,000. Fevrolo sold it outside the group in February 2026 for £330,000. The indexation factor from May 2010 to December 2017 is 0.244.",
        steps: [
          "Transfer: deemed proceeds = £160,000 + (£160,000 x 0.244) = £199,040, so Ezmira has no gain and no loss; the £300,000 paid is ignored.",
          "Fevrolo's cost is £199,040; no further indexation is given after December 2017.",
          "Fevrolo's gain on the sale = £330,000 - £199,040 = £130,960.",
          "If another member has a capital loss, a joint election could move the gain to that company to set against it."
        ],
        answer: "Ezmira has no gain; Fevrolo has a chargeable gain of £130,960 on the outside sale."
      },
      traps: [
        { wrong: "A gains group needs 75% effective interest.", right: "It needs 75% at each level and more than 50% effective." },
        { wrong: "The price paid within the group sets the gain.", right: "No gain, no loss: cost plus indexation, whatever was paid." },
        { wrong: "Capital losses are group relieved like trading losses.", right: "They are matched by a joint reallocation election." },
        { wrong: "A company's purchased goodwill qualifies for rollover relief.", right: "Not for companies: goodwill is an intangible asset." },
        { wrong: "Indexation runs to the date of the later sale.", right: "It is frozen at December 2017." }
      ],
      check: {
        q: "M Ltd owns 80% of N Ltd, which owns 75% of O Ltd. Is O in M's chargeable gains group?",
        options: ["Yes: 75% at each level and 60% effective", "No: the effective interest is under 75%", "No: O is two levels down"],
        answer: 0,
        why: "Each holding is at least 75% and M's effective interest is 80% x 75% = 60%, more than 50%."
      }
    }
  },
  questions: [
    // e5a: group relief
    {
      id: "e5a-01", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "Pinvessa Ltd owns 80% of Asvelto Ltd, and Asvelto owns 80% of Barvenza Ltd. All three are UK resident trading companies. Which group relief group or groups exist?",
      options: [
        "Pinvessa, Asvelto and Barvenza form one group",
        "Pinvessa with Asvelto only",
        "Asvelto with Barvenza only",
        "Pinvessa with Asvelto, Asvelto with Barvenza"
      ],
      answer: 3,
      wrong: { 0: "Pinvessa's effective interest in Barvenza is 80% x 80% = 64%, under 75%.", 1: "Asvelto holds 80% of Barvenza directly, so they form a group of their own.", 2: "Pinvessa holds 80% of Asvelto, so they also form a group." },
      why: "Each direct holding of 80% creates a group relief group, but Pinvessa's indirect interest in Barvenza is only 64%, so Barvenza can surrender to or claim from Asvelto only.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-02", o: "e5a", type: "num", marks: 2, diff: 2,
      stem: "Selquara Ltd, a 100% subsidiary of Pagvero Ltd, made a trading loss of £48,000 in its year ended 31 December 2025. Pagvero's taxable total profits for its year ended 31 March 2026 are £100,000. What is the maximum group relief Pagvero can claim from Selquara's loss for its year ended 31 March 2026? Give your answer to the nearest £.",
      answer: { value: 36000, dp: 0, unit: "£" },
      steps: [
        "The overlap of the two periods is 1 April 2025 to 31 December 2025: 9 months.",
        "Loss for the overlap = £48,000 x 9/12 = £36,000.",
        "Pagvero's profits for the overlap = £100,000 x 9/12 = £75,000.",
        "Maximum group relief = the lower: £36,000."
      ],
      why: "Where accounting periods differ, both the loss and the claimant's profits are apportioned to the corresponding period, and the claim is the lower of the two.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-03", o: "e5a", type: "mr", marks: 2, diff: 1,
      stem: "Kelvaria Ltd is a 100% subsidiary of Havrenta Ltd. Which TWO of the following of Kelvaria's amounts for its current accounting period can it surrender to Havrenta as group relief?",
      options: [
        "A trading loss of the current period",
        "A capital loss on the sale of shares",
        "Qualifying charitable donations in excess of its profits",
        "A trading loss of an associate in which Kelvaria holds 40%",
        "Dividends paid to Havrenta"
      ],
      answer: [0, 2],
      wrong: { 1: "Capital losses cannot be group relieved; they can only be matched by an election in a gains group.", 3: "A 40% associate is not in the 75% group, and its loss is not Kelvaria's.", 4: "Dividends paid are not a loss and have no effect on corporation tax." },
      why: "Group relief covers current-period trading losses, excess property losses and excess qualifying charitable donations.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-04", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about group relief. (1) The surrendering company must first set its loss against its own total profits of the same period. (2) The claimant company's claim is limited to its profits after deducting its own current-period losses. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the loss company can surrender any amount without using it first.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: the claimant is treated as using its own current losses first." },
      why: "The surrendering company has a free choice of how much to surrender, but the claimant's available profits are worked out after its own current-period losses.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-05", o: "e5a", type: "match", marks: 2, diff: 2,
      stem: "Morquelle Ltd owns 100% of Netzaro Ltd, which made a trading loss this year. Are the following statements true or false?",
      rows: [
        "If Morquelle pays Netzaro for the loss it receives, the payment is ignored for tax up to the amount of the loss.",
        "Netzaro, the loss-making company, makes the group relief claim in its own corporation tax return.",
        "If Morquelle held Netzaro through a 100% subsidiary resident overseas, Netzaro could still surrender its loss to Morquelle.",
        "If Netzaro joined the group halfway through its period, only the loss for the part of the period in the group can be surrendered."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Payments for group relief up to the loss are ignored. The claimant, Morquelle, claims in its own return with Netzaro's consent. A group can be traced through an overseas company. Only time spent in the group counts.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-06", o: "e5a", type: "mc", marks: 2, diff: 3,
      stem: "Petravo Ltd owns 100% of Quorvela Ltd, Rudanza Ltd and Sovrina Ltd, all trading companies with years to 31 March 2026 and no dividend income. Sovrina has a trading loss of £30,000 to surrender. Taxable total profits are: Petravo £200,000, Quorvela £45,000 and Rudanza £10,000. To save the most tax, to which company should Sovrina surrender the loss?",
      options: [
        "All £30,000 to Quorvela",
        "All £30,000 to Petravo",
        "£10,000 to Rudanza and £20,000 to Quorvela",
        "£15,000 each to Petravo and Quorvela"
      ],
      answer: 0,
      wrong: { 1: "Petravo is above the upper limit of £62,500, so it saves only 25%.", 2: "Rudanza is below the lower limit of £12,500 and saves only 19%.", 3: "Half the loss would save only 25% at Petravo instead of 26.5% at Quorvela." },
      why: "Four related companies give limits of £12,500 and £62,500. Quorvela is in the marginal band (26.5%) and can absorb £32,500 before reaching the lower limit, so the whole £30,000 goes to Quorvela, saving £7,950.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-07", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "Lydavo Ltd, a UK resident company, owns 100% of Ostrevia SA, resident overseas with no UK presence. Ostrevia owns 100% of Romvella Ltd, a UK resident trading company that has made a trading loss. Which statement is correct?",
      options: [
        "Romvella cannot surrender its loss, as the chain passes through an overseas company",
        "Romvella can surrender its loss to Lydavo",
        "Romvella can surrender its loss to Ostrevia or to Lydavo",
        "Romvella can surrender its loss only if Lydavo holds its shares directly"
      ],
      answer: 1,
      wrong: { 0: "A group relief group can be traced through a non-UK company.", 2: "Ostrevia is not UK resident, so in TX it cannot claim group relief.", 3: "Indirect holdings count; Lydavo's effective interest is 100%." },
      why: "Lydavo's effective interest in Romvella is 100%, so they are in a 75% group, and both are UK resident, so Romvella can surrender to Lydavo.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-08", o: "e5a", type: "num", marks: 2, diff: 3,
      stem: "Parvenzo Ltd made a trading loss of £72,000 in its year ended 31 March 2026. Its 100% subsidiary Spevaro Ltd prepares accounts to 30 September, with taxable total profits of £40,000 for the year ended 30 September 2025 and £84,000 for the year ended 30 September 2026. What is the maximum total group relief Spevaro can claim from Parvenzo's loss? Give your answer to the nearest £.",
      answer: { value: 56000, dp: 0, unit: "£" },
      steps: [
        "Year to 30 September 2025: overlap 1 April to 30 September 2025, 6 months. Loss £72,000 x 6/12 = £36,000; profits £40,000 x 6/12 = £20,000. Claim £20,000.",
        "Year to 30 September 2026: overlap 1 October 2025 to 31 March 2026, 6 months. Loss £36,000; profits £84,000 x 6/12 = £42,000. Claim £36,000.",
        "Total = £20,000 + £36,000 = £56,000."
      ],
      why: "Each of Spevaro's periods is matched with the part of Parvenzo's loss period it overlaps, and each claim is the lower of the apportioned loss and the apportioned profits.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-09", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "Welvanta Ltd bought 100% of Dovarza Ltd on 1 July 2025. Both prepare accounts to 31 December. For the year ended 31 December 2025, Dovarza made a trading loss of £36,000 and Welvanta had taxable total profits of £100,000. What is the maximum group relief Welvanta can claim from Dovarza for 2025?",
      options: ["£18,000", "£36,000", "£9,000", "£50,000"],
      answer: 0,
      wrong: { 1: "Only the six months in the group count, not the whole year.", 2: "This uses three months; Dovarza was in the group for six months, July to December.", 3: "This is Welvanta's profit for the six months, which is higher than the loss available." },
      why: "Both companies were in the group from 1 July to 31 December 2025: Dovarza's loss for that time is £18,000 and Welvanta's profits £50,000, so the claim is £18,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-10", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "Hyvessa Ltd owns 90% of Jevaro Ltd, and Jevaro owns 85% of Kemvaria Ltd. All are UK resident trading companies. Kemvaria has made a trading loss. To which companies can Kemvaria surrender it?",
      options: ["Hyvessa and Jevaro", "Jevaro only", "Hyvessa only", "Neither Hyvessa nor Jevaro"],
      answer: 0,
      wrong: { 1: "Hyvessa's effective interest in Kemvaria is 76.5%, so Hyvessa is in the group too.", 2: "Jevaro holds 85% of Kemvaria directly, so it can also claim.", 3: "Both holdings meet the 75% test." },
      why: "Hyvessa's effective interest is 90% x 85% = 76.5%, at least 75%, so all three companies form one group relief group.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-11", o: "e5a", type: "mc", marks: 2, diff: 1,
      stem: "For two companies to be in a group relief group, one must hold, directly or indirectly, at least ________ of the other's ordinary share capital. Which figure correctly completes this sentence?",
      options: ["51%", "more than 50%", "75%", "100%"],
      answer: 2,
      wrong: { 0: "51% is used for related 51% group companies, which share the rate limits.", 1: "More than 50% is the effective interest test for a gains group.", 3: "Full ownership is not needed; 75% is enough." },
      why: "Group relief needs a 75% holding, with entitlement to 75% of distributable profits and of net assets on a winding up.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-12", o: "e5a", type: "num", marks: 2, diff: 3,
      stem: "Tarvenzo Ltd owns 100% of Ukravel Ltd; there are no other companies. For the year ended 31 March 2026, Tarvenzo has taxable total profits of £140,000 before group relief and Ukravel a trading loss of £40,000, which it surrenders in full to Tarvenzo. Neither company receives dividends. What is Tarvenzo's corporation tax liability after the claim? Give your answer to the nearest £.",
      answer: { value: 24625, dp: 0, unit: "£" },
      steps: [
        "Two related companies: upper limit £125,000, lower limit £25,000.",
        "Tarvenzo's TTP after group relief = £140,000 - £40,000 = £100,000, between the limits.",
        "Tax at 25% = £25,000; marginal relief = (£125,000 - £100,000) x 3/200 = £375.",
        "Corporation tax = £25,000 - £375 = £24,625."
      ],
      why: "Group relief reduces the claimant's TTP; the shared limits then decide its rate. The claim moves Tarvenzo from the main rate into the marginal relief band.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-13", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a rule of group relief?",
      options: [
        "Both companies must be in the same 75% group during the period the claim covers",
        "The claim cannot exceed the claimant's available profits for the overlapping period",
        "The surrendering company must relieve the loss against its own profits first",
        "The claim needs the surrendering company's consent"
      ],
      answer: 2,
      wrong: { 0: "This is a rule: only time spent in the group counts.", 1: "This is a rule: the claim is the lower of the loss and the available profits of the overlap.", 3: "This is a rule: the surrendering company gives notice of consent." },
      why: "The surrendering company may surrender any amount of its current-period loss without first setting it against its own profits.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-14", o: "e5a", type: "num", marks: 2, diff: 3,
      stem: "Pazento Ltd owns 100% of Quenvaro Ltd and Rivanza Ltd, all trading companies with years to 31 March 2026 and no dividend income. Rivanza has a trading loss of £50,000. Pazento's taxable total profits are £300,000 and Quenvaro's £70,000. What is the corporation tax saved if Rivanza's loss is surrendered in the way that saves the most tax? Give your answer to the nearest £.",
      answer: { value: 13250, dp: 0, unit: "£" },
      steps: [
        "Three related companies: upper limit £83,333, lower limit £16,667.",
        "Pazento pays 25%; Quenvaro is in the marginal band (26.5%) down to £16,667, so it can absorb £53,333 at 26.5%.",
        "Surrender all £50,000 to Quenvaro: TTP falls to £20,000.",
        "Quenvaro's tax before: £17,500 - (£83,333 - £70,000) x 3/200 = £17,300. After: £5,000 - (£83,333 - £20,000) x 3/200 = £4,050. Saving £13,250."
      ],
      why: "The loss saves most where the marginal rate is highest: 26.5% in the marginal band, against 25% at the main rate. £50,000 x 26.5% = £13,250.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-15", o: "e5a", type: "mc", marks: 2, diff: 1,
      stem: "Clevanta Ltd surrenders a trading loss of £20,000 to its parent, Durvessa Ltd, and Durvessa pays Clevanta £5,000 for it. How is the payment treated for corporation tax?",
      options: [
        "It is taxable income of Clevanta and deductible for Durvessa",
        "It reduces the group relief claim to £15,000",
        "It is a chargeable gain of Clevanta",
        "It is ignored for both companies"
      ],
      answer: 3,
      wrong: { 0: "A payment for group relief up to the amount of the loss is outside the charge to tax.", 1: "The claim is still £20,000; the payment does not change it.", 2: "The payment is not a disposal of a chargeable asset." },
      why: "A payment for group relief that does not exceed the loss surrendered is ignored for corporation tax by both companies.",
      rev: ['solve', 'fact']
    },
    // e5b: chargeable gains groups
    {
      id: "e5b-01", o: "e5b", type: "mc", marks: 2, diff: 2,
      stem: "Purvanta Ltd owns 80% of Ascavel Ltd, and Ascavel owns 75% of Bisvaro Ltd. All are UK resident companies. Which companies are in Purvanta's chargeable gains group?",
      options: ["Ascavel only", "Bisvaro only", "Neither Ascavel nor Bisvaro", "Ascavel and Bisvaro"],
      answer: 3,
      wrong: { 0: "Bisvaro is held 75% by Ascavel and Purvanta's effective interest is 60%, so Bisvaro is in the group too.", 1: "Ascavel, held 80%, is clearly in the group.", 2: "Both companies meet the tests." },
      why: "Each level is held at least 75%, and Purvanta's effective interest in Bisvaro is 80% x 75% = 60%, more than 50%, so all three form one gains group.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-02", o: "e5b", type: "mc", marks: 2, diff: 3,
      stem: "Haltrava Ltd owns 75% of Ilvento Ltd, Ilvento owns 75% of Jarzolia Ltd, and Jarzolia owns 75% of Kenvoria Ltd. Which companies form Haltrava's chargeable gains group?",
      options: [
        "Haltrava and Ilvento only",
        "Haltrava, Ilvento, Jarzolia and Kenvoria",
        "Haltrava, Ilvento and Jarzolia only",
        "Haltrava only, as no holding exceeds 75%"
      ],
      answer: 2,
      wrong: { 0: "Haltrava's effective interest in Jarzolia is 56.25%, more than 50%, so Jarzolia is included.", 1: "Haltrava's effective interest in Kenvoria is about 42%, not more than 50%.", 3: "The test is at least 75% at each level, which every holding meets." },
      why: "Effective interests: Ilvento 75%, Jarzolia 56.25%, Kenvoria 42.2%. Kenvoria fails the more-than-50% test, and as Jarzolia is in Haltrava's group it cannot head a group of its own.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-03", o: "e5b", type: "num", marks: 2, diff: 2,
      stem: "Elvanza Ltd bought a warehouse in May 2010 for £200,000. In October 2025 it transferred the warehouse to Fosvira Ltd, a member of the same chargeable gains group, for £350,000, its market value. The indexation factor from May 2010 to December 2017 is 0.244. What is Fosvira's base cost for the warehouse? Give your answer to the nearest £.",
      answer: { value: 248800, dp: 0, unit: "£" },
      steps: [
        "The transfer is at no gain, no loss: deemed proceeds = cost + indexation allowance.",
        "Indexation = £200,000 x 0.244 = £48,800 (frozen at December 2017).",
        "Fosvira's cost = £200,000 + £48,800 = £248,800; the £350,000 paid is ignored."
      ],
      why: "Within a gains group an asset passes at a price that gives the transferor neither gain nor loss, and the receiving company takes that figure as its cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-04", o: "e5b", type: "num", marks: 2, diff: 2,
      stem: "Granvelo Ltd bought a factory in June 2008 for £150,000. In August 2025 it transferred the factory to Hesvaria Ltd, a member of its chargeable gains group. Hesvaria sold the factory to an unconnected company in March 2026 for £390,000. The indexation factor from June 2008 to December 2017 is 0.296. What is Hesvaria's chargeable gain on the sale? Give your answer to the nearest £.",
      answer: { value: 195600, dp: 0, unit: "£" },
      steps: [
        "Deemed cost to Hesvaria = £150,000 x 1.296 = £194,400.",
        "No further indexation is given after December 2017.",
        "Gain = £390,000 - £194,400 = £195,600."
      ],
      why: "Hesvaria takes over the cost plus indexation to the transfer (capped at December 2017), so the whole gain since 2008, less indexation, arises in Hesvaria on the outside sale.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-05", o: "e5b", type: "mc", marks: 2, diff: 2,
      stem: "Ripzanta Ltd transfers land to Selvanta Ltd, a member of its chargeable gains group. Ripzanta bought the land in 2019 for £120,000 and Selvanta pays £170,000, its market value. What chargeable gain does Ripzanta have on the transfer?",
      options: ["Nil", "£50,000", "£170,000", "£120,000"],
      answer: 0,
      wrong: { 1: "This uses the price paid; within a gains group the transfer is at no gain, no loss.", 2: "This treats the whole price as gain, ignoring both cost and the no gain, no loss rule.", 3: "This is Selvanta's base cost, not a gain." },
      why: "Transfers between gains group members are at no gain, no loss. With no indexation after December 2017, Selvanta's cost is Ripzanta's £120,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-06", o: "e5b", type: "mc", marks: 2, diff: 2,
      stem: "Tadvorin Ltd sold a building to an outside buyer on 10 May 2025, making a gain, in its year ended 31 December 2025. A member of its gains group has a capital loss. By what date must the election to treat the gain as made by that member be made?",
      options: ["31 December 2026", "10 May 2027", "31 December 2027", "10 May 2026"],
      answer: 2,
      wrong: { 0: "This is one year after the period ends; the time limit is two years.", 1: "The limit runs from the end of the accounting period of the disposal, not the disposal date.", 3: "This is one year from the disposal date." },
      why: "A joint reallocation election must be made within two years of the end of the accounting period in which the disposal took place: by 31 December 2027.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-07", o: "e5b", type: "mr", marks: 2, diff: 1,
      stem: "Arnavel Ltd owns 100% of Burzania Ltd. Which TWO of the following follow from their being in a chargeable gains group?",
      options: [
        "Assets transferred between them are at no gain, no loss",
        "Burzania's capital loss can be surrendered to Arnavel as group relief",
        "A gain made by Arnavel can be rolled over into a qualifying asset bought by Burzania",
        "Assets transferred between them are treated as sold at market value",
        "Burzania's chargeable gains are exempt"
      ],
      answer: [0, 2],
      wrong: { 1: "Capital losses are never group relieved; they are matched by a reallocation election.", 3: "Market value applies to connected persons outside a gains group; within it the rule is no gain, no loss.", 4: "Gains of group members are taxed in the normal way." },
      why: "The gains group reliefs are no gain, no loss transfers, reallocation elections and group rollover relief.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-08", o: "e5b", type: "num", marks: 2, diff: 3,
      stem: "Lovenza Ltd sold a warehouse for £500,000 in June 2025, making a chargeable gain of £120,000. In December 2025 Morzavia Ltd, a member of Lovenza's chargeable gains group, bought a factory for £460,000 for use in its trade. A claim for group rollover relief is made. What is Morzavia's base cost for the factory? Give your answer to the nearest £.",
      answer: { value: 380000, dp: 0, unit: "£" },
      steps: [
        "Proceeds not reinvested = £500,000 - £460,000 = £40,000, chargeable now.",
        "Gain rolled over = £120,000 - £40,000 = £80,000.",
        "Morzavia's base cost = £460,000 - £80,000 = £380,000."
      ],
      why: "Group rollover relief treats the group as one: the gain that is rolled over reduces the cost of the qualifying asset bought by the other member.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-09", o: "e5b", type: "mc", marks: 2, diff: 1,
      stem: "Norvelta Ltd sold a factory at a gain on 1 September 2025. Within what period must Okravin Ltd, a member of the same gains group, acquire a qualifying replacement asset for the gain to be rolled over?",
      options: [
        "1 September 2025 to 31 August 2026",
        "1 September 2024 to 31 August 2028",
        "1 September 2022 to 31 August 2026",
        "1 September 2025 to 31 August 2028"
      ],
      answer: 1,
      wrong: { 0: "This allows only one year after; the window runs three years after the sale.", 2: "This reverses the window: it is one year before and three years after.", 3: "This leaves out the year before the sale, which also qualifies." },
      why: "The replacement must be acquired in the period from 12 months before to 36 months after the disposal.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-10", o: "e5b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about a chargeable gains group. (1) A capital loss of one member cannot be group relieved, but it can be matched with another member's gain by a joint election to treat the gain or loss as made by the other member. (2) The election is made by the company that made the gain, acting alone. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the election is a joint one by the two group members concerned, not by one company alone.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: capital losses are matched by a joint election, not by group relief." },
      why: "Capital losses cannot be group relieved; a joint election by the two members moves a gain or loss so that they can be matched.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-11", o: "e5b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about chargeable gains groups true or false?",
      rows: [
        "A company can be a member of two chargeable gains groups at the same time.",
        "Indexation on a no gain, no loss transfer runs to the transfer date or December 2017 if earlier.",
        "Every member must be held with an effective interest of at least 75%.",
        "Fixed plant and machinery bought by another member can be a replacement asset."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "A company can belong to only one gains group. Indexation stops at December 2017. The test is 75% at each level and over 50% effective. Fixed plant qualifies.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-12", o: "e5b", type: "num", marks: 2, diff: 2,
      stem: "Pelzaro Ltd and Quarvessa Ltd are in the same chargeable gains group and both pay corporation tax at the main rate, with or without the election. In the year ended 31 March 2026 Pelzaro made a chargeable gain of £50,000 and Quarvessa made a capital loss of £70,000. Neither company has any other chargeable gains or capital losses, current or brought forward. How much corporation tax does the group save in the year if the two companies elect for Pelzaro's gain to be treated as Quarvessa's? Give your answer to the nearest £.",
      answer: { value: 12500, dp: 0, unit: "£" },
      steps: [
        "Without the election Pelzaro pays tax on the £50,000 gain at 25% = £12,500.",
        "With the election the gain is Quarvessa's and is covered by its £70,000 loss; £20,000 of loss is carried forward.",
        "Saving this year = £12,500."
      ],
      why: "A reallocation election lets a capital loss in one member cover a gain made by another, instead of the loss waiting for future gains in its own company.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-13", o: "e5b", type: "mc", marks: 2, diff: 2,
      stem: "Ruvenza Ltd has a capital loss of £40,000 brought forward from its own disposals while a member of its group. Stelvara Ltd, a member of the same chargeable gains group, plans to sell an asset outside the group at a gain of £55,000. If the best election is made, what net chargeable gain arises in the group?",
      options: ["£55,000", "Nil", "£95,000", "£15,000"],
      answer: 3,
      wrong: { 0: "This makes no election; a joint election can treat the gain as Ruvenza's.", 1: "The loss of £40,000 covers only part of the £55,000 gain.", 2: "This adds the loss to the gain instead of setting it off." },
      why: "Treating Stelvara's gain as made by Ruvenza lets Ruvenza's £40,000 loss cover it, leaving £15,000 chargeable.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-14", o: "e5b", type: "mc", marks: 2, diff: 1,
      stem: "Tamvoria Ltd sold a freehold building at a gain. Which of the following assets, bought by a member of its gains group, would NOT qualify as a replacement for group rollover relief?",
      options: [
        "A freehold factory used in the trade",
        "Fixed plant installed in a factory",
        "Goodwill bought as part of a trade",
        "Land used in the trade"
      ],
      answer: 2,
      wrong: { 0: "Buildings used in the trade qualify.", 1: "Fixed plant and machinery qualifies.", 3: "Land used in the trade qualifies." },
      why: "For companies, goodwill is an intangible asset taxed under its own rules, so it is not a qualifying asset for chargeable gains rollover relief.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-15", o: "e5b", type: "num", marks: 2, diff: 2,
      stem: "Wigvaro Ltd sold an office building in May 2025 for £320,000, making a chargeable gain of £90,000. In January 2026 Odravel Ltd, a member of Wigvaro's chargeable gains group, bought fixed plant, with an expected life of 15 years, for £270,000 for use in its trade. As the plant is a depreciating asset, a claim is made to hold the gain over against it. What chargeable gain remains taxable for the year? Give your answer to the nearest £.",
      answer: { value: 50000, dp: 0, unit: "£" },
      steps: [
        "Proceeds not reinvested = £320,000 - £270,000 = £50,000.",
        "Gain chargeable now = the lower of £50,000 and the gain of £90,000 = £50,000."
      ],
      why: "Holdover into a depreciating asset follows the rollover rule for partial reinvestment: the proceeds not reinvested stay chargeable now, up to the gain; the other £40,000 of gain is held over.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-16",
      o: "e5a",
      type: "num",
      marks: 2,
      diff: 2,
      stem: "Tolvanta Ltd owns 80% of the ordinary shares of Ushara Ltd; the other 20% belong to an unconnected investor. Both are UK resident trading companies with accounts to 31 March. For the year ended 31 March 2026 Ushara Ltd made a trading loss of £90,000 and had property business income of £10,000; Tolvanta Ltd had taxable total profits of £400,000. What is the maximum group relief that Tolvanta Ltd can claim from Ushara Ltd for the year? Give your answer to the nearest £.",
      answer: { value: 90000, dp: 0, unit: "£" },
      steps: [
        "80% is at least 75%, so the two companies form a group relief group.",
        "The holding decides only who is in the group; the surrender is not scaled to 80%.",
        "Ushara may surrender its whole current-period loss without first setting it against its own property income.",
        "Tolvanta's TTP of £400,000 can absorb it all: maximum £90,000."
      ],
      why: "A company in a 75% group may surrender any amount of its current-period trading loss, up to the claimant's available profits of the overlapping period; the minority holding does not reduce it.",
      rev: []
    },
    {
      id: "e5a-17",
      o: "e5a",
      type: "mc",
      marks: 2,
      diff: 2,
      stem: "Varenta Ltd owns 85% of the ordinary shares of Wexmoor Ltd, and both are UK resident trading companies with years ended 31 March 2026. For that year Wexmoor Ltd made a trading loss of £60,000, and Varenta Ltd had taxable total profits of £35,000. Neither company has losses brought forward. What is the maximum group relief that Varenta Ltd can claim for the year ended 31 March 2026?",
      options: ["£51,000", "£29,750", "£35,000", "£60,000"],
      answer: 2,
      wrong: {
        "0": "This scales the loss to the 85% holding; the whole loss can be surrendered.",
        "1": "This scales Varenta's profits to the holding; group relief is never scaled to the holding.",
        "3": "The claim cannot exceed the claimant's taxable total profits of £35,000."
      },
      why: "In a 75% group the loss is not cut to the holding: the claim is the lower of the loss surrendered, £60,000, and Varenta's available profits, £35,000.",
      rev: []
    }
  ],
  mtq: [
    {
      id: "mtq-e5-01", area: "e", o: ["e5a", "e5b", "e4a"],
      scenario: "Arvenzo Ltd owns 100% of Birvanta Ltd and 80% of Cedrova Ltd. Cedrova owns 80% of Dalvessa Ltd. All four are UK resident trading companies with years ended 31 March 2026, and none receives dividends from outside the group. For that year, Birvanta made a trading loss of £60,000; taxable total profits before any group relief are Arvenzo £400,000, Cedrova £52,500 and Dalvessa £70,000. Dalvessa's figure includes a chargeable gain of £32,000 on the sale of a warehouse to an unconnected buyer. Arvenzo also has a capital loss of £25,000 for the year and no chargeable gains of its own.",
      items: [
        {
          id: "mtq-e5-01-1", type: "mc", marks: 2, diff: 2,
          stem: "To which companies can Birvanta surrender its trading loss?",
          options: ["Arvenzo only", "Arvenzo and Cedrova only", "Arvenzo, Cedrova and Dalvessa", "Cedrova and Dalvessa only"],
          answer: 1,
          wrong: { 0: "Arvenzo holds 80% of Cedrova, so Cedrova is in the group relief group with Birvanta.", 2: "Arvenzo's effective interest in Dalvessa is 64%, under 75%, so Dalvessa is outside Birvanta's group.", 3: "Dalvessa is outside the group, and Arvenzo, Birvanta's parent, is in it." },
          why: "Arvenzo holds 100% of Birvanta and 80% of Cedrova, so Arvenzo, Birvanta and Cedrova form a group relief group. Dalvessa is held 64% effectively.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e5-01-2", type: "num", marks: 2, diff: 2,
          stem: "What is the upper limit for marginal relief for each company for the year? Give your answer to the nearest £.",
          answer: { value: 62500, dp: 0, unit: "£" },
          steps: [
            "All four companies are related 51% group companies (Dalvessa is held 64% effectively).",
            "Upper limit = £250,000 ÷ 4 = £62,500."
          ],
          why: "Related 51% group companies need more than 50% control, direct or indirect, so Dalvessa counts even though it is outside the group relief group.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e5-01-3", type: "num", marks: 2, diff: 3,
          stem: "What is the corporation tax saved if Birvanta surrenders its loss in the way that saves the most tax? Give your answer to the nearest £.",
          answer: { value: 15600, dp: 0, unit: "£" },
          steps: [
            "Limits: upper £62,500, lower £12,500. Cedrova (£52,500) is in the marginal band at 26.5%; Arvenzo pays 25%.",
            "Surrender £40,000 to Cedrova, taking it to £12,500: tax falls from £13,125 - £150 = £12,975 to £2,375, saving £10,600.",
            "Surrender the remaining £20,000 to Arvenzo: saving £20,000 x 25% = £5,000.",
            "Total saving = £10,600 + £5,000 = £15,600."
          ],
          why: "Loss goes first where the marginal rate is highest, down to the lower limit, and the rest to the main-rate company.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e5-01-4", type: "mc", marks: 2, diff: 2,
          stem: "If Arvenzo and Dalvessa make the best election, what net chargeable gain arises in the group for the year?",
          options: ["£32,000", "Nil", "£57,000", "£7,000"],
          answer: 3,
          wrong: { 0: "Dalvessa is in Arvenzo's gains group, so an election can match the gain with Arvenzo's loss.", 1: "Arvenzo's loss of £25,000 does not cover the whole £32,000 gain.", 2: "This adds the loss to the gain instead of setting it off." },
          why: "Dalvessa is in the gains group (75% at each level, 64% effective). Electing to treat Dalvessa's gain as Arvenzo's sets the £25,000 loss against it, leaving £7,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e5-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about the Arvenzo group true or false?",
          rows: [
            "Arvenzo could transfer an asset to Dalvessa at no gain, no loss.",
            "Dalvessa could surrender a trading loss to Arvenzo.",
            "Cedrova could buy a qualifying asset to roll over Dalvessa's gain.",
            "Birvanta must set its loss against its own profits before surrendering it."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "Dalvessa is in the gains group but not the group relief group with Arvenzo. Group rollover works across gains group members. The surrendering company need not use its loss first.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-e5-01", area: "e", o: ["e4a", "e5a"],
      scenario: "Halzentra Ltd is the parent of a small group of UK resident trading companies, all with accounting years ended 31 March 2026. Halzentra owns 100% of Corvaxa Ltd, 80% of Desvarin Ltd, 60% of Envarta Ltd and 100% of Fenzola Ltd. Fenzola has been dormant since it was formed three years ago. None of the shareholdings has changed for several years. Desvarin makes packaging and Envarta runs a design consultancy; both trade profitably, and their other shareholders are unconnected individuals. No company has any losses brought forward, and none plans to change its accounting date. Halzentra's board is also thinking of buying a further 20% of Envarta next year. Corvaxa, which sells specialist tools, lost a major customer and made a tax-adjusted trading loss of £68,000 for the year. It has no other income or gains, and its directors do not expect it to make taxable profits for several years. In earlier years Corvaxa's losses were small, and it has none brought forward. The finance director of Halzentra wants Corvaxa's loss used in the way that saves the group the most corporation tax for the year, and has asked whether Envarta can take part. The other results for the year ended 31 March 2026 are below. Halzentra's dividends were £15,000 from Envarta and £8,000 from Gauventis plc, an unconnected listed company in which Halzentra holds 2% of the shares. Desvarin and Envarta received no dividends. No group company had any capital losses, and Halzentra was not a large company in the previous year. The directors would also like to know when each company's corporation tax is due and whether any company will have to pay by quarterly instalments.",
      table: {
        caption: "Results for the year ended 31 March 2026 (£)",
        head: ["Item", "Halzentra Ltd", "Desvarin Ltd", "Envarta Ltd"],
        rows: [
          ["Tax-adjusted trading profit", "284,000", "72,000", "41,500"],
          ["Bank interest receivable", "6,000", "–", "–"],
          ["Chargeable gain", "20,000", "–", "–"],
          ["Qualifying charitable donation paid", "–", "2,000", "–"],
          ["Dividends received", "23,000", "–", "–"]
        ]
      },
      items: [
        {
          id: "cr-e5-01-1", type: "fill", marks: 4, diff: 2, unit: "£",
          stem: "Before any group relief, complete the following for the year ended 31 March 2026.",
          lines: [
            { t: "Number of companies sharing the rate limits (including Halzentra)", gap: { value: 4, dp: 0 } },
            { t: "Upper limit for each of these companies (£)", gap: { value: 62500, dp: 0 } },
            { t: "Halzentra's augmented profits (£)", gap: { value: 318000, dp: 0 } },
            { t: "Envarta's corporation tax liability (£)", gap: { value: 10060, dp: 0 } }
          ],
          steps: [
            "Related 51% group companies: Halzentra, Corvaxa, Desvarin (80%) and Envarta (60%); Fenzola is dormant and is left out: 4 companies.",
            "Upper limit = £250,000 ÷ 4 = £62,500; lower limit = £50,000 ÷ 4 = £12,500.",
            "Halzentra's TTP = £284,000 + £6,000 + £20,000 = £310,000. Augmented profits = £310,000 + £8,000 (Gauventis) = £318,000; the dividend from Envarta, a related 51% group company, is left out.",
            "Envarta: TTP £41,500, between the limits. Tax at 25% = £10,375; marginal relief = (£62,500 - £41,500) x 3/200 = £315; liability = £10,060."
          ],
          why: "Companies held more than 50% count as related 51% group companies wherever group relief applies or not; dormant companies do not. Only dividends from outside the related group join augmented profits.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e5-01-2", type: "fill", marks: 6, diff: 3, unit: "£",
          stem: "Complete the following to show the group relief claims that save the group the most corporation tax for the year, and the resulting liabilities.",
          lines: [
            { t: "Can Envarta claim any of Corvaxa's loss as group relief?", gap: { choose: ["Yes", "No"], answer: 1 } },
            { t: "Desvarin's taxable total profits before group relief (£)", gap: { value: 70000, dp: 0 } },
            { t: "Group relief surrendered to Desvarin (£)", gap: { value: 57500, dp: 0 } },
            { t: "Group relief surrendered to Halzentra (£)", gap: { value: 10500, dp: 0 } },
            { t: "Desvarin's corporation tax liability after group relief (£)", gap: { value: 2375, dp: 0 } },
            { t: "Halzentra's corporation tax liability after group relief (£)", gap: { value: 74875, dp: 0 } }
          ],
          steps: [
            "Envarta is held 60%, below the 75% needed for group relief, so it can neither claim nor surrender.",
            "Desvarin's TTP = £72,000 - £2,000 = £70,000, above the upper limit of £62,500 (25%), then in the marginal band (26.5%) down to the lower limit of £12,500.",
            "Halzentra's TTP of £310,000 (augmented £318,000) stays above the upper limit whatever it claims, so it saves 25%.",
            "Best: £70,000 - £12,500 = £57,500 to Desvarin (the last £50,000 of it at 26.5%); the remaining £68,000 - £57,500 = £10,500 to Halzentra at 25%.",
            "Desvarin: TTP £12,500, not above the lower limit, so tax = £12,500 x 19% = £2,375.",
            "Halzentra: TTP £310,000 - £10,500 = £299,500; augmented profits £307,500, above £62,500, so tax = £299,500 x 25% = £74,875."
          ],
          why: "Loss relief is worth most where it removes profit taxed at the marginal rate of 26.5%; it should stop at the lower limit, below which it would save only 19%. The rest goes to the main-rate company.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e5-01-3", type: "fill", marks: 2, diff: 2, unit: "£",
          stem: "Complete the following about the payment of Halzentra's corporation tax for the year ended 31 March 2026, after the group relief claim.",
          lines: [
            { t: "Quarterly instalments", head: true },
            { t: "Halzentra's large-company threshold for instalments (£)", gap: { value: 375000, dp: 0 } },
            { t: "Due date of Halzentra's corporation tax", gap: { choose: ["14 October 2025 onwards, in instalments", "1 January 2027", "31 March 2027"], answer: 1 } }
          ],
          steps: [
            "Threshold = £1,500,000 ÷ 4 related 51% group companies = £375,000.",
            "Halzentra's augmented profits of £307,500 are below it (and it was not large last year), so it is not large.",
            "Tax is due 9 months and 1 day after the period ends: 1 January 2027."
          ],
          why: "The £1,500,000 threshold is shared among related 51% group companies like the rate limits; a company below it pays in one sum 9 months and 1 day after the period.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e5-01-4", type: "write", marks: 3, diff: 2,
          stem: "Explain to Halzentra's finance director why Envarta cannot take part in the group relief claims although it still affects the group's tax, and why Corvaxa's loss should not simply all be surrendered to Halzentra, the company with the largest profits.",
          guide: [
            { p: "Group relief needs a 75% holding; Halzentra holds only 60% of Envarta, so Envarta can neither claim Corvaxa's loss nor surrender losses of its own.", m: 1 },
            { p: "Envarta still counts as a related 51% group company (held more than 50%), so it shares the rate limits: each company's limits are divided by 4, not 3.", m: 1 },
            { p: "Fenzola is dormant, so it is not counted among the related 51% group companies.", m: 1 },
            { p: "Buying a further 20% of Envarta (taking the holding to 80%) would bring it into the group relief group in future.", m: 1 },
            { p: "Halzentra is above the upper limit whatever it claims, so each £1 of loss saves only 25p there.", m: 1 },
            { p: "In Desvarin, loss that takes its profits from £62,500 down to £12,500 saves 26.5p a pound, the marginal rate, so £57,500 should go to Desvarin first.", m: 1 },
            { p: "Taking Desvarin below the lower limit of £12,500 would save only 19%, so the rest goes to Halzentra; the plan saves £17,750 against £17,000 if all went to Halzentra.", m: 1 },
            { p: "Corvaxa has no profits and none expected, so keeping the loss to carry forward would delay relief; surrendering it now gives relief at once (claims within two years of the end of the claimant's period, with Corvaxa's consent).", m: 1 }
          ],
          model: "Group relief is available only between companies in a 75% group. Halzentra owns only 60% of Envarta, so Envarta can neither claim any of Corvaxa's loss nor surrender losses of its own. Envarta still matters, because a company held more than 50% is a related 51% group company: the corporation tax limits are shared between Halzentra, Corvaxa, Desvarin and Envarta, so each has an upper limit of £62,500 and a lower limit of £12,500. Fenzola is dormant and is not counted. Surrendering the whole loss to Halzentra would save only 25%, because Halzentra's profits stay above the upper limit whatever it claims. Desvarin's profits of £70,000 are above the upper limit, but each pound of loss that brings them from £62,500 down to £12,500 saves 26.5p, the marginal rate. So £57,500 should go to Desvarin, stopping at the lower limit, below which relief would save only 19%, and the remaining £10,500 to Halzentra. This saves £17,750, against £17,000 if all went to Halzentra. As Corvaxa expects no profits for several years, using the loss now by group relief is better than carrying it forward. Desvarin and Halzentra claim in their returns, with Corvaxa's consent, within two years of 31 March 2026.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
