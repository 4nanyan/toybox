// ACCA FA part H2: Associates. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).h2 = {
  lessons: {
    h2a: {
      cap: "Significant influence",
      tldr: "An associate is an entity the investor can influence but not control, usually shown by holding 20% to 50% of the voting power.",
      icon: "handshake",
      points: [
        { h: "Significant influence", t: "The power to **take part in** an investee's financial and operating policy decisions, **without controlling** them. The investor has a voice, not the final word." },
        { h: "The 20% presumption", t: "Holding **20% or more** of the voting power is **presumed** to give significant influence; under 20% is presumed not to. Either presumption gives way if the facts clearly show otherwise." },
        { h: "The signs", t: "**A seat on the board**, taking part in policy-making (dividends included), **material transactions** between the two, **exchange of managers**, or supplying **essential technical information**." },
        { h: "Not control", t: "Over 50% of the voting power, or other power to direct the policies, is **control**: the investee is a **subsidiary** and is consolidated in full, not equity accounted." },
        { h: "Trade investment", t: "A holding with **no significant influence** (often a small one bought for dividends or gain) is a simple investment, not an associate." },
        { h: "Outside the group", t: "The **group** is the parent and its subsidiaries. An associate is **not** a member: its assets, liabilities, income and expenses are never added line by line." },
        { h: "Balances are kept", t: "Because the associate is outside the group, sales to it and balances owed by or to it are **not cancelled** on consolidation, unlike those with a subsidiary." }
      ],
      visual: {
        kind: "compare", title: "What the holding gives the investor",
        cols: ["Usual holding", "Investor has", "In the group statements"],
        rows: [
          { h: "Subsidiary", cells: ["Over 50% of votes", "Control", "Consolidated line by line"] },
          { h: "Associate", cells: ["20% to 50% of votes", "Significant influence", "Equity method, one line"] },
          { h: "Trade investment", cells: ["Under 20% of votes", "No significant influence", "Simple investment"] }
        ]
      },
      terms: [
        { t: "Associate", d: "An entity over which the investor has significant influence and which is not its subsidiary." },
        { t: "Significant influence", d: "The power to take part in an investee's financial and operating policy decisions without control over them." },
        { t: "Control", d: "The power to direct an investee's policies to gain returns from it; it makes the investee a subsidiary." },
        { t: "Trade investment", d: "A holding in shares that gives the investor neither control nor significant influence." },
        { t: "Group", d: "A parent and all its subsidiaries; associates are linked to the group but are not part of it." }
      ],
      example: {
        scenario: "Corran Co holds shares in three companies: 70% of Ashby Co, 15% of Belvoir Co (with two of five seats on its board) and 25% of Cleeve Co, where it is refused any board seat and any information beyond what the law requires.",
        steps: [
          "Ashby: 70% of the votes gives control, so Ashby is a subsidiary.",
          "Belvoir: under 20% suggests no influence, but two board seats clearly show a part in policy decisions, so Belvoir is an associate.",
          "Cleeve: 25% suggests influence, but being shut out of the board and of information clearly shows Corran cannot take part in decisions.",
          "So the 20% presumption is rebutted and Cleeve is a trade investment."
        ],
        answer: "Ashby is consolidated, Belvoir is equity accounted as an associate and Cleeve is held as a simple investment."
      },
      traps: [
        { wrong: "20% to 50% always means an associate.", right: "It is only a presumption; the facts of influence decide." },
        { wrong: "Under 20% can never be an associate.", right: "Board seats or other clear signs of influence can make it one." },
        { wrong: "An associate is part of the group.", right: "The group is the parent and its subsidiaries; the associate sits outside it." },
        { wrong: "Balances with an associate are cancelled.", right: "Only intra-group balances are cancelled; amounts owed by an associate stay in receivables." }
      ],
      check: {
        q: "An investor holds 35% of a company's voting shares and appoints two of its six directors. What is the company?",
        options: ["A subsidiary", "An associate", "A trade investment"],
        answer: 1,
        why: "35% and board seats give significant influence without control, so the company is an associate."
      }
    },
    h2b: {
      cap: "The equity method",
      tldr: "An associate is shown as one investment: cost plus the investor's share of its profits since purchase, less any impairment.",
      icon: "layers",
      points: [
        { h: "The idea", t: "The investor reports its **share of what the associate earns**, not just the dividends it is paid, because its influence lets it affect those earnings. It is accounted for on one line, not line by line." },
        { h: "Start at cost", t: "The investment is first recorded at **cost**: what was paid for the shares. Any goodwill stays **inside** this figure and is never shown separately." },
        { h: "Add the share of profit", t: "The investment rises by the investor's **% of the associate's post-acquisition profit**; pre-acquisition profits were paid for in the cost. The entry: **Dr Investment in associate, Cr Share of profit of associate**." },
        { h: "Bought during the year", t: "Only profit earned **after** the shares were bought is shared: time-apportion the year's profit after tax to the months held." },
        { h: "Statement of financial position", t: "**Investment in associate = cost + share of post-acquisition retained earnings - impairment to date**, shown as one figure in **non-current assets**." },
        { h: "Statement of profit or loss", t: "One line, **share of profit of associate**: the investor's % of the associate's **profit after tax**, less any impairment of the year. Its revenue and costs are not added." },
        { h: "Dividends", t: "A dividend from the associate pays out profit the investor has already counted in its share of profit, so in the group statements it **reduces** the investment. The parent's dividend income is replaced by the share of profit." },
        { h: "Retained earnings", t: "Group retained earnings include the investor's share of the associate's **post-acquisition** retained earnings, less impairment. There is **no non-controlling interest** for an associate." }
      ],
      visual: {
        kind: "flow", title: "Investment in associate, year by year",
        steps: [
          { h: "Cost", t: "What was paid for the shares, goodwill included" },
          { h: "Add share of profit", t: "Investor's % of post-acquisition profit after tax" },
          { h: "Less dividends", t: "Cash received takes value out of the investment" },
          { h: "Less impairment", t: "Any fall in the investment's recoverable amount" },
          { h: "Carrying amount", t: "One line in non-current assets" }
        ]
      },
      terms: [
        { t: "Equity method", d: "Recording an associate at cost and adjusting it for the investor's share of the associate's later profits and losses." },
        { t: "Investment in associate", d: "The one figure for an associate in the consolidated statement of financial position, in non-current assets." },
        { t: "Share of profit of associate", d: "The investor's % of the associate's profit after tax, shown as one line in consolidated profit or loss." },
        { t: "Post-acquisition retained earnings", d: "The associate's retained earnings now less its retained earnings when the investor bought its shares." },
        { t: "Impairment", d: "A fall in the investment's recoverable amount below its carrying amount, written off against group retained earnings." }
      ],
      example: {
        scenario: "Dunmore Co paid $80,000 for 30% of Ellery Co when Ellery's retained earnings were $50,000. A year later they are $90,000; Ellery's profit after tax for that year was $52,000 and it paid a dividend of $12,000. No impairment.",
        steps: [
          "Post-acquisition retained earnings: $90,000 - $50,000 = $40,000 (profit $52,000 less dividend $12,000).",
          "Investor's share: 30% x $40,000 = $12,000.",
          "Investment in associate: $80,000 + $12,000 = $92,000.",
          "Check another way: $80,000 + 30% x $52,000 ($15,600) - dividend received 30% x $12,000 ($3,600) = $92,000.",
          "Share of profit of associate: 30% x $52,000 = $15,600.",
          "Dunmore's own dividend income of $3,600 is left out of the consolidated profit, replaced by the $15,600 share."
        ],
        answer: "Investment in associate $92,000 in non-current assets; share of profit of associate $15,600 in consolidated profit or loss."
      },
      traps: [
        { wrong: "Add the share of all the associate's retained earnings.", right: "Only post-acquisition earnings: pre-acquisition ones were paid for in the cost." },
        { wrong: "Share of profit is the dividend received.", right: "It is the % of profit after tax, whether paid out or not." },
        { wrong: "Add the associate's revenue and expenses to the group's.", right: "Only one line, the share of profit, goes into consolidated profit or loss." },
        { wrong: "Show a non-controlling interest for the associate.", right: "Nothing of the associate is consolidated, so there is no NCI." },
        { wrong: "Dividends received increase the investment.", right: "They reduce it: value has moved from the associate to the investor as cash." }
      ],
      check: {
        q: "Under the equity method, at what amount is an investment in an associate first recognised?",
        options: ["At cost", "At the associate's total net assets", "At the dividends expected"],
        answer: 0,
        why: "The investment starts at cost and is then adjusted for the investor's share of post-acquisition profits and any impairment."
      }
    }
  },
  questions: [
    // h2a: significant influence, recognising an associate
    {
      id: "h2a-01", o: "h2a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following describes significant influence?",
      options: [
        "A voice in an investee's policy decisions, short of control",
        "The power to direct an investee's policies so as to gain returns from it",
        "Control shared by agreement, with key decisions needing everyone's consent",
        "The ownership of 20% or more of an investee's voting shares in every case"
      ],
      answer: 0,
      wrong: { 1: "This is control, which makes the investee a subsidiary, not an associate.", 2: "This is joint control by contract, not significant influence.", 3: "20% only creates a presumption of significant influence; it is not the definition and can be rebutted." },
      why: "Significant influence is the power to participate in the financial and operating policy decisions of an investee, short of control or joint control over those policies.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2a-02", o: "h2a", type: "match", marks: 2, diff: 1,
      stem: "Halvergate Co holds shares in four companies. How should each holding be classified?",
      rows: [
        "Holds 65% of the voting shares",
        "Holds 30% of the voting shares and appoints one of six directors",
        "Holds 6% of the voting shares and has no say in any policy",
        "Holds 18% of the voting shares and appoints two of five directors"
      ],
      cols: ["Subsidiary", "Associate", "Trade investment"],
      answer: [0, 1, 2, 1],
      why: "Over 50% gives control (subsidiary). 30% with a board seat gives significant influence (associate). 6% with no say is a trade investment. Two board seats show influence even below 20%, so the last is an associate.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2a-03", o: "h2a", type: "mc", marks: 2, diff: 1,
      stem: "An investor that holds 20% or more of the voting power of an investee is presumed to have ________, unless the contrary can be clearly shown. Which words correctly complete this sentence?",
      options: ["control", "joint control", "significant influence", "no influence"],
      answer: 2,
      wrong: { 0: "Control is presumed only above 50% of the voting power; 20% is the threshold for significant influence.", 1: "Joint control comes from a contractual agreement, not from a percentage holding.", 3: "No influence is presumed below 20%, not at 20% or more." },
      why: "IAS 28 presumes significant influence at 20% or more of the voting power. The presumption can be rebutted if it is clearly shown that the investor cannot take part in policy decisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2a-04", o: "h2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would usually show that an investor has significant influence over an investee?",
      options: [
        "It has a seat on the investee's board of directors",
        "It receives a dividend from the investee each year",
        "It has the right to appoint most of the investee's directors",
        "It takes part in setting the investee's dividend policy",
        "The investee's shares are listed on a stock exchange"
      ],
      answer: [0, 3],
      wrong: { 1: "Any shareholder receives dividends; this shows ownership, not influence over policy.", 2: "Appointing most of the directors gives control, making the investee a subsidiary.", 4: "A listing says nothing about the investor's power over the investee's policies." },
      why: "Board representation and taking part in policy-making, including decisions about dividends, are signs of significant influence: a voice in decisions without control.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2a-05", o: "h2a", type: "mc", marks: 2, diff: 3,
      stem: "Kestle Co owns 26% of the voting shares of Dorrow Co. Another investor owns 70% and runs Dorrow alone: Kestle's requests for a board seat have been refused, and it receives only the information that the law makes available to any shareholder. It is clearly shown that Kestle takes no part in any policy decision. How should Kestle treat Dorrow in its consolidated statements?",
      options: [
        "As an associate, because Kestle holds more than 20% of the shares",
        "As a subsidiary, because Kestle is its second largest shareholder",
        "As an associate, because a 70% holder cannot stop Kestle's influence",
        "As a trade investment, because the 20% presumption is rebutted"
      ],
      answer: 3,
      wrong: { 0: "20% only creates a presumption, and here it is clearly shown that Kestle has no part in decisions.", 1: "26% gives no control; the other investor's 70% holding controls Dorrow.", 2: "A majority holder does not always prevent influence, but here the facts show Kestle has none." },
      why: "The 20% presumption gives way when it is clearly shown that the investor cannot take part in policy decisions. With no board seat and no special information, Kestle has no significant influence.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2a-06", o: "h2a", type: "mc", marks: 2, diff: 2,
      stem: "Marlowe Co holds 15% of the voting shares of Penrith Co. It appoints two of Penrith's six directors and supplies the technical know-how that Penrith's production depends on. What is Penrith to Marlowe?",
      options: ["A trade investment, because the holding is under 20%", "A subsidiary, because Penrith depends on Marlowe's know-how", "A joint venture, because the directors share decisions", "An associate, because Marlowe has significant influence"],
      answer: 3,
      wrong: { 0: "Under 20% is only a presumption of no influence; board seats and essential know-how clearly show influence.", 1: "Depending on know-how does not give Marlowe the power to direct Penrith's policies, so there is no control.", 2: "A joint venture needs control shared by contract; nothing here says control is shared." },
      why: "Board representation and providing essential technical information are signs of significant influence, which outweigh the presumption that under 20% gives none.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2a-07", o: "h2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about associates true or false?",
      rows: [
        "An associate is a member of the group, as a subsidiary is",
        "An investor can have significant influence while holding under 20% of the shares",
        "A 40% holding always makes the investee an associate",
        "An investor with significant influence cannot direct the investee's policies alone"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "The group is the parent and its subsidiaries, so an associate is outside it. Influence can exist below 20% when shown by the facts, and a 40% holding may be rebutted or may give control through other rights. Influence is a voice, not control.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2a-08", o: "h2a", type: "mc", marks: 2, diff: 2,
      stem: "Statement 1: Sales between a parent and its associate are cancelled in full in the consolidated statement of profit or loss. Statement 2: An amount owed by an associate to the parent stays in consolidated receivables. Which statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the associate is outside the group, so trading with it is not cancelled.", 2: "Statement 1 is wrong: only trading between group members (parent and subsidiaries) is cancelled.", 3: "Statement 2 is correct: a balance owed by an associate is a real receivable of the group." },
      why: "Intra-group items are cancelled because the group cannot trade with or owe itself. An associate is not part of the group, so sales to it stay in revenue and amounts it owes stay in receivables.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2a-09", o: "h2a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following does NOT indicate that an investor has significant influence over an investee?",
      options: [
        "Managers moving between the investor and the investee",
        "The investor supplying essential technical information",
        "A 4% holding bought for gain, with no other link",
        "The investor having a seat on the investee's board"
      ],
      answer: 2,
      wrong: { 0: "An exchange of managerial staff is a sign of significant influence.", 1: "Providing essential technical information is a sign of significant influence.", 3: "Representation on the board is the most common sign of significant influence." },
      why: "A small holding held only for gain, with no board seat, staff exchange or other link, gives no part in policy decisions, so it is a trade investment.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2a-10", o: "h2a", type: "mc", marks: 2, diff: 2,
      stem: "Why is an associate equity accounted rather than consolidated line by line in the group statements?",
      options: [
        "Because the investor influences but does not control it",
        "Because its year end usually differs from the group's year end",
        "Because its shares are usually not traded on a stock market",
        "Because its results are too small to matter to the group"
      ],
      answer: 0,
      wrong: { 1: "Year ends can differ for subsidiaries too; it is not the reason for the method.", 2: "Whether shares are listed has no bearing on the accounting method.", 3: "Associates can be large; the method depends on influence, not size." },
      why: "Line-by-line consolidation shows the assets and liabilities the group controls. The investor cannot control the associate's assets, so it shows only its share of the associate's net assets and profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2a-11", o: "h2a", type: "match", marks: 2, diff: 2,
      stem: "In consolidated financial statements, which kind of investee does each feature belong to?",
      rows: [
        "Its assets and liabilities are added in full, line by line",
        "A non-controlling interest is shown for the shares the group does not own",
        "It is shown as one figure within non-current assets",
        "The investor's share of its profit is shown on one line"
      ],
      cols: ["Subsidiary", "Associate"],
      answer: [0, 0, 1, 1],
      why: "A subsidiary is controlled, so it is consolidated in full with a non-controlling interest for outside owners. An associate is equity accounted: one investment figure and one share-of-profit line.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2a-12", o: "h2a", type: "mc", marks: 2, diff: 1,
      stem: "Fendale Co holds 52% of the voting shares of Coombe Co and 25% of Ladd Co, with a seat on Ladd's board. How are they treated in Fendale's consolidated statements?",
      options: [
        "Coombe consolidated in full; Ladd by the equity method",
        "Both consolidated in full, with non-controlling interests",
        "Both by the equity method, as neither is wholly owned",
        "Coombe by the equity method; Ladd at cost as an investment"
      ],
      answer: 0,
      wrong: { 1: "Ladd is only influenced, not controlled, so it is not consolidated line by line.", 2: "A subsidiary need not be wholly owned: 52% gives control, so Coombe is consolidated.", 3: "This swaps the treatments: Coombe is controlled and Ladd is influenced." },
      why: "Over 50% of the votes gives control, so Coombe is a subsidiary and is consolidated. 25% with a board seat gives significant influence, so Ladd is an associate and is equity accounted.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2a-13", o: "h2a", type: "mc", marks: 2, diff: 1,
      stem: "A holding of less than 20% of an investee's voting power is presumed to give ________, unless significant influence can be clearly shown. Which words correctly complete this sentence?",
      options: ["significant influence", "control", "joint control", "no significant influence"],
      answer: 3,
      wrong: { 0: "Significant influence is presumed at 20% or more, not below it.", 1: "Control is presumed only with more than half of the voting power.", 2: "Joint control comes from a contract between investors, not from a percentage." },
      why: "Below 20% the investor is presumed not to have significant influence. Clear evidence, such as a board seat, can override that presumption.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2a-14", o: "h2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following statements about an associate are correct?",
      options: [
        "It is an entity over which the investor has significant influence",
        "It must be a company whose shares are listed",
        "It is not a subsidiary of the investor",
        "Its assets and liabilities are added line by line to the group's",
        "The investor must hold more than half of its shares"
      ],
      answer: [0, 2],
      wrong: { 1: "Any entity, listed or not, can be an associate.", 3: "That is how a subsidiary is treated; an associate is shown as one figure.", 4: "More than half the shares would normally give control, making it a subsidiary." },
      why: "An associate is an entity over which the investor has significant influence and which is neither a subsidiary nor a joint venture of the investor.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2a-15", o: "h2a", type: "match", marks: 2, diff: 3,
      stem: "Oakhurst Co owns 80% of Pell Co and 30% of Quarry Co, an associate. During the year Oakhurst sold goods to both, and at the year end each owed it money. How is each item treated in the consolidated statements?",
      rows: [
        "Oakhurst's sales of goods to Pell",
        "Oakhurst's sales of goods to Quarry",
        "The amount Pell owes Oakhurst",
        "The amount Quarry owes Oakhurst"
      ],
      cols: ["Cancelled", "Kept"],
      answer: [0, 1, 0, 1],
      why: "Pell is a subsidiary, so trading and balances with it are inside the group and cancelled. Quarry is an associate outside the group, so sales to it stay in revenue and its debt stays in receivables.",
      rev: ['solve', 'fact']
    },

    // h2b: the equity method
    {
      id: "h2b-01", o: "h2b", type: "num", marks: 2, diff: 1,
      stem: "Tilbury Co paid $120,000 for 25% of the shares of Rowan Co when Rowan's retained earnings were $80,000. At the reporting date Rowan's retained earnings are $200,000. There has been no impairment. What is the investment in associate in Tilbury's consolidated statement of financial position? Give your answer to the nearest $.",
      answer: { value: 150000, dp: 0, unit: "$" },
      steps: [
        "Post-acquisition retained earnings of Rowan: $200,000 - $80,000 = $120,000.",
        "Tilbury's share: 25% x $120,000 = $30,000.",
        "Investment in associate: $120,000 + $30,000 = $150,000."
      ],
      why: "Under the equity method the investment is cost plus the investor's share of post-acquisition retained earnings, less any impairment.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2b-02", o: "h2b", type: "mc", marks: 2, diff: 2,
      stem: "Gorsey Co holds 40% of Hadlow Co, an associate. What is the investment in associate in Gorsey's consolidated statement of financial position?",
      table: { caption: "Hadlow Co", head: ["Item", "$"], rows: [["Cost of Gorsey's 40% holding", "90,000"], ["Hadlow's retained earnings when the shares were bought", "50,000"], ["Hadlow's retained earnings at the reporting date", "85,000"], ["Impairment of the investment to date", "6,000"]] },
      options: ["$104,000", "$118,000", "$98,000", "$70,000"],
      answer: 2,
      wrong: { 0: "This leaves out the $6,000 impairment, which reduces the investment.", 1: "This takes 40% of all Hadlow's retained earnings ($34,000), including the pre-acquisition earnings paid for in the cost.", 3: "This deducts the share of post-acquisition earnings ($14,000) instead of adding it." },
      why: "Cost $90,000 + 40% x ($85,000 - $50,000) $14,000 - impairment $6,000 = $98,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2b-03", o: "h2b", type: "num", marks: 2, diff: 1,
      stem: "Bramley Co holds 35% of Corfe Co, an associate, throughout the year. Corfe's profit after tax for the year is $64,000 and it paid a dividend of $20,000. There is no impairment. What is the share of profit of associate in Bramley's consolidated statement of profit or loss? Give your answer to the nearest $.",
      answer: { value: 22400, dp: 0, unit: "$" },
      steps: [
        "Share of profit of associate = investor's % x associate's profit after tax.",
        "35% x $64,000 = $22,400.",
        "The dividend does not change this figure: it is part of the profit already counted."
      ],
      why: "The consolidated statement of profit or loss shows the investor's share of the associate's profit after tax, whether or not that profit is paid out as a dividend.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2b-04", o: "h2b", type: "mc", marks: 2, diff: 3,
      stem: "Ellwood Co bought 30% of Fenby Co on 1 April 20X5. Fenby's profit after tax for the year to 31 December 20X5 was $48,000, earned evenly over the year. There is no impairment. What is the share of profit of associate in Ellwood's consolidated statement of profit or loss for the year to 31 December 20X5?",
      options: ["$14,400", "$3,600", "$7,200", "$10,800"],
      answer: 3,
      wrong: { 0: "This takes 30% of the whole year's profit, including the three months before the shares were bought.", 1: "This takes 30% of the three months before acquisition (January to March) instead of the nine months after.", 2: "This uses six months instead of the nine months from 1 April to 31 December." },
      why: "Only profit earned after acquisition is shared: 30% x $48,000 x 9/12 = $10,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2b-05", o: "h2b", type: "mc", marks: 2, diff: 1,
      stem: "How does an associate's result appear in the consolidated statement of profit or loss?",
      options: [
        "Its revenue and expenses are added to the group's in full",
        "The investor's share of its revenue and expenses is added line by line",
        "Only the dividends the investor receives from it are shown",
        "One line, the investor's share of its profit after tax"
      ],
      answer: 3,
      wrong: { 0: "Full line-by-line addition is used for a subsidiary, which the group controls.", 1: "Adding a share of each line is not the equity method; the associate is shown on one line.", 2: "Dividends received are replaced by the share of profit, which reflects all the profit earned." },
      why: "The equity method brings in only the investor's share of the associate's profit after tax, on one line, usually after operating profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2b-06", o: "h2b", type: "match", marks: 2, diff: 2,
      stem: "Larch Co receives a cash dividend of $5,000 from its associate, Moss Co. In Larch's consolidated statements, how does the dividend affect each item?",
      rows: ["Investment in associate", "Consolidated cash", "Share of profit of associate"],
      cols: ["Increase", "Decrease", "No effect"],
      answer: [1, 0, 2],
      why: "The share of profit already includes the profit paid out, so the dividend changes nothing there. Cash comes into the group and the investment falls by the same amount, as value has moved from Moss to Larch.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2b-07", o: "h2b", type: "mc", marks: 2, diff: 2,
      stem: "Why does a dividend received from an associate reduce the investment in associate under the equity method?",
      options: [
        "Because it is treated as an impairment of the investment",
        "Because it is income of the group in that year",
        "Because it takes net assets out of the associate",
        "Because the associate can claim the cash back in a later year"
      ],
      answer: 2,
      wrong: { 0: "A dividend is not a loss of value of the investment; impairment is a separate review.", 1: "The group's income from the associate is its share of profit; the dividend is not counted again.", 3: "A dividend paid is a final distribution of profit; the investor never has to pay it back." },
      why: "The investment tracks the investor's share of the associate's net assets. Paying a dividend reduces the associate's net assets, and the investor now holds that value as cash instead.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2b-08", o: "h2b", type: "num", marks: 2, diff: 2,
      stem: "Westcott Co has no subsidiaries. Its own retained earnings are $300,000. It holds 25% of Yarrow Co, an associate, bought when Yarrow's retained earnings were $40,000; they are now $100,000. An impairment loss of $3,000 on the investment has been recognised to date. What are the retained earnings in Westcott's consolidated statement of financial position? Give your answer to the nearest $.",
      answer: { value: 312000, dp: 0, unit: "$" },
      steps: [
        "Yarrow's post-acquisition retained earnings: $100,000 - $40,000 = $60,000.",
        "Westcott's share: 25% x $60,000 = $15,000.",
        "Group retained earnings: $300,000 + $15,000 - $3,000 = $312,000."
      ],
      why: "Group retained earnings are the investor's own retained earnings plus its share of the associate's post-acquisition retained earnings, less impairment of the investment to date.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2b-09", o: "h2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the equity method true or false?",
      rows: [
        "Goodwill on buying an associate is shown separately in the consolidated statement of financial position",
        "The investment is first recognised at cost",
        "A non-controlling interest is calculated for the associate",
        "The investment rises as the associate makes profits after acquisition"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Goodwill on an associate stays inside the investment figure. The investment starts at cost and grows with the investor's share of post-acquisition profit. Nothing of the associate is consolidated, so there is no non-controlling interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2b-10", o: "h2b", type: "mc", marks: 2, diff: 2,
      stem: "Statement 1: The investor's share of the associate's pre-acquisition retained earnings is added to the cost of the investment. Statement 2: An impairment loss on the investment in associate reduces group retained earnings. Which statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: pre-acquisition earnings were paid for in the cost, so adding them would count them twice.", 2: "Statement 1 is wrong: only post-acquisition earnings are added.", 3: "Statement 2 is correct: the impairment is a loss of the group and reduces retained earnings." },
      why: "The investment is cost plus the share of post-acquisition retained earnings less impairment. The impairment is written off against group retained earnings.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2b-11", o: "h2b", type: "mc", marks: 2, diff: 2,
      stem: "On consolidation, Paxton Co's share of the profit of its associate for the year is $12,000. Which journal records it?",
      options: [
        "Dr Share of profit of associate $12,000, Cr Investment in associate $12,000",
        "Dr Investment in associate $12,000, Cr Share of profit of associate $12,000",
        "Dr Receivables $12,000, Cr Revenue $12,000",
        "Dr Investment in associate $12,000, Cr Cash $12,000"
      ],
      answer: 1,
      wrong: { 0: "Debit and credit are swapped: this would reduce the investment and record a loss.", 2: "The associate's profit is not revenue of the group, and nothing is owed by a customer.", 3: "No cash is paid: the investment grows by the share of profit earned, not by a payment." },
      why: "The investment (an asset) rises by the share of profit, so it is debited; the share of profit of associate is income in consolidated profit or loss, so it is credited.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2b-12", o: "h2b", type: "mc", marks: 2, diff: 3,
      stem: "Ravel Co has held 40% of Sorby Co for several years. In the year Sorby made a profit after tax of $55,000 and paid a dividend of $20,000. An impairment loss of $2,500 on the investment arose in the year. What figure is shown as the share of profit of associate, net of the year's impairment, in Ravel's consolidated statement of profit or loss?",
      options: ["$19,500", "$22,000", "$11,500", "$24,500"],
      answer: 0,
      wrong: { 1: "This leaves out the impairment loss of the year, which reduces the figure.", 2: "This deducts the dividend before taking 40%: 40% x $35,000 = $14,000, less $2,500. The share is of all the profit.", 3: "This adds the impairment loss instead of deducting it." },
      why: "Share of profit = 40% x $55,000 = $22,000, less the impairment of the year of $2,500 = $19,500. The dividend does not change the share of profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2b-13", o: "h2b", type: "mr", marks: 2, diff: 2,
      stem: "Kilner Co holds 30% of an associate. Which TWO of the following appear in Kilner's consolidated statement of financial position because of the associate?",
      options: [
        "A single figure, investment in associate, in non-current assets",
        "The associate's inventory added to the group's inventory",
        "A non-controlling interest for the 70% Kilner does not own",
        "Kilner's share of the associate's post-acquisition retained earnings within group retained earnings",
        "30% of the associate's receivables added to group receivables"
      ],
      answer: [0, 3],
      wrong: { 1: "The associate's assets are not consolidated line by line; only one investment figure is shown.", 2: "There is no non-controlling interest for an associate, as nothing of it is consolidated.", 4: "Adding a share of each asset is not the equity method; the associate is shown on one line." },
      why: "The equity method shows the associate as one investment figure, and Kilner's share of its post-acquisition earnings is included in group retained earnings.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2b-14", o: "h2b", type: "num", marks: 2, diff: 3,
      stem: "Thornby Co's consolidated statement of financial position shows an investment in associate of $86,000. Thornby holds 30% of the associate, whose retained earnings have grown by $70,000 since Thornby bought its shares. There has been no impairment. What did Thornby pay for its shares? Give your answer to the nearest $.",
      answer: { value: 65000, dp: 0, unit: "$" },
      steps: [
        "Investment in associate = cost + share of post-acquisition retained earnings - impairment.",
        "Share of post-acquisition retained earnings: 30% x $70,000 = $21,000.",
        "Cost = $86,000 - $21,000 - $0 = $65,000."
      ],
      why: "Working the equity-method formula backwards: the carrying amount less the investor's share of post-acquisition growth leaves the cost of the investment.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2b-15", o: "h2b", type: "mc", marks: 2, diff: 1,
      stem: "Under the equity method, an investment in an associate is first recognised at ________ and then adjusted for the investor's share of the associate's post-acquisition profits. Which words correctly complete this sentence?",
      options: ["the nominal value of the shares bought", "the fair value of all the associate's net assets", "cost", "the dividends expected from it"],
      answer: 2,
      wrong: { 0: "Nominal value is the face value printed on a share, not what the investor paid.", 1: "The associate's whole net assets belong mostly to other owners; the investment starts at what was paid.", 3: "Expected dividends are not a measure of the investment; dividends received later reduce it." },
      why: "The equity method starts from cost, the price paid for the shares, including any goodwill, and then adds the investor's share of post-acquisition results.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2b-16", o: "h2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT used in calculating the investment in associate in the consolidated statement of financial position?",
      options: [
        "The cost of the investment",
        "The investor's share of post-acquisition retained earnings",
        "Impairment of the investment to date",
        "The investor's share of the associate's revenue"
      ],
      answer: 3,
      wrong: { 0: "Cost is the starting point of the investment.", 1: "The share of post-acquisition retained earnings is added to cost.", 2: "Impairment to date is deducted." },
      why: "Investment in associate = cost + share of post-acquisition retained earnings - impairment to date. Revenue is not used: only the profit that remains after all costs and tax adds to net assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "h2b-17", o: "h2b", type: "match", marks: 2, diff: 2,
      stem: "Ferndale Co holds 30% of Gwent Co, an associate, and accounts for it by the equity method. Are these statements about Ferndale's consolidated financial statements true or false?",
      rows: [
        "The goodwill in the purchase price is included within the investment in associate",
        "Only Ferndale's share of Gwent's profit after tax appears in profit or loss",
        "Gwent's revenue is left out of the group's revenue",
        "Dividends received from Gwent reduce the investment in associate"
      ],
      cols: ["True","False"],
      answer: [0,0,0,0],
      why: "All four are true. Under the equity method the associate is one line in each statement: the investment, which includes any goodwill, and the share of profit after tax. Dividends received are a return of part of that share.",
      rev: ["solve", "fact"]
    },
    {
      id: "h2b-18", o: "h2b", type: "mc", marks: 2, diff: 2,
      stem: "Penarth Co bought 30% of Quay Co several years ago for $180,000, paying more than its share of Quay's net assets, so the price included goodwill. Quay is an associate. Since then Quay's retained earnings have risen by $100,000, and there has been no impairment. How do the investment and its goodwill appear in Penarth's consolidated statement of financial position?",
      options: [
        "Within an investment in associate of $210,000; no separate goodwill",
        "Within an investment in associate of $280,000; no separate goodwill",
        "As a separate goodwill line, with the investment at $210,000",
        "Within intangible assets, beside an investment of $180,000"
      ],
      answer: 0,
      wrong: { 1: "This adds all of Quay's post-acquisition profit; only Penarth's 30% share is added.", 2: "Goodwill on an associate is not shown on its own: it stays inside the single investment figure.", 3: "Goodwill on an associate is not added to intangible assets, and the investment must include the share of post-acquisition profits." },
      why: "The investment is cost plus the share of post-acquisition retained earnings: $180,000 + 30% x $100,000 = $210,000. Goodwill on an associate is part of this one figure, not a separate asset.",
      rev: ["solve", "fact"]
    },
    {
      id: "h2b-19", o: "h2b", type: "num", marks: 2, diff: 2,
      stem: "Ruthin Co has held 25% of Seren Co, an associate, for several years. For the year to 31 December 20X8 Seren made revenue of $640,000 and a profit after tax of $96,000, and paid a dividend of $40,000. There is no impairment. What is the share of profit of associate in Ruthin's consolidated statement of profit or loss? Give your answer to the nearest $.",
      answer: { value: 24000, dp: 0, unit: "$" },
      steps: [
        "Share of profit of associate = group % x associate's profit after tax.",
        "25% x $96,000 = $24,000.",
        "The dividend does not change the share of profit; it reduces the investment.",
        "Neither Seren's revenue nor its whole profit is added to the group's figures."
      ],
      why: "Under the equity method the consolidated statement of profit or loss shows one line: the investor's share of the associate's profit after tax, not the associate's total profit or the dividends received.",
      rev: ["solve", "fact"]
    },
    {
      id: "h2a-16", o: "h2a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about associates true or false?",
      rows: [
        "An associate is a subsidiary in which 20% to 50% is held",
        "Significant influence means the investor controls the entity",
        "An associate's assets are added line by line in the group's statements",
        "A holding of 20% or more always gives significant influence"
      ],
      cols: ["True","False"],
      answer: [1,1,1,1],
      why: "All four are false. An associate is not a subsidiary; significant influence is the power to take part in policy decisions, not control; associates are equity accounted; and 20% only raises a presumption, which can be rebutted.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-h2-01", area: "h", o: ["h2a", "h2b"],
      scenario: "Pelmore Co has for several years held 80% of the voting shares of Tavistock Co, and 30% of Rennick Co, which gives it two of the seven seats on Rennick's board. It also holds 8% of Linworth Co, with no board seat or other say in its policies. The figures for the year to 31 December 20X6 are below. An impairment loss of $4,000 on the investment in Rennick arose in the year; there was none before, and goodwill on Tavistock is not impaired. During the year Pelmore sold goods for $40,000 to Tavistock and for $25,000 to Rennick; all these goods had been sold on to outside customers by the year end. At 31 December 20X6 Tavistock owed Pelmore $8,000 and Rennick owed Pelmore $5,000. Pelmore's profit includes a dividend of $3,000 received from Rennick.",
      table: {
        caption: "Year to 31 December 20X6",
        head: ["Item", "Pelmore $", "Tavistock $", "Rennick $"],
        rows: [
          ["Revenue", "600,000", "300,000", "200,000"],
          ["Profit after tax", "90,000", "45,000", "36,000"],
          ["Dividend paid in the year", "-", "-", "10,000"],
          ["Retained earnings at 31 December 20X6", "250,000", "110,000", "100,000"],
          ["Retained earnings when Pelmore bought its shares", "-", "60,000", "40,000"],
          ["Cost of Pelmore's shares", "-", "160,000", "54,000"]
        ]
      },
      items: [
        {
          id: "mtq-h2-01-1", type: "match", marks: 2, diff: 1,
          stem: "How should Pelmore classify each holding in its consolidated financial statements?",
          rows: ["Tavistock Co (80%)", "Rennick Co (30%)", "Linworth Co (8%)"],
          cols: ["Subsidiary", "Associate", "Trade investment"],
          answer: [0, 1, 2],
          why: "80% gives control, so Tavistock is a subsidiary. 30% with board seats gives significant influence, so Rennick is an associate. 8% with no say gives neither, so Linworth is a trade investment.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-h2-01-2", type: "num", marks: 3, diff: 2,
          stem: "What is the investment in associate in Pelmore's consolidated statement of financial position at 31 December 20X6? Give your answer to the nearest $.",
          answer: { value: 68000, dp: 0, unit: "$" },
          steps: [
            "Rennick's post-acquisition retained earnings: $100,000 - $40,000 = $60,000.",
            "Pelmore's share: 30% x $60,000 = $18,000.",
            "Investment in associate: cost $54,000 + $18,000 - impairment $4,000 = $68,000."
          ],
          why: "Under the equity method the investment is cost plus the investor's share of post-acquisition retained earnings, less impairment to date.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-h2-01-3", type: "mc", marks: 3, diff: 2,
          stem: "What is the share of profit of associate, net of the impairment loss of the year, in Pelmore's consolidated statement of profit or loss for the year to 31 December 20X6?",
          options: ["$10,800", "$3,800", "$6,800", "$3,000"],
          answer: 2,
          wrong: { 0: "This is 30% of Rennick's profit after tax but leaves out the $4,000 impairment loss of the year.", 1: "This deducts the $10,000 dividend from the profit before taking 30%; the share is of the whole profit.", 3: "This is the dividend Pelmore received, which is replaced by the share of profit on consolidation." },
          why: "30% x $36,000 = $10,800, less the impairment loss of the year of $4,000 = $6,800.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-h2-01-4", type: "num", marks: 3, diff: 3,
          stem: "What are the consolidated retained earnings at 31 December 20X6? Give your answer to the nearest $.",
          answer: { value: 304000, dp: 0, unit: "$" },
          steps: [
            "Pelmore's own retained earnings: $250,000.",
            "Tavistock: 80% x ($110,000 - $60,000) = $40,000.",
            "Rennick: 30% x ($100,000 - $40,000) = $18,000.",
            "Less impairment of the investment in Rennick: $4,000.",
            "Consolidated retained earnings: $250,000 + $40,000 + $18,000 - $4,000 = $304,000."
          ],
          why: "Group retained earnings are the parent's own plus its share of each subsidiary's and associate's post-acquisition retained earnings, less impairment to date. Linworth, a trade investment, adds no share of its earnings.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-h2-01-5", type: "mc", marks: 2, diff: 2,
          stem: "What is the consolidated revenue for the year to 31 December 20X6?",
          options: ["$835,000", "$860,000", "$900,000", "$920,000"],
          answer: 1,
          wrong: { 0: "This also cancels the $25,000 of sales to Rennick, but the associate is outside the group, so those sales stay.", 2: "This does not cancel the $40,000 of sales to Tavistock, which are inside the group.", 3: "This adds 30% of Rennick's revenue ($60,000); an associate's revenue is never added line by line." },
          why: "$600,000 + $300,000 - $40,000 intra-group sales = $860,000. Sales to the associate are real sales to a party outside the group.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-h2-01-6", type: "match", marks: 2, diff: 2,
          stem: "Is each item included in, or left out of, Pelmore's consolidated financial statements?",
          rows: [
            "The $8,000 owed to Pelmore by Tavistock",
            "The $5,000 owed to Pelmore by Rennick",
            "Pelmore's dividend income of $3,000 from Rennick",
            "Rennick's revenue of $200,000"
          ],
          cols: ["Included", "Left out"],
          answer: [1, 0, 1, 1],
          why: "The amount Tavistock owes is intra-group and cancelled. Rennick is outside the group, so its debt stays in receivables. The dividend is replaced by the share of profit, and Rennick's revenue is never consolidated.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-h2-02", area: "h", o: ["h2a", "h2b", "h1c", "h1d"],
      scenario: "On 1 January 20X6 Ashcombe Co bought 75% of the shares of Brindle Co for $1,200,000 in cash, when Brindle's share capital was $800,000 and its retained earnings $300,000; the non-controlling interest was valued at its fair value of $380,000, and Brindle's assets were at fair value. Goodwill on Brindle has been impaired by $40,000 to date. On 1 January 20X7 Ashcombe bought 30% of Cowley Co for $450,000, which gives it two of the six seats on Cowley's board; the investment in Cowley has been impaired by $15,000, all in 20X8. During 20X8 Ashcombe sold goods to Brindle for $120,000 at cost plus 20%; a quarter of them were still in Brindle's inventory at 31 December 20X8. At that date Brindle owed Ashcombe $60,000 and Cowley owed Ashcombe $25,000. Cowley paid a dividend of $40,000 in 20X8.",
      table: { caption: "Retained earnings and profit ($'000)", head: ["Item", "Ashcombe", "Brindle", "Cowley"], rows: [
        ["Retained earnings at 31 December 20X8", 2100, 700, 500],
        ["Retained earnings when Ashcombe bought its shares", "-", 300, 200],
        ["Profit after tax for 20X8", 410, 160, 180]
      ] },
      items: [
        {
          id: "mtq-h2-02-1", type: "fill", marks: 5, diff: 2, unit: "$'000",
          stem: "Complete the workings for goodwill on Brindle and the non-controlling interest in Ashcombe's consolidated statement of financial position at 31 December 20X8.",
          lines: [
            { t: "Goodwill on Brindle", head: true },
            { t: "Consideration", v: 1200 },
            { t: "Non-controlling interest at acquisition", v: 380 },
            { t: "Less net assets of Brindle at acquisition", gap: { value: 1100, dp: 0 } },
            { t: "Goodwill at acquisition", gap: { value: 480, dp: 0 }, total: true },
            { t: "Less impairment to date", v: 40 },
            { t: "Goodwill at 31 December 20X8", gap: { value: 440, dp: 0 }, total: true },
            { t: "Non-controlling interest", head: true },
            { t: "At acquisition", v: 380 },
            { t: "Share of Brindle's post-acquisition retained earnings", gap: { value: 100, dp: 0 } },
            { t: "Less share of goodwill impairment (25% of $40,000)", v: 10 },
            { t: "Non-controlling interest at 31 December 20X8", gap: { value: 470, dp: 0 }, total: true }
          ],
          steps: [
            "All figures in $'000.",
            "Brindle's net assets at acquisition = share capital $800 + retained earnings $300 = $1,100.",
            "Goodwill = $1,200 + $380 - $1,100 = $480; less impairment $40 = $440.",
            "NCI share of post-acquisition retained earnings = 25% x ($700 - $300) = $100.",
            "NCI share of impairment (given) = 25% x $40 = $10: the NCI is at fair value, so it bears its share.",
            "NCI = $380 + $100 - $10 = $470."
          ],
          why: "Goodwill compares consideration plus the NCI at fair value with net assets at acquisition; with the NCI at fair value, impairment is shared 75:25.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-h2-02-2", type: "fill", marks: 5, diff: 3, unit: "$'000",
          stem: "Complete the workings for the investment in associate and the consolidated retained earnings in Ashcombe's consolidated statement of financial position at 31 December 20X8.",
          lines: [
            { t: "Investment in associate", head: true },
            { t: "Cost of 30% of Cowley", v: 450 },
            { t: "Share of Cowley's post-acquisition retained earnings", gap: { value: 90, dp: 0 } },
            { t: "Impairment of the investment ($15,000)", gap: { choose: ["Add", "Deduct"], answer: 1 } },
            { t: "Investment in associate", gap: { value: 525, dp: 0 }, total: true },
            { t: "Consolidated retained earnings", head: true },
            { t: "Ashcombe's retained earnings", v: 2100 },
            { t: "Unrealised profit in Brindle's inventory (deduct)", gap: { value: 5, dp: 0 } },
            { t: "The unrealised profit is taken from the retained earnings of", gap: { choose: ["Ashcombe", "Brindle"], answer: 0 } },
            { t: "Share of Brindle's post-acquisition retained earnings", gap: { value: 300, dp: 0 } },
            { t: "Less share of goodwill impairment (75% of $40,000)", v: 30 },
            { t: "Share of Cowley's post-acquisition retained earnings, less the impairment, as in the working above" },
            { t: "Consolidated retained earnings", gap: { value: 2440, dp: 0 }, total: true }
          ],
          steps: [
            "All figures in $'000.",
            "Cowley's post-acquisition retained earnings = $500 - $200 = $300; 30% = $90.",
            "Investment in associate = $450 + $90 - $15 impairment = $525.",
            "Profit on the sale = $120 x 20/120 = $20; a quarter still held = $5 unrealised.",
            "Ashcombe was the seller, so the $5 comes off Ashcombe's own retained earnings.",
            "Brindle: 75% x ($700 - $300) = $300.",
            "Goodwill impairment (given): 75% x $40 = $30.",
            "Cowley: $90, less the impairment of $15.",
            "Consolidated retained earnings = $2,100 - $5 + $300 - $30 + $90 - $15 = $2,440."
          ],
          why: "The associate is one line: cost plus the group's share of its post-acquisition retained earnings, less impairment. Group retained earnings are the parent's own, less unrealised profit on its sales, plus its share of post-acquisition retained earnings, less its share of impairment. A mark-up of 20% on cost is a profit of 20/120 of the selling price.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-h2-02-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the share of profit of associate, net of the impairment loss of the year, in Ashcombe's consolidated statement of profit or loss for 20X8?",
          options: ["$54,000", "$39,000", "$42,000", "$12,000"],
          answer: 1,
          wrong: { 0: "This is 30% of Cowley's profit after tax but leaves out the $15,000 impairment loss of 20X8.", 2: "This deducts Cowley's $40,000 dividend before taking 30%; the share is of the whole profit for the year.", 3: "This is the dividend Ashcombe received (30% of $40,000), which the share of profit replaces on consolidation." },
          why: "Share of profit of associate = 30% x $180,000 = $54,000, less the impairment loss of the year of $15,000 = $39,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h2-02-4", type: "match", marks: 3, diff: 2,
          stem: "Is each of these included in Ashcombe's consolidated statement of financial position at 31 December 20X8?",
          rows: [
            "The $60,000 that Brindle owes Ashcombe",
            "The $25,000 that Cowley owes Ashcombe",
            "30% of Cowley's inventory, added line by line",
            "All of Brindle's inventory, less the unrealised profit",
            "The non-controlling interest in Brindle",
            "A non-controlling interest for the 70% of Cowley held by others"
          ],
          cols: ["Yes", "No"],
          answer: [1, 0, 1, 0, 0, 1],
          why: "The amount Brindle owes is inside the group and cancelled. Cowley is outside the group, so its debt stays in receivables. An associate is one line, the investment, so none of its assets are added and no NCI is shown for it; a subsidiary is added in full with an NCI.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-h2-03", area: "h", o: ["h2a", "h2b", "h1c", "h1d", "h1e"],
      scenario: "Dunmore Co has held 80% of Elkstone Co since 1 January 20X4, when it paid $1,050,000 for the shares; at that date Elkstone's share capital was $600,000 and its retained earnings $400,000, its assets were at fair value, and the non-controlling interest was valued at its fair value of $280,000. On 1 April 20X8 Dunmore bought 25% of Farrow Co for $600,000, which gives it one of four seats on Farrow's board. The statements of profit or loss for the year ended 31 December 20X8 are below. During 20X8 Dunmore sold goods to Elkstone for $200,000 at cost plus 25%, and $50,000 of them (at selling price) were in Elkstone's inventory at the year end. Farrow's profit accrues evenly over the year and Farrow paid no dividend. There is no impairment. At 31 December 20X8 Dunmore's retained earnings were $1,800,000 and Elkstone's $900,000.",
      table: { caption: "Year ended 31 December 20X8 ($'000)", head: ["Item", "Dunmore", "Elkstone", "Farrow"], rows: [
        ["Revenue", 3600, 1500, 900],
        ["Cost of sales", "(2,160)", "(900)", "(540)"],
        ["Operating expenses", "(720)", "(300)", "(180)"],
        ["Income tax expense", "(180)", "(60)", "(36)"],
        ["Profit for the year", 540, 240, 144]
      ] },
      items: [
        {
          id: "mtq-h2-03-1", type: "fill", marks: 7, diff: 3, unit: "$'000",
          stem: "Complete Dunmore's consolidated statement of profit or loss for the year ended 31 December 20X8.",
          lines: [
            { t: "Revenue", gap: { value: 4900, dp: 0 } },
            { t: "Cost of sales", gap: { value: 2870, dp: 0 } },
            { t: "Gross profit", gap: { value: 2030, dp: 0 }, total: true },
            { t: "Operating expenses", gap: { value: 1020, dp: 0 } },
            { t: "Profit from operations", gap: { value: 1010, dp: 0 }, total: true },
            { t: "Share of profit of associate", gap: { value: 27, dp: 0 } },
            { t: "Profit before tax", gap: { value: 1037, dp: 0 }, total: true },
            { t: "Income tax expense", gap: { value: 240, dp: 0 } },
            { t: "Profit for the year", gap: { value: 797, dp: 0 }, total: true },
            { t: "Profit attributable to", head: true },
            { t: "Owners of Dunmore", gap: { value: 749, dp: 0 } },
            { t: "Non-controlling interest", gap: { value: 48, dp: 0 } }
          ],
          steps: [
            "All figures in $'000.",
            "Revenue = $3,600 + $1,500 - $200 intra-group = $4,900.",
            "Unrealised profit = $50 x 25/125 = $10.",
            "Cost of sales = $2,160 + $900 - $200 + $10 = $2,870; gross profit = $4,900 - $2,870 = $2,030.",
            "Operating expenses = $720 + $300 = $1,020; profit from operations = $2,030 - $1,020 = $1,010.",
            "Share of profit of associate = 25% x $144 x 9/12 = $27; profit before tax = $1,037.",
            "Income tax = $180 + $60 = $240 (Farrow's tax is inside its share of profit); profit for the year = $797.",
            "NCI = 20% x Elkstone's $240 = $48 (Dunmore was the seller, so the unrealised profit is all the owners'); owners = $797 - $48 = $749."
          ],
          why: "A subsidiary's results are added line by line and intra-group sales cancelled, with the unrealised profit added to cost of sales. An associate is one line, the group's share of its profit after tax since it became an associate. The NCI shares only in the subsidiary's profit.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-h2-03-2", type: "fill", marks: 5, diff: 2, unit: "$'000",
          stem: "Complete these workings on Elkstone for Dunmore's consolidated statement of financial position at 31 December 20X8.",
          lines: [
            { t: "Goodwill on Elkstone", head: true },
            { t: "Consideration", v: 1050 },
            { t: "Non-controlling interest at acquisition, at fair value", v: 280 },
            { t: "Less net assets of Elkstone at acquisition", gap: { value: 1000, dp: 0 } },
            { t: "Goodwill", gap: { value: 330, dp: 0 }, total: true },
            { t: "Elkstone's post-acquisition retained earnings", head: true },
            { t: "Retained earnings at 31 December 20X8", v: 900 },
            { t: "Less retained earnings at acquisition", v: 400 },
            { t: "Post-acquisition retained earnings", gap: { value: 500, dp: 0 }, total: true },
            { t: "Dunmore's share, for consolidated retained earnings", gap: { value: 400, dp: 0 } },
            { t: "Non-controlling interest", head: true },
            { t: "At acquisition", v: 280 },
            { t: "Share of Elkstone's post-acquisition retained earnings", gap: { value: 100, dp: 0 } },
            { t: "Non-controlling interest at 31 December 20X8", gap: { value: 380, dp: 0 }, total: true }
          ],
          steps: [
            "All figures in $'000.",
            "Net assets at acquisition = share capital $600 + retained earnings $400 = $1,000.",
            "Goodwill = $1,050 + $280 - $1,000 = $330; there is no impairment.",
            "Post-acquisition retained earnings = $900 - $400 = $500.",
            "Dunmore's share = 80% x $500 = $400.",
            "NCI share = 20% x $500 = $100; NCI = $280 + $100 = $380.",
            "Dunmore was the seller, so the unrealised profit comes off Dunmore's own retained earnings and does not reduce the NCI."
          ],
          why: "Goodwill compares the consideration plus the NCI at fair value with the subsidiary's net assets at acquisition. Only retained earnings made since acquisition are shared between the group and the NCI, in the ratio of their holdings.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-h2-03-3", type: "match", marks: 3, diff: 2,
          stem: "Is each of these included in Dunmore's consolidated statement of profit or loss for the year ended 31 December 20X8?",
          rows: [
            "Farrow's revenue, in full or as 25% of it",
            "25% of Farrow's profit for April to December 20X8",
            "The $200,000 of sales from Dunmore to Elkstone",
            "Elkstone's revenue for the whole year",
            "A share of Farrow's profit for January to March 20X8",
            "The non-controlling interest's 20% share of Elkstone's profit"
          ],
          cols: ["Yes", "No"],
          answer: [1, 0, 1, 0, 1, 0],
          why: "An associate's revenue and costs are never added; only the group's share of its profit after tax since acquisition, so January to March is left out. Intra-group sales cancel, a subsidiary held all year is added in full, and the NCI's share of its profit is shown.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
