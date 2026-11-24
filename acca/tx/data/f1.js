// ACCA TX-UK part F1: Registering for VAT. Original content (see acca/tools/FORMAT.md).
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).f1 = {
  lessons: {
    f1a: {
      cap: "Register or deregister",
      tldr: "Register when taxable supplies pass £90,000 (past 12 months or next 30 days); deregister below £88,000 or on ceasing taxable supplies.",
      icon: "flag",
      points: [
        { h: "Taxable supplies", t: "The tests count **standard-rated and zero-rated** supplies, VAT-exclusive. **Exempt** supplies and sales of the business's capital assets are left out." },
        { h: "The historic test", t: "At the end of **each month**, look back over the last 12 months (or since trading began). If taxable supplies **exceed £90,000**, notify HMRC within **30 days**; registration starts from the **end of the following month**." },
        { h: "The future test", t: "If taxable supplies in the **next 30 days alone** are expected to exceed £90,000, notify by the end of that 30-day period; registration starts from the **beginning** of it." },
        { h: "A one-off peak", t: "A trader who passes the historic test need not register if HMRC is satisfied that taxable supplies in the next 12 months will not exceed **£88,000**." },
        { h: "Voluntary registration", t: "Any business making, or intending to make, taxable supplies may register. It can then reclaim input VAT, but must charge output VAT and keep VAT records." },
        { h: "Who gains from it", t: "Voluntary registration suits a business selling to **VAT-registered** customers, who reclaim the VAT. Selling to the public, it raises prices or cuts margins." },
        { h: "Deregistration", t: "**Compulsory** when taxable supplies stop: notify within 30 days. **Voluntary** if taxable supplies in the next 12 months are expected to be **£88,000 or less**." },
        { h: "On deregistration", t: "Output VAT is due on inventory and non-current assets held, on which input VAT was reclaimed, unless that VAT is **£1,000 or less**. No charge on a transfer as a going concern." }
      ],
      visual: {
        kind: "compare", title: "The two registration tests",
        cols: ["Historic test", "Future test"],
        rows: [
          { h: "Looks at", cells: ["Past 12 months, checked each month end", "Next 30 days alone"] },
          { h: "Trigger", cells: ["Taxable supplies over £90,000", "Expected taxable supplies over £90,000"] },
          { h: "Notify HMRC", cells: ["Within 30 days of the month end", "By the end of the 30 days"] },
          { h: "Registered from", cells: ["End of the month after", "Start of the 30 days"] }
        ]
      },
      terms: [
        { t: "Taxable supply", d: "A supply of goods or services made in the course of business that is standard-rated or zero-rated for VAT." },
        { t: "Registration limit", d: "The level of taxable supplies, £90,000, above which a business must register for VAT." },
        { t: "Voluntary registration", d: "Registration by a business whose taxable supplies are below the registration limit, so that it can reclaim input VAT." },
        { t: "Deregistration limit", d: "The level of expected taxable supplies for the next 12 months, £88,000, at or below which a business may deregister." }
      ],
      example: {
        scenario: "Tamsin Rook began trading on 1 February 2025, making standard-rated sales of £7,000 a month to July and £12,000 a month from August 2025.",
        steps: [
          "Running totals of taxable supplies: end of July £42,000; August £54,000; September £66,000; October £78,000.",
          "End of November: £90,000. This does not exceed £90,000, so the limit is not yet passed.",
          "End of December: £102,000, over £90,000. Tamsin must notify HMRC by 30 January 2026.",
          "Registration takes effect from 1 February 2026, the end of the month following December."
        ],
        answer: "Tamsin must notify HMRC by 30 January 2026 and is registered from 1 February 2026."
      },
      traps: [
        { wrong: "Count exempt supplies towards the limit.", right: "Only standard-rated and zero-rated supplies count." },
        { wrong: "Use the calendar or tax year for the historic test.", right: "Use a rolling 12 months, checked at every month end." },
        { wrong: "Supplies of exactly £90,000 trigger registration.", right: "The limit must be exceeded." },
        { wrong: "Registration under the historic test starts at once.", right: "It starts at the end of the month after the month the limit is passed." },
        { wrong: "On deregistration, always pay VAT on the assets.", right: "Not if the VAT would be £1,000 or less." }
      ],
      check: {
        q: "Which supplies count towards the VAT registration limit?",
        options: ["Standard-rated only", "Standard-rated and zero-rated", "All supplies, including exempt"],
        answer: 1,
        why: "Taxable supplies are standard-rated and zero-rated supplies; exempt supplies are left out."
      }
    },
    f1b: {
      cap: "Pre-registration VAT",
      tldr: "On registering, reclaim input VAT on goods bought within 4 years and still held, and on services received within 6 months before.",
      icon: "money",
      points: [
        { h: "Goods", t: "Input VAT on goods bought in the **4 years** before registration can be reclaimed if the goods are **still held** at registration, as inventory or non-current assets, and were bought for the business." },
        { h: "Services", t: "Input VAT on services supplied in the **6 months** before registration can be reclaimed, if they were for the business." },
        { h: "Goods already sold", t: "No reclaim on goods bought and sold, or used up, before registration: they relate to supplies made while unregistered." },
        { h: "Evidence", t: "The trader needs a **VAT invoice** for each purchase, and a list of the goods held at registration." },
        { h: "How to claim", t: "The VAT is reclaimed as input VAT on the **first VAT return** after registration." },
        { h: "VAT-inclusive figures", t: "If a cost is given including VAT at 20%, the VAT is **1/6** of the amount." }
      ],
      visual: {
        kind: "compare", title: "Reclaiming VAT paid before registration",
        cols: ["Goods", "Services"],
        rows: [
          { h: "Time limit", cells: ["Bought in the 4 years before", "Supplied in the 6 months before"] },
          { h: "Other condition", cells: ["Still held at registration", "Used for the business"] },
          { h: "Not reclaimable", cells: ["Goods sold or used up before", "Services more than 6 months before"] },
          { h: "When claimed", cells: ["First VAT return", "First VAT return"] }
        ]
      },
      terms: [
        { t: "Pre-registration input VAT", d: "VAT paid on purchases made before a business registered, which can be reclaimed if the goods or services meet the time limits." },
        { t: "Input VAT", d: "VAT a business pays on its purchases, which a registered business may set against its output VAT." }
      ],
      example: {
        scenario: "Idris Penhallow registers for VAT on 1 September 2025. His VAT invoices show: inventory bought in March 2025, still held, VAT £2,400; a machine bought in June 2021, VAT £1,800; accountancy fees in April 2025, VAT £600; advertising in January 2025, VAT £450.",
        steps: [
          "Inventory: goods within 4 years and still held: reclaim £2,400.",
          "Machine: bought more than 4 years before registration: no reclaim.",
          "Accountancy: services within the 6 months from 1 March 2025: reclaim £600.",
          "Advertising: services more than 6 months before: no reclaim. Total £3,000."
        ],
        answer: "Idris reclaims £3,000 on his first VAT return."
      },
      traps: [
        { wrong: "Services within 4 years can be reclaimed.", right: "Services only within 6 months before registration." },
        { wrong: "Any goods bought in the last 4 years qualify.", right: "Only goods still held at registration." },
        { wrong: "VAT is 20% of a VAT-inclusive price.", right: "It is 1/6 of the VAT-inclusive price." }
      ],
      check: {
        q: "A trader registers on 1 June 2025. Can she reclaim VAT on legal services received in October 2024?",
        options: ["Yes, within 4 years", "No, more than 6 months before", "Yes, if she has an invoice"],
        answer: 1,
        why: "Services qualify only if supplied in the 6 months before registration, from 1 December 2024."
      }
    },
    f1c: {
      cap: "VAT groups",
      tldr: "Companies under common control with a UK establishment can register as one VAT group: one return, no VAT inside, shared liability.",
      icon: "people",
      points: [
        { h: "Who can join", t: "Companies that are **UK established** (or have a UK fixed establishment) and under **common control**: one controls the others, or one person or partnership controls them all." },
        { h: "Choice", t: "Group registration is **optional**, and the group chooses which eligible companies to include; they need not all join." },
        { h: "Representative member", t: "One company is the **representative member**: it accounts for the group's VAT and submits a single return." },
        { h: "Inside the group", t: "Supplies between members are **disregarded**: no VAT is charged on them. Supplies to and from outsiders are treated as made by the representative member." },
        { h: "Joint liability", t: "All members are **jointly and severally liable** for the group's VAT, so HMRC can collect it from any of them." },
        { h: "Pros", t: "Less administration (one return) and better cash flow, as no VAT moves inside the group." },
        { h: "Cons", t: "Joint liability, getting figures from every company in time, and a member with **exempt** supplies may restrict the whole group's input VAT recovery." },
        { h: "Keep one out", t: "A member making mainly zero-rated supplies, due regular repayments, may do better registered on its own, with monthly returns." }
      ],
      visual: {
        kind: "flow", title: "How a VAT group works",
        steps: [
          { h: "Eligible companies", t: "UK established, under common control" },
          { h: "Choose members", t: "All or some of them" },
          { h: "Representative member", t: "Files one return for the group" },
          { h: "Inside supplies", t: "No VAT charged" },
          { h: "Outside supplies", t: "VAT as made by the representative member" }
        ]
      },
      terms: [
        { t: "VAT group", d: "Two or more companies under common control registered as a single taxable person for VAT." },
        { t: "Representative member", d: "The company in a VAT group that accounts for the group's VAT and submits its returns." },
        { t: "Joint and several liability", d: "Each member can be made to pay the whole of the group's VAT debt." }
      ],
      example: {
        scenario: "Haldon Ltd and its 100% subsidiary Moreton Ltd form a VAT group, with Haldon as representative member. In a quarter, Haldon sells goods to customers for £200,000 and Moreton sells components to Haldon for £50,000. Haldon buys supplies from outsiders for £30,000 and Moreton for £60,000. All figures exclude VAT and are standard-rated.",
        steps: [
          "Output VAT on sales to outsiders = £200,000 x 20% = £40,000.",
          "Moreton's sale to Haldon is inside the group: no VAT.",
          "Input VAT on purchases from outsiders = (£30,000 + £60,000) x 20% = £18,000.",
          "The group pays £40,000 - £18,000 = £22,000, on one return filed by Haldon."
        ],
        answer: "The group pays £22,000; the £50,000 internal sale has no VAT effect."
      },
      traps: [
        { wrong: "Every company under common control must join.", right: "Membership is chosen; eligible companies may be left out." },
        { wrong: "Each member is liable only for its own VAT.", right: "All members are jointly and severally liable." },
        { wrong: "Intra-group sales carry VAT that is then reclaimed.", right: "They are disregarded: no VAT is charged." },
        { wrong: "Any company worldwide in the group can join.", right: "A member must be established or have a fixed establishment in the UK." }
      ],
      check: {
        q: "In a VAT group, what VAT is charged on a sale from one member to another?",
        options: ["20% as normal", "None: the sale is disregarded", "VAT reclaimed on the next return"],
        answer: 1,
        why: "Supplies between members of a VAT group are disregarded, so no VAT is charged."
      }
    }
  },
  questions: [
    // f1a: registration and deregistration
    {
      id: "f1a-01", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Tamsin Rook began trading on 1 February 2025, making standard-rated sales shown below (all VAT-exclusive). From what date must she be registered for VAT?",
      table: { caption: "Tamsin Rook: monthly taxable supplies", head: ["Months", "Each month (£)"], rows: [["February to July 2025", "7,000"], ["August 2025 onwards", "12,000"]] },
      options: ["1 January 2026", "30 January 2026", "1 December 2025", "1 February 2026"],
      answer: 3,
      wrong: { 0: "This is the day after the month in which the limit is passed; registration starts at the end of the following month.", 1: "This is the last day to notify HMRC, not the start of registration.", 2: "At the end of November supplies are exactly £90,000, which does not exceed the limit." },
      why: "Running totals: November £90,000 (not over the limit), December £102,000. The limit is passed at the end of December 2025, so she notifies by 30 January and is registered from 1 February 2026.",
      rev: []
    },
    {
      id: "f1a-02", o: "f1a", type: "mc", marks: 2, diff: 1,
      stem: "Ansel Moyo's taxable supplies for the 12 months to 31 May 2025 were £93,000, the first time they passed the registration limit. By what date must he notify HMRC?",
      options: ["31 May 2025", "1 July 2025", "30 June 2025", "31 July 2025"],
      answer: 2,
      wrong: { 0: "Notification is due within 30 days after the end of the month, not at its end.", 1: "This is the date registration takes effect.", 3: "This gives two months; the limit is 30 days." },
      why: "Under the historic test HMRC must be notified within 30 days of the end of the month in which the limit was passed: by 30 June 2025. Registration then starts on 1 July 2025.",
      rev: []
    },
    {
      id: "f1a-03", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Bryony Kale's business was unregistered. On 10 September 2025 she signed a contract under which she expects to make standard-rated supplies of £95,000 in the next 30 days alone. From what date must she be registered?",
      options: ["10 September 2025", "9 October 2025", "30 September 2025", "1 November 2025"],
      answer: 0,
      wrong: { 1: "This is the last day to notify HMRC under the future test.", 2: "The future test registers from the start of the 30-day period, not from the end of the month.", 3: "This applies the historic test's timing, which is not the test here." },
      why: "Under the future test, registration takes effect from the beginning of the 30-day period in which supplies are expected to exceed £90,000, and HMRC must be told by its end.",
      rev: []
    },
    {
      id: "f1a-04", o: "f1a", type: "num", marks: 2, diff: 2,
      stem: "Cade Ellery's business made the supplies below in the 12 months to 31 August 2025 (all VAT-exclusive). What are his taxable supplies for the VAT registration test? Give your answer to the nearest £.",
      table: { caption: "Cade Ellery: supplies, 12 months to 31 August 2025", head: ["Supply", "£"], rows: [["Standard-rated sales", "60,000"], ["Zero-rated sales", "25,000"], ["Exempt sales", "15,000"], ["Sale of the business's old delivery van", "8,000"]] },
      answer: { value: 85000, dp: 0, unit: "£" },
      steps: [
        "Count standard-rated and zero-rated supplies: £60,000 + £25,000 = £85,000.",
        "Leave out exempt supplies and the sale of a capital asset.",
        "Taxable supplies = £85,000, below the limit of £90,000."
      ],
      why: "The registration test uses taxable supplies, which include zero-rated supplies but not exempt supplies or sales of the business's capital assets.",
      rev: []
    },
    {
      id: "f1a-05", o: "f1a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following count towards a trader's taxable supplies for the VAT registration test?",
      options: [
        "Zero-rated sales of children's clothing",
        "Exempt sales of insurance",
        "The sale of a used delivery van owned by the business",
        "Standard-rated sales of furniture",
        "Output VAT charged to customers"
      ],
      answer: [0, 3],
      wrong: { 1: "Exempt supplies are not taxable supplies.", 2: "Sales of the business's capital assets are left out of the test.", 4: "The test uses VAT-exclusive values, so VAT itself is not counted." },
      why: "Taxable supplies are standard-rated and zero-rated supplies, measured excluding VAT.",
      rev: []
    },
    {
      id: "f1a-06", o: "f1a", type: "mr", marks: 2, diff: 2,
      stem: "Delia Frome supplies design services, all standard-rated, to VAT-registered businesses. Her turnover is £50,000 a year. Which TWO are advantages to her of registering for VAT voluntarily?",
      options: [
        "She can reclaim input VAT on her business purchases",
        "Her customers can reclaim the VAT she charges, so her prices are no dearer to them",
        "She no longer needs to keep business records",
        "She can reclaim VAT on purchases used for exempt supplies",
        "She will not have to file VAT returns"
      ],
      answer: [0, 1],
      wrong: { 2: "Registration adds record-keeping; it never removes it.", 3: "Input VAT on purchases for exempt supplies cannot be reclaimed.", 4: "A registered trader must file VAT returns." },
      why: "Voluntary registration lets the trader reclaim input VAT, and VAT-registered customers recover the output VAT she charges, so it costs them nothing.",
      rev: []
    },
    {
      id: "f1a-07", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Edwin Garr has been registered for VAT for several years. Following a lost contract, he expects taxable supplies of £86,000 in the next 12 months. Which statement is correct?",
      options: [
        "He may deregister voluntarily",
        "He must deregister at once",
        "He cannot deregister until supplies fall below £50,000",
        "He may deregister only if he stops trading"
      ],
      answer: 0,
      wrong: { 1: "Compulsory deregistration applies only when taxable supplies stop.", 2: "The deregistration limit is £88,000; there is no £50,000 test.", 3: "Ceasing taxable supplies forces deregistration, but voluntary deregistration is open to a continuing trader too." },
      why: "A trader may deregister voluntarily if taxable supplies in the next 12 months are expected to be £88,000 or less.",
      rev: []
    },
    {
      id: "f1a-08", o: "f1a", type: "num", marks: 2, diff: 2,
      stem: "Fenella Hart deregistered for VAT when she wound down her shop. At deregistration she held inventory valued at £4,500 and shop fittings valued at £3,000 (both excluding VAT); input VAT was reclaimed on both when they were bought. What output VAT must she account for on deregistration? Give your answer to the nearest £.",
      answer: { value: 1500, dp: 0, unit: "£" },
      steps: [
        "Value of assets held = £4,500 + £3,000 = £7,500.",
        "VAT = £7,500 x 20% = £1,500.",
        "£1,500 is more than £1,000, so it is payable."
      ],
      why: "On deregistration output VAT is due on inventory and non-current assets held on which input VAT was reclaimed, unless the total VAT is £1,000 or less.",
      rev: []
    },
    {
      id: "f1a-09", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Gideon Ives deregisters for VAT. He holds equipment and inventory valued at £4,800 in total, excluding VAT, on which he reclaimed input VAT. What output VAT is payable on deregistration?",
      options: ["Nil", "£960", "£800", "£1,000"],
      answer: 0,
      wrong: { 1: "This is the VAT on the assets, but it is not payable because it does not exceed £1,000.", 2: "This takes 1/6 of a VAT-exclusive value, and the amount would not be payable anyway.", 3: "£1,000 is the de minimis level, not a charge." },
      why: "VAT on the assets would be £4,800 x 20% = £960. Output VAT on deregistration is not charged when it is £1,000 or less.",
      rev: []
    },
    {
      id: "f1a-10", o: "f1a", type: "mc", marks: 2, diff: 1,
      stem: "Hester Jory, a VAT-registered trader, sold her business's assets and stopped making taxable supplies on 20 March 2026. By what date must she notify HMRC?",
      options: ["20 March 2026", "19 April 2026", "31 March 2026", "30 April 2026"],
      answer: 1,
      wrong: { 0: "Notification is due within 30 days, not on the day trading stops.", 2: "The 30 days run from the date taxable supplies stop, not to the end of the month.", 3: "This is 30 days from the end of the month, the historic registration rule." },
      why: "A trader who ceases to make taxable supplies must deregister and notify HMRC within 30 days: by 19 April 2026.",
      rev: []
    },
    {
      id: "f1a-11", o: "f1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about VAT registration true or false?",
      rows: [
        "A trader making only zero-rated supplies can apply to be exempted from registration.",
        "A trader making only exempt supplies can register voluntarily.",
        "A business that intends to make taxable supplies can register before it starts trading.",
        "Exempt supplies count towards the £90,000 registration limit."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A zero-rated trader may be exempted from registering, as it would only receive repayments. Exempt-only traders make no taxable supplies, so cannot register. Intending traders can register. Exempt supplies are not counted.",
      rev: []
    },
    {
      id: "f1a-12", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about VAT registration. (1) The future test looks at the taxable supplies expected in the next 30 days alone. (2) The historic test looks at taxable supplies in the tax year to 5 April. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the historic test uses a rolling 12 months, checked at each month end.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct." },
      why: "The future test looks only at the next 30 days; the historic test looks back over the 12 months ending with each month, not a fixed year.",
      rev: []
    },
    {
      id: "f1a-13", o: "f1a", type: "mc", marks: 2, diff: 3,
      stem: "Ivo Lund's taxable supplies passed £90,000 for the 12 months to 31 October 2025 only because of one unusually large order. He expects taxable supplies of £80,000 in the next 12 months. Which statement is correct?",
      options: [
        "He must register, as the historic test has been met",
        "He must register and can deregister only after a year",
        "He need not register, as one-off orders are not taxable supplies",
        "He need not register if HMRC agrees"
      ],
      answer: 3,
      wrong: { 0: "There is an exception where HMRC accepts that supplies in the next 12 months will not exceed £88,000.", 1: "There is no minimum period of registration in this case; registration may not be needed at all.", 2: "A large order is still a taxable supply; the exception depends on the expected future level." },
      why: "A trader who passes the historic test need not register if HMRC is satisfied that taxable supplies in the next 12 months will not exceed the deregistration limit of £88,000.",
      rev: []
    },
    {
      id: "f1a-14", o: "f1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a consequence of registering for VAT voluntarily?",
      options: [
        "Output VAT must be charged on standard-rated sales",
        "Input VAT on business purchases can be reclaimed",
        "VAT returns must be submitted",
        "Input VAT on exempt-use purchases is reclaimable"
      ],
      answer: 3,
      wrong: { 0: "A registered trader must charge VAT on its standard-rated supplies.", 1: "Reclaiming input VAT is the main reason to register voluntarily.", 2: "Every registered trader files VAT returns." },
      why: "Input VAT that relates to exempt supplies cannot be reclaimed, whether a trader registers voluntarily or compulsorily.",
      rev: []
    },
    {
      id: "f1a-15", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Jonah Marsh runs a café selling standard-rated hot food to the public. His turnover is £60,000 a year and his input VAT is small. He is thinking of registering voluntarily. What is the main drawback?",
      options: [
        "Customers cannot reclaim the VAT he charges",
        "He could not reclaim the input VAT on his purchases",
        "He would have to register as an exempt trader",
        "He would have to account for VAT on supplies already made"
      ],
      answer: 0,
      wrong: { 1: "Once registered he could reclaim input VAT.", 2: "Hot food is standard-rated; there is no registration as an exempt trader.", 3: "VAT applies to supplies from the date of registration, not before." },
      why: "Members of the public are not VAT-registered, so 20% output VAT is a real cost to them or to his margin, which outweighs his small input VAT.",
      rev: []
    },
    // f1b: VAT before registration
    {
      id: "f1b-01", o: "f1b", type: "num", marks: 2, diff: 2,
      stem: "Idris Penhallow registered for VAT on 1 September 2025. He holds VAT invoices for the purchases below. How much pre-registration input VAT can he reclaim? Give your answer to the nearest £.",
      table: { caption: "Idris Penhallow: purchases before registration", head: ["Purchase", "Date", "VAT (£)"], rows: [["Inventory, still held at registration", "March 2025", "2,400"], ["Machine, still used", "June 2021", "1,800"], ["Accountancy fees", "April 2025", "600"], ["Advertising", "January 2025", "450"], ["Inventory, sold before registration", "February 2025", "700"]] },
      answer: { value: 3000, dp: 0, unit: "£" },
      steps: [
        "Inventory still held, bought within 4 years: £2,400.",
        "Machine: bought more than 4 years before 1 September 2025: nil.",
        "Accountancy: a service within 6 months (from 1 March 2025): £600.",
        "Advertising: a service more than 6 months before: nil. Inventory already sold: nil. Total £3,000."
      ],
      why: "Goods qualify if bought in the 4 years before registration and still held; services if supplied in the 6 months before.",
      rev: []
    },
    {
      id: "f1b-02", o: "f1b", type: "mc", marks: 2, diff: 1,
      stem: "Juno Pell registered for VAT on 1 November 2025. From what date must services have been supplied to her for their input VAT to be reclaimable?",
      options: ["1 November 2021", "1 November 2024", "1 August 2025", "1 May 2025"],
      answer: 3,
      wrong: { 0: "Four years applies to goods still held, not to services.", 1: "This allows 12 months; the limit for services is 6 months.", 2: "This allows only 3 months." },
      why: "Input VAT on services is reclaimable if they were supplied in the 6 months before registration: from 1 May 2025.",
      rev: []
    },
    {
      id: "f1b-03", o: "f1b", type: "mc", marks: 2, diff: 1,
      stem: "Kit Rawle registered for VAT on 1 October 2025. Which goods bought before registration qualify for a reclaim of their input VAT?",
      options: [
        "Any goods bought since 1 April 2025",
        "Goods bought since 1 October 2021 that are still held at registration",
        "Any goods bought since 1 October 2021",
        "Goods bought since 1 October 2024 that are still held at registration"
      ],
      answer: 1,
      wrong: { 0: "Six months is the limit for services; goods can go back four years but must still be held.", 2: "Goods must also still be held at registration.", 3: "The limit for goods is four years, not one." },
      why: "Goods qualify if acquired for the business in the 4 years before registration and still held, as inventory or non-current assets, at the date of registration.",
      rev: []
    },
    {
      id: "f1b-04", o: "f1b", type: "match", marks: 2, diff: 2,
      stem: "Lorna Mabey registered for VAT on 1 January 2026. Is the input VAT on each purchase below reclaimable?",
      rows: [
        "A delivery van bought in March 2022 and still used in the business",
        "Legal fees for a lease, invoiced in September 2025",
        "Inventory bought in November 2025 and sold in December 2025",
        "Website design services supplied in May 2025"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 1],
      why: "The van is within 4 years and still held. The legal fees are within 6 months (from 1 July 2025). Inventory sold before registration and services more than 6 months before do not qualify.",
      rev: []
    },
    {
      id: "f1b-05", o: "f1b", type: "num", marks: 2, diff: 3,
      stem: "Milo Nantes registered for VAT on 1 January 2026. The purchases below were made for his business; amounts include VAT at 20%. How much pre-registration input VAT can he reclaim? Give your answer to the nearest £.",
      table: { caption: "Milo Nantes: purchases before registration (VAT-inclusive)", head: ["Purchase", "Date", "£"], rows: [["Laptop, still used", "March 2025", "1,440"], ["Legal fees", "August 2025", "1,200"], ["Consultancy", "May 2025", "900"], ["Inventory, half sold before registration", "November 2025", "3,600"]] },
      answer: { value: 740, dp: 0, unit: "£" },
      steps: [
        "Laptop: goods within 4 years, still held: £1,440 x 1/6 = £240.",
        "Legal fees: services within 6 months (from 1 July 2025): £1,200 x 1/6 = £200.",
        "Consultancy: services more than 6 months before: nil.",
        "Inventory: only the half still held: £3,600 x 1/6 x 1/2 = £300. Total £740."
      ],
      why: "VAT in a VAT-inclusive price is 1/6 of it. Only goods still held at registration and services in the last 6 months qualify.",
      rev: []
    },
    {
      id: "f1b-06", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about VAT paid before registration. (1) It is reclaimed on the trader's first VAT return. (2) Input VAT on services supplied within 4 years before registration can be reclaimed if the trader holds VAT invoices. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: services qualify only within 6 months before registration.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct." },
      why: "Pre-registration input VAT goes on the first return. The 4-year limit is for goods still held; services must have been supplied in the 6 months before registration.",
      rev: []
    },
    {
      id: "f1b-07", o: "f1b", type: "mr", marks: 2, diff: 2,
      stem: "Nell Osgood registered for VAT on 1 March 2026. Which TWO of the following purchases give her pre-registration input VAT she can reclaim?",
      options: [
        "Office furniture bought in April 2023 and still used",
        "Accountancy services received in July 2025",
        "Materials bought in January 2026 and used up in jobs completed in February 2026",
        "Marketing services received in October 2025",
        "A computer bought in January 2022 and still used"
      ],
      answer: [0, 3],
      wrong: { 1: "July 2025 is more than 6 months before registration; services qualify from 1 September 2025.", 2: "The materials were used up before registration, so they are not still held.", 4: "January 2022 is more than 4 years before 1 March 2026." },
      why: "The furniture is within 4 years and still held; the marketing services fall in the 6 months before registration.",
      rev: []
    },
    {
      id: "f1b-08", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Orrin Pask began preparing to trade in June 2025, buying equipment and paying for design services. He will not make sales until February 2026. He could register as an intending trader now or wait until his sales pass the limit. Which is the advantage of registering now?",
      options: [
        "He will never need to charge output VAT on his sales",
        "He avoids having to keep VAT records",
        "He can reclaim VAT on services from any earlier date",
        "He reclaims input VAT on returns as he pays it"
      ],
      answer: 3,
      wrong: { 0: "Once registered he must charge output VAT on taxable sales.", 1: "Registration brings record-keeping duties.", 2: "Services received before registration are still limited to 6 months." },
      why: "An intending trader can register before trading starts and reclaim input VAT on returns as it is incurred, rather than relying on the pre-registration rules and their time limits.",
      rev: []
    },
    {
      id: "f1b-09", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Petra Quaile registered for VAT on 1 April 2026. In June 2025 she bought inventory for £6,000 plus VAT of £1,200; at registration she still held a third of it, the rest having been sold. How much input VAT on the inventory can she reclaim?",
      options: ["£400", "£1,200", "£800", "Nil"],
      answer: 0,
      wrong: { 1: "Only goods still held at registration qualify, not those already sold.", 2: "This is the VAT on the two-thirds already sold.", 3: "Goods bought within 4 years and still held do qualify." },
      why: "The reclaim is limited to the goods still held at registration: £1,200 x 1/3 = £400.",
      rev: []
    },
    {
      id: "f1b-10", o: "f1b", type: "mc", marks: 2, diff: 1,
      stem: "Rafe Sutter registered for VAT on 1 August 2025 and has VAT invoices for purchases made before then. How does he claim the pre-registration input VAT?",
      options: [
        "By a separate claim to HMRC within 4 years",
        "As input VAT on his first VAT return",
        "By deducting it from his income tax",
        "Spread over the VAT returns of his first year"
      ],
      answer: 1,
      wrong: { 0: "No separate claim is made; it goes on a VAT return.", 2: "The VAT is reclaimed through the VAT system, not income tax.", 3: "It is claimed in full on the first return, not spread." },
      why: "Pre-registration input VAT that meets the conditions is included as input VAT on the trader's first VAT return.",
      rev: []
    },
    {
      id: "f1b-11", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Selina Thrupp registered for VAT on 1 July 2025. Which of the following purchases does NOT give her reclaimable pre-registration input VAT?",
      options: [
        "Workshop repairs done in November 2024",
        "A van bought in August 2021 and still used",
        "Inventory bought in May 2025 and still held",
        "Advice from a surveyor in March 2025"
      ],
      answer: 0,
      wrong: { 1: "August 2021 is within 4 years of 1 July 2025 and the van is still held.", 2: "Inventory within 4 years and still held qualifies.", 3: "March 2025 is within the 6 months from 1 January 2025." },
      why: "Repairs are a service, and services qualify only if supplied in the 6 months before registration, from 1 January 2025; November 2024 is too early.",
      rev: []
    },
    {
      id: "f1b-12", o: "f1b", type: "num", marks: 2, diff: 2,
      stem: "Tobias Venn registered for VAT on 1 December 2025. Before then he bought the items below for his business; amounts exclude VAT. How much pre-registration input VAT can he reclaim? Give your answer to the nearest £.",
      table: { caption: "Tobias Venn: purchases before registration (VAT-exclusive)", head: ["Purchase", "Date", "£"], rows: [["Inventory, still held", "September 2025", "9,500"], ["Van, still used", "February 2025", "16,000"], ["Accountancy services", "April 2025", "1,500"], ["Website design", "August 2025", "2,500"]] },
      answer: { value: 5600, dp: 0, unit: "£" },
      steps: [
        "Inventory still held: £9,500 x 20% = £1,900.",
        "Van still used, within 4 years: £16,000 x 20% = £3,200.",
        "Accountancy: April 2025 is more than 6 months before 1 December 2025 (limit 1 June 2025): nil.",
        "Website design, August 2025: £2,500 x 20% = £500. Total £5,600."
      ],
      why: "Goods still held and bought in the last 4 years qualify, as do services supplied from 1 June 2025, the 6 months before registration.",
      rev: []
    },
    {
      id: "f1b-13", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Una Webb registered for VAT on 1 May 2026. Which condition applies to reclaiming VAT on goods she bought before registration?",
      options: [
        "Bought in the 6 months before registration",
        "Sold at a profit before registration",
        "Bought from a VAT-registered UK trader",
        "Still held, and bought in the last 4 years"
      ],
      answer: 3,
      wrong: { 0: "Six months is the rule for services; goods can go back four years.", 1: "Goods already sold do not qualify at all.", 2: "Where the goods came from is not a condition of the reclaim." },
      why: "Goods qualify if bought for the business in the 4 years before registration and still held at registration, with VAT invoices as evidence.",
      rev: []
    },
    // f1c: VAT groups
    {
      id: "f1c-01", o: "f1c", type: "mc", marks: 2, diff: 1,
      stem: "Which companies may register together as a VAT group?",
      options: [
        "Any companies that trade with each other",
        "UK established companies under common control",
        "Companies held at least 75% by the same parent, wherever established",
        "Only companies making standard-rated supplies"
      ],
      answer: 1,
      wrong: { 0: "Trading links are not enough; the companies must be under common control.", 2: "The test is control, not a 75% holding, and members must be UK established.", 3: "Members may make any kind of supply, including exempt supplies." },
      why: "Companies may form a VAT group if each is established or has a fixed establishment in the UK and they are under common control.",
      rev: []
    },
    {
      id: "f1c-02", o: "f1c", type: "mr", marks: 2, diff: 1,
      stem: "Ashby Ltd and its subsidiaries register as a VAT group, with Ashby as the representative member. Which TWO of the following follow?",
      options: [
        "Supplies between members of the group are disregarded for VAT",
        "Each member submits its own VAT return",
        "The group submits a single VAT return through Ashby",
        "Each member is liable only for the VAT on its own supplies",
        "Every company Ashby controls must be included"
      ],
      answer: [0, 2],
      wrong: { 1: "A VAT group files one return, through the representative member.", 3: "All members are jointly and severally liable for the group's VAT.", 4: "The group may choose which eligible companies to include." },
      why: "A VAT group is one taxable person: internal supplies are ignored and the representative member accounts for the group's VAT on one return.",
      rev: []
    },
    {
      id: "f1c-03", o: "f1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about VAT groups true or false?",
      rows: [
        "A company with no UK establishment can be a member.",
        "HMRC can recover the group's unpaid VAT from any member.",
        "Sales to customers outside the group are treated as made by the representative member.",
        "A member with exempt supplies may restrict the input VAT the whole group can reclaim."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Members must be established or have a fixed establishment in the UK. Liability is joint and several. Outside supplies are the representative member's. Partial exemption applies to the group as a whole.",
      rev: []
    },
    {
      id: "f1c-04", o: "f1c", type: "num", marks: 2, diff: 2,
      stem: "Haldon Ltd and its 100% subsidiary Moreton Ltd are a VAT group. In the quarter, Haldon sold goods to customers for £200,000 and Moreton sold components to Haldon for £50,000. Haldon bought supplies from outsiders for £30,000 and Moreton for £60,000. All figures exclude VAT and all are standard-rated. What VAT is payable by the group for the quarter? Give your answer to the nearest £.",
      answer: { value: 22000, dp: 0, unit: "£" },
      steps: [
        "Output VAT on sales outside the group = £200,000 x 20% = £40,000.",
        "The sale from Moreton to Haldon is disregarded.",
        "Input VAT = (£30,000 + £60,000) x 20% = £18,000.",
        "VAT payable = £40,000 - £18,000 = £22,000."
      ],
      why: "In a VAT group only supplies to and from outsiders count; supplies between members carry no VAT.",
      rev: []
    },
    {
      id: "f1c-05", o: "f1c", type: "mc", marks: 2, diff: 2,
      stem: "Corran Ltd and Dunmore Ltd are members of a VAT group, with Corran as the representative member. Dunmore owes most of the group's VAT for a quarter but has gone into liquidation. From whom can HMRC collect the group's unpaid VAT?",
      options: [
        "Dunmore only, as the VAT arose on its supplies",
        "Corran only, as the representative member",
        "Any member of the group",
        "No one, as Dunmore is in liquidation"
      ],
      answer: 2,
      wrong: { 0: "Liability is not limited to the member whose supplies created it.", 1: "The representative member files the return, but every member is liable.", 3: "The other members remain liable for the group's VAT." },
      why: "Members of a VAT group are jointly and severally liable for all the VAT due from the group.",
      rev: []
    },
    {
      id: "f1c-06", o: "f1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about a VAT group. (1) Not every eligible company under common control has to be included. (2) A member making exempt supplies may reduce the input VAT the whole group can reclaim. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: partial exemption is applied to the group as a whole.", 1: "Statement 1 is also correct: membership is chosen.", 3: "Both statements are correct." },
      why: "The group chooses its members, and because the group is one taxable person, exempt supplies by one member can restrict input VAT recovery across the group.",
      rev: []
    },
    {
      id: "f1c-07", o: "f1c", type: "mc", marks: 2, diff: 1,
      stem: "Eastry Ltd and Fawley Ltd are in the same VAT group. Eastry sells machinery to Fawley for £10,000, excluding VAT. What VAT is charged on the sale?",
      options: ["£2,000", "£1,667", "Nil", "£2,000, reclaimed by Fawley on the same return"],
      answer: 2,
      wrong: { 0: "Supplies between members of a VAT group are disregarded.", 1: "This takes 1/6 of a VAT-exclusive price, and no VAT is due anyway.", 3: "No VAT is charged at all on a supply within the group." },
      why: "A VAT group is treated as a single taxable person, so a supply between members is not a supply for VAT and no VAT is charged.",
      rev: []
    },
    {
      id: "f1c-08", o: "f1c", type: "mc", marks: 2, diff: 3,
      stem: "Garston Ltd's group includes Hurley Ltd, which makes only zero-rated supplies and is due a VAT repayment every month. The other companies all pay VAT each quarter. Why might the group leave Hurley out of the VAT group?",
      options: [
        "On its own, Hurley can file monthly returns and get repayments sooner",
        "Hurley could not legally join a VAT group",
        "Hurley's zero-rated supplies would become standard-rated in the group",
        "Hurley's input VAT would become irrecoverable in the group"
      ],
      answer: 0,
      wrong: { 1: "Hurley meets the conditions if it is UK established and under common control.", 2: "Joining a group does not change the liability of a supply.", 3: "Input VAT relating to zero-rated supplies stays recoverable in a group." },
      why: "Inside the group Hurley's repayments would simply be netted against the others' payments each quarter; on its own it can opt for monthly returns and get cash back sooner.",
      rev: []
    },
    {
      id: "f1c-09", o: "f1c", type: "mc", marks: 2, diff: 2,
      stem: "Isla Kerr owns 100% of Jessop Ltd and 100% of Kirkby Ltd, both UK companies. Neither company holds shares in the other. Can Jessop and Kirkby form a VAT group?",
      options: [
        "No, as neither company controls the other",
        "No, as an individual cannot be a member of a VAT group",
        "Yes, but only if Isla registers for VAT herself",
        "Yes, as one person controls both companies"
      ],
      answer: 3,
      wrong: { 0: "Common control can come from one person controlling all the companies.", 1: "Isla is not a member; she is the person who controls both companies.", 2: "Isla's own VAT position does not matter to the companies' grouping." },
      why: "Companies are under common control if one controls the others, or if one person (an individual or a company) controls all of them.",
      rev: []
    },
    {
      id: "f1c-10", o: "f1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an advantage of a VAT group registration?",
      options: [
        "No VAT has to be accounted for on supplies between members",
        "Only one VAT return is needed for the group",
        "Each member is protected from the others' VAT debts",
        "Cash flow improves as no VAT is paid on internal supplies"
      ],
      answer: 2,
      wrong: { 0: "Disregarding internal supplies is a main advantage.", 1: "A single return reduces administration.", 3: "No VAT moves between members, which helps cash flow." },
      why: "Members are jointly and severally liable for the group's VAT, which is a drawback, not a protection.",
      rev: []
    },
    {
      id: "f1c-11", o: "f1c", type: "mc", marks: 2, diff: 1,
      stem: "In a VAT group, which company accounts for the group's VAT and submits its returns? The ________ member. Which word correctly completes the sentence?",
      options: ["principal", "controlling", "representative", "administrative"],
      answer: 2,
      wrong: { 0: "Principal company is a chargeable gains group term.", 1: "Control decides who can join, not who files.", 3: "No member is called administrative; the filing company is the representative member." },
      why: "One company, the representative member, accounts for the VAT of the whole group and submits its single return.",
      rev: []
    },
    {
      id: "f1c-12", o: "f1c", type: "num", marks: 2, diff: 2,
      stem: "Lenham Ltd and Marden Ltd are in a VAT group. In the quarter, Lenham sold goods to customers for £150,000 and to Marden for £40,000; Marden sold services to customers for £70,000 and bought materials from outsiders for £35,000. Lenham bought materials from outsiders for £55,000. All figures exclude VAT and all are standard-rated. What VAT is payable by the group? Give your answer to the nearest £.",
      answer: { value: 26000, dp: 0, unit: "£" },
      steps: [
        "Output VAT on sales to customers = (£150,000 + £70,000) x 20% = £44,000.",
        "Lenham's £40,000 sale to Marden is disregarded.",
        "Input VAT on outside purchases = (£35,000 + £55,000) x 20% = £18,000.",
        "VAT payable = £44,000 - £18,000 = £26,000."
      ],
      why: "Only supplies crossing the group's boundary count; internal sales are ignored.",
      rev: []
    },
    {
      id: "f1c-13", o: "f1c", type: "mc", marks: 2, diff: 2,
      stem: "Nailsea Ltd owns 100% of Oakford Inc, which is resident overseas and has no establishment in the UK, and 100% of Portbury Ltd, a UK company. Which companies can form a VAT group?",
      options: [
        "Nailsea, Oakford and Portbury",
        "Nailsea and Oakford only",
        "Nailsea and Portbury only",
        "None, as the group includes an overseas company"
      ],
      answer: 2,
      wrong: { 0: "Oakford has no UK establishment, so it cannot join.", 1: "Oakford cannot join; Portbury can.", 3: "An overseas subsidiary in the corporate group does not stop the UK companies grouping." },
      why: "Each member of a VAT group must be established or have a fixed establishment in the UK and be under common control, so Nailsea and Portbury may group.",
      rev: []
    }
  ],
  mtq: [
    {
      id: "mtq-f1-01", area: "f", o: ["f1a", "f1b"],
      scenario: "Corin Vale began trading on 1 January 2025, selling garden furniture to VAT-registered businesses. All his sales are standard-rated, and his monthly sales, excluding VAT, are shown below. Before registering he bought: inventory in September 2025 (VAT £1,900), still held at registration; a van in February 2025 (VAT £3,200), still used; accountancy services in April 2025 (VAT £300); and website design in August 2025 (VAT £500). He holds VAT invoices for all of them.",
      table: { caption: "Corin Vale: monthly standard-rated sales (£)", head: ["Months", "Each month"], rows: [["January to March 2025", "6,000"], ["April to June 2025", "9,000"], ["July to September 2025", "12,000"], ["October 2025", "14,000"]] },
      items: [
        {
          id: "mtq-f1-01-1", type: "mc", marks: 2, diff: 2,
          stem: "From what date must Corin be registered for VAT?",
          options: ["1 November 2025", "30 November 2025", "1 October 2025", "1 December 2025"],
          answer: 3,
          wrong: { 0: "This is the day after the month the limit is passed; registration starts at the end of the following month.", 1: "This is the last day for notifying HMRC.", 2: "At the end of September supplies were £81,000, below the limit." },
          why: "Running totals: end of September £81,000; end of October £95,000, over £90,000. Corin notifies by 30 November and is registered from 1 December 2025.",
          rev: []
        },
        {
          id: "mtq-f1-01-2", type: "num", marks: 2, diff: 2,
          stem: "How much pre-registration input VAT can Corin reclaim? Give your answer to the nearest £.",
          answer: { value: 5600, dp: 0, unit: "£" },
          steps: [
            "Goods within 4 years and still held: inventory £1,900 + van £3,200 = £5,100.",
            "Services within 6 months before 1 December 2025 (from 1 June 2025): website design £500.",
            "Accountancy in April 2025 is too early: nil. Total £5,600."
          ],
          why: "Goods still held and bought in the 4 years before registration qualify, and services supplied in the 6 months before it.",
          rev: []
        },
        {
          id: "mtq-f1-01-3", type: "mr", marks: 2, diff: 2,
          stem: "Corin is considering whether he should have registered voluntarily from 1 January 2025. Which TWO statements are correct?",
          options: [
            "He could then have reclaimed the VAT on the accountancy services",
            "His customers would have borne the VAT he charged as a real cost",
            "He would have paid no output VAT until his sales passed £90,000",
            "Voluntary registration is open only to traders with sales above £88,000",
            "He would have had to file VAT returns from that date"
          ],
          answer: [0, 4],
          wrong: { 1: "His customers are VAT-registered, so they reclaim the VAT he charges; it costs them nothing.", 2: "A registered trader charges output VAT on all taxable sales from registration.", 3: "Any trader making taxable supplies may register voluntarily." },
          why: "Registered from January, the April accountancy fees would be ordinary input VAT. Registration brings returns at once.",
          rev: []
        },
        {
          id: "mtq-f1-01-4", type: "mc", marks: 2, diff: 1,
          stem: "By what date must Corin notify HMRC of his liability to register?",
          options: ["31 October 2025", "30 November 2025", "1 December 2025", "31 December 2025"],
          answer: 1,
          wrong: { 0: "This is the end of the month in which the limit was passed; he has 30 days after it.", 2: "This is when registration takes effect.", 3: "This allows two months." },
          why: "Under the historic test HMRC must be told within 30 days of the end of the month in which taxable supplies passed £90,000.",
          rev: []
        },
        {
          id: "mtq-f1-01-5", type: "match", marks: 2, diff: 2,
          stem: "Some years later Corin plans to scale down. Are the following statements true or false?",
          rows: [
            "He may deregister if he expects taxable supplies of £85,000 in the next 12 months.",
            "On deregistering, he must pay output VAT on inventory and assets held, however small the VAT.",
            "If he sells the business as a going concern, no output VAT is charged on the assets transferred.",
            "If he stops making taxable supplies altogether, he must notify HMRC within 30 days."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 0],
          why: "Voluntary deregistration is open at £88,000 or less. VAT on assets held is not charged if it is £1,000 or less. A going concern transfer is outside the scope of VAT. Ceasing taxable supplies must be notified within 30 days.",
          rev: []
        }
      ],
      rev: []
    }
  ],
  cr: []
};
