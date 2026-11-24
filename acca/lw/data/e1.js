// ACCA LW part E1: Share capital. Original content (see acca/tools/FORMAT.md).
(window.ACCA_LW_DATA = window.ACCA_LW_DATA || {}).e1 = {
  lessons: {
    e1a: {
      cap: "Meanings of capital",
      tldr: "Share capital is measured at nominal value as issued, called-up and paid-up; a member's liability is what is still unpaid.",
      icon: "layers",
      points: [
        { h: "Nominal value", t: "Every share has a **nominal (par) value** fixed when it is created, such as $1. Share capital is counted at nominal value, whatever price the shares were sold for." },
        { h: "Issued capital", t: "**Issued (allotted) capital** is the total nominal value of the shares the company has actually issued to its members." },
        { h: "Called-up capital", t: "**Called-up capital** is the part of the issued capital that the company has asked its members to pay so far. What it has not yet asked for is **uncalled capital**." },
        { h: "Paid-up capital", t: "**Paid-up capital** is the part of the called-up capital the members have actually paid. A share is **fully paid** when its whole nominal value has been paid, **partly paid** if not." },
        { h: "Reserve capital", t: "A company may resolve that some uncalled capital will be called **only if the company is wound up**. That is **reserve capital**: a fund kept back for creditors." },
        { h: "Authorised capital", t: "Older laws made a company state a ceiling, its **authorised capital**. Many systems have dropped the need, though a constitution may still set a limit on the shares that can be issued." },
        { h: "Members' liability", t: "In a company limited by shares, a member can be made to pay **only what is unpaid** on their shares. Once shares are fully paid, the member owes nothing more for the company's debts." },
        { h: "Loan capital", t: "**Loan capital** is money the company has **borrowed**, for example through debentures. It is a debt, not part of the share capital." }
      ],
      visual: {
        kind: "flow", title: "From issued to paid-up",
        steps: [
          { h: "Issued", t: "Nominal value of all shares allotted" },
          { h: "Called-up", t: "The part members have been asked to pay" },
          { h: "Paid-up", t: "The part members have actually paid" },
          { h: "Still owed", t: "Unpaid calls and uncalled capital: the members' remaining liability" }
        ]
      },
      terms: [
        { t: "Nominal value", d: "The fixed face value given to a share when it is created, also called its par value." },
        { t: "Issued capital", d: "The total nominal value of the shares a company has allotted to its members." },
        { t: "Called-up capital", d: "The part of the issued capital the company has asked its members to pay." },
        { t: "Paid-up capital", d: "The part of the called-up capital that members have actually paid." },
        { t: "Uncalled capital", d: "The part of the nominal value of issued shares that the company has not yet asked members to pay." },
        { t: "Reserve capital", d: "Uncalled capital that the company has resolved to call only if it is wound up." },
        { t: "Partly paid share", d: "A share on which part of the nominal value has not yet been paid." }
      ],
      example: {
        scenario: "Kestrel Ltd has issued 100,000 shares of $1 each and has called 80c a share. Every member has paid the call except Una, who holds 5,000 shares and has paid nothing.",
        steps: [
          "Issued capital: 100,000 shares x $1 = $100,000.",
          "Called-up capital: 100,000 x 80c = $80,000; the other 20c a share is uncalled.",
          "Paid-up capital: $80,000 less Una's unpaid call of 5,000 x 80c ($4,000) = $76,000.",
          "Una's liability: the $4,000 called plus her share of the uncalled 20c (5,000 x 20c = $1,000)."
        ],
        answer: "Kestrel's capital is $100,000 issued, $80,000 called up and $76,000 paid up; Una can be made to pay up to $5,000 and no more."
      },
      traps: [
        { wrong: "Share capital is what the shares are worth on the market.", right: "It is counted at nominal value; market value is a different thing." },
        { wrong: "Called-up and paid-up capital are the same.", right: "Called-up is what has been asked for; paid-up is what has been received." },
        { wrong: "Loan capital is a kind of share capital.", right: "It is borrowed money, a debt owed to lenders." },
        { wrong: "Members of a limited company never have to pay anything more.", right: "They can be made to pay whatever is still unpaid on their shares." }
      ],
      check: {
        q: "Which term means the part of issued capital the members have actually paid?",
        options: ["Paid-up capital", "Called-up capital", "Reserve capital"],
        answer: 0,
        why: "Paid-up capital is what has actually been received; called-up is what has been asked for, and reserve capital can be called only in a winding up."
      }
    },
    e1b: {
      cap: "Classes of shares",
      tldr: "Shares rank equally unless their terms differ: ordinary shares take the risk and the votes, preference shares a prior fixed dividend.",
      icon: "layers",
      points: [
        { h: "Equal unless stated", t: "All shares carry **equal rights** unless the constitution or the terms of issue say otherwise. Shares whose rights differ form a separate **class**: a company may have several classes of **ordinary** shares, such as A and B shares." },
        { h: "Ordinary shares", t: "**Ordinary (equity) shares** normally carry **votes**, a dividend only once one is **declared** after any preference dividend, and the **residue** of the assets in a winding up. Most risk, most reward." },
        { h: "Preference dividend", t: "**Preference shares** carry a fixed dividend paid **before** any ordinary dividend. It is presumed **cumulative** (missed years are carried forward) unless stated to be **non-cumulative**." },
        { h: "Still not a debt", t: "Even a preference dividend must be **declared** and paid out of **distributable profits**. Until then the holder cannot sue for it." },
        { h: "Capital and surplus", t: "Priority for return of capital exists **only if the terms give it**. Where the terms set out the rights, they are **exhaustive**: no extra share of surplus profits or assets unless stated (**Scottish Insurance v Wilsons & Clyde Coal**, 1949)." },
        { h: "Votes", t: "Preference shares usually carry **no vote**, or a vote only in set cases such as dividend arrears, because their **terms** say so." },
        { h: "Other classes", t: "**Redeemable** shares are issued on terms that the company will or may buy them back; **deferred** (founders') shares are paid only after the others; **non-voting** ordinary shares give income without control." },
        { h: "Treasury shares", t: "Shares a company has **bought back** out of **distributable profits** and keeps, instead of cancelling, are **treasury shares**. While held they carry **no vote and no dividend**; the company may later sell, transfer for an employee scheme or cancel them." }
      ],
      visual: {
        kind: "compare", title: "The main classes",
        cols: ["Ordinary", "Preference", "Treasury"],
        rows: [
          { h: "Dividend", cells: ["Whatever is declared, after preference", "Fixed rate, paid first", "None while held"] },
          { h: "Missed dividends", cells: ["Lost", "Carried forward if cumulative", "Not relevant"] },
          { h: "Votes", cells: ["Usually yes", "Usually none or limited", "None while held"] },
          { h: "Winding up", cells: ["The residue, last", "Capital first only if stated", "Not relevant"] }
        ]
      },
      terms: [
        { t: "Class of shares", d: "A group of shares carrying the same rights, which differ from the rights of other shares in the company." },
        { t: "Ordinary shares", d: "Shares that normally carry votes, a dividend after preference shares, and the remaining assets in a winding up." },
        { t: "Preference shares", d: "Shares with a fixed dividend paid before any ordinary dividend, and any other priority their terms give." },
        { t: "Cumulative dividend", d: "A preference dividend that, if not paid in a year, is carried forward and paid before ordinary dividends later." },
        { t: "Redeemable shares", d: "Shares issued on terms that the company will or may buy them back." },
        { t: "Treasury shares", d: "A company's own shares that it has bought back and holds, with their votes and dividends suspended." }
      ],
      example: {
        scenario: "Hartsell Ltd has 7% cumulative preference shares and ordinary shares. It paid no dividends in 2024 and 2025 because it had no distributable profits. In 2026 it has enough profit and the board wants to pay an ordinary dividend.",
        steps: [
          "The preference dividend is cumulative, so the missed 7% for 2024 and 2025 is carried forward.",
          "Before any ordinary dividend, the preference holders must receive the arrears (14%) and the 2026 dividend (7%).",
          "Only what remains of the distributable profits can go to the ordinary shareholders."
        ],
        answer: "Hartsell must pay the preference holders 21% of nominal value before the ordinary shareholders can receive anything."
      },
      traps: [
        { wrong: "Preference holders can sue for an unpaid dividend.", right: "No dividend is owed until it is declared out of distributable profits." },
        { wrong: "Ordinary shares always carry votes, and a company has only one class of them.", right: "A company, public or private, may issue several classes of ordinary shares, including non-voting ordinary shares." },
        { wrong: "Preference shares always rank first for capital.", right: "Only if their terms give that priority." },
        { wrong: "A preference dividend is non-cumulative unless stated.", right: "It is presumed cumulative unless the terms say otherwise." },
        { wrong: "Treasury shares vote with the directors.", right: "Their votes and dividends are suspended while the company holds them." }
      ],
      check: {
        q: "If its terms are silent, the dividend on a preference share is presumed to be:",
        options: ["Cumulative", "Non-cumulative", "Participating"],
        answer: 0,
        why: "Missed preference dividends are presumed to be carried forward unless the terms say they are non-cumulative."
      }
    },
    e1c: {
      cap: "Changing class rights",
      tldr: "Class rights can be varied only with the consent of that class, and dissenting holders may ask the court to cancel the change.",
      icon: "shield",
      points: [
        { h: "What class rights are", t: "The rights attached to a class, such as its dividend, votes and return of capital, set in the **articles** or the **terms of issue**." },
        { h: "The procedure", t: "Follow the procedure in the **articles**, if any. Otherwise the **class itself** must consent: in writing by the holders of **three-quarters** in nominal value of the class's shares, or by a **special resolution at a separate class meeting**." },
        { h: "Members alone cannot do it", t: "A special resolution of the **whole membership** or a board decision is **not enough**: the holders of the class being changed must agree." },
        { h: "Read narrowly", t: "Courts treat a change to the **rights themselves** as a variation, not a change that merely affects their **value or enjoyment**." },
        { h: "The cases", t: "**White v Bristol Aeroplane** (1953): a bonus issue of new shares that diluted the preference votes was not a variation. **Greenhalgh v Arderne Cinemas** (1946): subdividing another class's shares was not a variation." },
        { h: "Dissenters", t: "Holders of at least **15%** of the class who did **not consent** may **apply to the court** within **21 days**. Once they apply, the variation has **no effect** unless the court confirms it." },
        { h: "The court's test", t: "The court may **cancel** the variation if it **unfairly prejudices** the class, for example where the majority voted for its **other interests**, not those of the class (**Re Holders Investment Trust**, 1971)." }
      ],
      visual: {
        kind: "flow", title: "Varying class rights",
        steps: [
          { h: "Proposal", t: "A change to the rights of one class" },
          { h: "Class consent", t: "Three-quarters of that class, or the articles' own procedure" },
          { h: "Dissenters may apply", t: "Holders of 15% of the class ask the court within 21 days" },
          { h: "Court decides", t: "Confirms, or cancels if the change unfairly prejudices the class" }
        ]
      },
      terms: [
        { t: "Class rights", d: "The rights attached to a class of shares, such as dividend, voting and capital rights." },
        { t: "Variation of class rights", d: "A change to the rights themselves of a class of shares, which needs the class's consent." },
        { t: "Class meeting", d: "A separate meeting of the holders of one class of shares only." },
        { t: "Unfair prejudice", d: "Harm to members' interests that is unjust, which allows the court to step in." }
      ],
      example: {
        scenario: "Pelham Ltd has 8% preference shares and ordinary shares. The board proposes cutting the preference dividend to 5%. The ordinary shareholders, who hold most of the votes, pass a special resolution at a general meeting. The preference holders were not asked.",
        steps: [
          "Cutting the fixed dividend changes the preference shares' rights themselves, so it is a variation.",
          "A variation needs the consent of the class concerned, by special majority or under the articles.",
          "A resolution of the general meeting, carried by ordinary shareholders' votes, is not consent by the preference class.",
          "Even if the class later consents, dissenters who qualify may still ask the court to cancel it."
        ],
        answer: "The cut is not effective: Pelham must obtain the consent of the preference class, and dissenting preference holders keep their right to go to court."
      },
      traps: [
        { wrong: "A special resolution of all members varies class rights.", right: "The class whose rights change must itself consent." },
        { wrong: "Anything that lowers the value of a class varies its rights.", right: "Only a change to the rights themselves counts, as White v Bristol Aeroplane shows." },
        { wrong: "One dissenting holder can veto the change.", right: "Dissenters may apply to the court, which decides whether the change is unfairly prejudicial." }
      ],
      check: {
        q: "Whose consent is needed to cut the dividend rate of a company's preference shares?",
        options: ["The preference class", "The board only", "The company's creditors"],
        answer: 0,
        why: "A change to a class's rights needs the consent of that class, by special majority or under the procedure in the articles."
      }
    },
    e1d: {
      cap: "Allotment of shares",
      tldr: "Directors allot shares only with authority from the articles or members, and new equity for cash goes first to existing holders.",
      icon: "people",
      points: [
        { h: "Who allots", t: "**Allotment** is the issue of new shares. The **directors** carry it out, but they need **authority** to do so." },
        { h: "Source of authority", t: "Authority comes from the **articles** or an **ordinary resolution** of the members. It is given for at most **five years** at a time and a stated maximum number of shares, and the members may **renew, vary or revoke** it." },
        { h: "One-class private company", t: "The directors of a **private company with only one class of shares** may allot shares of that class **without such authority**, unless the articles forbid it." },
        { h: "Proper purpose", t: "Directors must use the power for the **purpose it was given**, usually to raise capital. Issuing shares to **defeat a takeover** is improper even if done honestly (**Howard Smith v Ampol Petroleum**, 1974)." },
        { h: "Members can approve", t: "In **Hogg v Cramphorn** (1967) shares issued to block a bid were for an improper purpose, but the **general meeting** could approve the issue, without counting the votes of the new shares." },
        { h: "Pre-emption", t: "New **equity shares issued wholly for cash** must first be **offered to the existing ordinary shareholders** pro rata, so that their **share of votes and value** is not **diluted**. Shares not taken up may then go to others." },
        { h: "Outside the rule", t: "Pre-emption does **not** apply to **bonus issues**, shares paid for **otherwise than in cash** (such as property), or shares under an **employees' share scheme**." },
        { h: "Disapplying it", t: "The members may **disapply** pre-emption rights by **special resolution**, for example to allow a quick placing with new investors." }
      ],
      visual: {
        kind: "flow", title: "Issuing new shares",
        steps: [
          { h: "Authority", t: "Articles or an ordinary resolution, limited in time" },
          { h: "Proper purpose", t: "The power used to raise capital, not to fix control" },
          { h: "Equity for cash?", t: "If yes, pre-emption applies unless disapplied" },
          { h: "Offer pro rata", t: "Existing ordinary holders first, in proportion" },
          { h: "Others", t: "Shares not taken up may go elsewhere" }
        ]
      },
      terms: [
        { t: "Allotment", d: "The issue of new shares by a company to a person who then becomes entitled to be entered as a member." },
        { t: "Authority to allot", d: "Permission from the articles or the members that directors need before they issue shares." },
        { t: "Pre-emption rights", d: "The right of existing ordinary shareholders to be offered new equity shares issued for cash before anyone else." },
        { t: "Dilution", d: "A fall in a member's percentage of votes or value when new shares go to others." },
        { t: "Proper purpose", d: "The duty to use a power for the reason it was given, not for another aim such as keeping control." }
      ],
      example: {
        scenario: "Ashgrove Ltd has 10,000 ordinary shares. Nell holds 2,000. The directors have authority to allot and plan to issue 5,000 new ordinary shares for cash. No special resolution has disapplied pre-emption.",
        steps: [
          "Authority: the directors have it, so they may allot.",
          "The new shares are equity shares issued for cash, so pre-emption applies.",
          "Nell holds 20% of the existing shares, so she must first be offered 20% of the new ones: 1,000 shares.",
          "If she does not take them up, they may then be offered to others."
        ],
        answer: "Ashgrove must offer Nell 1,000 of the new shares before it offers them to anyone outside."
      },
      traps: [
        { wrong: "Directors can always allot shares as they see fit.", right: "They need authority (unless the company is private with one class of shares), and must use the power for a proper purpose." },
        { wrong: "Pre-emption applies to every issue of shares.", right: "Only to equity shares issued wholly for cash, outside bonus issues and employee schemes." },
        { wrong: "An honest motive saves an issue made to block a takeover.", right: "Howard Smith v Ampol: the purpose, not honesty, decides." }
      ],
      check: {
        q: "A company issues new ordinary shares for cash. To whom must they first be offered?",
        options: ["Existing ordinary shareholders", "The company's lenders", "The directors"],
        answer: 0,
        why: "Pre-emption rights give existing ordinary shareholders first offer, in proportion to their holdings, of new equity shares issued for cash."
      }
    },
    e1e: {
      cap: "Rights v bonus issues",
      tldr: "A rights issue sells new shares to members for cash; a bonus issue gives them free shares by turning reserves into capital.",
      icon: "growth",
      points: [
        { h: "Rights issue", t: "New shares are **offered to existing members** in proportion to their holdings, **for cash**, usually at a **discount to market price** but never below **nominal value**." },
        { h: "Members' choices", t: "A member may **take up** the shares, often **sell the right** to someone else, or let it **lapse**. One who does nothing sees their **percentage holding fall**." },
        { h: "Effect of a rights issue", t: "The company **gains cash**, so its **net assets rise**, and its issued share capital (and usually share premium) increases." },
        { h: "Bonus issue", t: "Also called a **capitalisation** or scrip issue: **fully paid** new shares are given **free** to members in proportion, paid up by turning **reserves** into share capital." },
        { h: "Which reserves", t: "Reserves that may be used include the **share premium account** and **retained profits**. Reserves that become share capital can **no longer be paid out** as dividends." },
        { h: "Effect of a bonus issue", t: "**No cash** comes in or goes out, so **net assets are unchanged**. Each member holds more shares, each worth less, with the same percentage." },
        { h: "Why a bonus issue", t: "To bring the issued capital nearer the real value of the business, to make shares cheaper to trade, or to reward members **without paying cash**." },
        { h: "Pre-emption", t: "A rights issue is itself a pre-emptive offer. A bonus issue is **outside** pre-emption, as no cash is paid." }
      ],
      visual: {
        kind: "compare", title: "Rights issue or bonus issue",
        cols: ["Rights issue", "Bonus issue"],
        rows: [
          { h: "Who takes part", cells: ["Existing members, pro rata", "Existing members, pro rata"] },
          { h: "What is paid", cells: ["Cash, often below market price", "Nothing: reserves pay up the shares"] },
          { h: "Company's cash", cells: ["Rises", "Unchanged"] },
          { h: "Net assets", cells: ["Rise", "Unchanged"] },
          { h: "Member who does nothing", cells: ["Percentage holding falls", "Percentage holding stays"] }
        ]
      },
      terms: [
        { t: "Rights issue", d: "An offer of new shares for cash to existing members in proportion to their holdings." },
        { t: "Bonus issue", d: "An issue of free, fully paid shares to existing members, paid for by turning reserves into share capital." },
        { t: "Capitalisation of reserves", d: "Turning a company's reserves into share capital, as happens in a bonus issue." },
        { t: "Renouncing rights", d: "Passing the right to buy rights-issue shares to another person, often by selling it." }
      ],
      example: {
        scenario: "Wexcombe plc has 1,000,000 shares of $1 trading at $4. It is choosing between a 1-for-4 rights issue at $3 and a 1-for-4 bonus issue paid from its share premium account.",
        steps: [
          "Rights issue: 250,000 new shares at $3 bring in $750,000; capital rises by $250,000 and share premium by $500,000.",
          "Members who do not take up or sell their rights see their percentage holding fall.",
          "Bonus issue: 250,000 new shares paid up by moving $250,000 from share premium to share capital.",
          "No cash moves in the bonus issue, so net assets stay the same and every member keeps the same percentage."
        ],
        answer: "Only the rights issue raises money; the bonus issue rearranges the equity and leaves net assets unchanged."
      },
      traps: [
        { wrong: "A bonus issue raises new capital.", right: "It brings in no cash; it turns reserves into share capital." },
        { wrong: "Rights-issue shares are free.", right: "Members pay cash for them, usually at a discount." },
        { wrong: "A rights issue may be priced below nominal value.", right: "Below market value is fine, below nominal value is not." }
      ],
      check: {
        q: "Which issue brings new cash into the company?",
        options: ["A rights issue", "A bonus issue", "A capitalisation issue"],
        answer: 0,
        why: "Members pay cash for rights-issue shares; a bonus (capitalisation) issue is paid up from reserves."
      }
    },
    e1f: {
      cap: "Discount and premium",
      tldr: "Shares may not be issued below nominal value; any amount received above it goes to a share premium account treated like capital.",
      icon: "coins",
      points: [
        { h: "No discount", t: "Shares may **not be allotted below their nominal value**, even if they trade below it (**Ooregum Gold Mining v Roper**, 1892). The allottee can be made to **pay the shortfall**, with interest." },
        { h: "Why", t: "Creditors are entitled to assume that the issued capital has been **matched by value received**. A discount would overstate it." },
        { h: "Below market is fine", t: "A price **below market value but at or above nominal value** is not a discount in law. Rights issues are often priced this way." },
        { h: "Paying in kind", t: "Shares may be paid for with **property or services** instead of cash. For a private company the court will not second-guess the directors' value unless it is **plainly inadequate or dishonest** (**Re Wragg**, 1897)." },
        { h: "Share premium", t: "If shares are issued for **more than nominal value**, the excess must go to a **share premium account**, whether the payment is in **cash or in kind** (**Henry Head v Ropner Holdings**, 1952)." },
        { h: "Treated as capital", t: "Share premium is subject to the **capital maintenance** rules: it **cannot be paid out as a dividend** and can be reduced only by the procedure for reducing capital." },
        { h: "Its lawful uses", t: "Share premium may be used to **pay up bonus shares** and to write off the **expenses and commission** of the issue that created it." }
      ],
      visual: {
        kind: "compare", title: "Issue price against nominal value",
        cols: ["Lawful?", "Where the money goes"],
        rows: [
          { h: "Below nominal", cells: ["No: allottee must pay the shortfall", "Shortfall still owed to the company"] },
          { h: "At nominal", cells: ["Yes", "All to share capital"] },
          { h: "Above nominal", cells: ["Yes", "Nominal to capital, excess to share premium"] }
        ]
      },
      terms: [
        { t: "Issue at a discount", d: "Allotting shares for less than their nominal value, which is not allowed." },
        { t: "Share premium", d: "The amount received for shares above their nominal value." },
        { t: "Share premium account", d: "The account where the excess over nominal value is recorded, treated like share capital." },
        { t: "Par value", d: "Another name for the nominal value of a share." }
      ],
      example: {
        scenario: "Larkspur Ltd issues 20,000 shares of 50c each to new investors at $3 a share, paid in cash.",
        steps: [
          "Cash received: 20,000 x $3 = $60,000.",
          "Share capital: 20,000 x 50c = $10,000, the nominal value.",
          "Share premium: $60,000 - $10,000 = $50,000, the excess over nominal value.",
          "The $50,000 cannot be paid out as a dividend; it may later pay up bonus shares."
        ],
        answer: "Larkspur records $10,000 of share capital and $50,000 in its share premium account."
      },
      traps: [
        { wrong: "Shares may be issued at a discount if they trade below nominal value.", right: "Ooregum: the market price does not matter; nominal value is the floor." },
        { wrong: "Share premium is profit that can be paid out.", right: "It is treated like capital and cannot fund a dividend." },
        { wrong: "Premium arises only on issues for cash.", right: "It arises whenever the value received exceeds nominal, cash or not." }
      ],
      check: {
        q: "A company issues $1 shares at $1.40. How much of each share's price goes to the share premium account?",
        options: ["40c", "$1.40", "Nothing"],
        answer: 0,
        why: "Nominal value ($1) goes to share capital; the excess of 40c a share must go to the share premium account."
      }
    }
  },
  questions: [
    // e1a: meanings of capital
    {
      id: "e1a-01", o: "e1a", type: "mc", marks: 1, diff: 1,
      stem: "The part of a company's issued share capital that its members have actually paid is its ________ capital.\nWhich word(s) correctly complete this sentence?",
      options: ["called-up", "paid-up", "uncalled"],
      answer: 1,
      wrong: { 0: "Called-up capital is what the company has asked for, which may not all have been paid.", 2: "Uncalled capital is the part not yet asked for." },
      why: "Paid-up capital is the amount actually received from members on their shares. Called-up capital is what has been demanded, and uncalled capital has not yet been demanded.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-02", o: "e1a", type: "mc", marks: 1, diff: 2,
      stem: "Uncalled capital that a company has resolved may be called only if the company is wound up is known as ________ capital.\nWhich word(s) correctly complete this sentence?",
      options: ["loan", "authorised", "reserve"],
      answer: 2,
      wrong: { 0: "Loan capital is borrowed money, not unpaid share capital.", 1: "Authorised capital was a ceiling on the shares that could be issued, not uncalled capital." },
      why: "Reserve capital is uncalled capital set aside by resolution so that it can be called only in a winding up, giving creditors a fund to look to.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-03", o: "e1a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following correctly states the liability of a member of a company limited by shares?",
      options: ["Up to any amount still unpaid on their shares", "Up to the amount of the company's unpaid debts", "Up to the amount they guaranteed on joining"],
      answer: 0,
      wrong: { 1: "Limited liability means a member does not answer for the company's debts beyond what is unpaid on their shares.", 2: "A guaranteed amount fixes members' liability in a company limited by guarantee, not by shares." },
      why: "In a company limited by shares, a member's liability is limited to any amount unpaid on their shares. Once shares are fully paid, nothing more is due.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-04", o: "e1a", type: "mc", marks: 1, diff: 1,
      stem: "Which term describes the total nominal value of the shares a company has allotted to its members?",
      options: ["Issued capital", "Called-up capital", "Loan capital"],
      answer: 0,
      wrong: { 1: "Called-up capital is only the part the company has asked members to pay.", 2: "Loan capital is borrowed money, not share capital." },
      why: "Issued (allotted) capital is the nominal value of all the shares actually issued, whether or not they have been called up or paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-05", o: "e1a", type: "match", marks: 1, diff: 1,
      stem: "Are the following statements about share capital true or false?",
      rows: [
        "Uncalled capital is part of a company's issued share capital",
        "Loan capital is part of a company's share capital"
      ],
      cols: ["True", "False"],
      answer: [0, 1],
      why: "Uncalled capital is the part of issued shares' nominal value not yet asked for, so it is within issued capital. Loan capital is borrowed money, a debt, not share capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-06", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Rowan Ltd has issued 200,000 shares of $1 each and has called up 80c a share. Every member has paid in full what has been called, except Pippa, who holds 10,000 shares and has not paid the last call of 30c a share.\nWhat is Rowan Ltd's paid-up share capital?",
      options: ["$200,000", "$160,000", "$157,000", "$40,000"],
      answer: 2,
      wrong: { 0: "$200,000 is the issued capital, the nominal value of all shares.", 1: "$160,000 is the called-up capital; Pippa's unpaid $3,000 must be taken off.", 3: "$40,000 is the uncalled capital (20c on 200,000 shares)." },
      why: "Called-up capital is 200,000 x 80c = $160,000. Pippa has not paid 10,000 x 30c = $3,000, so paid-up capital is $157,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-07", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Tegan holds 5,000 shares of $1 each in Corbel Ltd, a company limited by shares. She has paid 40c on each share and no further call has yet been made. Corbel is now being wound up with large debts.\nWhat is the most the liquidator can require Tegan to pay?",
      options: ["$5,000", "$3,000", "$2,000", "Nothing, as no call was made before the winding up"],
      answer: 1,
      wrong: { 0: "$5,000 is the full nominal value; she has already paid $2,000 of it.", 2: "$2,000 is what she has already paid, not what is still owed.", 3: "The liquidator can call up any amount still unpaid on her shares." },
      why: "A member's liability is limited to the amount unpaid on their shares: 5,000 x 60c = $3,000. The liquidator can call this up even though the company never did.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-08", o: "e1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about called-up capital are correct?",
      options: [
        "It always equals paid-up capital",
        "It is the part of issued capital the company has asked members to pay",
        "It includes reserve capital",
        "It cannot be more than issued capital",
        "It is a debt the company owes its members"
      ],
      answer: [1, 3],
      wrong: { 0: "Members may not have paid every call, so paid-up capital can be lower.", 2: "Reserve capital can be called only in a winding up, so it is uncalled.", 4: "Share capital is not a debt owed to members; calls are debts members owe the company." },
      why: "Called-up capital is the part of issued capital the company has demanded. It is part of issued capital, so it can never exceed it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-09", o: "e1a", type: "match", marks: 2, diff: 1,
      stem: "Match each description to the type of capital it describes.",
      rows: [
        "The nominal value of all the shares the company has allotted",
        "The amount members have actually paid on their shares",
        "The amount members have been asked to pay so far"
      ],
      cols: ["Issued capital", "Called-up capital", "Paid-up capital"],
      answer: [0, 2, 1],
      why: "Issued capital covers all shares allotted, at nominal value. Called-up capital is what has been demanded, and paid-up capital is what has been received.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-10", o: "e1a", type: "mc", marks: 1, diff: 1,
      stem: "What is the nominal value of a share?",
      options: ["The share's part of the company's net assets", "The price at which the share trades on a stock market", "The fixed value given to the share when it is created"],
      answer: 2,
      wrong: { 0: "A share's part of the net assets changes with the company's results.", 1: "The market price moves with demand and need not equal nominal value." },
      why: "Nominal (par) value is the fixed face value of a share set when it is created. Share capital is counted at this value.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-11", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A member whose shares are fully paid normally has no further liability to contribute towards the company's debts.\n2. Share capital is a debt that the company must repay to its members whenever they ask.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: members cannot demand their capital back.", 2: "Statement 2 is wrong: share capital is not repayable on demand.", 3: "Statement 1 is correct: limited liability ends once shares are fully paid." },
      why: "Limited liability means a member's liability ends once the shares are fully paid. Share capital is the members' stake in the company, not a debt it must repay on request.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-12", o: "e1a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a measure of a company's share capital?",
      options: ["Called-up capital", "Loan capital", "Paid-up capital"],
      answer: 1,
      wrong: { 0: "Called-up capital is the share capital members have been asked to pay.", 2: "Paid-up capital is the share capital members have actually paid." },
      why: "Called-up and paid-up capital both measure share capital at nominal value. Loan capital is money borrowed, for example through debentures: a debt owed to lenders.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-13", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT part of a company's share capital?",
      options: ["Uncalled capital", "Reserve capital", "Debenture stock", "Paid-up capital"],
      answer: 2,
      wrong: { 0: "Uncalled capital is part of the nominal value of issued shares.", 1: "Reserve capital is uncalled share capital kept for a winding up.", 3: "Paid-up capital is the share capital actually received." },
      why: "Debenture stock is borrowed money, a form of loan capital. Uncalled, reserve and paid-up capital are all measures of share capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-14", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Mirela holds partly paid shares in Fenwold Ltd, which is trading normally. The directors make a call on her shares in the way the articles allow, but Mirela refuses to pay, saying she never agreed to it.\nWhich statement is correct?",
      options: [
        "She need pay only if the company is wound up",
        "She can refuse, because a call needs each member's consent",
        "The company must cancel her shares and repay what she paid",
        "The amount called is a debt she owes the company"
      ],
      answer: 3,
      wrong: { 0: "That describes reserve capital; an ordinary call can be made while the company trades.", 1: "By taking partly paid shares she agreed to pay calls made under the articles.", 2: "Nothing requires the company to cancel her shares and repay her." },
      why: "A member who takes partly paid shares agrees to pay calls made under the articles. Once a call is properly made, the amount is a debt the member owes the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-15", o: "e1a", type: "mc", marks: 1, diff: 1,
      stem: "Issued shares on which part of the nominal value has not yet been paid are described as ________ shares.\nWhich word(s) correctly complete this sentence?",
      options: ["treasury", "partly paid", "deferred ordinary"],
      answer: 1,
      wrong: { 0: "Treasury shares are shares a company has bought back and holds.", 2: "Deferred shares rank last for dividends; the term says nothing about what has been paid." },
      why: "A share is partly paid while some of its nominal value remains unpaid; the holder can be required to pay the rest.",
      rev: ['solve', 'fact']
    },

    // e1b: classes of shares and treasury shares
    {
      id: "e1b-01", o: "e1b", type: "mc", marks: 1, diff: 1,
      stem: "Unless their terms say otherwise, the dividend on preference shares is presumed to be ________.\nWhich word(s) correctly complete this sentence?",
      options: ["cumulative", "non-cumulative", "participating"],
      answer: 0,
      wrong: { 1: "Non-cumulative rights must be stated; they are not presumed.", 2: "A right to share in extra profits must be stated; it is not presumed." },
      why: "A preference dividend is presumed cumulative: any year's dividend that is not paid is carried forward and must be paid before ordinary shareholders receive a dividend.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-02", o: "e1b", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is correct about the dividend on preference shares?",
      options: ["It must be paid every year, profits or not", "It is paid before ordinary dividends, profits or not", "It may be paid only out of distributable profits"],
      answer: 2,
      wrong: { 0: "No dividend may be paid without distributable profits; preference shares give priority, not a guarantee.", 1: "Priority over ordinary shares does not allow a dividend to be paid without distributable profits." },
      why: "Dividends of any class may be paid only out of distributable profits and only once declared. Preference shares give priority, not a guaranteed annual payment.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-03", o: "e1b", type: "mc", marks: 1, diff: 1,
      stem: "Which class of shares usually takes whatever is left in a winding up after the creditors and any other classes have been paid?",
      options: ["Redeemable preference shares", "Preference shares", "Ordinary shares"],
      answer: 2,
      wrong: { 0: "Redeemable preference shares carry preference rights, usually limited to a fixed amount.", 1: "Preference shares usually have fixed rights that end once their capital is repaid." },
      why: "Ordinary shares carry the residual right to the company's surplus assets. They bear the most risk and stand to gain the most.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-04", o: "e1b", type: "mc", marks: 1, diff: 1,
      stem: "Shares that a company has bought back and holds itself, rather than cancelling them, are called ________ shares.\nWhich word(s) correctly complete this sentence?",
      options: ["redeemable", "deferred", "treasury"],
      answer: 2,
      wrong: { 0: "Redeemable shares are issued on terms that they will or may be bought back; the term does not describe shares held after buy-back.", 1: "Deferred shares rank after the other classes for dividends." },
      why: "Treasury shares are a company's own shares bought back and kept in its own name; their votes and dividends are suspended while held.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-05", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Lyra holds 6% cumulative preference shares in Brackley Ltd. Brackley paid no dividends in years 1 and 2 because it had no distributable profits. In year 3 it has ample profits and declares dividends.\nWhat must Lyra receive, as a percentage of nominal value, before any ordinary dividend is paid?",
      options: ["18%", "6%", "12%", "The same rate as the ordinary shareholders"],
      answer: 0,
      wrong: { 1: "That would be right only for non-cumulative shares.", 2: "She is also entitled to the dividend for year 3 itself.", 3: "Her right is to a fixed rate in priority, not a share equal to ordinary holders." },
      why: "A cumulative preference dividend not paid in a year is carried forward. The arrears (12%) and the current year's 6% must be paid before any ordinary dividend.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-06", o: "e1b", type: "mc", marks: 2, diff: 3,
      stem: "Talbot Ltd's preference shares have priority for a fixed dividend and for repayment of capital in a winding up. Their terms say nothing more. Talbot is being wound up with a surplus left after all creditors and all share capital have been repaid.\nWhat are the preference holders entitled to from the surplus?",
      options: [
        "An equal share with the ordinary holders",
        "A share in proportion to their dividend rate",
        "Whatever the liquidator thinks fair",
        "Nothing beyond their capital"
      ],
      answer: 3,
      wrong: { 0: "Where the terms set out the rights, they are taken as complete, with no extra share.", 1: "No such right exists unless the terms give it.", 2: "The liquidator applies the shareholders' rights; there is no discretion here." },
      why: "Scottish Insurance v Wilsons & Clyde Coal (1949): where preference rights are set out, they are exhaustive. Without an express right to participate, the holders get their capital only and the surplus goes to ordinary holders.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-07", o: "e1b", type: "mr", marks: 2, diff: 2,
      stem: "Under the company law rules in this syllabus, which TWO of the following statements about treasury shares, while the company holds them, are correct?",
      options: [
        "They carry no right to vote",
        "The company receives dividends on them like any other member",
        "The company may later sell them or cancel them",
        "The directors may vote them at general meetings",
        "They may be bought back out of share capital without any limit"
      ],
      answer: [0, 2],
      wrong: { 1: "No dividend is paid on shares while they are held in treasury.", 3: "Votes attached to treasury shares are suspended, so no one may use them.", 4: "Shares to be held in treasury are bought back out of distributable profits, not out of share capital." },
      why: "While a company holds its own shares in treasury, their votes and dividends are suspended. The company may later sell them, transfer them for an employee scheme or cancel them.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-08", o: "e1b", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a usual feature of ordinary shares?",
      options: ["A fixed rate of dividend", "A vote at general meetings", "A right to the residue in a winding up"],
      answer: 0,
      wrong: { 1: "Ordinary shares normally carry votes at general meetings.", 2: "Ordinary shareholders take what is left after creditors and other classes are paid." },
      why: "Ordinary shares normally carry votes and the right to whatever is left after creditors and other classes are paid. Their dividend varies with what is declared; a fixed rate belongs to preference shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-09", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A preference dividend becomes a debt of the company as soon as the company makes a profit.\n2. Preference shares carry priority for return of capital only if their terms give it.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a dividend is owed only once declared.", 2: "Statement 1 is wrong: making a profit does not create a dividend debt.", 3: "Statement 2 is correct: capital priority must be given expressly." },
      why: "A dividend is not owed until it is declared out of distributable profits. Priority as to dividend does not imply priority as to capital; that must be stated in the terms.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-10", o: "e1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the rights attached to shares true or false?",
      rows: [
        "If nothing is said, all of a company's shares carry equal rights",
        "Preference shares always carry the same voting rights as ordinary shares",
        "A preference dividend may be paid only if declared out of distributable profits",
        "Redeemable shares are issued on terms that the company will or may buy them back"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Shares are presumed equal unless their terms differ. Preference shares often carry no vote or a limited one under their terms, so 'always' is wrong. Dividends need distributable profits, and redeemable shares are issued to be bought back.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-11", o: "e1b", type: "mc", marks: 1, diff: 1,
      stem: "Gideon's shares give him a fixed dividend paid ahead of the ordinary shareholders, but no vote. What kind of shares does he most likely hold?",
      options: ["Deferred founders' shares", "Preference shares", "Ordinary shares"],
      answer: 1,
      wrong: { 0: "Deferred shares are paid after the other classes, not ahead of them.", 2: "Ordinary shares usually vote and have no fixed dividend." },
      why: "A fixed dividend with priority over ordinary shares, usually without votes, is the typical package of preference shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-12", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a usual right of a holder of non-cumulative preference shares?",
      options: [
        "Priority over ordinary holders in a year when a dividend is declared",
        "A dividend at a fixed rate",
        "Payment of dividends missed in earlier years",
        "A dividend only once one is declared"
      ],
      answer: 2,
      wrong: { 0: "Priority over ordinary holders is the core of a preference dividend.", 1: "Preference dividends are normally at a fixed rate.", 3: "Every dividend must first be declared." },
      why: "Non-cumulative means a dividend missed in one year is lost; it is not carried forward. Priority, a fixed rate and the need for a declaration still apply.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-13", o: "e1b", type: "mc", marks: 1, diff: 2,
      stem: "Shares whose holders, often the founders, receive a dividend only after the other classes have been paid are ________.\nWhich words correctly complete this sentence?",
      options: ["preference shares", "deferred shares", "redeemable shares"],
      answer: 1,
      wrong: { 0: "Preference shares are paid first, not last.", 2: "Redeemable shares are defined by being bought back, not by when their dividend is paid." },
      why: "Deferred shares rank last: their holders, often the founders, are paid only after the other classes have received their dividends.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-14", o: "e1b", type: "mr", marks: 2, diff: 2,
      stem: "Tavish Ltd wants to raise money from investors without giving them any say in how it is run, and to pay them a fixed return ahead of its ordinary shareholders. Which TWO features should the new shares have?",
      options: [
        "A right to elect directors",
        "No voting rights",
        "A share in surplus profits after the ordinary dividend",
        "Priority for a fixed dividend"
      ],
      answer: [1, 3],
      wrong: { 0: "Electing directors would give the investors a say in running the company.", 2: "Tavish wants a fixed return; participation would add a variable share." },
      why: "Non-voting shares with a fixed priority dividend, in other words non-voting preference shares, give investors a prior fixed return without control.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-15", o: "e1b", type: "mc", marks: 2, diff: 1,
      stem: "Brisa Ltd's constitution creates a single kind of share and says nothing about the rights attached to it.\nWhich statement is correct?",
      options: [
        "The directors decide the rights of each holding",
        "The earliest members have priority for dividends",
        "All the shares rank equally",
        "The rights depend on the price each member paid"
      ],
      answer: 2,
      wrong: { 0: "Rights attach to shares under the constitution, not by the directors' choice.", 1: "Being an early member gives no priority.", 3: "Shares of one kind carry the same rights whatever price was paid." },
      why: "Shares are presumed to carry equal rights unless the constitution or terms of issue create differences. With one kind of share, all rank equally.",
      rev: ['solve', 'fact']
    },

    // e1c: variation of class rights
    {
      id: "e1c-01", o: "e1c", type: "mc", marks: 1, diff: 1,
      stem: "A change to the rights attached to a class of shares normally needs the consent of ________.\nWhich word(s) correctly complete this sentence?",
      options: ["the board of directors alone", "the company's creditors", "the holders of that class"],
      answer: 2,
      wrong: { 0: "The board cannot vary class rights by itself.", 1: "Creditors have no say over shareholders' class rights." },
      why: "Class rights belong to the holders of that class, so a variation needs their consent, by a special majority or under the procedure in the articles.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-02", o: "e1c", type: "mc", marks: 1, diff: 2,
      stem: "Tamsin Ltd makes a bonus issue of new shares to its ordinary shareholders. Its preference shareholders' rights are unchanged, but their share of the votes falls.\nAccording to White v Bristol Aeroplane (1953), which of the following is correct?",
      options: ["Their class rights have not been varied", "Their class rights have been varied and need class consent", "Their class rights are varied unless the board approves the issue"],
      answer: 0,
      wrong: { 1: "Dilution affects the enjoyment of the rights, not the rights themselves, so no class consent is needed.", 2: "Board approval is irrelevant: the issue leaves the class rights as they were, so there is no variation." },
      why: "In White v Bristol Aeroplane (1953) a bonus issue of new shares diluted the preference holders' votes but left their rights unchanged, so it was not a variation.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-03", o: "e1c", type: "mc", marks: 1, diff: 2,
      stem: "In Greenhalgh v Arderne Cinemas (1946), subdividing another class's shares so that its holders gained more votes was held to be ________.\nWhich word(s) correctly complete this sentence?",
      options: ["a variation that needed the claimant's own consent", "not a variation of the claimant's class rights", "an unlawful reduction of capital"],
      answer: 1,
      wrong: { 0: "The court held the claimant's rights were unchanged, only their weight.", 2: "Subdivision does not reduce capital; the total nominal value stays the same." },
      why: "Greenhalgh's own shares kept the same rights; only their relative voting power fell. Courts treat a change in the value or weight of rights as no variation.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-04", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Corwen plc's articles give its preference shares a 7% dividend. The board proposes cutting it to 4%, and the ordinary shareholders pass a special resolution approving this at a general meeting. The preference holders are not asked.\nWhat is the effect?",
      options: [
        "The cut is valid because a special resolution was passed",
        "The cut is valid once the board confirms it",
        "The cut needs the consent of the preference class",
        "The cut is valid once filed with the registrar"
      ],
      answer: 2,
      wrong: { 0: "A resolution of the whole membership is not the consent of the class concerned.", 1: "The board has no power to vary class rights.", 3: "Filing records a change; it cannot make an invalid variation valid." },
      why: "Cutting the fixed dividend varies the preference shares' rights. That needs the consent of the preference class itself, not the votes of the ordinary holders.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-05", o: "e1c", type: "mr", marks: 2, diff: 2,
      stem: "Under the company law rules in this syllabus, which TWO of the following statements about class members who dissent from a variation of their class rights are correct?",
      options: [
        "Any single dissenting member can block the variation outright",
        "They may apply to the court to have the variation cancelled",
        "They may apply only if they voted in favour of the variation",
        "Once they apply, the variation has no effect unless the court confirms it",
        "The court must cancel the variation whenever any holder objects"
      ],
      answer: [1, 3],
      wrong: { 0: "Dissenters cannot veto alone; they may ask the court to decide.", 2: "The right belongs to holders who did not consent.", 4: "The court cancels only if the change unfairly prejudices the class." },
      why: "Holders of at least 15% of the class who did not consent may apply to the court within 21 days. The variation is then suspended until the court confirms it, or it is cancelled if unfairly prejudicial.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-06", o: "e1c", type: "mc", marks: 1, diff: 2,
      stem: "When dissenting holders challenge a variation of their class rights, the court may cancel it if satisfied that it ________ the class.\nWhich word(s) correctly complete this sentence?",
      options: ["unfairly prejudices", "slightly affects", "was proposed by the directors of"],
      answer: 0,
      wrong: { 1: "A change that affects the class is not enough; the prejudice must be unfair.", 2: "Who proposed the change does not decide the matter." },
      why: "The test is unfair prejudice to the class. Otherwise the court confirms a change that the class majority has properly approved.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-07", o: "e1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about class rights true or false?",
      rows: [
        "A bonus issue of ordinary shares always varies the rights of preference holders",
        "Class rights are often set out in the articles or the terms on which the shares were issued",
        "The articles may set their own procedure for varying class rights",
        "Shares whose class rights have been varied lose all their votes"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "White v Bristol Aeroplane shows a bonus issue need not vary preference rights. Class rights are found in the articles or terms of issue, and the articles may set the variation procedure. A variation changes only what it states.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-08", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Doubling the number of ordinary shares by a new issue varies the class rights of the existing ordinary holders.\n2. Removing the preference shareholders' priority for return of capital varies their class rights.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a new issue leaves existing rights unchanged.", 2: "Statement 1 is wrong: dilution is not a variation.", 3: "Statement 2 is correct: removing a priority changes the right itself." },
      why: "Issuing more shares affects the weight of existing rights, not the rights (White v Bristol Aeroplane). Taking away a capital priority changes the right itself, so it is a variation.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-09", o: "e1c", type: "mc", marks: 2, diff: 3,
      stem: "Quillan holds most of Dunmere plc's preference shares and also most of its ordinary shares. At a class meeting he votes for a cut in the preference rights because it will raise the value of his ordinary holding. Other preference holders who voted against apply to the court.\nWhat is the court most likely to do?",
      options: [
        "Confirm the change, because the class majority approved it",
        "Refuse to hear them, because the variation was approved",
        "Confirm the change, because Quillan holds the most shares",
        "Cancel the change for unfair prejudice to the class"
      ],
      answer: 3,
      wrong: { 0: "Approval by a majority acting for other interests does not protect the change.", 1: "Dissenters who did not consent are entitled to apply.", 2: "The size of Quillan's holding is not the test; unfair prejudice is." },
      why: "In Re Holders Investment Trust (1971) a variation was cancelled because the majority of the class voted in their interests as holders of other shares, not for the class, which unfairly prejudiced it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-10", o: "e1c", type: "mc", marks: 1, diff: 1,
      stem: "Which of these is most clearly a variation of the rights of a class of preference shares?",
      options: ["Cutting their fixed dividend rate", "Issuing more ordinary shares", "Paying a larger ordinary dividend"],
      answer: 0,
      wrong: { 1: "A new issue affects the weight of rights, not the rights themselves.", 2: "A larger ordinary dividend leaves the preference rights as they were." },
      why: "Lowering the fixed dividend changes the right itself, so it is a variation that needs the class's consent.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-11", o: "e1c", type: "mc", marks: 1, diff: 2,
      stem: "Under the company law rules in this syllabus, once a class has approved a variation of its rights, which of the following may apply to the court to have it cancelled?",
      options: ["Any single member of the class who voted against", "The directors, if they oppose the variation", "Dissenting holders of at least 15% of the class"],
      answer: 2,
      wrong: { 0: "One member alone is not enough unless they hold at least 15% of the class.", 1: "The right to apply belongs to dissenting members of the class, not to the board." },
      why: "Dissenters holding at least 15% of the class may ask the court within 21 days to cancel an approved variation; the court cancels it if it unfairly prejudices the class.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-12", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT usually protect holders of a class whose rights are to be varied?",
      options: [
        "A right to be bought out at a price fixed by the directors",
        "The need for the consent of the class",
        "The right of dissenters to apply to the court",
        "The court's power to cancel an unfairly prejudicial change"
      ],
      answer: 0,
      wrong: { 1: "Class consent is the first protection.", 2: "Dissenters may ask the court to cancel the change.", 3: "The court may cancel a change that unfairly prejudices the class." },
      why: "The protections are class consent and the dissenters' right to go to the court, which may cancel an unfairly prejudicial change. There is no general right to be bought out at a price the directors fix.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-13", o: "e1c", type: "mc", marks: 1, diff: 2,
      stem: "Under the company law rules in this syllabus, where the articles set no other procedure, which of the following is NOT a way a class may consent to a variation of its rights?",
      options: ["Written consent of holders of three-quarters of the class", "A decision of the board", "A special resolution at a separate class meeting"],
      answer: 1,
      wrong: { 0: "Written consent of three-quarters of the class is one of the two statutory routes.", 2: "A special resolution at a separate meeting of the class is the other statutory route." },
      why: "The class itself consents, either in writing by the holders of three-quarters of the class or by a special resolution passed at a separate meeting of the class. The board cannot consent for it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-14", o: "e1c", type: "mc", marks: 2, diff: 1,
      stem: "Harlow Ltd holds a separate class meeting to approve a variation of the rights of its preference shares. Who may vote at the meeting?",
      options: [
        "All members of the company",
        "Only the ordinary shareholders",
        "Only the directors",
        "Only the preference holders"
      ],
      answer: 3,
      wrong: { 0: "A class meeting is for the holders of the class only.", 1: "The ordinary holders' rights are not being varied.", 2: "Directors vote only if they hold shares of the class." },
      why: "A class meeting is a meeting of the holders of that class alone, because it is their consent the law requires.",
      rev: ['solve', 'fact']
    },

    // e1d: allotment and pre-emption
    {
      id: "e1d-01", o: "e1d", type: "mc", marks: 1, diff: 1,
      stem: "Under the company law rules in this syllabus, the directors of a public company may allot shares only if they are authorised to do so by the articles or by ________ of the members.\nWhich word(s) correctly complete this sentence?",
      options: ["a written notice from any member", "an ordinary resolution", "a unanimous vote"],
      answer: 1,
      wrong: { 0: "A notice from members is not a resolution giving authority.", 2: "Unanimity is not needed; an ordinary resolution is enough." },
      why: "Authority to allot comes from the articles or an ordinary resolution of the members, for at most five years and a stated number of shares. Only a private company with one class of shares can do without it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-02", o: "e1d", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following share issues is outside the pre-emption rules?",
      options: ["Ordinary shares issued in exchange for land", "Ordinary shares issued for cash to a new investor", "Ordinary shares issued for cash to a director"],
      answer: 0,
      wrong: { 1: "An issue of equity shares wholly for cash attracts pre-emption, whoever the new investor is.", 2: "Being a director does not take a cash issue of equity shares outside pre-emption." },
      why: "Pre-emption covers equity shares issued wholly for cash. Shares issued for a non-cash consideration, such as land, fall outside it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-03", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "Rosamund holds 2,000 of the 10,000 ordinary shares in Ashby Vale Ltd. The directors have authority to allot and plan to issue 5,000 new ordinary shares for cash. Pre-emption rights have not been disapplied.\nHow many of the new shares must first be offered to Rosamund?",
      options: ["500", "2,000", "None, unless she asks for them", "1,000"],
      answer: 3,
      wrong: { 0: "500 would be 10%; Rosamund holds 20% of the existing shares.", 1: "2,000 is her existing holding, not her share of the new issue.", 2: "The company must make the offer; she need not ask." },
      why: "Pre-emption gives each ordinary holder an offer in proportion to their holding. Rosamund holds 20%, so she must be offered 20% of 5,000, which is 1,000 shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-04", o: "e1d", type: "mc", marks: 1, diff: 1,
      stem: "What is the main purpose of pre-emption rights?",
      options: ["To ensure new shares are always sold at full market price", "To stop existing members' holdings being diluted", "To give creditors first claim on new capital"],
      answer: 1,
      wrong: { 0: "Pre-emption decides who is offered shares first, not the price.", 2: "Pre-emption protects members, not creditors." },
      why: "Pre-emption lets existing ordinary holders keep their percentage of votes and value by buying their share of a new cash issue before outsiders.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-05", o: "e1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following issues of ordinary shares fall outside pre-emption rights?",
      options: [
        "An issue for cash to a new outside investor",
        "A bonus issue to all ordinary shareholders",
        "An issue for cash to the directors",
        "An issue to the seller of a business, as payment for that business"
      ],
      answer: [1, 3],
      wrong: { 0: "A cash issue of equity to an outsider is exactly what pre-emption covers.", 2: "A cash issue to directors is still a cash issue of equity shares." },
      why: "Pre-emption applies to equity shares issued wholly for cash. A bonus issue involves no cash, and shares issued as payment for a business are for a non-cash consideration.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-06", o: "e1d", type: "mc", marks: 2, diff: 3,
      stem: "A takeover bid has been made for Dalmore plc. Dalmore needs no new capital, but its directors, honestly believing the bid is bad for the company, use their authority to allot new shares to a friendly investor so that the bid fails.\nWhat is the legal position?",
      options: [
        "The allotment may be set aside as made for an improper purpose",
        "The allotment is valid because the directors acted honestly",
        "The allotment is valid because the directors had authority",
        "The allotment can be challenged only if the company suffers a loss"
      ],
      answer: 0,
      wrong: { 1: "Howard Smith v Ampol: honesty does not cure an improper purpose.", 2: "Having authority does not allow its use for the wrong purpose.", 3: "The issue is the purpose of the allotment, not a loss to the company." },
      why: "In Howard Smith v Ampol Petroleum (1974) shares issued to defeat a bid, not to raise capital, were set aside: the power was used for an improper purpose even though the directors acted honestly.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-07", o: "e1d", type: "mc", marks: 1, diff: 2,
      stem: "Pre-emption rights may be disapplied by ________.\nWhich word(s) correctly complete this sentence?",
      options: ["a decision of the board of directors", "the company secretary", "a special resolution of the members"],
      answer: 2,
      wrong: { 0: "The board cannot remove a right that belongs to the members.", 1: "The secretary has no such power." },
      why: "Pre-emption protects members, so only the members can set it aside, by special resolution.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-08", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "Under the company law rules in this syllabus, consider these statements.\n1. An authority to allot shares given by the members is limited in time and can be renewed.\n2. Once given, an authority to allot shares can never be revoked by the members.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the members may revoke the authority.", 2: "Statement 2 is wrong: authority can be revoked or varied.", 3: "Statement 1 is correct: authority lasts for a set period and can be renewed." },
      why: "Authority to allot is given for at most five years and a stated number of shares, and can be renewed. The members may renew, vary or revoke it by ordinary resolution.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-09", o: "e1d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about pre-emption rights true or false?",
      rows: [
        "New shares must be offered in proportion to existing holdings",
        "Shares not taken up under a pre-emptive offer may then be offered to others",
        "Pre-emption applies to an issue of preference shares with fixed dividend and capital rights",
        "Pre-emption helps a member keep the same percentage of the votes"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "The offer is pro rata, and shares not taken up may go elsewhere. Preference shares with fixed rights are not equity shares, so pre-emption does not apply. Its point is to protect each member's percentage.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-10", o: "e1d", type: "mc", marks: 1, diff: 1,
      stem: "Who carries out the allotment of a company's shares?",
      options: ["The company's auditor", "The company secretary", "The directors"],
      answer: 2,
      wrong: { 0: "The auditor reports on the accounts and has no power to allot shares.", 1: "The secretary handles the paperwork but does not decide to allot." },
      why: "The power to allot shares is exercised by the directors, provided they have authority from the articles or the members.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-11", o: "e1d", type: "mc", marks: 1, diff: 2,
      stem: "Under the company law rules in this syllabus, shares allotted under ________ are normally outside the pre-emption rules.\nWhich words correctly complete this sentence?",
      options: ["a rights issue for cash", "an issue to the public for cash", "an employees' share scheme"],
      answer: 2,
      wrong: { 0: "A rights issue is the offer to existing members that pre-emption itself requires.", 1: "An issue of equity shares to the public for cash is subject to pre-emption." },
      why: "Pre-emption does not apply to shares allotted under an employees' share scheme, so a company can reward staff without first offering the shares to all members.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-12", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a condition for pre-emption rights to apply to an issue of shares?",
      options: [
        "The new shares are equity shares",
        "The shares are issued wholly for cash",
        "The shares are priced below market value",
        "The issue is not under an employees' share scheme"
      ],
      answer: 2,
      wrong: { 0: "Pre-emption covers equity shares only.", 1: "Pre-emption covers issues wholly for cash only.", 3: "Employee share schemes are excluded, so this is a condition." },
      why: "Pre-emption applies to equity shares issued wholly for cash outside an employee scheme, whatever the price. The issue price is not a condition.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-13", o: "e1d", type: "mc", marks: 1, diff: 1,
      stem: "Where directors need authority to allot shares, which of the following does NOT give it?",
      options: ["The articles", "A board resolution alone", "An ordinary resolution of the members"],
      answer: 1,
      wrong: { 0: "The articles may give the directors authority to allot.", 2: "The members may give authority by ordinary resolution." },
      why: "Authority to allot comes from the members: either in the articles or by an ordinary resolution. Directors cannot give themselves the authority they need.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-14", o: "e1d", type: "mc", marks: 2, diff: 3,
      stem: "To head off a takeover bid, the directors of Kilburn Ltd honestly issue new shares carrying votes to a trust for employees. A member challenges the issue.\nWhich statement reflects Hogg v Cramphorn (1967)?",
      options: [
        "Proper, because the directors acted honestly",
        "Void, and the members cannot approve it",
        "Improper, but the members could approve it",
        "Only the court, not the members, may approve it"
      ],
      answer: 2,
      wrong: { 0: "Honesty did not make the purpose proper.", 1: "The court allowed the members to approve the issue.", 3: "The case left approval to the general meeting." },
      why: "In Hogg v Cramphorn shares issued to block a bid were for an improper purpose despite the directors' honesty, but the members in general meeting, without the votes of the new shares, could approve what was done.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-15", o: "e1d", type: "mc", marks: 1, diff: 1,
      stem: "Where pre-emption rights apply, new shares must first be offered to the existing ________ shareholders.\nWhich word(s) correctly complete this sentence?",
      options: ["ordinary", "preference", "redeemable"],
      answer: 0,
      wrong: { 1: "Preference holders with fixed rights do not hold equity shares.", 2: "Redeemable shares are not the class pre-emption protects." },
      why: "Pre-emption protects the holders of ordinary (equity) shares, whose stake in votes and value would otherwise be diluted.",
      rev: ['solve', 'fact']
    },

    // e1e: rights and bonus issues
    {
      id: "e1e-01", o: "e1e", type: "mc", marks: 1, diff: 1,
      stem: "In a bonus issue, the new shares are paid for by ________.\nWhich word(s) correctly complete this sentence?",
      options: ["members paying a discounted cash price", "a loan from the company's bank", "turning reserves into share capital"],
      answer: 2,
      wrong: { 0: "That describes a rights issue.", 1: "Borrowing has nothing to do with a bonus issue." },
      why: "A bonus (capitalisation) issue is paid up from the company's reserves, which become share capital. Members pay nothing.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-02", o: "e1e", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is correct about a rights issue?",
      options: ["Members receive the new shares free of charge", "The new shares are offered to the public first", "Members pay cash for the shares they take up"],
      answer: 2,
      wrong: { 0: "Free shares describe a bonus issue, not a rights issue.", 1: "A rights issue is offered to existing members in proportion to their holdings." },
      why: "In a rights issue, members buy new shares for cash, so the company's cash and net assets rise.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-03", o: "e1e", type: "mc", marks: 1, diff: 1,
      stem: "Which of these issues leaves the company's net assets unchanged?",
      options: ["A bonus issue", "A rights issue", "An issue for cash to a new investor"],
      answer: 0,
      wrong: { 1: "A rights issue brings in cash, so net assets rise.", 2: "A cash issue to anyone raises net assets." },
      why: "A bonus issue moves amounts from reserves to share capital. No cash comes in or goes out, so net assets stay the same.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-04", o: "e1e", type: "match", marks: 2, diff: 1,
      stem: "Match each feature to the type of issue it describes.",
      rows: [
        "Existing members are offered new shares for cash",
        "Reserves are turned into fully paid shares",
        "The company's cash increases",
        "Members receive shares without paying anything"
      ],
      cols: ["Rights issue", "Bonus issue"],
      answer: [0, 1, 0, 1],
      why: "A rights issue sells shares to members for cash, so cash rises. A bonus issue gives free, fully paid shares by capitalising reserves.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-05", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "Leonie holds 400 shares in Marlow plc. Marlow makes a 1-for-4 rights issue at $1.50 a share. The other members take up all their rights, but Leonie neither takes up nor sells hers, and they lapse.\nWhat is the effect on Leonie?",
      options: [
        "She receives 100 new shares free",
        "Her percentage holding in Marlow falls",
        "Marlow must buy her rights from her",
        "Her percentage holding stays the same"
      ],
      answer: 1,
      wrong: { 0: "Rights shares must be paid for; nothing is free.", 2: "No rule makes the company buy lapsed rights.", 3: "Other members' new shares increase the total, so her share shrinks." },
      why: "Other members take up new shares while Leonie's 400 stay as they are, so her percentage of the enlarged capital falls: the dilution pre-emption gives her the chance to avoid.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-06", o: "e1e", type: "mc", marks: 1, diff: 2,
      stem: "A rights issue may be priced below the market value of the shares, but not below their ________ value.\nWhich word(s) correctly complete this sentence?",
      options: ["book", "nominal", "fair market"],
      answer: 1,
      wrong: { 0: "Book value is an accounting figure; the legal floor is nominal value.", 2: "Fair market value is not the legal limit; issues below market value are common." },
      why: "Shares may not be issued below nominal value. A price below market value but at or above nominal value is lawful, and rights issues usually use one.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-07", o: "e1e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following may be used to pay up a bonus issue?",
      options: [
        "A bank overdraft",
        "The share premium account",
        "Amounts unpaid on partly paid shares",
        "Retained profits",
        "Money raised from debentures"
      ],
      answer: [1, 3],
      wrong: { 0: "A bonus issue uses reserves, not borrowing.", 2: "Unpaid calls are money owed by members, not a reserve.", 4: "Debenture money is a loan, not a reserve." },
      why: "A bonus issue capitalises reserves. The share premium account and retained profits are reserves that may be turned into fully paid shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-08", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A bonus issue is caught by the pre-emption rules.\n2. In a rights issue, members receive their new shares without paying for them.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is wrong: no cash is paid in a bonus issue, so pre-emption does not apply.", 1: "Statement 2 is wrong: rights shares are paid for in cash.", 2: "Both statements are wrong." },
      why: "Pre-emption covers equity shares issued for cash, so a bonus issue is outside it. In a rights issue members pay cash for their new shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-09", o: "e1e", type: "mc", marks: 1, diff: 1,
      stem: "Tobias holds 1,000 shares in Pennick Ltd, which makes a 1-for-2 bonus issue. How many shares does he hold afterwards?",
      options: ["1,500", "2,000", "1,200"],
      answer: 0,
      wrong: { 1: "2,000 would follow a 1-for-1 issue.", 2: "1,200 would follow a 1-for-5 issue." },
      why: "A 1-for-2 bonus issue gives one new share for every two held: 500 new shares, so Tobias holds 1,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-10", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason for a company to make a bonus issue?",
      options: [
        "To raise new cash for an expansion",
        "To lower the market price of each share",
        "To bring issued capital closer to the value of the business",
        "To reward members without paying out cash"
      ],
      answer: 0,
      wrong: { 1: "More shares for the same value lowers the price per share.", 2: "Capitalising reserves raises issued capital nearer the business's value.", 3: "Members get extra shares and the company keeps its cash." },
      why: "A bonus issue brings in no money. Raising cash needs a rights issue or another issue for cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-11", o: "e1e", type: "mc", marks: 1, diff: 2,
      stem: "After a bonus issue, which of the following is correct about the reserves used to pay up the new shares?",
      options: ["They remain free to be paid as dividends later", "They become undistributable share capital", "They are returned to members in cash"],
      answer: 1,
      wrong: { 0: "Once capitalised, the amount is share capital, protected by the capital maintenance rules.", 2: "A bonus issue pays members in shares, not cash; the amount stays in the company as capital." },
      why: "A bonus issue converts reserves into share capital. Share capital cannot be distributed as dividends, so the amount is locked into the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-12", o: "e1e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about rights and bonus issues true or false?",
      rows: [
        "A rights issue reduces the company's reserves",
        "A member who does not want rights-issue shares may often sell the right to them",
        "In a bonus issue, members must pay the nominal value of the new shares",
        "A bonus issue increases the company's issued share capital"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "A rights issue brings in cash and does not reduce reserves. Rights are often renounceable, so they can be sold. Bonus shares are paid up from reserves, and the issue raises issued share capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-13", o: "e1e", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is true of both rights issues and bonus issues?",
      options: ["They raise new cash for the company", "They go to members pro rata to holdings", "They are open to outside investors as well"],
      answer: 1,
      wrong: { 0: "Only a rights issue brings in cash; a bonus issue is paid up from reserves.", 2: "Both go only to existing members, in proportion to their holdings." },
      why: "Both issues go to existing members pro rata and both add shares, so issued capital rises. Only a rights issue raises money.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-14", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "Glaisdale plc has a large share premium account. Its board wants to reward shareholders without spending any of the company's cash.\nWhich step is lawful and meets this aim?",
      options: [
        "A cash dividend paid from the share premium account",
        "A rights issue at a discount to market price",
        "A buy-back of shares from members",
        "A bonus issue paid up from the share premium account"
      ],
      answer: 3,
      wrong: { 0: "Share premium is treated as capital and cannot fund a dividend.", 1: "Members would have to pay cash for rights shares.", 2: "A buy-back pays cash out of the company." },
      why: "Share premium may lawfully pay up bonus shares. Members receive extra shares and no cash leaves the company.",
      rev: ['solve', 'fact']
    },

    // e1f: discount and premium
    {
      id: "e1f-01", o: "e1f", type: "mc", marks: 1, diff: 1,
      stem: "A company that allots shares for more than their nominal value must record the excess in ________.\nWhich word(s) correctly complete this sentence?",
      options: ["the company's retained profits", "a share premium account", "a debenture trust deed"],
      answer: 1,
      wrong: { 0: "The excess is capital, not profit.", 2: "A trust deed governs debentures, not share premium." },
      why: "Any amount received above nominal value must go to the share premium account, which is treated like share capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1f-02", o: "e1f", type: "mc", marks: 1, diff: 2,
      stem: "Ooregum Gold Mining v Roper (1892) decided which of the following?",
      options: ["Shares may be issued at a discount if their market price is below nominal value", "Shares may be issued at a discount with the members' approval", "Shares may not be issued at a discount, even if their market price is lower"],
      answer: 2,
      wrong: { 0: "Ooregum's shares were trading below nominal value, and the discount was still unlawful.", 1: "Members' approval cannot authorise an issue at a discount; the rule protects creditors." },
      why: "In Ooregum the House of Lords held that shares may not be issued at a discount, even where their market price is below nominal value; the holders had to pay the full nominal value.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1f-03", o: "e1f", type: "mc", marks: 2, diff: 2,
      stem: "Larch Hill Ltd issues 20,000 shares of 50c each to new investors at $3 a share, paid in cash.\nHow are the proceeds recorded?",
      options: [
        "Share capital $60,000 and no share premium",
        "Share capital $20,000 and share premium $40,000",
        "Share capital $10,000 and share premium $50,000",
        "Share capital $10,000 and retained profits $50,000"
      ],
      answer: 2,
      wrong: { 0: "Share capital is counted at nominal value only.", 1: "This treats the shares as $1 shares; their nominal value is 50c.", 3: "The excess over nominal value is share premium, not profit." },
      why: "Share capital is 20,000 x 50c = $10,000. The rest of the $60,000 received, $50,000, is the excess over nominal value and goes to the share premium account.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1f-04", o: "e1f", type: "mc", marks: 1, diff: 1,
      stem: "Which use of a share premium account is lawful?",
      options: ["Paying up bonus shares", "Paying a cash dividend", "Paying the directors' bonuses"],
      answer: 0,
      wrong: { 1: "Share premium is treated as capital and cannot be distributed.", 2: "Running costs such as bonuses cannot be charged to share premium." },
      why: "Share premium may pay up fully paid bonus shares, which keeps the amount as capital. It cannot fund dividends or running costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1f-05", o: "e1f", type: "mc", marks: 2, diff: 2,
      stem: "Quenby Ltd allots 1,000 shares of $1 each to Ottilie for 70c a share, which she pays in full.\nWhich statement is correct?",
      options: [
        "Ottilie can be made to pay the shortfall of 30c a share",
        "The directors must pay the shortfall out of the company's profits",
        "The issue is lawful if 70c is the market value",
        "Ottilie owes nothing more because she paid the agreed price"
      ],
      answer: 0,
      wrong: { 1: "The liability falls on the allottee, not on company profits.", 2: "Market value does not matter: nominal value is the floor (Ooregum).", 3: "An agreement to issue below nominal value does not release her from paying it." },
      why: "Shares may not be issued at a discount. The allottee is liable to pay the company the amount of the discount, with interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1f-06", o: "e1f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about a share premium account are correct?",
      options: [
        "It may be used to pay ordinary trading expenses",
        "It cannot be paid out to members as a dividend",
        "It arises only when shares are issued for cash",
        "It can be reduced by a board resolution whenever the directors choose",
        "It can be used to pay up fully paid bonus shares"
      ],
      answer: [1, 4],
      wrong: { 0: "Trading expenses are not among its permitted uses.", 2: "Henry Head v Ropner: premium arises on non-cash issues too.", 3: "It can be reduced only by the procedure for reducing capital." },
      why: "Share premium is treated as capital: it cannot fund dividends and can be reduced only by a capital reduction. Paying up bonus shares is a permitted use.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1f-07", o: "e1f", type: "mc", marks: 1, diff: 1,
      stem: "The rule that shares may not be issued at a discount mainly protects the company's ________.\nWhich word(s) correctly complete this sentence?",
      options: ["creditors", "directors", "auditors"],
      answer: 0,
      wrong: { 1: "The rule limits what directors may do, rather than protecting them.", 2: "Auditors are not the people the rule serves." },
      why: "Creditors rely on the issued capital being backed by value actually received. An issue at a discount would overstate the capital they can look to.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1f-08", o: "e1f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Shares may lawfully be issued for less than their market value, as long as the price is not below nominal value.\n2. Shares issued in return for property can create share premium.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: premium arises on non-cash issues.", 1: "Statement 1 is also correct: below market is not a discount in law.", 3: "Both statements are correct." },
      why: "The legal floor is nominal value, not market value. Where property worth more than nominal value is received, the excess must go to share premium (Henry Head v Ropner).",
      rev: ['solve', 'fact']
    },
    {
      id: "e1f-09", o: "e1f", type: "mc", marks: 1, diff: 2,
      stem: "When a private company issues shares in return for property, the courts will generally ________ (Re Wragg, 1897).\nWhich word(s) correctly complete this sentence?",
      options: ["value the property themselves with their own expert in every case", "accept the directors' value unless it is plainly inadequate or dishonest", "refuse the issue unless cash is paid"],
      answer: 1,
      wrong: { 0: "The court does not routinely revalue the property.", 2: "Shares may be paid for in kind as well as in cash." },
      why: "Re Wragg: the court will not second-guess the directors' valuation of non-cash consideration unless it is plainly inadequate on its face or the deal is dishonest.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1f-10", o: "e1f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about issue prices and share premium true or false?",
      rows: [
        "Issuing $1 shares at $1.20 creates a premium of 20c a share",
        "A share premium account counts as distributable profit",
        "Shares may be issued at a discount if the members pass a special resolution",
        "A company may issue shares at a price above their nominal value"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "The excess over nominal value is premium. Share premium is treated like capital, not profit. No resolution can permit a discount issue, while a price above nominal value is lawful.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1f-11", o: "e1f", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is correct about a company's share premium account?",
      options: ["It may be paid out as a dividend once the shares are fully paid", "It is treated like share capital and protected", "It may be reduced by a simple board resolution"],
      answer: 1,
      wrong: { 0: "Share premium cannot be distributed; it is part of the capital creditors rely on.", 2: "Share premium can be reduced only by the capital reduction procedure, not by the board alone." },
      why: "The share premium account is part of the capital creditors rely on: it is subject to the capital maintenance rules, cannot be distributed and can be reduced only by the capital reduction procedure.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1f-12", o: "e1f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a lawful use of a share premium account?",
      options: [
        "Paying up bonus shares",
        "Paying an interim dividend",
        "Writing off the expenses of the issue that created the premium",
        "Writing off commission paid on the issue that created the premium"
      ],
      answer: 1,
      wrong: { 0: "Paying up bonus shares is a permitted use.", 2: "The expenses of the issue that created the premium may be written off against it.", 3: "Commission on that issue may also be written off against it." },
      why: "Share premium is capital and may not be distributed, so it cannot fund any dividend. Bonus shares and the costs of the issue that created it are its permitted uses.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1f-13", o: "e1f", type: "mc", marks: 1, diff: 2,
      stem: "Halvard Ltd's $1 shares are trading at 80c. Which of the following prices could it NOT lawfully set for a new issue of its $1 shares?",
      options: ["90c", "$1.00", "$1.10"],
      answer: 0,
      wrong: { 1: "$1.00 is the nominal value, so the issue is at par and lawful.", 2: "$1.10 is above nominal value: a lawful issue at a premium." },
      why: "Shares may be issued at or above nominal value whatever the market price. $1.00 and $1.10 are lawful (the latter creating a premium); 90c is a discount.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1f-14", o: "e1f", type: "mc", marks: 1, diff: 1,
      stem: "The nominal value of a share is also called its ________ value.\nWhich word(s) correctly complete this sentence?",
      options: ["market", "net asset", "par"],
      answer: 2,
      wrong: { 0: "Market value is the trading price, which changes.", 1: "Net asset value depends on the company's balance sheet." },
      why: "Par value and nominal value mean the same thing: the fixed face value of a share, which is the legal floor for its issue price.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-16", o: "e1a", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following does NOT form part of a company's called-up share capital?",
      options: [
        "Amounts called on shares and already paid",
        "Amounts called on shares but not yet paid",
        "Amounts on shares that have not yet been called"
      ],
      answer: 2,
      wrong: { 0: "Called-up capital includes every amount called, so amounts called and paid are part of it.", 1: "A call that members have not yet paid is still called up; it is not yet paid up." },
      why: "Called-up share capital is the part of the issued capital that the company has called on its members to pay, whether or not they have paid it. Amounts not yet called are uncalled capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1e-15", o: "e1e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about a bonus issue is NOT correct?",
      options: [
        "The members pay nothing for the new shares",
        "It may be paid up out of the share premium account",
        "Each member keeps the same share of the votes",
        "It brings new cash into the company"
      ],
      answer: 3,
      wrong: { 0: "Bonus shares are issued fully paid at no cost to the members.", 1: "Share premium may be used to pay up fully paid bonus shares.", 2: "Shares are issued in proportion to existing holdings, so each member's share stays the same." },
      why: "A bonus issue turns reserves into share capital: no money is paid in, so the company's net assets do not change. It is a rights issue that raises new cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1f-15", o: "e1f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a permitted use of a company's share premium account?",
      options: [
        "Paying up new shares issued as fully paid bonus shares",
        "Paying a cash dividend to the members",
        "Writing off the expenses of the issue that created the premium",
        "Writing off the commission paid on the issue that created the premium"
      ],
      answer: 1,
      wrong: { 0: "Section 610 Companies Act 2006 allows share premium to pay up bonus shares.", 2: "Section 610 allows the expenses of the issue to be written off against it.", 3: "Section 610 allows commission on the issue to be written off against it." },
      why: "Share premium is treated as share capital for the capital maintenance rules, so it is not a distributable profit and cannot fund a dividend. Section 610 lists its only permitted uses.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24 (audit against the specimen and examiner's reports)
    {
      id: "e1b-16", o: "e1b", type: "mc", marks: 1, diff: 2,
      stem: "Ysolde Wren Ltd's articles create A ordinary shares, each with one vote, and B ordinary shares, which carry the same rights to dividends and capital as the A shares but no vote. Xavier, who holds B shares, says that ordinary shares must carry votes, so his shares must really be preference shares. Is Xavier right?",
      options: [
        "Yes, any share without a vote is a preference share",
        "Yes, as every ordinary share must carry a vote",
        "No, a company may issue non-voting ordinary shares"
      ],
      answer: 2,
      wrong: { 0: "A share's class depends on all its rights; lacking a vote does not make it a preference share.", 1: "The rights of ordinary shares are set by the articles or terms of issue, which may give no vote." },
      why: "Shares carry the rights their terms give them. A company may have several classes of ordinary shares, including non-voting ordinary shares, which share in dividends and capital like the rest.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-17", o: "e1b", type: "mc", marks: 2, diff: 3,
      stem: "Marlowe Brewing plc has three kinds of share in issue: A ordinary shares with one vote each; B ordinary shares with ten votes each, held by the founding family; and 6% preference shares with no vote. A new investor asks about these shares. Which statement is correct?",
      options: [
        "The B shares are invalid, as every ordinary share must carry the same votes",
        "The A and B shares form one class, as both are ordinary shares",
        "The preference shares may be paid their dividend out of share capital",
        "The A and B shares are separate classes, as their rights differ"
      ],
      answer: 3,
      wrong: { 0: "A company may attach different voting rights to different classes of ordinary shares.", 1: "Shares whose rights differ form separate classes, whatever both are called.", 2: "Every dividend, preference or not, must be paid out of distributable profits, never out of capital." },
      why: "Shares whose rights differ from the rest form a separate class. A company, public or private, may issue several classes of ordinary shares with different votes.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-18", o: "e1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following can be features of ordinary shares under company law?",
      options: [
        "They may carry no right to vote, if their terms say so",
        "They carry a fixed dividend each year, whether declared or not",
        "They may be divided into more than one class, such as A and B shares",
        "They give a debt the company must repay on a fixed date"
      ],
      answer: [0, 2],
      wrong: { 1: "No dividend, ordinary or preference, is owed until it is declared out of distributable profits.", 3: "A debt repayable on a fixed date is loan capital, such as a debenture, not a share." },
      why: "The rights of ordinary shares are whatever their terms give. A company may issue non-voting ordinary shares and may divide its ordinary shares into classes.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-16", o: "e1d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about allotting shares true or false?",
      rows: [
        "Pre-emption rights apply to new equity shares issued wholly for cash",
        "Pre-emption rights do not apply to a bonus issue",
        "The members may disapply pre-emption rights by special resolution",
        "An authority to allot given to directors lasts at most five years at a time"
      ],
      cols: ["True","False"],
      answer: [0, 0, 0, 0],
      why: "All four are true: pre-emption covers equity shares issued wholly for cash but not bonus issues, a special resolution may disapply it, and an authority to allot is given for at most five years.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-e1-01", area: "e", o: ["e1b", "e1c", "e1d", "e1e"],
      scenario: "Broadacre Ltd has ordinary shares of $1 and 8% cumulative preference shares of $1. Its directors have authority to allot shares, and pre-emption rights have not been disapplied. The board is considering three plans:\n1. An issue of new ordinary shares for cash to raise money for a new depot.\n2. A free issue of one new ordinary share for every five held, paid from the share premium account.\n3. Cutting the preference dividend from 8% to 6% to free up profits for the ordinary shareholders.\nSilas, who holds 15% of the ordinary shares, says he wants to keep his share of the votes.",
      items: [
        {
          id: "mtq-e1-01-1", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about plans 1 and 2 true or false?",
          rows: [
            "Plan 1 must first be offered to the existing ordinary shareholders in proportion to their holdings",
            "Plan 2 brings new cash into Broadacre",
            "Plan 2 falls outside the pre-emption rules",
            "If Silas does not take up his offer under plan 1 and the shares go to others, his percentage of the votes will fall"
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 0],
          why: "Plan 1 is an issue of equity for cash, so pre-emption applies. Plan 2 is a bonus issue: no cash and outside pre-emption. If Silas does not buy, others' new shares dilute his votes.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is needed for plan 3 to take effect?",
          options: [
            "A board resolution only",
            "Consent of the preference class",
            "An ordinary resolution of the ordinary shareholders",
            "Nothing, as the preference shares are cumulative"
          ],
          answer: 1,
          wrong: { 0: "The board cannot vary class rights.", 2: "The ordinary holders cannot consent on behalf of the preference class.", 3: "Being cumulative does not allow the rate to be cut without consent." },
          why: "Cutting the dividend rate varies the preference class's rights. The class must consent, and qualifying dissenters may still ask the court to cancel the change.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-01-3", type: "mr", marks: 2, diff: 2,
          stem: "Broadacre paid no dividends last year. Which TWO statements about this year are correct?",
          options: [
            "The preference holders must receive last year's 8% and this year's 8% before any ordinary dividend",
            "The preference holders can sue Broadacre now for last year's dividend",
            "Any dividend this year may be paid only out of distributable profits",
            "The preference holders lose last year's dividend because it was not declared",
            "The ordinary holders may be paid first if the directors prefer"
          ],
          answer: [0, 2],
          wrong: { 1: "No dividend is a debt until it is declared.", 3: "Cumulative shares carry missed dividends forward.", 4: "Preference holders rank ahead of ordinary holders for dividends." },
          why: "A cumulative preference dividend is carried forward and paid, with the current year's, before any ordinary dividend. Every dividend needs distributable profits and a declaration.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-e1-02", area: "e", o: ["e1d", "e1f"],
      scenario: "Pellow Marine Ltd, a private company, has 100,000 ordinary shares of $1, its only class. Rosa Tregear holds 20,000 of them. The directors have authority to allot shares and no resolution has disapplied pre-emption rights. They plan two issues of new ordinary shares:\n1. 40,000 shares for cash at $1.50 each to Quill Capital, an outside investor.\n2. 10,000 shares to Morwenna Yates, who will pay for them by transferring a fishing boat to the company.",
      items: [
        {
          id: "mtq-e1-02-1", type: "match", marks: 4, diff: 2,
          stem: "Are the following statements about the planned issues true or false?",
          rows: [
            "Before issue 1, the shares must first be offered to the existing members in proportion to their holdings",
            "Pre-emption rights apply to issue 2 in the same way as to issue 1",
            "Any offer of shares to Rosa under her pre-emption rights must stay open for at least 14 days",
            "Quill may be allotted the shares at $0.90 each if it pays at once"
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "Section 561 Companies Act 2006: equity shares allotted for cash are first offered to existing members pro rata, and s.562 keeps the offer open for at least 14 days. Pre-emption does not apply to shares paid for otherwise than in cash (s.565). Shares may not be allotted at a discount to nominal value (s.580).",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-02-2", type: "mc", marks: 2, diff: 2,
          stem: "The directors want to issue the shares to Quill without first offering them to the members. How can the pre-emption rights be disapplied for this issue?",
          options: [
            "By a resolution of the board",
            "By an ordinary resolution of the members",
            "Only by the written consent of Rosa",
            "By a special resolution of the members"
          ],
          answer: 3,
          wrong: { 0: "The directors cannot disapply the members' statutory rights themselves.", 1: "An ordinary resolution gives directors authority to allot (s.551); disapplying pre-emption needs more.", 2: "Rosa's consent is not required; the members decide by special resolution." },
          why: "Under ss.569 to 571 Companies Act 2006, pre-emption rights may be disapplied by the articles or by a special resolution of the members, at least 75% of the votes.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-e1-03", area: "e", o: ["e1a", "e1b", "e1c"],
      scenario: "Thornbury plc has issued 2 million A ordinary shares of $1. It has called up 75 cents on each A share, and the members have paid 70 cents a share so far. It also has 600,000 B ordinary shares of $1 and 500,000 preference shares of $1, both fully paid. The board wants to cut the preference dividend from 7% to 5%. Holders of 80% in nominal value of the preference shares have agreed in writing. Holders of 16%, who did not agree, want to object. Thornbury has also bought back 100,000 of its fully paid B ordinary shares, paying for them out of distributable profits, and holds them in treasury.",
      items: [
        {
          id: "mtq-e1-03-1", type: "mc", marks: 1, diff: 2,
          stem: "What is Thornbury's paid-up share capital on its A ordinary shares?",
          options: ["$1,400,000", "$1,500,000", "$2,000,000"],
          answer: 0, fixed: true,
          wrong: { 1: "$1,500,000 is the called-up capital, 75 cents on 2 million A shares.", 2: "$2,000,000 is the issued A share capital at nominal value." },
          why: "Paid-up capital is what members have actually paid: 2,000,000 x 70 cents = $1,400,000. On the A shares, called-up capital is $1,500,000 and issued capital $2,000,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-03-2", type: "mr", marks: 2, diff: 2,
          stem: "If the articles say nothing on varying class rights, which TWO of the following can authorise the cut in the preference dividend?",
          options: [
            "Written consent of holders of at least three-quarters in nominal value of the preference shares",
            "An ordinary resolution of all the members",
            "A special resolution at a separate meeting of the preference shareholders",
            "A board resolution with the support of the ordinary shareholders",
            "A special resolution of the ordinary shareholders"
          ],
          answer: [0, 2],
          wrong: { 1: "Class rights are changed with the consent of the class, not by the members as a whole.", 3: "The board cannot vary class rights.", 4: "The ordinary shareholders are a different class; the preference holders themselves must consent." },
          why: "Section 630 Companies Act 2006: class rights may be varied with the written consent of holders of at least three-quarters in nominal value of the class, or a special resolution passed at a separate class meeting.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-03-3", type: "mc", marks: 1, diff: 2,
          stem: "Within what period after consent was given must the dissenting holders apply to the court to have the variation cancelled?",
          options: ["14 days", "21 days", "28 days"],
          answer: 1, fixed: true,
          wrong: { 0: "14 days is the period a pre-emption offer must stay open.", 2: "No 28-day period applies to an objection to a variation." },
          why: "Section 633: holders of at least 15% of the class who did not consent may apply to the court within 21 days of the consent or resolution; the variation then has no effect unless the court confirms it.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-03-4", type: "mc", marks: 2, diff: 2,
          stem: "Which statement about the 100,000 B ordinary shares held in treasury is correct?",
          options: [
            "They must be cancelled as soon as they are bought",
            "They keep their votes, which the board exercises",
            "They may be resold only to existing members",
            "While held, they carry no votes and no dividend"
          ],
          answer: 3,
          wrong: { 0: "Fully paid shares bought out of distributable profits may be held in treasury rather than cancelled.", 1: "The company may not exercise any voting right on treasury shares.", 2: "Treasury shares may be sold for cash to anyone, subject to pre-emption where it applies." },
          why: "Section 726 Companies Act 2006: while a company holds shares in treasury it may not exercise any right in respect of them, including voting, and no dividend may be paid on them.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
