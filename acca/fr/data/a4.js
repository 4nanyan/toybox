// ACCA FR part A4: Groups and consolidation, the principles (IFRS 10, IFRS 3, IAS 28). Original content (see acca/tools/FORMAT.md).
(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).a4 = {
  lessons: {
    a4a: {
      cap: "One economic unit",
      tldr: "A group is several companies run as one business; consolidated statements show it as a single economic entity.",
      icon: "building",
      points: [
        { h: "Separate legal entities", t: "Each company in a group is its own legal person with its own records, tax and statements. The **group** itself is not a legal entity and keeps no ledger." },
        { h: "One economic entity", t: "Because the parent **controls** its subsidiaries, they act as one business. Consolidated statements report that **economic substance**, not the legal form of separate companies." },
        { h: "What the parent shows", t: "In its own statements the parent shows only an **investment at cost** and the **dividends** it receives. The subsidiaries' assets, debts, revenue and costs stay out of sight." },
        { h: "What consolidation shows", t: "The parent's and subsidiaries' assets, liabilities, income and expenses are added **in full**, line by line, as if one company owned them all." },
        { h: "Outside owners", t: "Where the parent owns less than 100%, the share of a subsidiary's net assets and profit owned by others is the **non-controlling interest (NCI)**, shown within equity." },
        { h: "The objective", t: "To give the parent's investors and lenders useful information about the **resources the group controls**, its performance and its cash flows, so they can judge the whole business they have a stake in." },
        { h: "Not every investment is added", t: "Only subsidiaries are consolidated. An **associate** (significant influence) is shown by the equity method; a small holding is a simple investment." }
      ],
      visual: {
        kind: "compare", title: "Parent's own statements or the group's?",
        cols: ["Parent's own statements", "Consolidated statements"],
        rows: [
          { h: "Subsidiary's assets and debts", cells: ["Not shown", "Added in full, line by line"] },
          { h: "Investment in the subsidiary", cells: ["An asset at cost", "Replaced by its net assets and goodwill"] },
          { h: "Subsidiary's profit", cells: ["Only dividends received", "All of it, NCI's share shown"] },
          { h: "Trading within the group", cells: ["Shown as sales and purchases", "Removed"] }
        ]
      },
      terms: [
        { t: "Group", d: "A parent and all the subsidiaries it controls." },
        { t: "Single economic entity", d: "The idea that a parent and its subsidiaries are reported as one business, whatever their legal form." },
        { t: "Consolidated financial statements", d: "The financial statements of a group, presented as those of a single economic entity." },
        { t: "Non-controlling interest", d: "The equity in a subsidiary not owned, directly or indirectly, by the parent." }
      ],
      example: {
        scenario: "Halvorn Co owns 80% of Boskon Co. Boskon has non-current assets of $900,000 and a bank loan of $400,000, and made a profit of $150,000, paying a dividend of $50,000. What does each set of statements show?",
        steps: [
          "Halvorn's own statement of financial position shows only its investment in Boskon, at cost.",
          "Halvorn's own statement of profit or loss shows dividend income of 80% x $50,000 = $40,000.",
          "The consolidated statements add all $900,000 of Boskon's non-current assets and its whole $400,000 loan.",
          "They include all $150,000 of Boskon's profit; 20% x $150,000 = $30,000 is shown as the NCI's share.",
          "The dividend moves cash within the group, so it does not appear as group income."
        ],
        answer: "Only the consolidated statements show the assets, debt and profit of the business Halvorn's investors really own a stake in."
      },
      traps: [
        { wrong: "The group is a legal entity that keeps its own books.", right: "Only the companies are legal entities; the group statements are built from theirs." },
        { wrong: "Consolidated statements replace the parent's own statements.", right: "Each company still prepares its own; the group statements are extra." },
        { wrong: "Only the parent's share of a subsidiary's assets is added.", right: "All of them are added, because the parent controls all of them; the NCI shows the outside share." }
      ],
      check: { q: "What do consolidated financial statements report?", options: ["The legal position of each company", "The parent and its subsidiaries as one economic entity", "Only the parent's share of each subsidiary"], answer: 1, why: "Consolidation reports the economic substance: a group run as one business." }
    },
    a4b: {
      cap: "Control",
      tldr: "Control needs power over the investee, exposure to its variable returns, and the ability to use that power to affect them.",
      icon: "target",
      points: [
        { h: "Three elements", t: "Under IFRS 10 an investor **controls** an investee when it has **power** over it, **exposure or rights to variable returns** from it, and the **ability to use its power to affect those returns**. All three are needed." },
        { h: "Power", t: "Power is the current ability to direct the **relevant activities**: those that most affect the investee's returns, such as selling, buying, financing and appointing management." },
        { h: "Votes usually decide", t: "Holding **more than half of the voting rights** normally gives power. Non-voting shares, such as most preference shares, count for nothing." },
        { h: "Power with fewer votes", t: "Power can come from the **right to appoint or remove most of the board**, an agreement with other shareholders over their votes, or a contract to direct the activities." },
        { h: "Potential votes", t: "Options or convertibles that the investor could exercise **now**, on terms that make exercise realistic, are taken into account when judging power." },
        { h: "Variable returns", t: "Returns that change with performance: dividends, changes in the value of the investment, fees, and savings from combining operations." },
        { h: "Equal holdings", t: "Two investors with **50% each** and no other rights: neither can direct the investee alone, so neither controls it." },
        { h: "NCI percentage", t: "Work in numbers of voting shares: share capital ÷ nominal value per share gives the shares in issue." }
      ],
      visual: {
        kind: "flow", title: "Testing for control",
        steps: [
          { h: "Power", t: "Can it direct the relevant activities now?" },
          { h: "Variable returns", t: "Do its returns rise and fall with the investee's results?" },
          { h: "Link", t: "Can it use its power to affect those returns?" },
          { h: "Subsidiary", t: "All three present: consolidate" }
        ]
      },
      terms: [
        { t: "Control", d: "Power over an investee, exposure to its variable returns, and the ability to use that power to affect those returns." },
        { t: "Power", d: "Existing rights that give the current ability to direct the activities that most affect an investee's returns." },
        { t: "Relevant activities", d: "The activities of an investee that significantly affect its returns." },
        { t: "Potential voting rights", d: "Rights to obtain votes, such as share options or convertible instruments." }
      ],
      example: {
        scenario: "Karvel Co holds 42% of the votes of Lermano Co. No other shareholder holds more than 5%, and Karvel has the right under Lermano's articles to appoint five of its eight directors. Lermano's results flow to Karvel as dividends.",
        steps: [
          "Votes: 42% alone is less than half, so look for other rights.",
          "Board: appointing five of eight directors lets Karvel direct Lermano's relevant activities, so Karvel has power.",
          "Returns: Karvel's dividends and the value of its shares rise and fall with Lermano's results.",
          "Link: by directing Lermano through the board, Karvel can affect those returns."
        ],
        answer: "Karvel controls Lermano, which is a subsidiary with a 58% non-controlling interest."
      },
      traps: [
        { wrong: "Control means owning more than half of the share capital.", right: "Control is about power over the investee; it can come from votes, board rights or contracts." },
        { wrong: "Preference shares count towards the holding.", right: "Only voting rights give power; non-voting shares are ignored." },
        { wrong: "With 50% each, both investors consolidate.", right: "Neither can direct the investee alone, so neither has control." }
      ],
      check: { q: "Which is NOT one of the three elements of control in IFRS 10?", options: ["Power over the investee", "Owning more than half the share capital", "Exposure to variable returns"], answer: 1, why: "Control rests on power, variable returns and the link between them; share capital alone does not decide it." }
    },
    a4c: {
      cap: "Who must consolidate",
      tldr: "Every parent consolidates unless it meets all the exemption conditions; no subsidiary may be left out to flatter the figures.",
      icon: "law",
      points: [
        { h: "The rule", t: "IFRS 10 requires every **parent** to present consolidated financial statements that include **all** its subsidiaries." },
        { h: "The exemption", t: "A parent need not consolidate if it is itself a **subsidiary** and **all** the conditions are met: owners agree, no public market, no filing to list, and a parent publishes IFRS group statements." },
        { h: "Owners agree", t: "It is **wholly owned**, or partly owned and its other owners, including those without votes, have been **told and do not object**." },
        { h: "No public market", t: "Its shares and debt are **not traded in a public market**, and it is not filing statements with a regulator to issue them there." },
        { h: "A parent reports", t: "Its ultimate or an intermediate parent publishes consolidated statements that comply with **IFRS** and are available for public use." },
        { h: "Why directors may not want to", t: "Leaving out a loss-making or heavily borrowed subsidiary would hide its debts and losses: **off balance sheet** finance. IFRS 10 does not allow it." },
        { h: "No exclusions", t: "Different activities, a plan to sell, or restrictions on sending cash home do **not** remove a subsidiary. Only **loss of control** ends consolidation." }
      ],
      visual: {
        kind: "flow", title: "May the parent skip group statements?",
        steps: [
          { h: "Is it a subsidiary itself?", t: "No: it must consolidate" },
          { h: "Other owners content?", t: "Wholly owned, or told and not objecting" },
          { h: "Off public markets?", t: "No traded shares or debt, none being listed" },
          { h: "Higher parent reports?", t: "Public IFRS group statements: exempt" }
        ]
      },
      terms: [
        { t: "Parent", d: "An entity that controls one or more entities." },
        { t: "Intermediate parent", d: "A company that is a subsidiary of one company and the parent of another." },
        { t: "Off balance sheet finance", d: "Arranging borrowing or assets so that they do not appear in an entity's statement of financial position." },
        { t: "Separate financial statements", d: "A parent's own statements, in which its investments in subsidiaries are shown as investments, not consolidated." }
      ],
      example: {
        scenario: "Mertar Co owns 90% of Narvov Co, which owns 100% of Oldux Co. Narvov has no listed shares or debt. Mertar publishes IFRS consolidated statements. Narvov's other shareholders were told Narvov will not consolidate and none objected.",
        steps: [
          "Narvov is a parent (of Oldux), so it must consolidate unless exempt.",
          "It is a partly owned subsidiary whose other owners were told and did not object.",
          "Its shares and debt are not traded publicly and it is not filing to list them.",
          "Mertar, its parent, publishes IFRS consolidated statements for public use."
        ],
        answer: "Narvov meets every condition and may choose not to prepare consolidated statements; Mertar must still consolidate Narvov and Oldux."
      },
      traps: [
        { wrong: "A subsidiary in a very different trade may be left out.", right: "Every subsidiary is consolidated, whatever its activities." },
        { wrong: "Meeting most of the exemption conditions is enough.", right: "Every condition must be met." },
        { wrong: "A subsidiary held for sale is excluded.", right: "It stays consolidated until control is lost, shown under IFRS 5." }
      ],
      check: { q: "Can a parent leave a loss-making subsidiary out of its consolidated statements?", options: ["Yes, if the losses are material", "No, all subsidiaries are consolidated", "Yes, if the directors disclose it"], answer: 1, why: "IFRS 10 has no exclusion for poor results; only loss of control ends consolidation." }
    },
    a4d: {
      cap: "Same date, same rules",
      tldr: "Figures can only be added if they cover the same period and are measured the same way, so group companies align year ends and policies.",
      icon: "layers",
      points: [
        { h: "Why it matters", t: "Consolidation adds figures together line by line. Adding amounts for **different periods** or measured on **different bases** gives totals that mean nothing." },
        { h: "Same reporting date", t: "The parent's and subsidiaries' statements used should have the **same reporting date**. A subsidiary with another year end prepares **extra statements** to the parent's date." },
        { h: "When that is impracticable", t: "The latest statements may be used, **adjusted for significant transactions** since then, if the gap is **no more than three months**." },
        { h: "Consistent gaps", t: "Where a different date is used, the length of the periods and the gap between dates stay the **same each year**." },
        { h: "Uniform accounting policies", t: "Group statements apply **one set of policies** to like transactions. A subsidiary using a different policy is **adjusted on consolidation**; its own statements are untouched." },
        { h: "Typical adjustments", t: "Bring a subsidiary's property to the group's cost or revaluation model, its investment property to the group's model, or its inventory to the group's cost formula." }
      ],
      visual: {
        kind: "compare", title: "A subsidiary that does not match",
        cols: ["Problem", "What the group does"],
        rows: [
          { h: "Different year end", cells: ["Periods do not line up", "Extra statements to the parent's date"] },
          { h: "Extra statements impracticable", cells: ["No figures at the date", "Latest figures, adjusted, gap of three months or less"] },
          { h: "Different policy", cells: ["Unlike amounts added", "Adjust to group policy on consolidation"] }
        ]
      },
      terms: [
        { t: "Reporting date", d: "The date at the end of the period covered by financial statements." },
        { t: "Coterminous year ends", d: "Year ends that fall on the same date." },
        { t: "Uniform accounting policies", d: "The same accounting policies applied to like transactions across all group companies." }
      ],
      example: {
        scenario: "Pontano Co measures investment property under the fair value model. Its subsidiary Rospano Co uses the cost model: its investment property is carried at $1,800,000 and has a fair value of $2,350,000. Pontano's own investment property is $4,000,000.",
        steps: [
          "Group policy is the fair value model, so Rospano's property is restated on consolidation.",
          "Adjustment = $2,350,000 − $1,800,000 = $550,000 increase.",
          "Consolidated investment property = $4,000,000 + $2,350,000 = $6,350,000.",
          "Rospano's own statements still show $1,800,000 under the cost model."
        ],
        answer: "The group shows $6,350,000, all at fair value, so the total is measured on one basis."
      },
      traps: [
        { wrong: "A subsidiary must change its own accounting policies.", right: "The adjustment is made on consolidation; its own statements may keep its policy." },
        { wrong: "Any year end can be used if disclosed.", right: "The gap may be at most three months, and only when extra statements are impracticable." },
        { wrong: "A gap of up to three months needs no adjustment.", right: "Significant transactions in the gap are adjusted for." }
      ],
      check: { q: "A subsidiary values inventory differently from the group. What happens?", options: ["The figures are added as they are", "Its inventory is adjusted to the group policy on consolidation", "It is left out of the group"], answer: 1, why: "Group statements use uniform policies, so the subsidiary's figures are adjusted when consolidated." }
    },
    a4e: {
      cap: "Inside the group",
      tldr: "A group cannot sell to, lend to or owe itself, so trading, balances and unrealised profit between group companies are removed in full.",
      icon: "arrows",
      points: [
        { h: "The reason", t: "As one economic entity, the group cannot earn revenue from itself or owe itself money. Leaving intra-group items in would **overstate** revenue, costs, assets and liabilities." },
        { h: "Balances", t: "A receivable in one company and the matching payable in another, or an intra-group loan and its asset, are **cancelled** against each other." },
        { h: "Items in transit", t: "If cash or goods sent before the year end have not arrived, first record them as **cash or inventory in transit**, so the two balances agree, then cancel." },
        { h: "Transactions", t: "Intra-group sales and purchases, interest, management charges and dividends are removed from both sides of the group's statement of profit or loss." },
        { h: "Unrealised profit", t: "Profit on goods or assets sold within the group and still held is **not yet earned** by the group. It is removed until the item leaves the group." },
        { h: "In full", t: "Eliminations are made **in full**, whatever the NCI percentage: all of the subsidiary's figures were added, so all of the intra-group part comes out." },
        { h: "Not with associates", t: "An associate is outside the group: balances with it stay, and only the investor's share of unrealised profit is removed." }
      ],
      visual: {
        kind: "compare", title: "What comes out on consolidation",
        cols: ["Removed from", "If left in"],
        rows: [
          { h: "Intra-group sale", cells: ["Revenue and cost of sales", "Both overstated"] },
          { h: "Intra-group balance", cells: ["Receivables and payables", "Assets and liabilities overstated"] },
          { h: "Unrealised profit", cells: ["Inventory and profit", "Profit not yet earned"] },
          { h: "Intra-group interest", cells: ["Finance income and costs", "Both overstated"] }
        ]
      },
      terms: [
        { t: "Intra-group transaction", d: "A sale, loan, charge or dividend between companies in the same group." },
        { t: "Unrealised profit", d: "Profit on a sale within the group on goods or assets still held by the group." },
        { t: "Cash in transit", d: "Cash sent by one group company before the year end and received by another after it." }
      ],
      example: {
        scenario: "Quelmar Co sold goods to its subsidiary Serden Co for $60,000 at a mark-up of 25% on cost. Serden holds $20,000 of them at the year end and owes Quelmar $15,000. Revenue: Quelmar $900,000, Serden $400,000.",
        steps: [
          "Revenue = $900,000 + $400,000 − $60,000 = $1,240,000.",
          "Unrealised profit = $20,000 x 25/125 = $4,000, removed from inventory and profit.",
          "Receivables and payables each fall by the $15,000 Serden owes Quelmar.",
          "The same amounts come out whatever share of Serden Quelmar owns."
        ],
        answer: "Group revenue $1,240,000, inventory $4,000 lower, and the $15,000 balance cancelled."
      },
      traps: [
        { wrong: "Only the parent's share of an intra-group sale is removed.", right: "The whole sale is removed, as all of the subsidiary's figures were added." },
        { wrong: "A mark-up on cost is the same as a margin on sales.", right: "25% on cost is 25/125 = 20% of the selling price." },
        { wrong: "Goods in transit are simply ignored.", right: "They are added to inventory first so the balances agree, then the balances cancel." }
      ],
      check: { q: "Why is revenue from sales to a subsidiary removed on consolidation?", options: ["The subsidiary has not paid for it", "A group cannot earn revenue from itself", "Tax rules require it"], answer: 1, why: "As one economic entity, only sales to outsiders are group revenue." }
    },
    a4f: {
      cap: "Fair values",
      tldr: "The group records what it gave and what it got at fair value on the acquisition date, so goodwill is measured as a true residual.",
      icon: "scale",
      points: [
        { h: "Why fair value", t: "On acquisition the group in effect **buys** the subsidiary's assets and liabilities. Their cost to the group is their **fair value at that date**, not the subsidiary's old carrying amounts." },
        { h: "Goodwill as a residual", t: "Goodwill is what is paid beyond the identifiable net assets. If those are not at fair value, the difference wrongly lands in **goodwill**." },
        { h: "Consideration at fair value", t: "Cash at the amount paid; **shares** at their market price on the acquisition date; **deferred** cash at its present value; **contingent** consideration at its fair value then, even if payment is not probable." },
        { h: "Costs of buying", t: "Legal, due diligence and adviser fees are **expensed** when incurred, never added to the consideration. Costs of issuing shares or debt follow those instruments." },
        { h: "Net assets at fair value", t: "Include **identifiable intangibles** the subsidiary never recorded, such as a brand or customer list, and **contingent liabilities** that are present obligations with a reliable fair value." },
        { h: "What is left out", t: "Costs of a reorganisation the acquirer plans and **future operating losses** are not liabilities at acquisition, so they are not deducted." },
        { h: "Later years", t: "Fair value uplifts are depreciated or released in the group's statements, so group profit reflects the assets at their cost to the group." }
      ],
      visual: {
        kind: "compare", title: "Measuring at the acquisition date",
        cols: ["Measured at", "Goes to"],
        rows: [
          { h: "Cash paid now", cells: ["Amount paid", "Consideration"] },
          { h: "Shares issued", cells: ["Market price at acquisition", "Consideration"] },
          { h: "Deferred cash", cells: ["Present value at acquisition", "Consideration"] },
          { h: "Contingent consideration", cells: ["Fair value at acquisition", "Consideration"] },
          { h: "Adviser fees", cells: ["Amount charged", "Profit or loss as an expense"] },
          { h: "Identifiable net assets", cells: ["Fair value, unrecorded intangibles included", "Deducted in the goodwill working"] }
        ]
      },
      terms: [
        { t: "Fair value", d: "The price that would be received to sell an asset, or paid to transfer a liability, in an orderly transaction between market participants at the measurement date." },
        { t: "Acquisition date", d: "The date on which the acquirer obtains control of the subsidiary." },
        { t: "Deferred consideration", d: "Consideration to be paid at a set later date, measured at its present value." },
        { t: "Contingent consideration", d: "Further consideration payable only if specified future events happen, measured at fair value at acquisition." },
        { t: "Identifiable asset", d: "An asset that can be separated from the business or arises from contractual or legal rights." }
      ],
      example: {
        scenario: "Rasteth Co bought 800,000 of Sostar Co's 1,000,000 shares. For every two shares bought it issued one of its own shares, worth $5.00 each, and it will pay $1.21 per share bought in two years' time. Its cost of capital is 10%. Legal fees were $90,000.",
        steps: [
          "Shares issued = 800,000 ÷ 2 = 400,000; at $5.00 = $2,000,000.",
          "Deferred cash = 800,000 x $1.21 = $968,000, due in two years.",
          "Present value = $968,000 ÷ 1.10² = $968,000 ÷ 1.21 = $800,000.",
          "Legal fees of $90,000 are an expense, not consideration.",
          "Consideration = $2,000,000 + $800,000 = $2,800,000."
        ],
        answer: "Consideration of $2,800,000; the $90,000 fees go to profit or loss."
      },
      traps: [
        { wrong: "Shares issued are recorded at their nominal value.", right: "They are measured at market price on the acquisition date." },
        { wrong: "Deferred cash is included at the amount to be paid.", right: "It is discounted to present value." },
        { wrong: "Professional fees are part of the cost of the investment.", right: "IFRS 3 requires them to be expensed." },
        { wrong: "Only assets the subsidiary has recorded are included.", right: "Identifiable intangibles and contingent liabilities it never recorded are included at fair value." }
      ],
      check: { q: "At what amount are shares issued as consideration measured?", options: ["Nominal value", "Market price at the acquisition date", "Market price at the reporting date"], answer: 1, why: "Consideration is measured at fair value at the acquisition date, so shares are taken at their market price then." }
    },
    a4g: {
      cap: "Associates",
      tldr: "Significant influence makes an associate, shown at cost plus the investor's share of its profits since acquisition.",
      icon: "handshake",
      points: [
        { h: "Significant influence", t: "The power to **take part in** an investee's financial and operating policy decisions, without control or joint control. That investee is an **associate** (IAS 28)." },
        { h: "The 20% presumption", t: "Holding **20% or more** of the votes is presumed to give significant influence, and under 20% not, unless clearly shown otherwise." },
        { h: "Signs of influence", t: "A seat on the **board**, taking part in policy-making, **material transactions** between the two, an **exchange of managers**, or supplying essential technical information." },
        { h: "Why not consolidate", t: "The investor does not control the associate's assets, so adding them line by line would overstate what it controls. Showing just the dividends would ignore its share of profits." },
        { h: "Equity method: position", t: "Investment = **cost** + investor's share of **post-acquisition** retained profits − **impairment**. Dividends received reduce it, as they are paid out of those profits." },
        { h: "Equity method: profit", t: "The group shows one line: **share of profit of associate**, its share of the associate's **profit after tax**. Dividends from the associate are not also counted as income." },
        { h: "Trading with an associate", t: "Remove only the **investor's share** of unrealised profit. Sales, purchases and balances with the associate are **not** cancelled." }
      ],
      visual: {
        kind: "flow", title: "Building the investment in associate",
        steps: [
          { h: "Cost", t: "What was paid for the holding" },
          { h: "+ Share of post-acquisition profit", t: "Holding % x profit since acquisition" },
          { h: "− Impairment", t: "Any loss in value to date" },
          { h: "− Share of unrealised profit", t: "Where the investor sold to the associate" },
          { h: "= Carrying amount", t: "One line in non-current assets" }
        ]
      },
      terms: [
        { t: "Associate", d: "An entity over which the investor has significant influence." },
        { t: "Significant influence", d: "The power to take part in the financial and operating policy decisions of an investee without controlling them." },
        { t: "Equity method", d: "Showing an investment at cost adjusted for the investor's share of the investee's net assets since acquisition." },
        { t: "Share of profit of associate", d: "The investor's percentage of the associate's profit after tax for the period it was held." }
      ],
      example: {
        scenario: "Talbira Co bought 30% of Undari Co for $800,000 on 1 April 20X6. Undari's profit after tax for the year to 31 December 20X6 was $400,000, earned evenly, and on 30 November it paid a dividend of $100,000. At the year end the investment is impaired by $20,000.",
        steps: [
          "Profit since acquisition = $400,000 x 9/12 = $300,000 (1 April to 31 December).",
          "Share of profit = 30% x $300,000 = $90,000; after this year's impairment of $20,000, profit or loss shows $70,000.",
          "Dividend received = 30% x $100,000 = $30,000: not income, it reduces the investment.",
          "Investment = $800,000 + $90,000 − $30,000 − $20,000 = $840,000."
        ],
        answer: "Share of profit of associate $70,000 (after the impairment); investment in associate $840,000 in non-current assets."
      },
      traps: [
        { wrong: "An associate's assets are added line by line.", right: "Only a single investment line and a single profit line appear." },
        { wrong: "Dividends from the associate are group income.", right: "The share of its profit already includes them; they reduce the investment." },
        { wrong: "All unrealised profit on sales to an associate is removed.", right: "Only the investor's share is removed." },
        { wrong: "20% is a fixed line.", right: "It is a presumption: influence decides, not the percentage." },
        { wrong: "Take a full year's share of profit.", right: "Bought part-way through the year: share only the profit earned since acquisition." }
      ],
      check: { q: "Iltan Co holds 25% of Jiltor Co's votes and has a seat on its board. What is Jiltor?", options: ["A subsidiary", "An associate", "A simple investment"], answer: 1, why: "25% with a board seat gives significant influence but not control, so Jiltor is an associate." }
    }
  },
  questions: [
    {
      id: "a4a-01", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "What is the main objective of consolidated financial statements?",
      options: ["To show the legal rights of each company in the group", "To present a parent and its subsidiaries as a single economic entity", "To replace the separate statements of each subsidiary", "To show only the parent's own share of each subsidiary's assets and debts"],
      answer: 1,
      wrong: { 0: "Each company's own statements show its legal position; the group statements look through legal form.", 2: "Each subsidiary still prepares its own statements; group statements are extra.", 3: "All of a controlled subsidiary's assets are included, with the outside share shown as the non-controlling interest." },
      why: "Consolidation reports the economic substance of a group: companies under common control run as one business, so their statements are combined as if they were one entity.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-02", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Consolidated financial statements report the ________ of a group rather than its legal form. Which words correctly complete this sentence?",
      options: ["tax position", "share ownership", "economic substance", "legal structure"],
      answer: 2,
      wrong: { 0: "Tax is charged on each company separately; the group statements are not a tax computation.", 1: "Share ownership is how control usually arises, but the statements report the business it creates.", 3: "The legal structure is the separate companies, which is exactly what consolidation looks past." },
      why: "Separate companies under one parent's control act as one business, so group statements follow the economic substance over the legal form.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-03", o: "a4a", type: "match", marks: 2, diff: 1,
      stem: "Are these statements about groups true or false?",
      rows: ["A group is a separate legal entity with its own ledger", "Each subsidiary continues to prepare its own financial statements", "Consolidated statements include all of a subsidiary's liabilities, not just the parent's share", "The parent's own statement of financial position shows its subsidiaries' assets line by line"],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Only the companies are legal entities; the group statements are built from their records. All of a controlled subsidiary's assets and liabilities are added. The parent's own statements show just an investment at cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-04", o: "a4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following explain why a parent's own financial statements give its investors too little information about the business they own a stake in?",
      options: ["They show the subsidiaries only as investments at cost", "They include the subsidiaries' profits only as dividends received", "They add the subsidiaries' revenue to the parent's revenue", "They show the non-controlling interest within liabilities", "They cancel balances owed between the parent and its subsidiaries"],
      answer: [0, 1],
      wrong: { 2: "Adding revenue line by line is what consolidation does, not the parent's own statements.", 3: "The non-controlling interest appears only in the group statements, and there it is equity.", 4: "Cancelling intra-group balances is a consolidation step; the parent's own statements keep them." },
      why: "The parent's own statements hide the subsidiaries' assets, debts and full profits behind one investment line and the dividends paid up. Consolidated statements reveal the resources the parent controls.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-05", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Wildor Co owns 80% of Yindan Co. For the year Yindan made a profit after tax of $200,000 and paid a dividend of $50,000. What income from Yindan appears in Wildor's own statement of profit or loss?",
      options: ["$160,000", "$50,000", "$200,000", "$40,000"],
      answer: 3,
      wrong: { 0: "This is 80% of Yindan's profit, the parent's share that consolidation brings in, not income in Wildor's own statements.", 1: "This is Yindan's whole dividend; 20% of it went to the other shareholders.", 2: "This is all of Yindan's profit, which only the consolidated statements include." },
      why: "In its own statements a parent shows only the dividends it receives: 80% x $50,000 = $40,000. Its share of Yindan's profits appears only on consolidation.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-06", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Zentett Co owns 75% of the ordinary shares of Arvelle Co. Arvelle's property, plant and equipment is carried at $400,000, which is also its fair value. At what amount is Arvelle's property, plant and equipment included in Zentett's consolidated statement of financial position?",
      options: ["$400,000", "$300,000", "$100,000", "Nil, as it is included in the investment"],
      answer: 0,
      wrong: { 1: "This adds only Zentett's 75% share; a controlled subsidiary's assets are added in full.", 2: "This is the share owned by others, which is shown as the non-controlling interest, not as the asset figure.", 3: "On consolidation the investment is replaced by the subsidiary's assets and liabilities." },
      why: "Zentett controls all of Arvelle's assets, so they are added in full. The 25% owned by others appears as the non-controlling interest within equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-07", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1. Consolidated financial statements are prepared in addition to the parent's own financial statements. 2. Once consolidated, a subsidiary no longer needs to prepare its own financial statements. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: each subsidiary is a legal entity and still reports for itself.", 2: "Statement 2 is wrong: consolidation does not replace a subsidiary's own statements.", 3: "Statement 1 is correct: the parent prepares both its own and the group's statements." },
      why: "The group is not a legal entity, so every company, parent and subsidiaries alike, keeps its own records and statements; the consolidated statements are an extra set built from them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-08", o: "a4a", type: "match", marks: 2, diff: 2,
      stem: "Where does each item appear?",
      rows: ["Goodwill on acquiring a subsidiary", "Investment in a subsidiary at cost", "Non-controlling interest", "The parent's own inventory"],
      cols: ["Consolidated statements only", "Parent's own statements only", "Both"],
      answer: [0, 1, 0, 2],
      why: "Goodwill and the non-controlling interest arise only on consolidation. The investment at cost is replaced by the subsidiary's net assets on consolidation. The parent's own assets appear in both sets.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-09", o: "a4a", type: "num", marks: 2, diff: 1,
      stem: "Bertira Co owns 70% of Cavrel Co. Cavrel's profit for the year was $120,000. In the consolidated statement of profit or loss, how much of Cavrel's profit is attributable to the non-controlling interest? Give your answer to the nearest $.",
      answer: { value: 36000, dp: 0, unit: "$" },
      steps: [
        "The non-controlling interest owns 100% − 70% = 30% of Cavrel.",
        "Its share of profit = 30% x $120,000 = $36,000."
      ],
      why: "All of the subsidiary's profit is included in group profit, which is then split between the owners of the parent and the non-controlling interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-10", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Where is the non-controlling interest shown in a consolidated statement of financial position?",
      options: ["Within equity, apart from the equity of the parent's owners", "As a non-current liability owed to the outside shareholders", "As a deduction from the subsidiary's assets", "As a current liability if a dividend is due"],
      answer: 0,
      wrong: { 1: "The group owes the outside shareholders nothing; they own part of its net assets, which makes them equity.", 2: "Assets are added in full; the outside share is shown in equity, not netted off.", 3: "A dividend declared would be a liability, but the interest itself remains equity." },
      why: "Under the single entity view the outside owners are owners of part of the group, so their share is equity, presented apart from the parent's owners' equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-11", o: "a4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following follow from treating a group as a single economic entity?",
      options: ["Sales between group companies are removed from group revenue", "A loan from the parent to a subsidiary is removed from group assets and liabilities", "Each subsidiary's tax is paid by the parent", "Dividends from subsidiaries are shown as group income", "The subsidiary's share capital is added to the parent's"],
      answer: [0, 1],
      wrong: { 2: "Each company remains a separate taxpayer; consolidation does not change who pays tax.", 3: "A dividend within the group moves cash from one part of the entity to another, so it is not group income.", 4: "Only the parent's share capital is group share capital; the subsidiary's is cancelled against the investment." },
      why: "One entity cannot sell to itself or lend to itself, so intra-group sales and loans are removed on consolidation.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-12", o: "a4a", type: "mc", marks: 2, diff: 1,
      stem: "Which users are consolidated financial statements mainly prepared for?",
      options: ["The tax authorities of each subsidiary", "The subsidiary's own lenders", "The managers of each subsidiary", "Investors and lenders of the parent"],
      answer: 3,
      wrong: { 0: "Tax is assessed on each company's own results.", 1: "A subsidiary's lenders have a claim on that company alone, so they use its own statements.", 2: "Managers have internal information and are not the primary users of general purpose statements." },
      why: "General purpose consolidated statements serve those who provide resources to the parent, who need to see everything the parent controls.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-13", o: "a4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT included in Daskon Co's consolidated statements for its 60% subsidiary Ertar Co?",
      options: ["All of Ertar's trade payables", "All of Ertar's revenue for the period it was a subsidiary", "Ertar's share capital", "The share of Ertar's net assets owned by others"],
      answer: 2,
      wrong: { 0: "All of a subsidiary's liabilities are consolidated, not 60%.", 1: "Income is added in full from the date control passes.", 3: "The outside owners' share is shown as the non-controlling interest within equity." },
      why: "Group share capital is the parent's alone. The subsidiary's share capital is part of its net assets at acquisition, cancelled against the investment in the goodwill working.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4a-14", o: "a4a", type: "mc", marks: 2, diff: 3,
      stem: "Firvis Co's own statements show a profitable company with little debt. Its wholly owned subsidiary Gorvane Co has borrowed heavily and is making losses. Why do Firvis's investors need the consolidated statements?",
      options: ["They show the market value of Firvis's shares", "They show Gorvane's debt and losses, which Firvis's own statements hide", "They show Firvis's own results more accurately", "They show the total tax that the group as a whole owes to each authority"],
      answer: 1,
      wrong: { 0: "Neither set of statements reports the market value of the parent's shares.", 2: "Firvis's own results are the same in both; the group statements add Gorvane's.", 3: "Tax is a liability of each company, and the group statements are not a tax computation." },
      why: "Firvis controls Gorvane's resources and bears its risks, so its investors need to see Gorvane's borrowing and losses, which appear only when Gorvane is consolidated line by line.",
      rev: ['solve', 'fact']
    }
,
    {
      id: "a4b-01", o: "a4b", type: "mr", marks: 2, diff: 1,
      stem: "IFRS 10 sets out three elements, all needed, for an investor to control an investee. Which TWO of the following are among them?",
      options: ["Exposure, or rights, to variable returns from the investee", "Ownership of more than half of the investee's share capital", "The ability to use its power over the investee to affect its returns", "A seat on the investee's board of directors", "Holding the investee's shares for more than one year"],
      answer: [0, 2],
      wrong: { 1: "A majority of shares often gives power, but control is defined by power, returns and the link between them, not by share capital.", 3: "One board seat may show significant influence; control needs power to direct the investee.", 4: "IFRS 10 sets no holding period; control exists from the date power is obtained." },
      why: "Control under IFRS 10 needs power over the investee, exposure or rights to variable returns, and the ability to use that power to affect the investor's returns.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-02", o: "a4b", type: "num", marks: 2, diff: 2,
      stem: "Hastano Co's issued share capital is $900,000 in ordinary shares of $0.50 each. Ilvett Co owns 1,260,000 of these shares. What percentage of Hastano is held by the non-controlling interest? Give your answer as a whole number.",
      answer: { value: 30, dp: 0, unit: "%" },
      steps: [
        "Shares in issue = $900,000 ÷ $0.50 = 1,800,000.",
        "Ilvett's holding = 1,260,000 ÷ 1,800,000 = 70%.",
        "Non-controlling interest = 100% − 70% = 30%."
      ],
      why: "Holdings are worked in numbers of shares, so share capital is first divided by the nominal value per share.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-03", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Jankan Co holds 40% of the voting shares of Kerdura Co. Under Kerdura's articles, Jankan may appoint or remove six of Kerdura's ten directors, and the board makes all of Kerdura's main operating and financing decisions. What is Kerdura to Jankan?",
      options: ["A subsidiary, as Jankan can direct Kerdura's relevant activities", "A simple investment, as no shareholder has a majority", "An associate, as Jankan holds under half of the votes", "An associate until Jankan holds over 50% of the shares"],
      answer: 0,
      wrong: { 1: "Jankan's 40% and board rights go far beyond a passive holding.", 2: "The board rights give Jankan more than influence: it can direct Kerdura's main decisions.", 3: "Control does not wait for a share majority; power through the board is enough." },
      why: "Power can come from rights other than a majority of votes. The right to appoint most of the board that directs Kerdura's relevant activities gives Jankan power, so Kerdura is a subsidiary.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-04", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Lordel Co has 100,000 voting A shares and 300,000 non-voting B shares in issue. Maspux Co holds 55,000 A shares and all of the B shares. What percentage of Lordel's voting rights does Maspux hold?",
      options: ["88.75%", "100%", "45%", "55%"],
      answer: 3,
      wrong: { 0: "This adds the non-voting B shares: 355,000 ÷ 400,000. B shares carry no votes.", 1: "This is Maspux's share of the B shares, which carry no votes.", 2: "This is the share of the votes held by Lordel's other A shareholders." },
      why: "Only voting shares count when judging power: 55,000 ÷ 100,000 = 55% of the votes, so Maspux normally controls Lordel.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-05", o: "a4b", type: "match", marks: 2, diff: 2,
      stem: "How should Nelvora Co account for each of the following holdings in its consolidated financial statements?",
      rows: ["Olvar Co: 65% of the ordinary shares", "Porvura Co: 35% of the ordinary shares and two of seven board seats", "Quarvix Co: 8% of the ordinary shares, no board seat", "Solbar Co: 45% of the ordinary shares and an agreement directing a further 10% of the votes"],
      cols: ["Subsidiary", "Associate", "Simple investment"],
      answer: [0, 1, 2, 0],
      why: "A majority of the votes, directly or through an agreement, gives power and so control. 35% with board seats gives significant influence. A small holding with no influence is a simple investment.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-06", o: "a4b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about control true or false?",
      rows: ["An investor can control an investee in which it holds no shares", "Non-voting preference shares count when judging power", "Two investors holding 50% of the votes each, with no other rights, both control the investee", "Potential votes the investor could exercise now on realistic terms are taken into account"],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Power can come from a contract, so shares are not essential. Only votes give power. With 50% each, neither investor can direct the investee alone. Substantive potential voting rights count.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-07", o: "a4b", type: "mr", marks: 2, diff: 2,
      stem: "Tolvon Co holds 46% of the votes of Uspona Co. Which TWO of the following, taken alone, would give Tolvon power over Uspona?",
      options: ["The right to appoint and remove most of Uspona's directors", "Buying 60% of Uspona's output under a normal supply contract", "A seat on Uspona's board, one of nine", "An agreement under which another shareholder votes its 8% as Tolvon directs", "Supplying Uspona with essential technical know-how"],
      answer: [0, 3],
      wrong: { 1: "Being a large customer may make Uspona depend on Tolvon, but it gives no right to direct Uspona's activities.", 2: "One seat of nine lets Tolvon take part in decisions, not direct them.", 4: "Essential know-how is a sign of significant influence, not of power to direct." },
      why: "Control of the board, or directing 46% + 8% = 54% of the votes, lets Tolvon direct Uspona's relevant activities, which is power under IFRS 10.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-08", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Vespeth Co and Wespane Co each hold 50% of the voting shares of Zaltel Co. Neither has any other rights, and decisions need the agreement of both. How should Vespeth treat Zaltel?",
      options: ["As a subsidiary, as Vespeth holds half of the votes", "As a subsidiary of both Vespeth and Wespane", "As a simple investment, as Vespeth has no influence", "Not as a subsidiary, as Vespeth cannot direct Zaltel alone"],
      answer: 3,
      wrong: { 0: "Half the votes is not more than half; Vespeth cannot direct Zaltel on its own.", 1: "Only one investor can control an investee; here neither does.", 2: "Vespeth shares in every decision, so it is far from having no influence." },
      why: "Control needs the power to direct the relevant activities. With 50% each and joint decisions, neither investor has that power alone, so Zaltel is not Vespeth's subsidiary.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-09", o: "a4b", type: "mc", marks: 2, diff: 3,
      stem: "Ardvin Co holds 44% of the votes of Brevan Co. It also holds share options, exercisable now, for a further 12% of the votes at a price well below the current share price. What is Brevan to Ardvin?",
      options: ["An associate, as Ardvin holds under half of the votes today", "A subsidiary, as the options can give Ardvin a majority now", "A subsidiary only once the options have been exercised", "An associate, as options are never considered when judging control"],
      answer: 1,
      wrong: { 0: "Votes held today are not the whole test; options that can and would be exercised now also count.", 2: "Substantive potential votes count before exercise: Ardvin already has the ability to take a majority.", 3: "IFRS 10 does take into account potential voting rights that are substantive." },
      why: "Options exercisable now on favourable terms are substantive potential voting rights. With them Ardvin can command 56% of the votes, so it has power over Brevan, a subsidiary.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-10", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1. A variable return can be negative as well as positive. 2. Fees for managing an investee can be part of an investor's variable returns. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: fees that vary with performance are returns from the investee.", 1: "Statement 1 is also correct: returns vary with performance, so they can be losses.", 3: "Both describe variable returns as IFRS 10 uses the term." },
      why: "Variable returns are returns that change with the investee's performance: dividends, changes in value, fees and other benefits, which may be positive, negative or both.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-11", o: "a4b", type: "mc", marks: 2, diff: 1,
      stem: "Centett Co holds 70% of the ordinary shares of Dalmesk Co and plans to sell the whole holding within the next year. How should Centett treat Dalmesk in its consolidated statements until the sale?",
      options: ["As a simple investment at cost", "Left out of the group statements altogether", "As an associate, as control is temporary", "As a subsidiary, still consolidated"],
      answer: 3,
      wrong: { 0: "Centett still controls Dalmesk, so it cannot be shown as a simple investment.", 1: "IFRS 10 has no exclusion for a subsidiary held for sale.", 2: "Centett has control, more than significant influence, until it sells." },
      why: "A subsidiary is consolidated until control is lost. One held for sale stays consolidated, presented under IFRS 5 as held for sale.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-12", o: "a4b", type: "mc", marks: 2, diff: 1,
      stem: "Under IFRS 10, the activities of an investee that significantly affect its returns are called its ________. Which words correctly complete this sentence?",
      options: ["relevant activities", "operating activities", "principal activities", "controlled activities"],
      answer: 0,
      wrong: { 1: "Operating activities is a statement of cash flows term.", 2: "Principal activities describes what a business does, not what drives its returns for control.", 3: "This is not a term IFRS 10 uses." },
      why: "Power is the ability to direct the relevant activities: those that most affect the investee's returns, such as buying, selling, financing and appointing management.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-13", o: "a4b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following would NOT on its own suggest that Felvarn Co has power over Gelbari Co?",
      options: ["Felvarn holds 62% of Gelbari's voting shares", "Felvarn's staff run Gelbari's operations under a contract that lets Felvarn direct them", "Felvarn holds 70% of Gelbari's non-voting preference shares", "Felvarn can appoint and remove most of Gelbari's board"],
      answer: 2,
      wrong: { 0: "A majority of the votes normally gives power.", 1: "A contract to direct the relevant activities gives power without shares.", 3: "Control of the board gives power over Gelbari's decisions." },
      why: "Non-voting preference shares give their holder no say in how Gelbari is run, so they give no power, whatever share of that class is held.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-14", o: "a4b", type: "mc", marks: 2, diff: 2,
      stem: "Hirtent Co's issued share capital is $2,000,000 in $0.25 ordinary shares. Kortira Co buys 5,200,000 of them. What percentage of Hirtent does the non-controlling interest hold?",
      options: ["35%", "65%", "53.8%", "Nil"],
      answer: 0,
      wrong: { 1: "This is Kortira's own holding: 5,200,000 ÷ 8,000,000.", 2: "This divides the other holders' 2,800,000 shares by Kortira's 5,200,000 instead of by all 8,000,000 shares.", 3: "This compares 5,200,000 shares with $2,000,000 as if each share were $1, but the shares are $0.25 each, so 8,000,000 are in issue." },
      why: "Shares in issue = $2,000,000 ÷ $0.25 = 8,000,000. Kortira holds 5,200,000 ÷ 8,000,000 = 65%, so the non-controlling interest holds 35%.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-01", o: "a4c", type: "mc", marks: 2, diff: 1,
      stem: "Under IFRS 10, which entities must present consolidated financial statements, unless an exemption applies?",
      options: ["Every parent", "Every listed company", "Every company with an associate", "Every subsidiary"],
      answer: 0,
      wrong: { 1: "A listed company with no subsidiaries has nothing to consolidate.", 2: "An associate is equity accounted; holding one does not by itself make a company a parent.", 3: "A subsidiary consolidates only if it is itself a parent of other companies." },
      why: "IFRS 10 requires a parent, an entity that controls one or more others, to present consolidated statements that include all its subsidiaries, unless it meets every exemption condition.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-02", o: "a4c", type: "mr", marks: 2, diff: 2,
      stem: "Lirmeth Co is a wholly owned subsidiary of Mildix Co and the parent of Norvura Co. Which TWO of the following must be true for Lirmeth to be exempt from preparing consolidated financial statements?",
      options: ["Lirmeth's shares and debt are not traded in a public market", "Norvura is in a different line of business from Lirmeth", "Mildix, or an intermediate parent, publishes IFRS consolidated statements for public use", "Norvura is small in relation to Lirmeth", "Lirmeth's directors disclose why they do not consolidate"],
      answer: [0, 2],
      wrong: { 1: "Different activities never excuse consolidation.", 3: "Size is not one of the conditions; the exemption depends on Lirmeth's own position.", 4: "Disclosure cannot replace the conditions IFRS 10 sets." },
      why: "An intermediate parent is exempt only if it is wholly owned (or its other owners do not object), its instruments are not publicly traded or being listed, and a parent above it publishes IFRS consolidated statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-03", o: "a4c", type: "match", marks: 2, diff: 2,
      stem: "Each company below is an intermediate parent. Its own parent publishes IFRS consolidated statements, and none of its owners object to it not consolidating unless stated. Is each one exempt from preparing consolidated statements?",
      rows: ["Olvarin Co: wholly owned, no listed shares or debt", "Pastari Co: wholly owned, its loan notes are traded on a stock exchange", "Rorten Co: 85% owned, its other shareholders were told and did not object", "Sondov Co: 70% owned, one of its other shareholders objects"],
      cols: ["Exempt", "Not exempt"],
      answer: [0, 1, 0, 1],
      why: "Every condition must hold. Traded debt brings Pastari into a public market. A partly owned parent qualifies only when its other owners have been told and none objects, which fails at Sondov.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-04", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "The directors of Tenkor Co want to leave its subsidiary Urtor Co, which has large bank loans and recent losses, out of the group statements. Which describes the position under IFRS 10?",
      options: ["Urtor may be left out if its losses are material", "Urtor may be left out if the reason is disclosed", "Urtor must be consolidated while Tenkor controls it", "Urtor may be shown at cost if its loans are secured"],
      answer: 2,
      wrong: { 0: "Poor results are not a reason to exclude a subsidiary; showing them is the point of consolidation.", 1: "Disclosure cannot be used instead of consolidation.", 3: "Security on its loans changes nothing about control." },
      why: "Leaving out a loss-making, indebted subsidiary would hide its debts from the group's users, a form of off balance sheet finance. IFRS 10 requires every controlled subsidiary to be consolidated.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-05", o: "a4c", type: "mc", marks: 2, diff: 1,
      stem: "Vervane Co controls a bank, Wolteth Co, although Vervane itself builds houses. Which is correct?",
      options: ["Wolteth is left out because its activities differ", "Wolteth is shown as an associate", "Wolteth is consolidated in a separate column only", "Wolteth is consolidated with the rest of the group"],
      answer: 3,
      wrong: { 0: "IFRS 10 has no exclusion for dissimilar activities.", 1: "Vervane controls Wolteth, so it is a subsidiary, not an associate.", 2: "Consolidation adds a subsidiary's items line by line; segment information can explain its different activities." },
      why: "All subsidiaries are consolidated. Users learn about different activities from disclosures such as segment information, not from leaving a subsidiary out.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-06", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1. A parent that is exempt from preparing consolidated statements still prepares its own statements. 2. A company with no subsidiaries but one associate is not required to prepare consolidated statements, though it uses the equity method. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: without a subsidiary there is nothing to consolidate, but IAS 28 still applies to the associate.", 1: "Statement 1 is also correct: the exemption covers only the group statements.", 3: "Both statements are correct." },
      why: "The exemption removes only the duty to consolidate; the company still reports for itself. An investor with an associate but no subsidiary is not a parent, yet must equity account the associate.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-07", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "Yeskis Co is a wholly owned subsidiary of Zordis Co and the parent of Ardira Co. Nothing about Yeskis is traded or being listed. Zordis publishes consolidated statements, but under local rules rather than IFRS. Is Yeskis exempt from preparing IFRS consolidated statements?",
      options: ["Yes, as it is wholly owned", "Yes, as nothing about it is traded", "No, as an intermediate parent can never be exempt", "No, as Zordis's statements do not comply with IFRS"],
      answer: 3,
      wrong: { 0: "Being wholly owned is one condition, not all of them.", 1: "Not being traded is one condition; a parent must also publish IFRS group statements.", 2: "Intermediate parents are exactly the ones the exemption is for, when all conditions hold." },
      why: "The exemption needs a parent above Yeskis to publish consolidated statements that comply with IFRS and are available for public use. Zordis's local-rules statements do not meet that condition.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-08", o: "a4c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are reasons why directors might wish not to consolidate a subsidiary?",
      options: ["To keep the subsidiary's borrowings out of the group statement of financial position", "To make the group's gearing look lower", "To make the subsidiary's revenue count as the parent's", "To give users a fuller view of the group", "To comply with IFRS 10"],
      answer: [0, 1],
      wrong: { 2: "Consolidating, not excluding, brings the subsidiary's revenue into the group figures.", 3: "Excluding a subsidiary gives a less complete view, not a fuller one.", 4: "IFRS 10 requires all subsidiaries to be consolidated." },
      why: "Leaving a subsidiary out would hide its debts and lower apparent gearing: off balance sheet finance. That is why IFRS 10 allows no such exclusion.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-09", o: "a4c", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about the duty to consolidate true or false?",
      rows: ["A subsidiary that cannot easily send cash to its parent because of currency controls is still consolidated", "A subsidiary bought only to be sold on is left out of the group", "An exempt parent must meet every condition, not most of them", "A parent whose own shares are listed may use the exemption if its parent publishes IFRS group statements"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Only loss of control ends consolidation, so restrictions and plans to sell do not exclude a subsidiary. The exemption conditions are cumulative, so a parent with listed shares can never use it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-10", o: "a4c", type: "mc", marks: 2, diff: 1,
      stem: "When does a subsidiary stop being consolidated?",
      options: ["When its parent decides to sell it", "When its results become unfavourable", "When its parent loses control of it", "When its activities change"],
      answer: 2,
      wrong: { 0: "A decision to sell leads to IFRS 5 presentation; consolidation continues until the sale.", 1: "Poor results do not affect whether the parent controls it.", 3: "Different activities never excuse consolidation." },
      why: "Consolidation follows control: a subsidiary is included from the date control is obtained to the date control is lost.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-11", o: "a4c", type: "mc", marks: 2, diff: 3,
      stem: "Bomban Co is 90% owned by Conketh Co, which publishes IFRS consolidated statements. Bomban owns 100% of Derdano Co. Bomban is preparing to issue shares on a public stock exchange next year and has filed its statements with the securities regulator. Is Bomban exempt from preparing consolidated statements?",
      options: ["No, as it is filing its statements to issue shares publicly", "Yes, as Conketh publishes IFRS group statements", "Yes, until its shares are actually traded", "No, as it owns 100% of Derdano"],
      answer: 0,
      wrong: { 1: "Conketh's statements meet one condition, but Bomban fails another.", 2: "The exemption is lost once the entity files to issue instruments in a public market, before trading starts.", 3: "How much of Derdano it owns does not affect whether Bomban itself is exempt." },
      why: "An entity filing, or in the process of filing, its statements with a regulator to issue instruments in a public market cannot use the exemption, whatever its parent publishes.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-12", o: "a4c", type: "mc", marks: 2, diff: 1,
      stem: "A parent's own statements in which it shows its investment in a subsidiary as an investment, not consolidated, are called its ________. Which words correctly complete this sentence?",
      options: ["consolidated financial statements", "separate financial statements", "interim financial statements", "combined financial statements"],
      answer: 1,
      wrong: { 0: "Consolidated statements add the subsidiary line by line.", 2: "Interim statements cover part of a year, whatever the method.", 3: "Combined statements are not the term for a parent's own statements." },
      why: "A parent's separate financial statements show its investments in subsidiaries at cost, or as financial assets, alongside its own items.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-13", o: "a4c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT affect whether Eskis Co, an intermediate parent, may claim the exemption from preparing consolidated statements?",
      options: ["Whether its other owners have been told and object", "Whether its debt is traded in a public market", "Whether its subsidiaries are profitable", "Whether a parent above it publishes IFRS group statements"],
      answer: 2,
      wrong: { 0: "This is one of the conditions for a partly owned intermediate parent.", 1: "Publicly traded debt removes the exemption.", 3: "A higher parent's public IFRS group statements is one of the conditions." },
      why: "The exemption depends on the parent's ownership, its access to public markets and a higher parent's statements, never on how its subsidiaries perform.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4c-14", o: "a4c", type: "mc", marks: 2, diff: 3,
      stem: "Fildane Co is the ultimate parent of a group. Its shares are not listed, and all its owners agree that it need not consolidate. Must Fildane present consolidated financial statements under IFRS 10?",
      options: ["No, as its owners agree", "No, as its shares are not listed", "Yes, but only if its shares are later listed", "Yes, as no parent above it publishes group statements"],
      answer: 3,
      wrong: { 0: "Owners' agreement is only one condition, and it applies to a parent that is itself a subsidiary.", 1: "Being unlisted is one condition; another fails.", 2: "Listing is not what triggers the duty: an unlisted ultimate parent must consolidate too." },
      why: "The exemption needs a parent above the entity to publish IFRS consolidated statements. An ultimate parent has none, so it must consolidate.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-01", o: "a4d", type: "mc", marks: 2, diff: 1,
      stem: "Why must the figures of group companies cover the same period and be measured on the same accounting policies before they are consolidated?",
      options: ["Because tax law requires one year end for a group", "Because totals of unlike figures would mean nothing", "Because subsidiaries may not choose their own policies", "Because auditors cannot audit different year ends"],
      answer: 1,
      wrong: { 0: "Tax is assessed on each company; the reason is about the group statements making sense.", 2: "A subsidiary may keep its own policies in its own statements; adjustments are made on consolidation.", 3: "Auditors can audit any year end; the issue is comparability of the figures added." },
      why: "Consolidation adds figures line by line, so they must relate to the same period and be measured in the same way for the totals to mean anything.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-02", o: "a4d", type: "mc", marks: 2, diff: 2,
      stem: "Galvorn Co's subsidiary Hirtix Co has a year end that differs from Galvorn's. Under IFRS 10, what should normally happen?",
      options: ["Hirtix prepares extra statements to Galvorn's reporting date", "Hirtix's latest statements are used as they are", "Hirtix changes its year end to match Galvorn's", "Hirtix is left out until the year ends agree"],
      answer: 0,
      wrong: { 1: "Latest statements may be used only if extra ones are impracticable, and then they are adjusted.", 2: "IFRS 10 does not require a subsidiary to change its own year end.", 3: "A subsidiary is never left out because of its year end." },
      why: "For consolidation a subsidiary with another year end prepares additional financial information to the parent's reporting date, unless that is impracticable.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-03", o: "a4d", type: "num", marks: 2, diff: 2,
      stem: "Intor Co measures all property, plant and equipment under the cost model. Its subsidiary Jormane Co uses the revaluation model for its land, which cost $600,000 and is carried at $900,000. Intor's property, plant and equipment is $2,000,000 and Jormane's is $1,500,000, including the land. The land was bought by Jormane after it joined the group. What is property, plant and equipment in the consolidated statement of financial position? Give your answer to the nearest $.",
      answer: { value: 3200000, dp: 0, unit: "$" },
      steps: [
        "Group policy is the cost model, so Jormane's land is brought back to cost on consolidation.",
        "Adjustment = $900,000 − $600,000 = $300,000 decrease.",
        "Consolidated property, plant and equipment = $2,000,000 + $1,500,000 − $300,000 = $3,200,000."
      ],
      why: "Group statements apply uniform accounting policies, so the revaluation in Jormane's books is reversed on consolidation; Jormane's own statements are not changed.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-04", o: "a4d", type: "match", marks: 2, diff: 2,
      stem: "Kordeth Co's year ends on 31 December. Extra statements to that date are impracticable for each subsidiary below. May each subsidiary's own latest statements be used, adjusted for significant transactions since?",
      rows: ["Listix Co: year ends 31 October", "Mevrick Co: year ends 31 August", "Nonkel Co: year ends 30 September", "Ostrin Co: year ends 31 July"],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "The gap between the subsidiary's and the parent's reporting dates may be no more than three months: two months and three months are allowed, four and five months are not.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-05", o: "a4d", type: "mc", marks: 2, diff: 2,
      stem: "Pelvaro Co values inventory on a first in, first out basis. Its subsidiary Quindor Co uses weighted average cost: its closing inventory is $340,000, or $365,000 on a first in, first out basis. Pelvaro's inventory is $500,000. What is inventory in the consolidated statement of financial position?",
      options: ["$840,000", "$815,000", "$890,000", "$865,000"],
      answer: 3,
      wrong: { 0: "This adds the figures as reported, without bringing Quindor to the group policy.", 1: "This makes the $25,000 adjustment the wrong way, reducing inventory.", 2: "This adds the $25,000 adjustment on top of Quindor's first in, first out figure, counting it twice." },
      why: "Quindor's inventory is restated to the group's cost formula: $500,000 + $365,000 = $865,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-06", o: "a4d", type: "mc", marks: 2, diff: 1,
      stem: "When a subsidiary uses a different accounting policy from the group, the adjustment to the group policy is made ________. Which words correctly complete this sentence?",
      options: ["in the subsidiary's own statements", "only if the difference is disclosed", "on consolidation", "in the parent's own statements"],
      answer: 2,
      wrong: { 0: "The subsidiary may keep its own policy in its own statements.", 1: "The adjustment is required, not a matter of disclosure.", 3: "The parent's own statements do not include the subsidiary's items." },
      why: "IFRS 10 requires uniform policies in the consolidated statements, so adjustments are made to the subsidiary's figures when they are consolidated.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-07", o: "a4d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are differences in accounting policy that must be adjusted on consolidation?",
      options: ["A subsidiary uses the cost model for investment property while the group uses the fair value model", "A subsidiary depreciates its vans over four years while the parent uses five years for its own vans", "A subsidiary revalues its buildings while the group uses the cost model", "A subsidiary's allowance for receivables is a higher percentage because its customers are riskier", "A subsidiary sells different goods from the parent"],
      answer: [0, 2],
      wrong: { 1: "Useful lives are estimates that depend on how each asset is used, not a policy to make uniform.", 3: "The allowance is an estimate reflecting the subsidiary's own customers, not a different policy.", 4: "Different products are a matter of business, not accounting policy." },
      why: "The choice between the cost and the fair value or revaluation model is an accounting policy, so the group applies one model to like assets. Estimates such as useful lives and allowances reflect each company's facts.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-08", o: "a4d", type: "num", marks: 2, diff: 2,
      stem: "Rardan Co uses the revaluation model for its buildings. Its subsidiary Santira Co uses the cost model: a building it built after joining the group is carried at $700,000 and has a fair value of $950,000. Property, plant and equipment is $3,100,000 in Rardan's statements and $1,400,000 in Santira's, including that building. All of Rardan's buildings are at fair value. What is property, plant and equipment in the consolidated statement of financial position? Give your answer to the nearest $.",
      answer: { value: 4750000, dp: 0, unit: "$" },
      steps: [
        "Group policy is the revaluation model, so Santira's building is brought to fair value.",
        "Adjustment = $950,000 − $700,000 = $250,000 increase.",
        "Consolidated property, plant and equipment = $3,100,000 + $1,400,000 + $250,000 = $4,750,000."
      ],
      why: "A class of assets is measured on one model across the group, so Santira's building is revalued on consolidation, with the gain going to the revaluation surplus.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-09", o: "a4d", type: "mc", marks: 2, diff: 3,
      stem: "Terdent Co's year ends on 31 December. Its subsidiary Uskan Co's year ends on 30 November, and extra statements are impracticable. On 15 December Uskan repaid a bank loan of $200,000. How is the repayment treated in the consolidated statements?",
      options: ["It is ignored, as it falls after Uskan's year end", "It is adjusted for, as a significant transaction in the gap", "It is disclosed only, as an event after the reporting period", "It is adjusted for in Uskan's own statements to 30 November"],
      answer: 1,
      wrong: { 0: "When different dates are used, significant transactions in the gap must be adjusted for.", 2: "For the group, 15 December falls within the reporting period, so it is not an event after it.", 3: "Uskan's own statements to 30 November are correct as they stand; the adjustment is made on consolidation." },
      why: "When a subsidiary's latest statements are used, they are adjusted for the effects of significant transactions or events between its reporting date and the parent's.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-10", o: "a4d", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about year ends and policies in a group true or false?",
      rows: ["Where a different reporting date is used, the gap between the dates should be the same each year", "A subsidiary must change its own accounting policies to match the group's", "Using a subsidiary's statements from five months before the parent's year end is acceptable if disclosed", "Uniform policies make the line-by-line totals comparable"],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "IFRS 10 keeps the length of periods and any gap consistent, limits the gap to three months, and requires uniform policies in the group statements, adjusting on consolidation rather than in the subsidiary's own books.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-11", o: "a4d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1. The figures of a subsidiary with a year end four months before its parent's may be used if extra statements are impracticable. 2. Where a gap of up to three months is allowed, significant transactions in the gap are adjusted for. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: four months is beyond the three-month limit.", 2: "Statement 1 is wrong: the gap may be at most three months.", 3: "Statement 2 is correct: the latest figures are adjusted for significant transactions." },
      why: "A subsidiary's own latest statements may be used only where the gap is three months or less, and then adjusted for significant transactions or events in between.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-12", o: "a4d", type: "mc", marks: 2, diff: 3,
      stem: "Vartura Co measures investment property under the fair value model. Its subsidiary Wonkira Co uses the cost model: its investment property, bought after it joined the group, is carried at $1,560,000 and has a fair value of $1,820,000. Vartura's investment property is valued at $3,400,000. What is investment property in the consolidated statement of financial position?",
      options: ["$4,960,000", "$5,220,000", "$5,480,000", "$3,660,000"],
      answer: 1,
      wrong: { 0: "This adds Wonkira's cost model figure without bringing it to the group's fair value model.", 2: "This adds the $260,000 uplift on top of Wonkira's fair value, counting it twice.", 3: "This adds only the $260,000 uplift to Vartura's figure and leaves out Wonkira's property." },
      why: "On consolidation Wonkira's property is measured on the group's fair value model: $3,400,000 + $1,820,000 = $5,220,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-13", o: "a4d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an acceptable way of dealing with a subsidiary whose year end differs from its parent's?",
      options: ["Using extra statements prepared to the parent's reporting date", "Using its latest statements, adjusted, where the gap is two months", "Using its latest statements, adjusted, where the gap is three months", "Using its latest statements, unadjusted, where the gap is six months"],
      answer: 3,
      wrong: { 0: "Extra statements to the parent's date are the normal approach.", 1: "A gap of two months is within the limit, with adjustments.", 2: "A gap of exactly three months is within the limit, with adjustments." },
      why: "IFRS 10 allows a subsidiary's own latest statements only where the gap is at most three months and significant transactions are adjusted for; six months unadjusted fails on both counts.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4d-14", o: "a4d", type: "mc", marks: 2, diff: 1,
      stem: "Which describes the policies used in a set of consolidated financial statements?",
      options: ["Each company's own policies, added as reported", "The parent's policies for the parent and the subsidiaries' for theirs", "Whichever policy gives the highest profit", "One set of policies for like items in all group companies"],
      answer: 3,
      wrong: { 0: "Adding figures measured on different policies gives a meaningless total.", 1: "Mixed policies would make the totals incomparable.", 2: "Policies are chosen for faithful representation, not to maximise profit." },
      why: "Consolidated statements are prepared using uniform accounting policies for like transactions and events in similar circumstances.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-01", o: "a4e", type: "mc", marks: 2, diff: 1,
      stem: "Why are sales from a parent to its subsidiary removed from consolidated revenue?",
      options: ["Because the subsidiary may not yet have paid for them", "Because a group cannot earn revenue by selling to itself", "Because the sales were made at an unfair price", "Because only the non-controlling interest's share is a real sale"],
      answer: 1,
      wrong: { 0: "Whether the invoice is paid does not matter; a sale to an outsider on credit is still revenue.", 2: "The price is irrelevant: even at market price, a sale within the group is not group revenue.", 3: "No part of the sale is with an outsider, so all of it is removed." },
      why: "Group statements treat the companies as one entity. Moving goods between its parts earns nothing until they are sold outside the group.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-02", o: "a4e", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following would be overstated in consolidated statements if intra-group items were not removed?",
      options: ["Group revenue and cost of sales", "Group receivables and payables", "The parent's share capital", "The fair value of the subsidiary's land", "The number of the parent's shares in issue"],
      answer: [0, 1],
      wrong: { 2: "Share capital is the parent's alone and is not affected by trading within the group.", 3: "Intra-group trading does not change what the land is worth.", 4: "Trading within the group does not change the parent's shares in issue." },
      why: "Intra-group sales appear as revenue in one company and as cost in another, and intra-group balances as a receivable and a payable. Left in, both sides are overstated.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-03", o: "a4e", type: "mc", marks: 2, diff: 2,
      stem: "Poltira Co owns 70% of Ranteth Co. Revenue for the year was $1,500,000 for Poltira and $700,000 for Ranteth. During the year Ranteth sold goods to Poltira for $90,000. What is consolidated revenue?",
      options: ["$2,200,000", "$2,020,000", "$2,137,000", "$2,110,000"],
      answer: 3,
      wrong: { 0: "This leaves in the $90,000 of intra-group sales.", 1: "This removes the $90,000 twice.", 2: "This removes only 70% of the intra-group sales; they are removed in full." },
      why: "Consolidated revenue = $1,500,000 + $700,000 − $90,000 = $2,110,000. Eliminations are made in full, whatever the non-controlling interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-04", o: "a4e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1. Intra-group balances are removed in full even when the subsidiary is only 60% owned. 2. Unrealised profit on goods sold within the group is removed only when the goods have been paid for. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: unrealised profit depends on whether the goods are still held, not on payment.", 2: "Statement 2 is wrong: payment has nothing to do with whether the profit is realised.", 3: "Statement 1 is correct: all the subsidiary's figures were added, so the intra-group part is removed in full." },
      why: "All of a subsidiary's balances are consolidated, so the whole intra-group balance is cancelled. Profit is unrealised while the goods are still held inside the group, paid for or not.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-05", o: "a4e", type: "num", marks: 2, diff: 3,
      stem: "At the year end Sermis Co's receivables of $260,000 include $30,000 due from its subsidiary Telten Co. Telten's payables include only $22,000 due to Sermis, because Telten sent Sermis $8,000 of cash on the last day of the year, received after it. Telten's receivables are $140,000. What are consolidated receivables? Give your answer to the nearest $.",
      answer: { value: 370000, dp: 0, unit: "$" },
      steps: [
        "Record the $8,000 cash in transit: debit cash $8,000, credit Sermis's receivable from Telten, which falls to $22,000 and matches Telten's payable.",
        "Sermis's receivables after the cash in transit = $260,000 − $8,000 = $252,000; group cash rises by $8,000.",
        "Cancel the $22,000 intra-group balance: $252,000 − $22,000 = $230,000.",
        "Consolidated receivables = $230,000 + $140,000 = $370,000."
      ],
      why: "Cash in transit is recorded first so the intra-group balances agree, then the matching receivable and payable are cancelled. The $8,000 becomes group cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-06", o: "a4e", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following removed on consolidation?",
      rows: ["A loan made by a parent to its subsidiary", "A trade payable the subsidiary owes to an outside supplier", "Interest the subsidiary pays the parent on an intra-group loan", "A dividend the subsidiary pays to its non-controlling shareholders"],
      cols: ["Removed", "Not removed"],
      answer: [0, 1, 0, 1],
      why: "Items between group companies cancel out. Amounts owed to, or paid to, people outside the group, including the non-controlling shareholders, are real transactions of the group.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-07", o: "a4e", type: "mc", marks: 2, diff: 2,
      stem: "Unteth Co owns 75% of Velvan Co. During the year Unteth sold goods to Velvan at a mark-up of 25% on cost. At the year end Velvan still holds $40,000 of these goods, at their transfer price. What unrealised profit is removed on consolidation?",
      options: ["$6,000", "$10,000", "$8,000", "$40,000"],
      answer: 2,
      wrong: { 0: "This removes only Unteth's 75% share; unrealised profit on sales within the group is removed in full.", 1: "This takes 25% of the transfer price, treating the mark-up on cost as a margin on sales.", 3: "This is the transfer price of the goods, not the profit in it." },
      why: "Unrealised profit = $40,000 x 25/125 = $8,000, removed in full from inventory and from the seller's profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-08", o: "a4e", type: "num", marks: 2, diff: 2,
      stem: "Waldent Co lent its wholly owned subsidiary Yinkon Co $500,000 at 6% a year for the whole year. Finance costs for the year are $40,000 in Waldent's statements and $55,000 in Yinkon's, which include the interest on the loan from Waldent. What are consolidated finance costs? Give your answer to the nearest $.",
      answer: { value: 65000, dp: 0, unit: "$" },
      steps: [
        "Intra-group interest = $500,000 x 6% = $30,000.",
        "Total finance costs = $40,000 + $55,000 = $95,000.",
        "Remove the intra-group interest: $95,000 − $30,000 = $65,000."
      ],
      why: "The group cannot pay interest to itself: the $30,000 is removed from Yinkon's finance costs and from Waldent's finance income.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-09", o: "a4e", type: "mc", marks: 2, diff: 2,
      stem: "Albari Co owns 80% of Boltett Co. Albari's investment income of $95,000 includes its share of a $100,000 dividend paid by Boltett; the rest is interest from a bank. What is investment income in the consolidated statement of profit or loss?",
      options: ["$15,000", "$95,000", "$35,000", "Nil"],
      answer: 0,
      wrong: { 1: "This leaves in the $80,000 dividend from Boltett, a transfer within the group.", 2: "This removes only the non-controlling interest's $20,000 instead of Albari's $80,000.", 3: "The $15,000 of bank interest comes from outside the group and stays." },
      why: "Albari's share of the dividend, 80% x $100,000 = $80,000, is cash moving within the group, so it is removed: $95,000 − $80,000 = $15,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-10", o: "a4e", type: "mc", marks: 2, diff: 1,
      stem: "Profit on goods sold by one group company to another, where the goods are still held at the year end, is called ________ profit. Which word correctly completes this sentence?",
      options: ["realised", "deferred", "unrealised", "contingent"],
      answer: 2,
      wrong: { 0: "The group realises the profit only when the goods are sold to an outsider.", 1: "Deferred describes income received in advance, not profit within the group.", 3: "Contingent describes something that depends on a future event." },
      why: "From the group's view nothing has been sold until the goods leave it, so the profit on goods still held is unrealised and removed.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-11", o: "a4e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT removed on consolidating a subsidiary?",
      options: ["A management charge the parent makes to the subsidiary", "Sales by the subsidiary to the parent's associate", "A receivable in the parent for goods sold to the subsidiary", "Profit on plant sold by the parent to the subsidiary"],
      answer: 1,
      wrong: { 0: "A charge between two group companies is income in one and an expense in the other, so it cancels.", 2: "A balance between group companies cancels against the matching payable.", 3: "Profit on an asset sold within the group is unrealised and removed." },
      why: "An associate is outside the group, so sales to it are real group revenue. Only the investor's share of any unrealised profit on them is removed, under the equity method.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-12", o: "a4e", type: "mr", marks: 2, diff: 3,
      stem: "Cinteth Co sent goods costing it $12,000 to its subsidiary Delbis Co on 30 December. Delbis received them on 4 January, after the year end, and has not recorded them. Which TWO adjustments are made before the intra-group balances are cancelled?",
      options: ["Add the goods in transit to group inventory", "Increase Delbis's payable to Cinteth", "Remove the goods from Cinteth's revenue", "Decrease Cinteth's receivable from Delbis", "Add the goods to Cinteth's own inventory"],
      answer: [0, 1],
      wrong: { 2: "Revenue is dealt with by removing all intra-group sales, not by adjusting for goods in transit.", 3: "Cinteth's receivable is right; it is Delbis's records that are behind.", 4: "Cinteth no longer holds the goods; they are on their way to Delbis." },
      why: "Goods in transit are recorded as if received: group inventory goes up and Delbis's payable rises to match Cinteth's receivable, so the two balances then cancel.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-13", o: "a4e", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about intra-group items true or false?",
      rows: ["Intra-group sales are removed from both revenue and cost of sales", "A subsidiary's dividend to its parent is shown as group income", "Unrealised profit is removed whether the parent or the subsidiary made the sale", "Balances with an associate are cancelled in the same way as with a subsidiary"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Intra-group sales leave both revenue and costs. A dividend within the group is not income of the group. Unrealised profit is removed whichever company sold. An associate is outside the group, so its balances stay.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4e-14", o: "a4e", type: "mc", marks: 2, diff: 3,
      stem: "Endira Co sold goods to its subsidiary Fendrel Co at a gross margin of 30% on the selling price. At the year end Fendrel held $50,000 of these goods, at their transfer price. Inventory is $310,000 in Endira's statements and $190,000 in Fendrel's. What is consolidated inventory?",
      options: ["$488,462", "$450,000", "$485,000", "$500,000"],
      answer: 2,
      wrong: { 0: "This treats the 30% as a mark-up on cost: $50,000 x 30/130 = $11,538.", 1: "This removes the whole $50,000 of goods, not the profit in them.", 3: "This adds the two inventories without removing the unrealised profit." },
      why: "Unrealised profit = $50,000 x 30% = $15,000. Inventory = $310,000 + $190,000 − $15,000 = $485,000, so the goods are carried at their cost to the group.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4f-01", o: "a4f", type: "mc", marks: 2, diff: 1,
      stem: "Why are a subsidiary's identifiable assets and liabilities measured at fair value at the acquisition date in the consolidated statements?",
      options: ["Fair value is what the group in effect paid for them", "Fair value is always higher than carrying amount, which helps the group", "The subsidiary must revalue its own assets when it is bought", "Fair value removes the need to calculate goodwill"],
      answer: 0,
      wrong: { 1: "Fair value may be lower than carrying amount; the reason is measurement, not a higher figure.", 2: "The subsidiary's own books may stay at carrying amounts; the fair values are used on consolidation.", 3: "Goodwill is still calculated; fair values make it a true residual." },
      why: "On acquisition the group pays for the subsidiary's assets and liabilities as they are then worth. Using fair value records their cost to the group and leaves goodwill as only what is left over.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4f-02", o: "a4f", type: "num", marks: 2, diff: 2,
      stem: "Gervix Co bought 1,800,000 of the 2,400,000 shares of Hortura Co. For every three Hortura shares bought, it issued two of its own shares, worth $3.40 each at the acquisition date, and it also paid $1.50 in cash for each Hortura share bought. What is the consideration for the acquisition? Give your answer to the nearest $.",
      answer: { value: 6780000, dp: 0, unit: "$" },
      steps: [
        "Shares issued = 1,800,000 x 2/3 = 1,200,000.",
        "Value of shares = 1,200,000 x $3.40 = $4,080,000.",
        "Cash = 1,800,000 x $1.50 = $2,700,000.",
        "Consideration = $4,080,000 + $2,700,000 = $6,780,000."
      ],
      why: "Consideration is measured at fair value at the acquisition date: cash at the amount paid and shares issued at their market price, not their nominal value.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4f-03", o: "a4f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are measured at fair value at the acquisition date as part of the consideration for a subsidiary?",
      options: ["Shares issued by the parent to the subsidiary's former owners", "Cash payable if the subsidiary meets a profit target", "Legal fees paid to the parent's lawyers for the purchase", "The costs of issuing the parent's new shares", "Fees paid to valuers of the subsidiary's assets"],
      answer: [0, 1],
      wrong: { 2: "IFRS 3 requires acquisition-related costs such as legal fees to be expensed.", 3: "Share issue costs are deducted from equity, not added to the consideration.", 4: "Valuers' fees are acquisition-related costs and are expensed." },
      why: "Consideration includes shares at market price and contingent consideration at its fair value at acquisition. Costs of making the acquisition are not part of what is given for the subsidiary.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4f-04", o: "a4f", type: "mc", marks: 2, diff: 2,
      stem: "As part of the consideration for a subsidiary, Irtar Co will pay $2,420,000 in cash two years after the acquisition date. Irtar's cost of capital is 10% a year. At what amount is this deferred consideration measured at the acquisition date?",
      options: ["$2,200,000", "$2,420,000", "$2,178,000", "$2,000,000"],
      answer: 3,
      wrong: { 0: "This discounts for only one year: $2,420,000 ÷ 1.10.", 1: "This is the amount payable, not its present value.", 2: "This takes 10% off once instead of discounting for two years." },
      why: "Deferred consideration is measured at its present value: $2,420,000 ÷ 1.10² = $2,420,000 ÷ 1.21 = $2,000,000. The discount unwinds as a finance cost afterwards.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4f-05", o: "a4f", type: "match", marks: 2, diff: 2,
      stem: "When Jortona Co acquired Kolbar Co, were the following included in Kolbar's identifiable net assets at the acquisition date?",
      rows: ["A customer list Kolbar built up itself and never recorded, with a reliable fair value", "A provision for the cost of a reorganisation Jortona plans after the acquisition", "A claim against Kolbar, a present obligation whose outflow is not probable, with a reliable fair value", "Losses Kolbar is expected to make next year"],
      cols: ["Included", "Not included"],
      answer: [0, 1, 0, 1],
      why: "Identifiable intangibles and contingent liabilities that are present obligations with a reliable fair value are recognised, even if Kolbar never recorded them. Planned reorganisations and future losses are not liabilities at acquisition.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4f-06", o: "a4f", type: "num", marks: 2, diff: 3,
      stem: "At the acquisition date Lirtix Co's share capital was $500,000 and its retained earnings $1,200,000. Its plant was worth $150,000 more than its carrying amount, and it had an unrecorded brand with a fair value of $80,000. A legal claim, a present obligation not recognised by Lirtix, had a fair value of $40,000. The acquirer plans a reorganisation costing $60,000. What is the fair value of Lirtix's identifiable net assets at acquisition? Give your answer to the nearest $.",
      answer: { value: 1890000, dp: 0, unit: "$" },
      steps: [
        "Book net assets = $500,000 + $1,200,000 = $1,700,000.",
        "Add the plant uplift: $1,700,000 + $150,000 = $1,850,000.",
        "Add the brand: $1,850,000 + $80,000 = $1,930,000.",
        "Deduct the contingent liability: $1,930,000 − $40,000 = $1,890,000.",
        "The planned reorganisation is not a liability at acquisition, so it is ignored."
      ],
      why: "IFRS 3 measures the subsidiary's identifiable assets and liabilities at fair value, including unrecorded intangibles and contingent liabilities that are present obligations, but not costs the acquirer only plans.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4f-07", o: "a4f", type: "mc", marks: 2, diff: 1,
      stem: "Shares issued by a parent as consideration for a subsidiary are measured at their ________ at the acquisition date. Which words correctly complete this sentence?",
      options: ["nominal value", "book value", "market price", "issue costs"],
      answer: 2,
      wrong: { 0: "Nominal value is recorded in share capital, but the consideration is the full market value.", 1: "Book value per share is not what the shares are worth to the former owners.", 3: "Issue costs are deducted from equity, not used to value the shares." },
      why: "Consideration is measured at fair value, and the fair value of quoted shares is their market price on the acquisition date. The excess over nominal value goes to share premium.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4f-08", o: "a4f", type: "mc", marks: 2, diff: 2,
      stem: "Mimbano Co paid $3,000,000 in cash for 80% of Nendent Co. It also paid $150,000 to lawyers and accountants for work on the purchase. How are these amounts treated?",
      options: ["Consideration $3,000,000; $150,000 expensed", "Consideration $3,150,000", "Consideration $3,000,000; $150,000 added to goodwill", "Consideration $2,850,000; $150,000 deducted"],
      answer: 0,
      wrong: { 1: "IFRS 3 does not allow acquisition-related costs to be added to the consideration.", 2: "Professional fees are not goodwill; they are an expense of the period.", 3: "The fees do not reduce what was paid for the shares." },
      why: "Acquisition-related costs are expensed when incurred. The consideration is the $3,000,000 given to Nendent's former owners.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4f-09", o: "a4f", type: "mc", marks: 2, diff: 3,
      stem: "Oldane Co will pay Parvesk Co's former owners a further $500,000 if Parvesk's profits exceed a target in two years' time. At the acquisition date the fair value of this obligation is $320,000, and payment is judged less likely than not. At what amount is it included in the consideration?",
      options: ["$500,000", "Nil, as payment is not probable", "$160,000", "$320,000"],
      answer: 3,
      wrong: { 0: "This is the amount payable if the target is met, not its fair value.", 1: "Contingent consideration is included at fair value whether or not payment is probable.", 2: "This halves the fair value for no reason; the fair value already reflects the chance of payment." },
      why: "IFRS 3 includes contingent consideration at its fair value at the acquisition date. That fair value already reflects how likely payment is.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4f-10", o: "a4f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1. If a subsidiary's assets were consolidated at their old carrying amounts, any difference from fair value would end up in goodwill. 2. A subsidiary must record fair value adjustments in its own accounting records. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the adjustments are usually made only on consolidation.", 2: "Statement 2 is wrong: the subsidiary's own records need not change.", 3: "Statement 1 is correct: goodwill is the residual, so unrecognised value shifts into it." },
      why: "Goodwill is consideration plus the non-controlling interest, less net assets. Understated net assets would overstate goodwill. Fair value adjustments are made in the consolidation workings.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4f-11", o: "a4f", type: "mc", marks: 2, diff: 3,
      stem: "When Riltona Co acquired Sevrand Co on 1 January, Sevrand's plant was worth $240,000 more than its carrying amount, with four years of remaining life. How much higher is the group's carrying amount of this plant than Sevrand's own figure at 31 December, the end of the first year?",
      options: ["$240,000", "$180,000", "$60,000", "$120,000"],
      answer: 1,
      wrong: { 0: "This ignores the extra depreciation the group charges on the uplift.", 2: "This is the year's extra depreciation, not the uplift left.", 3: "This charges two years of extra depreciation." },
      why: "The uplift is depreciated in the group statements over the remaining life: $240,000 ÷ 4 = $60,000 a year, leaving $240,000 − $60,000 = $180,000 at the year end.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4f-12", o: "a4f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are true of the fair values used when a subsidiary is acquired?",
      options: ["They are measured at the date control passes to the parent", "Extra depreciation on fair value uplifts reduces group profit in later years", "They are measured at the parent's reporting date after the acquisition", "They are used only for the parent's share of the assets", "They never include assets the subsidiary has not recorded"],
      answer: [0, 1],
      wrong: { 2: "Fair values are fixed at the acquisition date, not remeasured at the next year end.", 3: "All of the subsidiary's identifiable assets and liabilities are at fair value, not just the parent's share.", 4: "Identifiable intangibles the subsidiary never recorded are recognised at fair value." },
      why: "IFRS 3 measures net assets at fair value on the acquisition date, for the whole subsidiary. Uplifts on depreciable assets then raise the group's depreciation charge.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4f-13", o: "a4f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT recognised as part of a subsidiary's identifiable net assets at acquisition?",
      options: ["A brand the subsidiary bought from another company", "A licence the subsidiary holds under a legal contract", "The subsidiary's skilled and loyal workforce", "A contingent liability that is a present obligation with a reliable fair value"],
      answer: 2,
      wrong: { 0: "A bought brand is an identifiable intangible asset.", 1: "Rights under a legal contract make an intangible identifiable.", 3: "IFRS 3 recognises such contingent liabilities at fair value, unlike IAS 37." },
      why: "An assembled workforce cannot be separated from the business and gives no legal rights over the staff, so it is not an identifiable asset. Its value is part of goodwill.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4f-14", o: "a4f", type: "mc", marks: 2, diff: 2,
      stem: "Tostari Co acquired 75% of Untent Co, paying $2,000,000 in cash now and agreeing to pay $1,331,000 in three years' time. Tostari's cost of capital is 10% a year. What is the total consideration at the acquisition date?",
      options: ["$3,331,000", "$3,210,000", "$3,000,000", "$3,100,000"],
      answer: 2,
      wrong: { 0: "This includes the deferred amount without discounting it.", 1: "This discounts the deferred amount for only one year: $1,331,000 ÷ 1.10 = $1,210,000.", 3: "This discounts for only two years: $1,331,000 ÷ 1.21 = $1,100,000." },
      why: "Deferred cash is measured at present value: $1,331,000 ÷ 1.10³ = $1,331,000 ÷ 1.331 = $1,000,000. Consideration = $2,000,000 + $1,000,000 = $3,000,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4g-01", o: "a4g", type: "mc", marks: 2, diff: 1,
      stem: "Under IAS 28, an associate is an entity over which the investor has ________. Which words correctly complete this sentence?",
      options: ["control", "a majority of the votes", "joint ownership", "significant influence"],
      answer: 3,
      wrong: { 0: "Control makes a subsidiary, which is consolidated.", 1: "A majority of the votes normally gives control, not just influence.", 2: "Joint ownership is not the test IAS 28 uses." },
      why: "An associate is an entity over which the investor has significant influence: the power to take part in its financial and operating policy decisions without control or joint control.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4g-02", o: "a4g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are evidence that Vistett Co has significant influence over Wistrel Co?",
      options: ["Vistett has two members on Wistrel's board of eight", "Vistett and Wistrel regularly exchange senior managers", "Vistett buys goods from Wistrel at market prices now and then", "Vistett holds 9% of Wistrel's non-voting preference shares", "Vistett's directors once met Wistrel's chief executive"],
      answer: [0, 1],
      wrong: { 2: "Occasional trading at market prices is ordinary business; only material transactions suggest influence.", 3: "Non-voting shares give no say in Wistrel's policies.", 4: "A single meeting gives no part in policy-making." },
      why: "IAS 28 gives board representation and an interchange of managerial personnel as signs of significant influence, along with taking part in policy-making, material transactions and essential technical information.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4g-03", o: "a4g", type: "num", marks: 2, diff: 2,
      stem: "Astel Co bought 25% of the ordinary shares of Bispon Co for $1,200,000, giving it significant influence, when Bispon's retained earnings were $2,000,000. At the reporting date Bispon's retained earnings are $2,640,000. There has been no impairment. What is the investment in associate in Astel's consolidated statement of financial position? Give your answer to the nearest $.",
      answer: { value: 1360000, dp: 0, unit: "$" },
      steps: [
        "Post-acquisition retained earnings = $2,640,000 − $2,000,000 = $640,000.",
        "Astel's share = 25% x $640,000 = $160,000.",
        "Investment in associate = $1,200,000 + $160,000 = $1,360,000."
      ],
      why: "Under the equity method the investment is cost plus the investor's share of the associate's post-acquisition retained profits, less any impairment.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4g-04", o: "a4g", type: "mc", marks: 2, diff: 2,
      stem: "Why is an associate shown using the equity method rather than consolidated line by line?",
      options: ["The investor does not control the associate's assets and liabilities", "The associate usually makes losses", "The associate's statements are not audited", "Equity accounting gives the investor a higher profit"],
      answer: 0,
      wrong: { 1: "The method is the same whether the associate makes profits or losses.", 2: "Audit status has nothing to do with the accounting method.", 3: "The method is chosen to reflect influence, not to raise profit." },
      why: "Consolidation adds assets the parent controls. An investor with only significant influence controls none of them, so it shows one line for its share of the associate's net assets and one for its share of profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4g-05", o: "a4g", type: "mc", marks: 2, diff: 2,
      stem: "Cinkan Co bought 40% of Dirvent Co on 1 April 20X6, gaining significant influence. Dirvent's profit after tax for the year to 31 December 20X6 was $360,000, earned evenly. What is the share of profit of associate in Cinkan's consolidated statement of profit or loss for the year to 31 December 20X6?",
      options: ["$144,000", "$36,000", "$108,000", "$270,000"],
      answer: 2,
      wrong: { 0: "This takes a full year, though Dirvent was an associate for only nine months.", 1: "This takes three months, the period before the acquisition.", 3: "This takes all of Dirvent's profit for nine months, not Cinkan's 40% share." },
      why: "Share of profit = 40% x $360,000 x 9/12 = $108,000, as profit earned before 1 April belongs to the previous owners.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4g-06", o: "a4g", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about an associate in the investor's consolidated statements true or false?",
      rows: ["The associate's revenue is added to group revenue", "Dividends received from the associate are shown as investment income", "The investor's share of the associate's profit after tax is shown as one line", "Amounts owed between the group and the associate are cancelled"],
      cols: ["True", "False"],
      answer: [1, 1, 0, 1],
      why: "The equity method shows one investment line and one share of profit line. Dividends are already within the share of profit and reduce the investment. An associate is outside the group, so balances with it stay.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4g-07", o: "a4g", type: "mc", marks: 2, diff: 3,
      stem: "Estari Co owns 30% of its associate Fenkent Co. During the year Estari sold goods to Fenkent at a profit of $70,000. At the year end Fenkent still holds goods containing $50,000 of that profit. What is the unrealised profit adjustment in Estari's consolidated statements?",
      options: ["$50,000", "$15,000", "$35,000", "$21,000"],
      answer: 1,
      wrong: { 0: "This removes all of the profit in the goods held; with an associate only the investor's share is removed.", 2: "This removes the other investors' 70% share instead of Estari's 30%.", 3: "This takes 30% of all $70,000 of profit, though some of the goods have been sold on to outsiders." },
      why: "Only the investor's share of unrealised profit on trading with an associate is removed: 30% x $50,000 = $15,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4g-08", o: "a4g", type: "mc", marks: 2, diff: 1,
      stem: "Garvona Co holds 22% of the voting shares of Helvon Co. Nothing else is known. How is Helvon presumed to be treated?",
      options: ["As a subsidiary", "As an associate", "As a simple investment", "As part of the parent's own business"],
      answer: 1,
      wrong: { 0: "22% of the votes does not normally give power to direct Helvon.", 2: "A holding of 20% or more is presumed to give significant influence, unless shown otherwise.", 3: "Helvon is a separate company in which Garvona holds shares." },
      why: "IAS 28 presumes significant influence where an investor holds 20% or more of the voting power, unless it can clearly be shown otherwise.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4g-09", o: "a4g", type: "num", marks: 2, diff: 3,
      stem: "On the first day of the year Iltov Co paid $500,000 for 40% of Jinkis Co, giving it significant influence. For the year Jinkis made a profit after tax of $200,000 and paid dividends of $50,000. There has been no impairment. What is the investment in associate at the year end? Give your answer to the nearest $.",
      answer: { value: 560000, dp: 0, unit: "$" },
      steps: [
        "Share of profit = 40% x $200,000 = $80,000, added to the investment.",
        "Dividend received = 40% x $50,000 = $20,000, deducted from the investment.",
        "Investment = $500,000 + $80,000 − $20,000 = $560,000."
      ],
      why: "Under the equity method the investment rises by the investor's share of profit and falls by the dividends it receives, which are a return of part of that profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4g-10", o: "a4g", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1. A holding of 15% of the votes can give significant influence if the investor has a seat on the board and takes part in setting policy. 2. A holding of 25% of the votes always gives significant influence. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the 20% presumption can be rebutted if influence is clearly absent.", 2: "Statement 2 is wrong: 25% only raises a presumption.", 3: "Statement 1 is correct: influence decides, and the evidence can outweigh a holding below 20%." },
      why: "The 20% figure is a rebuttable presumption. What counts is whether the investor can take part in policy decisions, shown by board seats, policy-making and similar evidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4g-11", o: "a4g", type: "mc", marks: 2, diff: 2,
      stem: "Kestrin Co paid $900,000 for 35% of Lestrow Co. Since then Lestrow's retained earnings have grown by $300,000. The investment is now impaired by $45,000. What is the investment in associate?",
      options: ["$1,005,000", "$915,000", "$1,155,000", "$960,000"],
      answer: 3,
      wrong: { 0: "This leaves out the impairment.", 1: "This deducts the impairment twice.", 2: "This adds all of Lestrow's post-acquisition growth, not Kestrin's 35% share, and still deducts the impairment." },
      why: "Investment = cost $900,000 + 35% x $300,000 ($105,000) − impairment $45,000 = $960,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4g-12", o: "a4g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following increase the carrying amount of an investment in an associate under the equity method?",
      options: ["The investor's share of the associate's profit after tax", "The investor's share of the associate's revaluation gains", "Dividends received from the associate", "An impairment of the investment", "The investor's share of unrealised profit on sales to the associate"],
      answer: [0, 1],
      wrong: { 2: "Dividends received reduce the investment: they are paid out of profits already added.", 3: "An impairment reduces the carrying amount.", 4: "Unrealised profit is deducted, not added." },
      why: "The investment tracks the investor's share of the associate's net assets: profits and other gains such as revaluations add to it; dividends, impairment and unrealised profit reduce it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4g-13", o: "a4g", type: "mc", marks: 2, diff: 2,
      stem: "Under IFRS 18, where does the share of profit of an associate appear in the consolidated statement of profit or loss?",
      options: ["Within revenue, in the operating category", "In the financing category, after finance costs", "In the investing category, below operating profit", "Within income tax expense"],
      answer: 2,
      wrong: { 0: "The associate's revenue is not added, and equity-accounted results are excluded from the operating category.", 1: "The associate is an investment, not a source of finance for the group.", 3: "The share is already after the associate's tax, so it is not part of the group's tax charge." },
      why: "IFRS 18 places income and expenses from equity-accounted investments in the investing category: one line below operating profit and before profit before financing and income taxes.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4g-14", o: "a4g", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is NOT a feature of the equity method for an associate?",
      options: ["The investment is first recorded at cost", "The investor's share of post-acquisition profits is added to the investment", "The non-controlling interest in the associate is shown within group equity", "The investor's share of unrealised profit on sales to the associate is removed"],
      answer: 2,
      wrong: { 0: "Initial measurement at cost is the starting point of the equity method.", 1: "Adding the share of post-acquisition profits is the core of the method.", 3: "The investor's share of unrealised profit is eliminated." },
      why: "There is no non-controlling interest for an associate: only the investor's share of its net assets and profit is brought in, so nothing belongs to outside owners.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4g-15", o: "a4g", type: "mc", marks: 2, diff: 2,
      stem: "Maldix Co owns 30% of its associate Nambett Co, which made a profit after tax of $420,000 for the year. Nambett paid a dividend of $100,000, of which Maldix received its share. Maldix's investment income in its own statements includes that dividend. What income from Nambett appears in Maldix's consolidated statement of profit or loss?",
      options: ["Share of profit of $126,000 only", "Share of profit of $126,000 and dividend income of $30,000", "Dividend income of $30,000 only", "Share of profit of $96,000 only"],
      answer: 0,
      wrong: { 1: "This counts the dividend twice: it is part of the profit already shared.", 2: "This is the parent's own statements' treatment, not the equity method.", 3: "This deducts the dividend from the share of profit; dividends reduce the investment, not the profit shown." },
      why: "Share of profit = 30% x $420,000 = $126,000. The $30,000 dividend is removed from investment income, as it comes out of profit already counted, and it reduces the investment instead.",
      rev: ['solve', 'fact']
    },
    // Added 2026-11-24: an associate bought part-way through the year (examiner's report, Sep/Dec 2025), cases in the
    // specimen's style, and a grid whose rows share one answer
    {
      id: "a4g-16", o: "a4g", type: "num", marks: 2, diff: 2,
      stem: "On 1 April 20X6 Brennan Co bought 30% of the ordinary shares of Corvane Co for $2,400,000, giving it significant influence. Corvane's profit after tax for the year ended 31 December 20X6 was $1,200,000, earned evenly over the year. On 30 November 20X6 Corvane paid a dividend of $200,000. Brennan prepares consolidated statements to 31 December 20X6 and no impairment has arisen. What is the share of profit of associate in Brennan's consolidated statement of profit or loss for 20X6? Give your answer to the nearest $.",
      answer: { value: 270000, dp: 0, unit: "$" },
      steps: [
        "Corvane's profit after acquisition = $1,200,000 x 9/12 = $900,000 (1 April to 31 December).",
        "Brennan's share = 30% x $900,000 = $270,000.",
        "The dividend received (30% x $200,000 = $60,000) is not added: it reduces the investment, not the share of profit."
      ],
      why: "Under the equity method the investor takes its share of the associate's profit after tax earned since acquisition, so a mid-year purchase time-apportions the profit. Dividends from the associate are not also income.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4g-17", o: "a4g", type: "mc", marks: 2, diff: 2,
      stem: "Dawlish Co bought 40% of the ordinary shares of Elmsted Co on 1 July 20X5 for $1,500,000, giving it significant influence. Elmsted's profit after tax for the year ended 31 December 20X5 was $800,000, earned evenly. On 31 December 20X5 Elmsted paid a dividend of $100,000 out of its post-acquisition profits. There has been no impairment. What is the carrying amount of the investment in Elmsted in Dawlish's consolidated statement of financial position at 31 December 20X5?",
      options: ["$1,660,000", "$1,560,000", "$1,780,000", "$1,620,000"],
      answer: 3,
      wrong: { 0: "This adds the share of profit but does not deduct the dividend Dawlish received.", 1: "This deducts the whole dividend; Dawlish received only its 40% share, $40,000.", 2: "This takes a full year's share of profit ($320,000), though Elmsted was held for only six months." },
      why: "Cost $1,500,000 + share of post-acquisition profit 40% x $800,000 x 6/12 = $160,000 - dividend received 40% x $100,000 = $40,000 gives $1,620,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-15", o: "a4b", type: "mc", marks: 2, diff: 3,
      stem: "Ostrava Co holds 45% of the voting shares of Pellis Co. The other 55% are held by about 3,000 shareholders, none of whom holds more than 1%, and they have never acted together. At each of the last six annual meetings Ostrava's votes have decided who sits on Pellis's board, and Ostrava's nominees now make up most of it. How should Pellis be treated in Ostrava's consolidated financial statements?",
      options: [
        "As an associate, because Ostrava holds less than half of the votes",
        "As a subsidiary, because Ostrava has the practical ability to direct Pellis",
        "As a joint venture, because the other shareholders share in the decisions",
        "As a simple investment, because the shares are widely held"
      ],
      answer: 1,
      wrong: { 0: "Control does not need a majority of votes; a large holding among many small, scattered holders can give power.", 2: "Joint control needs a contractual arrangement and unanimous consent; there is none here.", 3: "Ostrava's holding gives it much more than a passive interest: it directs the board." },
      why: "Under IFRS 10 an investor with less than half the votes can have power when its holding is large compared with other holdings that are widely dispersed, so that it can direct the relevant activities in practice.",
      rev: ['solve', 'fact']
    },
    {
      id: "a4b-16", o: "a4b", type: "match", marks: 2, diff: 2,
      stem: "Parvel Co holds shares in four companies. Does Parvel control each of them, making it a subsidiary?",
      rows: [
        "Parvel holds 45% of the votes; one other investor holds the other 55%",
        "Parvel holds 30% of the votes and appoints 2 of the 7 directors",
        "Parvel holds 60% of the non-voting preference shares and no ordinary shares",
        "Parvel holds 50% of the votes and shares control with the other holder by contract"
      ],
      cols: ["Yes", "No"],
      answer: [1, 1, 1, 1],
      why: "None is a subsidiary. A single 55% holder controls the first; 30% with a minority of the board is significant influence; non-voting shares give no power; contractual joint control makes a joint venture, not a subsidiary.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-a4-01", area: "a", o: ["a4b", "a4c", "a4d", "a4e"],
      scenario: "Torvis Co prepares statements to 31 December 20X7. It is wholly owned by Gespel Co, which publishes consolidated statements under IFRS for public use. Torvis's shares are not listed, but its loan notes are traded on a public stock exchange. Torvis's holdings are shown below. Barmeth Co's year ends on 30 September, and preparing extra statements to 31 December is impracticable. Askona Co values inventory at weighted average cost, while the group uses first in, first out: Askona's closing inventory is $420,000, or $445,000 on a first in, first out basis. During 20X7 Askona sold goods to Torvis for $120,000 at a mark-up of 20% on cost, and Torvis still holds $36,000 of them at transfer price. Closing inventory is $610,000 for Torvis and $180,000 for Barmeth.",
      table: { caption: "Torvis Co's holdings at 31 December 20X7", head: ["Company", "Voting shares held", "Other rights"], rows: [["Askona Co", "75%", "None"], ["Barmeth Co", "40%", "Appoints 5 of the 9 directors"], ["Celvel Co", "30%", "2 of the 10 directors"], ["Dorvane Co", "12%", "None"]] },
      items: [
        {
          id: "mtq-a4-01-1", type: "match", marks: 2, diff: 1,
          stem: "How should each company be treated in Torvis's consolidated statements?",
          rows: ["Askona Co", "Barmeth Co", "Celvel Co", "Dorvane Co"],
          cols: ["Subsidiary", "Associate", "Simple investment"],
          answer: [0, 0, 1, 2],
          why: "A majority of the votes, or the right to appoint most of the board, gives control. 30% with board seats gives significant influence. 12% with no other rights gives neither.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Is Torvis exempt from preparing consolidated financial statements?",
          options: ["Yes, as Gespel publishes IFRS consolidated statements", "No, as its loan notes are traded in a public market", "Yes, as its shares are not listed and it is wholly owned", "No, as a wholly owned subsidiary can never be exempt"],
          answer: 1,
          wrong: { 0: "Gespel's statements meet one condition, but every condition must be met.", 2: "Its debt, not just its shares, must be off public markets.", 3: "Wholly owned subsidiaries are exactly those the exemption is for, when all conditions hold." },
          why: "A parent is exempt only if none of its debt or equity is traded in a public market. Torvis's traded loan notes remove the exemption, so it must consolidate.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-01-3", type: "mc", marks: 2, diff: 2,
          stem: "Barmeth is a subsidiary of Torvis. How should Barmeth's results be brought into the consolidated statements for 20X7?",
          options: ["Its statements to 30 September 20X7, without any adjustment for later events", "From its statements to 30 September 20X7, adjusted for significant transactions to 31 December", "Barmeth is left out until its year end matches Torvis's", "Barmeth must change its own year end to 31 December"],
          answer: 1,
          wrong: { 0: "Where a different date is used, significant transactions in the gap must be adjusted for.", 2: "A subsidiary is never left out because of a different year end.", 3: "IFRS 10 does not require the subsidiary to change its own year end." },
          why: "Where extra statements are impracticable, the subsidiary's latest statements may be used if the gap is no more than three months, here three, adjusted for significant transactions in between.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-01-4", type: "num", marks: 2, diff: 3,
          stem: "Askona and Barmeth are subsidiaries of Torvis; Celvel and Dorvane are not. What is inventory in Torvis's consolidated statement of financial position at 31 December 20X7? Give your answer to the nearest $.",
          answer: { value: 1229000, dp: 0, unit: "$" },
          steps: [
            "Askona's inventory at the group's policy = $445,000.",
            "Unrealised profit in goods Torvis holds = $36,000 x 20/120 = $6,000.",
            "Inventory = $610,000 + $445,000 + $180,000 − $6,000 = $1,229,000."
          ],
          why: "The group applies one cost formula, so Askona's inventory is restated, and profit on goods still held within the group is removed in full. Celvel and Dorvane are not consolidated.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-01-5", type: "mr", marks: 2, diff: 2,
          stem: "Askona and Barmeth are subsidiaries of Torvis, Celvel is an associate and Dorvane a simple investment. Which TWO of the following are removed on consolidation?",
          options: ["Askona's $120,000 of sales to Torvis", "Torvis's $80,000 of sales to Celvel", "A $50,000 loan from Torvis to Barmeth", "A $10,000 dividend Torvis received from Dorvane", "Askona's trade payables to outside suppliers"],
          answer: [0, 2],
          wrong: { 1: "Celvel is an associate, outside the group, so the sales stay; only Torvis's share of any unrealised profit is removed.", 3: "Dorvane is a simple investment outside the group, so the dividend is real investment income.", 4: "Amounts owed to outsiders are real liabilities of the group." },
          why: "Sales and loans between the parent and its subsidiaries are transactions within one economic entity, so they cancel. Dealings with an associate or an investment are with outsiders.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-a4-02", area: "a", o: ["a4a", "a4f", "a4g"],
      scenario: "On 1 January 20X8 Penkis Co acquired 1,600,000 of the 2,000,000 $1 ordinary shares of Rerdane Co. It issued one of its own shares for every two Rerdane shares bought, when its share price was $6.00, and it will pay $2,662,000 in cash on 1 January 20Y1. Its cost of capital is 10% a year. It paid legal fees of $120,000 for the purchase. At acquisition Rerdane's net assets had a carrying amount of $5,000,000; its plant was worth $300,000 more than its carrying amount, and it had an unrecorded brand with a fair value of $400,000. Penkis plans to close one of Rerdane's depots at a cost of $150,000. On the same day Penkis paid $1,500,000 for 30% of Teskor Co, gaining significant influence. For 20X8 Teskor made a profit after tax of $600,000 and paid dividends of $200,000. Penkis sold goods to Teskor in 20X8 at a profit of $40,000; Teskor still holds all of them.",
      items: [
        {
          id: "mtq-a4-02-1", type: "num", marks: 2, diff: 2,
          stem: "What is the consideration for the acquisition of Rerdane at 1 January 20X8? Give your answer to the nearest $.",
          answer: { value: 6800000, dp: 0, unit: "$" },
          steps: [
            "Shares issued = 1,600,000 ÷ 2 = 800,000; at $6.00 = $4,800,000.",
            "Deferred cash, three years away: $2,662,000 ÷ 1.10³ = $2,662,000 ÷ 1.331 = $2,000,000.",
            "The legal fees are expensed, not consideration.",
            "Consideration = $4,800,000 + $2,000,000 = $6,800,000."
          ],
          why: "Consideration is measured at fair value at the acquisition date: shares at market price and deferred cash at present value. Acquisition-related costs are expensed.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-02-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the fair value of Rerdane's identifiable net assets at 1 January 20X8?",
          options: ["$5,550,000", "$5,300,000", "$5,700,000", "$5,000,000"],
          answer: 2,
          wrong: { 0: "This deducts the depot closure, which Penkis only plans and which is not a liability at acquisition.", 1: "This leaves out the brand, an identifiable intangible recognised at fair value although Rerdane never recorded it.", 3: "This uses carrying amounts, not fair values." },
          why: "Net assets at fair value = $5,000,000 + plant uplift $300,000 + brand $400,000 = $5,700,000. Planned closure costs are not deducted.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-02-3", type: "mc", marks: 2, diff: 1,
          stem: "How are the $120,000 of legal fees treated in Penkis's consolidated statements?",
          options: ["Added to the consideration", "Added to goodwill as a separate item", "Deducted from share premium", "Charged as an expense in profit or loss"],
          answer: 3,
          wrong: { 0: "IFRS 3 does not allow acquisition-related costs to be part of the consideration.", 1: "Goodwill is a residual of consideration, NCI and net assets; fees are not added to it.", 2: "Only the costs of issuing shares are deducted from equity; legal fees for the purchase are not." },
          why: "Acquisition-related costs, such as legal and advisory fees, are expensed in the period they are incurred.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-02-4", type: "num", marks: 2, diff: 3,
          stem: "What is the investment in associate in Penkis's consolidated statement of financial position at 31 December 20X8? Penkis's share of the unrealised profit on its sales to Teskor is deducted from the investment, as Teskor holds the goods. Give your answer to the nearest $.",
          answer: { value: 1608000, dp: 0, unit: "$" },
          steps: [
            "Share of profit = 30% x $600,000 = $180,000.",
            "Dividend received = 30% x $200,000 = $60,000.",
            "Unrealised profit, Penkis's share = 30% x $40,000 = $12,000.",
            "Investment = $1,500,000 + $180,000 − $60,000 − $12,000 = $1,608,000."
          ],
          why: "The equity method adds the investor's share of post-acquisition profit, deducts dividends received and removes the investor's share of unrealised profit on its sales to the associate.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a4-02-5", type: "match", marks: 2, diff: 2,
          stem: "Are these statements about Penkis's consolidated statements for 20X8 true or false?",
          rows: ["Rerdane's plant is included in full, at its fair value at acquisition less depreciation", "Teskor's revenue is added to group revenue", "Penkis's share of Teskor's dividend is shown as investment income", "20% of Rerdane's net assets belongs to the non-controlling interest, shown in equity"],
          cols: ["True", "False"],
          answer: [0, 1, 1, 0],
          why: "A subsidiary's assets are added in full at their cost to the group, with the outside share in equity. An associate gives one line of share of profit; its dividends are already within that share.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
