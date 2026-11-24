// ACCA LW part E3: Capital maintenance and dividends. Original content (see acca/tools/FORMAT.md).
(window.ACCA_LW_DATA = window.ACCA_LW_DATA || {}).e3 = {
  lessons: {
    e3a: {
      cap: "Why keep capital",
      tldr: "Creditors of a limited company can look only to its assets, so the law stops members taking their capital back except by safe routes.",
      icon: "shield",
      points: [
        { h: "The creditors' problem", t: "With **limited liability**, members cannot be made to pay the company's debts beyond what is unpaid on their shares. Creditors can look only to the **company's own assets**." },
        { h: "Capital as a buffer", t: "The capital members put in is a **fund for creditors**: a cushion that must be lost in trading before creditors lose out. If members could simply take it back, the cushion would vanish." },
        { h: "Capital maintenance", t: "So the law requires capital to be **kept in the company**. Capital may be returned to members only by **procedures that protect creditors**, never simply paid out (Trevor v Whitworth)." },
        { h: "Rule: no discount issue", t: "Shares may not be **issued below nominal value** (Ooregum Gold Mining v Roper), so the capital shown is really contributed." },
        { h: "Rule: dividends from profits", t: "**Dividends** may be paid only from **distributable profits**, never out of capital. Share premium and the **capital redemption reserve** count as capital and cannot be paid out as dividends." },
        { h: "Rule: controlled returns", t: "A company may **reduce its capital** or **buy back its shares** only by the set procedures, with members' resolutions and safeguards such as court confirmation, solvency statements or payment from profits." },
        { h: "Disguised returns", t: "A transfer of assets to a member **at an undervalue** can be an unlawful return of capital even if it is not called a dividend (Aveling Barford v Perion)." },
        { h: "Serious loss of capital", t: "If a **public company's** net assets fall to **half or less** of its called-up share capital, the directors must **call a general meeting** to consider what to do." }
      ],
      visual: {
        kind: "forces", title: "How the law keeps capital in the company",
        centre: { h: "Capital maintained", t: "A cushion for creditors, who can claim only against the company" },
        around: [
          { h: "No discount issue", t: "Shares not issued below nominal value" },
          { h: "Dividends from profits", t: "Never paid out of capital" },
          { h: "Set procedures", t: "Reductions and buy-backs only with safeguards" },
          { h: "No disguised returns", t: "No sales to members at an undervalue" }
        ]
      },
      terms: [
        { t: "Capital maintenance", d: "The principle that a company's share capital must be kept in the company for creditors and may be returned to members only by authorised procedures." },
        { t: "Share premium account", d: "The account holding the amount received for shares above their nominal value; treated like share capital." },
        { t: "Capital redemption reserve", d: "An undistributable reserve created when shares are bought back or redeemed out of profits, equal to their nominal value." },
        { t: "Return of capital", d: "A payment or transfer of value from the company to its members out of capital rather than distributable profits." }
      ],
      example: {
        scenario: "Wexley Tools Ltd has share capital of 200,000 and no distributable profits. Its sole shareholder, Arlo Brenner, asks the board to transfer a factory worth 300,000 to his other company for 50,000.",
        steps: [
          "Creditors of Wexley can look only to Wexley's assets, including the factory.",
          "Selling an asset worth 300,000 for 50,000 to a company the shareholder owns moves 250,000 of value to him.",
          "This is not called a dividend, but it is a return of value to a member (Aveling Barford v Perion).",
          "Wexley has no distributable profits and no reduction procedure has been followed."
        ],
        answer: "The sale would be an unlawful return of capital, so the board should refuse it."
      },
      traps: [
        { wrong: "Capital maintenance protects shareholders.", right: "It mainly protects creditors, who can look only to the company's assets." },
        { wrong: "Share premium can be paid out as a dividend.", right: "Share premium is treated as capital and is not distributable." },
        { wrong: "A return of capital is lawful if it is not called a dividend.", right: "The law looks at substance: a sale to a member at an undervalue can be an unlawful return (Aveling Barford)." },
        { wrong: "A company can never return capital to its members.", right: "It can, through a capital reduction or a buy-back that follows the set procedures." }
      ],
      check: {
        q: "Whom does the capital maintenance principle mainly protect?",
        options: ["The company's creditors", "The company's directors", "The company's auditors"],
        answer: 0,
        why: "Creditors of a limited company can claim only against its assets, so the law keeps capital in the company as a cushion for them."
      }
    },
    e3b: {
      cap: "Reducing capital",
      tldr: "Capital is reduced by special resolution with the court or, if private, a solvency statement; buy-backs follow strict rules.",
      icon: "arrows",
      points: [
        { h: "Why reduce capital", t: "To **cancel capital that has been lost** and is no longer backed by assets, to **return surplus capital** to members, or to **cancel unpaid liability** on partly paid shares." },
        { h: "Route 1: the court", t: "Any limited company may reduce capital by **special resolution confirmed by the court**. Creditors may **object**; the court must be satisfied each has **consented**, been **paid** or been **secured**." },
        { h: "Route 2: solvency statement", t: "A **private company** may instead pass a **special resolution supported by a solvency statement** made by **all its directors**, with no court hearing." },
        { h: "The solvency statement", t: "Each director states that the company can **pay its debts** now and as they fall due over the **next 12 months**. Making one without **reasonable grounds** is an **offence**." },
        { h: "Public company limit", t: "If a reduction takes a public company's capital **below the legal minimum**, it must **re-register as private** unless the court orders otherwise. The articles may also restrict or forbid reductions." },
        { h: "Buying back shares", t: "A company may buy its own shares unless its articles forbid it. Only **fully paid** shares, paid for **when bought**, and it must keep at least one share that is **not redeemable or treasury**." },
        { h: "Paying for a buy-back", t: "From **distributable profits** or a **new issue** made for the purpose; using profits, the nominal value goes to a **capital redemption reserve**. A **private** company may use **capital**, with a solvency statement, auditor's report and special resolution." },
        { h: "Authority and after", t: "Members approve buy-backs by **ordinary resolution**: the **contract terms** in advance for an **off-market** purchase; a limited **authority** for a **market** purchase. Bought shares are **cancelled** or, if bought from profits, held as **treasury shares**." }
      ],
      visual: {
        kind: "compare", title: "Two ways to reduce capital",
        cols: ["Court route", "Solvency statement route"],
        rows: [
          { h: "Who may use it", cells: ["Any limited company", "Private companies only"] },
          { h: "Members", cells: ["Special resolution", "Special resolution"] },
          { h: "Safeguard", cells: ["Court confirms; creditors may object", "All directors make a solvency statement"] },
          { h: "Risk for directors", cells: ["Court weighs creditors' interests", "Offence if statement lacks reasonable grounds"] }
        ]
      },
      terms: [
        { t: "Reduction of capital", d: "A lawful decrease in a company's share capital, by special resolution with court confirmation or, for a private company, a solvency statement." },
        { t: "Solvency statement", d: "A statement by all the directors that the company can pay its debts now and as they fall due over the next 12 months." },
        { t: "Buy-back", d: "A company's purchase of its own shares from its members." },
        { t: "Treasury shares", d: "Shares a company has bought back out of distributable profits and holds itself instead of cancelling them." },
        { t: "Off-market purchase", d: "A buy-back of shares not made on a recognised investment exchange, such as one from a private company's member." }
      ],
      example: {
        scenario: "Corvane Ltd, a private company, has 500,000 of share capital, but trading losses mean only 300,000 is backed by assets. It wants to cancel the lost 200,000 without going to court. Its three directors believe it can pay all its debts now and over the next year.",
        steps: [
          "Cancelling capital that has been lost is a recognised reason to reduce capital.",
          "As a private company, Corvane may use the solvency statement route instead of the court.",
          "All three directors must make the solvency statement, having reasonable grounds for their view.",
          "The members pass a special resolution, supported by the statement, and the papers are filed with the registrar."
        ],
        answer: "Corvane can reduce its capital to 300,000 by special resolution supported by a solvency statement from all its directors."
      },
      traps: [
        { wrong: "Any company may reduce capital on a solvency statement.", right: "That route is for private companies; public companies need court confirmation." },
        { wrong: "A majority of the directors can make the solvency statement.", right: "Every director must make it." },
        { wrong: "A company may buy back partly paid shares.", right: "Only fully paid shares may be bought back, and they must be paid for when bought." },
        { wrong: "Any company may pay for a buy-back out of capital.", right: "Only a private company may, with a solvency statement, auditor's report and special resolution." }
      ],
      check: {
        q: "What must members pass to reduce a company's share capital?",
        options: ["A special resolution", "An ordinary resolution", "No resolution: the board decides"],
        answer: 0,
        why: "Both routes to a reduction of capital start with a special resolution of the members."
      }
    },
    e3c: {
      cap: "Distributable profits",
      tldr: "Dividends come only from accumulated realised profits less realised losses; a public company must also keep its net assets intact.",
      icon: "coins",
      points: [
        { h: "The basic rule", t: "A company may make a **distribution** only out of **profits available for the purpose**. A dividend is the commonest distribution." },
        { h: "Distributable profits", t: "**Accumulated realised profits** not already distributed or capitalised, **less accumulated realised losses** not already written off in a reduction or reorganisation of capital." },
        { h: "Accumulated", t: "Profits and losses are counted **over the company's whole life**, not one year. A profitable year does not allow a dividend while **past losses** remain unmade good." },
        { h: "Realised", t: "Only **realised** profits count, such as profits from sales. An **unrealised** gain, such as a **revaluation surplus** on land, cannot be distributed." },
        { h: "Public companies: extra test", t: "A public company may distribute only if afterwards its **net assets** are **not less than** its **called-up share capital plus undistributable reserves**." },
        { h: "Effect of the extra test", t: "In practice a public company must also deduct any **net unrealised losses** (unrealised losses above unrealised profits) from its realised profits before it pays out." },
        { h: "Undistributable reserves", t: "**Share premium**, the **capital redemption reserve**, any **excess of unrealised profits over unrealised losses**, and reserves the law or the articles forbid paying out." },
        { h: "Relevant accounts", t: "The test is applied to the **last annual accounts**, or to **interim** accounts (or initial accounts for a new company) where these would not justify the payment." }
      ],
      visual: {
        kind: "flow", title: "Can the company pay this dividend?",
        steps: [
          { h: "Realised profits", t: "All realised profits to date, not yet paid out or capitalised" },
          { h: "Less realised losses", t: "All realised losses to date, not written off" },
          { h: "Private limit", t: "The result is the most a private company may distribute" },
          { h: "Public: net assets test", t: "Also deduct net unrealised losses" },
          { h: "Public limit", t: "Net assets must stay at least capital plus undistributable reserves" }
        ]
      },
      terms: [
        { t: "Distribution", d: "Any transfer of a company's assets to its members because they are members, such as a dividend." },
        { t: "Distributable profits", d: "Accumulated realised profits not already distributed or capitalised, less accumulated realised losses not already written off." },
        { t: "Realised profit", d: "A profit that has actually been earned, for example from a sale, rather than a gain only on paper." },
        { t: "Revaluation surplus", d: "An unrealised gain recorded when an asset is revalued above its carrying amount." },
        { t: "Undistributable reserves", d: "Reserves that may not be paid to members, such as share premium, the capital redemption reserve and net unrealised profits." },
        { t: "Net asset test", d: "The extra rule for public companies that net assets after a distribution must not be less than called-up share capital plus undistributable reserves." }
      ],
      example: {
        scenario: "Halden plc has called-up share capital of 100 and share premium of 20. Over its life it has realised profits of 60 and realised losses of 10. It also has unrealised profits of 5 and unrealised losses of 25 on revalued assets (all figures in thousands).",
        steps: [
          "Accumulated realised profits less realised losses: 60 minus 10 = 50. A private company could distribute 50.",
          "Net unrealised position: profits 5 minus losses 25 = a net unrealised loss of 20.",
          "Net assets: 100 + 20 + 50 + 5 − 25 = 150.",
          "Called-up capital plus undistributable reserves: 100 + 20 = 120 (there is no net unrealised profit to add).",
          "Net assets may not fall below 120, so the most Halden may distribute is 150 − 120 = 30, which equals 50 − 20."
        ],
        answer: "Halden plc may distribute at most 30, not the 50 a private company with the same figures could pay."
      },
      traps: [
        { wrong: "Dividends may be paid from this year's profit.", right: "Profits are accumulated: past realised losses must be set off first." },
        { wrong: "A revaluation surplus can fund a dividend.", right: "It is unrealised, so it is not distributable." },
        { wrong: "Private and public companies face the same limit.", right: "A public company must also pass the net asset test, which takes net unrealised losses into account." },
        { wrong: "Share premium is a profit that can be paid out.", right: "Share premium is an undistributable reserve, treated like capital." }
      ],
      check: {
        q: "Which of these can fund a dividend?",
        options: ["Accumulated realised profits", "A revaluation surplus on land", "The share premium account"],
        answer: 0,
        why: "Distributions come from accumulated realised profits less realised losses; revaluation gains and share premium are not distributable."
      }
    },
    e3d: {
      cap: "Unlawful dividends",
      tldr: "Members who knew or should have known a dividend was unlawful must repay it; directors who paid it are liable to restore it to the company.",
      icon: "warning",
      points: [
        { h: "What is unlawful", t: "A dividend or other distribution paid **without enough distributable profits**, or in breach of the public company **net asset test**, contravenes the law." },
        { h: "Members who knew", t: "A member who, when paid, **knew or had reasonable grounds to believe** it was paid in breach of the rules must **repay** it, or its value, to the company." },
        { h: "Ignorance of the law", t: "A member who knew the **facts** that made the payment unlawful cannot escape by saying they did not know the **law** (It's a Wrap v Gula)." },
        { h: "Innocent members", t: "A member who **did not know** and had **no reasonable grounds to believe** the payment was unlawful is **not** liable to repay it under this rule." },
        { h: "Directors who paid it", t: "Directors who **authorise** an unlawful dividend breach their duties and are **jointly and severally liable** to repay the company (Flitcroft's Case; Bairstow v Queens Moat Houses)." },
        { h: "Directors' defence", t: "Directors who **honestly and reasonably relied** on accounts prepared by the company's officers may escape liability (Dovey v Cory). A court may also relieve a director who acted **honestly and reasonably**." },
        { h: "Indemnity from members", t: "Directors who repay may claim an **indemnity** from members who received the dividend **knowing** it was paid from capital (Moxham v Grant)." },
        { h: "Auditors", t: "An auditor whose **negligence** let accounts show profits that did not exist may be liable to the company for dividends paid as a result (Re Thomas Gerrard)." }
      ],
      visual: {
        kind: "compare", title: "Who is liable for an unlawful dividend",
        cols: ["When liable", "Liability"],
        rows: [
          { h: "Knowing member", cells: ["Knew or had reasonable grounds", "Repay what they received"] },
          { h: "Innocent member", cells: ["No knowledge, no reasonable grounds", "Not liable under the rule"] },
          { h: "Directors", cells: ["Authorised the payment", "Jointly and severally restore it"] },
          { h: "Auditor", cells: ["Negligent audit", "Damages for the loss"] }
        ]
      },
      terms: [
        { t: "Unlawful distribution", d: "A dividend or other payment to members made without enough distributable profits or in breach of the net asset test." },
        { t: "Joint and several liability", d: "Liability under which each person can be made to pay the whole amount, as well as all of them together." },
        { t: "Indemnity", d: "A right to be repaid by another person for a loss or liability." }
      ],
      example: {
        scenario: "The directors of Fallowmere Ltd pay a dividend of 90,000 when its distributable profits are only 30,000. Shareholder Bettina Rusk is also the finance director and prepared the figures. Shareholder Cosmo Leary is a retired investor who knew nothing of the shortfall and had no reason to suspect it.",
        steps: [
          "The dividend is more than the distributable profits, so it is unlawful.",
          "Bettina knew the facts that made it unlawful, so she must repay what she received.",
          "Cosmo neither knew nor had reasonable grounds to believe it was unlawful, so the repayment rule does not apply to him.",
          "The directors who authorised it are jointly and severally liable to make good the unlawful payment to the company.",
          "Any director who repays may seek an indemnity from members who knew, such as Bettina."
        ],
        answer: "Bettina must repay, and the directors must make good the unlawful payment, but Cosmo keeps his dividend."
      },
      traps: [
        { wrong: "Every member must repay an unlawful dividend.", right: "Only those who knew or had reasonable grounds to believe it was unlawful." },
        { wrong: "A member who did not know the law can keep it.", right: "Knowing the facts is enough; ignorance of the law is no defence (It's a Wrap v Gula)." },
        { wrong: "Directors are liable only for what they personally received.", right: "Directors who authorised it are jointly and severally liable to make good the unlawful payment." },
        { wrong: "Directors are always liable, however careful.", right: "Honest and reasonable reliance on properly prepared accounts can be a defence (Dovey v Cory)." }
      ],
      check: {
        q: "Which member must repay an unlawful dividend?",
        options: ["One who knew or had reasonable grounds to believe it was unlawful", "Every member, whatever they knew", "Only members holding over half the shares"],
        answer: 0,
        why: "The rule makes a member repay only if, when paid, they knew or had reasonable grounds to believe the distribution broke the rules."
      }
    }
  },
  questions: [
    {
      id: "e3a-01", o: "e3a", type: "mc", marks: 1, diff: 1,
      stem: "The principle that a company's share capital must be kept in the company for the protection of its creditors is the doctrine of ________.\nWhich words correctly complete this sentence?",
      options: ["capital maintenance", "limited liability", "separate personality"],
      answer: 0,
      wrong: { 1: "Limited liability protects members; capital maintenance is the law's answer to the risk it creates for creditors.", 2: "Separate personality makes the company a person distinct from its members." },
      why: "Capital maintenance requires capital to stay in the company as a fund for creditors, returnable to members only by authorised procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-02", o: "e3a", type: "mc", marks: 1, diff: 1,
      stem: "The creditors of a limited company can normally look for payment only to ________.\nWhich words correctly complete this sentence?",
      options: ["the directors' own assets", "the company's assets", "the members' own assets"],
      answer: 1,
      wrong: { 0: "Directors are not generally liable for the company's debts.", 2: "Members' liability is limited to any amount unpaid on their shares." },
      why: "Because the company is a separate person with limited liability, its creditors can claim only against its own assets, which is why the law keeps its capital intact.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-03", o: "e3a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a permitted use of the share premium account?",
      options: ["Paying a dividend to members", "Paying up bonus shares to be issued to members", "Writing off the expenses of issuing those shares"],
      answer: 0,
      wrong: { 1: "Share premium may be used to pay up bonus shares.", 2: "Share premium may be used to write off the expenses of the issue that created it." },
      why: "The share premium account is an undistributable reserve. It can be used for limited purposes, such as paying up bonus shares or writing off issue expenses, but not for dividends.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-04", o: "e3a", type: "mc", marks: 1, diff: 2,
      stem: "In Trevor v Whitworth, the court held that at common law a company could not ________.\nWhich words correctly complete this sentence?",
      options: ["pay a dividend", "buy its own shares", "issue preference shares"],
      answer: 1,
      wrong: { 0: "Dividends from profits were lawful; the case concerned buying shares.", 2: "Issuing preference shares was not the issue." },
      why: "Trevor v Whitworth held that a company buying its own shares would return capital to members to the harm of creditors. Buy-backs are now allowed only under strict statutory rules.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-05", o: "e3a", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a rule that helps to maintain a company's capital?",
      options: ["Shares may not be issued below their nominal value", "Each director must hold at least one share", "Dividends may be paid only from distributable profits"],
      answer: 1,
      wrong: { 0: "Banning discount issues ensures capital is really contributed (Ooregum Gold Mining v Roper).", 2: "Restricting dividends to distributable profits stops capital being paid out." },
      why: "Company law has no general rule that directors must hold shares. Banning discount issues and restricting dividends to distributable profits both maintain capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-06", o: "e3a", type: "match", marks: 1, diff: 2,
      stem: "Match each case to the capital maintenance point it decided.",
      rows: ["Ooregum Gold Mining v Roper", "Aveling Barford v Perion"],
      cols: ["Shares may not be issued at a discount", "A sale to a member at an undervalue can be an unlawful return of capital"],
      answer: [0, 1],
      why: "Ooregum held that shares cannot be issued for less than nominal value. Aveling Barford held that selling an asset at an undervalue to a company controlled by the shareholder was an unlawful distribution.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-07", o: "e3a", type: "mc", marks: 1, diff: 2,
      stem: "When a public company's net assets fall to half or less of its called-up share capital, its directors must ________.\nWhich words correctly complete this sentence?",
      options: ["call a general meeting", "put the company into liquidation", "stop paying its creditors"],
      answer: 0,
      wrong: { 1: "The law does not require liquidation; members meet to consider what to do.", 2: "Stopping payments to creditors is not required and could harm them." },
      why: "On a serious loss of capital, the directors of a public company must call a general meeting so the members can consider what steps, if any, to take.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-08", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best explains why company law restricts the return of capital to members?",
      options: [
        "Members would otherwise pay too much tax",
        "Directors would otherwise lose control of the company",
        "Creditors would lose the fund they rely on",
        "Auditors would otherwise be unable to value the shares"
      ],
      answer: 2,
      wrong: { 0: "The rules are not about members' tax.", 1: "Capital maintenance does not protect directors' control.", 3: "Valuing shares is not the purpose of the rules." },
      why: "Limited liability means creditors cannot pursue members beyond what is unpaid on their shares, so the capital in the company is their protection and the law keeps it there.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-09", o: "e3a", type: "mc", marks: 2, diff: 3,
      stem: "Kellbrook Ltd has no distributable profits. Its controlling shareholder, Isolde Varr, arranges for it to sell a warehouse worth 800,000 to another company she owns for 350,000. What is the legal position?",
      options: [
        "The sale is valid because it is a sale, not a dividend",
        "The sale is valid because the board approved it",
        "The sale is valid if Isolde later pays the difference as a gift",
        "The sale is an unlawful return of capital"
      ],
      answer: 3,
      wrong: { 0: "The law looks at the substance; value moved to a member is a distribution.", 1: "Board approval cannot authorise a return of capital the law forbids.", 2: "A later gift does not make the sale lawful when it was made." },
      why: "Transferring an asset to a member's company at a large undervalue, with no distributable profits, is in substance a distribution out of capital and unlawful (Aveling Barford v Perion).",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-10", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The capital redemption reserve is treated as share capital for capital maintenance purposes.\n2. Capital may be returned to members only through procedures that protect creditors.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: capital reductions and buy-backs have safeguards.", 1: "Statement 1 is also right: the reserve is undistributable.", 3: "Both statements are correct." },
      why: "The capital redemption reserve replaces the capital of shares bought back or redeemed from profits, so it is undistributable. Returns of capital need procedures such as court confirmation or a solvency statement.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-11", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a rule designed to maintain a company's capital?",
      options: [
        "Shares may not be issued below their nominal value",
        "A company must hold an annual general meeting",
        "Dividends may be paid only from distributable profits",
        "A reduction of capital must follow a set procedure"
      ],
      answer: 1,
      wrong: { 0: "Banning discount issues keeps the capital real.", 2: "Limiting dividends to profits keeps capital in the company.", 3: "Reduction procedures protect creditors." },
      why: "Rules on discount issues, dividends and reductions all stop capital leaving the company. Meeting requirements are governance rules, not capital maintenance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-12", o: "e3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are treated as capital that cannot be paid out as a dividend?",
      options: [
        "The share premium account",
        "Accumulated realised profits",
        "The capital redemption reserve",
        "Retained realised profits from last year",
        "Cash received from customers"
      ],
      answer: [0, 2],
      wrong: { 1: "Accumulated realised profits, less realised losses, are what dividends come from.", 3: "Retained realised profits are distributable unless past losses remain.", 4: "Cash is an asset, not a reserve; whether it can be paid out depends on profits." },
      why: "Share premium and the capital redemption reserve are undistributable reserves treated like share capital. Realised profits form the fund from which dividends may be paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-13", o: "e3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about capital maintenance true or false?",
      rows: [
        "Its main purpose is to protect the company's creditors",
        "A company may never return any capital to its members",
        "A disguised transfer of value to a member can break the rules",
        "A company may issue shares at a discount if the members agree"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Capital maintenance protects creditors. Capital can be returned through reductions and buy-backs that follow the rules. Substance counts, so disguised returns are caught. Discount issues are forbidden whatever the members agree.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-14", o: "e3a", type: "mc", marks: 2, diff: 3,
      stem: "The net assets of Marrowby plc, a public company with called-up share capital of 4 million, fall to 1.8 million after heavy losses. What must its directors do?",
      options: [
        "Reduce the share capital to 1.8 million at once",
        "Stop trading immediately",
        "Pay a dividend to reassure shareholders",
        "Call a general meeting to consider what to do"
      ],
      answer: 3,
      wrong: { 0: "A reduction needs a special resolution and the court; it is not required here.", 1: "The law does not require the company to stop trading.", 2: "Paying a dividend without distributable profits would be unlawful." },
      why: "Net assets of 1.8 million are less than half of 4 million, a serious loss of capital, so the directors must call a general meeting to consider whether and what action should be taken.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-15", o: "e3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a lawful way for a company to return capital to its members?",
      options: [
        "A reduction of capital following the set procedure",
        "A dividend paid out of the share premium account",
        "A sale of company assets to members at an undervalue",
        "A dividend paid from a revaluation surplus"
      ],
      answer: 0,
      wrong: { 1: "Share premium cannot fund a dividend.", 2: "An undervalue sale to members is an unlawful return of capital.", 3: "A revaluation surplus is unrealised and not distributable." },
      why: "Capital can lawfully be returned to members by a reduction of capital that follows the statutory procedure, or by a buy-back that meets its conditions.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-01", o: "e3b", type: "mc", marks: 1, diff: 1,
      stem: "A company reduces its share capital by ________ resolution.\nWhich word correctly completes this sentence?",
      options: ["ordinary", "board", "special"],
      answer: 2,
      wrong: { 0: "An ordinary resolution is not enough to reduce capital.", 1: "Directors cannot reduce capital by themselves." },
      why: "Both routes to a reduction of capital, court confirmation and the private company solvency statement, require a special resolution of the members.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-02", o: "e3b", type: "mc", marks: 1, diff: 1,
      stem: "A private company may reduce its capital without going to court if its special resolution is supported by a ________.\nWhich words correctly complete this sentence?",
      options: ["solvency statement", "confirmation statement", "statement of capital only"],
      answer: 0,
      wrong: { 1: "A confirmation statement updates the public register and has nothing to do with reductions.", 2: "A statement of capital is filed with the reduction but does not replace the solvency statement." },
      why: "A private company may reduce capital by special resolution supported by a solvency statement made by all its directors, instead of seeking court confirmation.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-03", o: "e3b", type: "mc", marks: 1, diff: 2,
      stem: "A public company wishes to reduce its share capital. Which procedure must it follow?",
      options: ["A special resolution confirmed by the court", "A special resolution supported by a solvency statement from the directors", "An ordinary resolution filed with the Registrar of Companies"],
      answer: 0,
      wrong: { 1: "The solvency statement route is open only to private companies.", 2: "A reduction of capital needs a special resolution, not an ordinary one." },
      why: "A public company must have its special resolution to reduce capital confirmed by the court; only private companies may rely on a solvency statement instead.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-04", o: "e3b", type: "mc", marks: 1, diff: 2,
      stem: "A company may buy back only shares that are ________.\nWhich words correctly complete this sentence?",
      options: ["preference shares", "fully paid", "held by directors"],
      answer: 1,
      wrong: { 0: "Any class may be bought back if the rules are met.", 2: "Buy-backs are not limited to directors' shares." },
      why: "A company may purchase only fully paid shares, and must pay for them at the time of purchase.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-05", o: "e3b", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a recognised reason for a company to reduce its capital?",
      options: ["To cancel capital that has been lost and is not backed by assets", "To return capital the company no longer needs to its members", "To pay a dividend larger than its distributable profits"],
      answer: 2,
      wrong: { 0: "Cancelling lost capital is a recognised reason for a reduction.", 1: "Repaying capital beyond the company's needs is a recognised reason for a reduction." },
      why: "A company may reduce capital to cancel lost capital, to repay capital beyond its needs, or to cancel unpaid liability on shares, all subject to the procedure that protects creditors. Dividends must come from distributable profits.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-06", o: "e3b", type: "match", marks: 1, diff: 2,
      stem: "Match each kind of buy-back to the approval it needs from the members.",
      rows: ["Off-market purchase", "Market purchase"],
      cols: ["Approval of the terms of the contract in advance", "A general authority, with limits, for the directors"],
      answer: [0, 1],
      why: "For an off-market purchase the members approve the terms of the particular contract in advance. For a market purchase, on a recognised exchange, they give the directors a general authority with limits.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-07", o: "e3b", type: "mc", marks: 1, diff: 2,
      stem: "When a company buys back shares out of distributable profits, an amount equal to their nominal value is transferred to the ________.\nWhich words correctly complete this sentence?",
      options: ["share premium account", "revaluation reserve", "capital redemption reserve"],
      answer: 2,
      wrong: { 0: "Share premium arises when shares are issued above nominal value.", 1: "A revaluation reserve records unrealised gains on assets." },
      why: "The capital redemption reserve replaces the share capital cancelled on a buy-back from profits, so total undistributable capital is maintained for creditors.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-08", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following must be true of a solvency statement supporting a private company's reduction of capital?",
      options: [
        "It is made by the company's auditor",
        "It is made by a majority of the directors",
        "It is made by every one of the directors",
        "It is made by the members holding 75% of the shares"
      ],
      answer: 2,
      wrong: { 0: "The statement is the directors', not the auditor's.", 1: "Every director must make it, not just a majority.", 3: "Members pass the special resolution; they do not make the statement." },
      why: "Each director must state that there is no ground on which the company could be unable to pay its debts now, and that it will be able to pay them as they fall due over the next 12 months.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-09", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "When a company applies to the court to confirm a reduction of capital, what must the court normally be satisfied about?",
      options: [
        "That each objecting creditor is paid, secured or consents",
        "That the company has made a profit in each of its last three years",
        "That every member voted for the reduction",
        "That the auditor approves the reduction"
      ],
      answer: 0,
      wrong: { 1: "A profit record is not a condition of a reduction.", 2: "A special resolution binds members who voted against.", 3: "Auditor approval is not the test the court applies." },
      why: "The court protects creditors: those entitled to object must have consented, or had their debts discharged or secured, before the court will confirm the reduction.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-10", o: "e3b", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements about buy-backs.\n1. A private company may pay for a buy-back out of capital, if the statutory safeguards are met.\n2. A company may buy back all of its shares, leaving none in issue.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a company must keep at least one share that is not redeemable or held in treasury, and statement 1 is right.", 2: "Statement 2 is wrong.", 3: "Statement 1 is right: private companies may use capital with safeguards." },
      why: "A private company may use capital for a buy-back with a solvency statement, an auditor's report and a special resolution. No company may buy back so that only redeemable or treasury shares would remain.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-11", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a permitted source of funds for a public company buying back its own shares?",
      options: [
        "Distributable profits",
        "The proceeds of a new issue of shares made for the purpose",
        "Its share capital",
        "Retained realised profits"
      ],
      answer: 2,
      wrong: { 0: "Distributable profits may be used.", 1: "Proceeds of a fresh issue made for the purpose may be used.", 3: "Retained realised profits are part of distributable profits." },
      why: "A buy-back must be funded from distributable profits or the proceeds of a fresh issue. Only a private company may use capital, and then only with the statutory safeguards.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-12", o: "e3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about a company buying back its own shares are correct?",
      options: [
        "The shares must be paid for when they are bought",
        "Partly paid shares may be bought back if the members agree",
        "Shares bought out of distributable profits may be held as treasury shares",
        "A buy-back needs no approval by the members",
        "A buy-back is allowed even if the articles forbid it"
      ],
      answer: [0, 2],
      wrong: { 1: "Only fully paid shares may be bought back.", 3: "Members must approve: the contract for an off-market purchase, an authority for a market purchase.", 4: "The articles may restrict or forbid buy-backs." },
      why: "Bought-back shares must be fully paid and paid for at once. Where they are bought from distributable profits, they may be held in treasury instead of being cancelled.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-13", o: "e3b", type: "match", marks: 2, diff: 2,
      stem: "Match each transaction to the rule that protects creditors in it.",
      rows: [
        "A reduction of capital confirmed by the court",
        "A buy-back paid for out of distributable profits",
        "A dividend paid by a public company"
      ],
      cols: ["Creditors may object and must be paid, secured or consent", "The nominal value goes to a capital redemption reserve", "Net assets must stay at least equal to called-up capital plus undistributable reserves"],
      answer: [0, 1, 2],
      why: "On a court reduction, objecting creditors must be paid, secured or consent. A buy-back from profits moves the nominal value to the capital redemption reserve. A public company's dividend must also leave net assets at least equal to its called-up capital plus undistributable reserves.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-14", o: "e3b", type: "mc", marks: 2, diff: 3,
      stem: "Tobias Wren, a director of Linnet Ltd, signs a solvency statement for a capital reduction although he knows a large debt falls due next month that the company cannot pay. What is the legal position?",
      options: [
        "There is no issue, because the members passed the special resolution",
        "Only the auditor is at fault",
        "Tobias commits an offence by making a statement without reasonable grounds",
        "The reduction needs only the court's later approval"
      ],
      answer: 2,
      wrong: { 0: "The special resolution does not excuse a false solvency statement.", 1: "The statement is the directors', so the responsibility is theirs.", 3: "A private company using the solvency route does not seek court approval; the problem is the false statement." },
      why: "A director who makes a solvency statement without having reasonable grounds for the opinion in it commits an offence, because creditors rely on it in place of the court.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-15", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "A public company reduces its capital so that its allotted share capital falls below the legal minimum for public companies. Unless the court orders otherwise, what must it do?",
      options: [
        "Issue preference shares to make up the shortfall",
        "Re-register as a private company",
        "Go into liquidation",
        "Hand its trading certificate back and stop trading"
      ],
      answer: 1,
      wrong: { 0: "Issuing preference shares is not the required step.", 2: "Liquidation is not required.", 3: "The law requires re-registration, not that it stop trading." },
      why: "A public company must keep allotted capital at least at the legal minimum. If a reduction takes it below, the company must re-register as private unless the court directs otherwise.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-01", o: "e3c", type: "mc", marks: 1, diff: 1,
      stem: "A company's profits available for distribution are its accumulated ________ profits, less its accumulated realised losses.\nWhich word correctly completes this sentence?",
      options: ["unrealised", "realised", "forecast"],
      answer: 1,
      wrong: { 0: "Unrealised profits, such as revaluation gains, are not distributable.", 2: "Forecast profits have not been earned and cannot be distributed." },
      why: "Distributable profits are accumulated realised profits not already distributed or capitalised, less accumulated realised losses not already written off.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-02", o: "e3c", type: "mc", marks: 1, diff: 1,
      stem: "A surplus arising when a company revalues its land upwards is an ________ profit and cannot be distributed.\nWhich word correctly completes this sentence?",
      options: ["unrealised", "accumulated", "operating"],
      answer: 0,
      wrong: { 1: "Accumulated describes counting over the company's life, not whether a gain is realised.", 2: "An operating profit comes from trading, which a revaluation is not." },
      why: "A revaluation surplus is a gain on paper only. Being unrealised, it does not count towards distributable profits.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-03", o: "e3c", type: "mc", marks: 1, diff: 2,
      stem: "A company makes a realised profit this year but has larger accumulated realised losses from earlier years. Which of the following is correct?",
      options: ["It may pay a dividend up to this year's realised profit", "It may pay no dividend until past losses are made good", "It may pay a dividend if its directors believe it is solvent"],
      answer: 1,
      wrong: { 0: "Profits and losses are accumulated, so past realised losses must be made good first.", 2: "Solvency does not make a dividend lawful; it must come from distributable profits." },
      why: "Distributable profits are measured over the company's life: accumulated realised profits less accumulated realised losses. With larger past losses, there is nothing to distribute.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-04", o: "e3c", type: "mc", marks: 1, diff: 2,
      stem: "Pinehurst Ltd, a private company, has accumulated realised profits of 40,000 and accumulated realised losses of 25,000. What is the most it may distribute?",
      options: ["40,000", "65,000", "15,000"],
      answer: 2,
      wrong: { 0: "This ignores the accumulated realised losses.", 1: "Losses are deducted from profits, not added to them." },
      why: "Distributable profits are accumulated realised profits less accumulated realised losses: 40,000 − 25,000 = 15,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-05", o: "e3c", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT an undistributable reserve?",
      options: ["Accumulated realised profits", "The share premium account", "The capital redemption reserve"],
      answer: 0,
      wrong: { 1: "Share premium is treated as capital and is undistributable.", 2: "The capital redemption reserve is treated as capital and is undistributable." },
      why: "Share premium and the capital redemption reserve are treated as capital, as is any excess of unrealised profits over unrealised losses. Accumulated realised profits, less realised losses, are the distributable fund.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-06", o: "e3c", type: "match", marks: 1, diff: 2,
      stem: "Which test applies to each company when it pays a dividend?",
      rows: ["A private limited company", "A public limited company"],
      cols: ["Distributable profits only", "Distributable profits and the net asset test"],
      answer: [0, 1],
      why: "Every company must have distributable profits. A public company must also keep its net assets at least equal to called-up share capital plus undistributable reserves after the payment.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-07", o: "e3c", type: "mc", marks: 1, diff: 2,
      stem: "After a distribution, a public company's net assets must be not less than its called-up share capital plus its ________.\nWhich words correctly complete this sentence?",
      options: ["undistributable reserves", "annual turnover", "distributable profits"],
      answer: 0,
      wrong: { 1: "Turnover is a measure of sales, not part of the test.", 2: "Distributable profits are what may be paid out, not what must be kept." },
      why: "The net asset test stops a public company paying out so much that its net assets fall below its called-up share capital plus undistributable reserves.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-08", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Thistledown Ltd, a private company, has accumulated realised profits of 70,000, accumulated realised losses of 20,000 and a revaluation surplus of 30,000. What is the most it may pay as a dividend?",
      options: ["100,000", "80,000", "70,000", "50,000"],
      answer: 3,
      wrong: { 0: "This adds the revaluation surplus and ignores the losses.", 1: "This adds the unrealised revaluation surplus to realised profits less losses.", 2: "This ignores the accumulated realised losses." },
      why: "Only realised profits count, less realised losses: 70,000 − 20,000 = 50,000. The revaluation surplus is unrealised and is not distributable.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-09", o: "e3c", type: "mc", marks: 2, diff: 3,
      stem: "Callow plc has called-up share capital of 200, share premium of 50, accumulated realised profits of 90 and realised losses of 30. It also has unrealised profits of 10 and unrealised losses of 40 (all in thousands). What is the most it may distribute?",
      options: ["60", "30", "70", "90"],
      answer: 1,
      wrong: { 0: "This applies only the private company rule and ignores the net unrealised loss of 30.", 2: "This adds the unrealised profit of 10 to the realised figure.", 3: "This ignores the realised losses and the net unrealised loss." },
      why: "Realised profits less losses: 90 − 30 = 60. A public company must also deduct the net unrealised loss (40 − 10 = 30): 60 − 30 = 30. Check: net assets 280 less capital and share premium 250 = 30.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-10", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A public company with distributable profits may still be barred from paying a dividend by the net asset test.\n2. A private company must deduct net unrealised losses before paying a dividend.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the deduction of net unrealised losses comes from the net asset test, which applies to public companies; statement 1 is right.", 2: "Statement 2 is wrong.", 3: "Statement 1 is right: net unrealised losses can reduce or remove what a public company may pay." },
      why: "Every company needs distributable profits. Only public companies face the extra net asset test, whose effect is to deduct net unrealised losses, so a public company may be barred where a private one would not.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-11", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an undistributable reserve of a public company?",
      options: [
        "The share premium account",
        "The capital redemption reserve",
        "The excess of unrealised profits over unrealised losses",
        "Retained realised profits after past realised losses"
      ],
      answer: 3,
      wrong: { 0: "Share premium is undistributable.", 1: "The capital redemption reserve is undistributable.", 2: "Net unrealised profits are undistributable." },
      why: "Retained realised profits, after setting off realised losses, are distributable profits. Share premium, the capital redemption reserve and net unrealised profits must be kept.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-12", o: "e3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about the rules on distributions are correct?",
      options: [
        "Profits and losses are counted over the company's whole life",
        "A dividend may be paid out of share capital if the members agree",
        "The test is applied to the company's relevant accounts",
        "Only the current year's profit is considered",
        "A revaluation surplus may be distributed by a private company"
      ],
      answer: [0, 2],
      wrong: { 1: "Members cannot agree to pay a dividend out of capital.", 3: "The rule uses accumulated profits and losses, not one year's result.", 4: "A revaluation surplus is unrealised for every company." },
      why: "Distributable profits are accumulated realised profits less accumulated realised losses, judged by the relevant accounts: normally the last annual accounts, or interim or initial accounts where needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-13", o: "e3c", type: "match", marks: 2, diff: 2,
      stem: "Does each item count towards a company's distributable profits?",
      rows: [
        "Profit from selling goods to customers",
        "A gain recorded on revaluing a building",
        "Premium received when issuing shares above nominal value",
        "Profit on the sale of a warehouse for cash"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 1, 0],
      why: "Profits from sales, of goods or of assets, are realised and count. A revaluation gain is unrealised, and share premium is capital, so neither counts.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-14", o: "e3c", type: "mc", marks: 2, diff: 3,
      stem: "Bramling plc has called-up share capital of 100, accumulated realised profits of 40 and realised losses of 10. It has unrealised profits of 20 and unrealised losses of 5 (all in thousands), and no other reserves. What is the most it may distribute?",
      options: ["45", "40", "30", "15"],
      answer: 2,
      wrong: { 0: "This adds the net unrealised profit of 15, which is undistributable.", 1: "This ignores the realised losses.", 3: "This counts only the net unrealised profit, which cannot be distributed." },
      why: "Realised profits less losses: 40 − 10 = 30. Net unrealised profit of 15 is undistributable, not a deduction. Check: net assets 145 less capital 100 and net unrealised profit 15 = 30.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-15", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Farrowdale Ltd's directors want to pay a dividend in June. Its last annual accounts show no distributable profits, but trading since then has been very good. What should they do?",
      options: [
        "Pay the dividend, because current trading is good",
        "Prepare interim accounts showing enough distributable profits",
        "Pay the dividend out of the share premium account",
        "Ask the members to approve a dividend out of capital"
      ],
      answer: 1,
      wrong: { 0: "Good trading must be shown in relevant accounts before a dividend can rely on it.", 2: "Share premium is not distributable.", 3: "Members cannot authorise a dividend out of capital." },
      why: "The test is applied to the relevant accounts. Where the last annual accounts would not justify the payment, interim accounts showing enough distributable profits may be used.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-01", o: "e3d", type: "mc", marks: 1, diff: 1,
      stem: "A member who receives an unlawful dividend must repay it if, when paid, the member knew or had ________ to believe it was unlawful.\nWhich words correctly complete this sentence?",
      options: ["no grounds", "reasonable grounds", "a legal duty"],
      answer: 1,
      wrong: { 0: "A member with no grounds to suspect is not liable under this rule.", 2: "The test is knowledge or reasonable grounds, not a legal duty." },
      why: "A member is liable to repay an unlawful distribution if, at the time, they knew or had reasonable grounds to believe that it was made in breach of the rules.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-02", o: "e3d", type: "mc", marks: 1, diff: 1,
      stem: "Directors who authorise an unlawful dividend are ________ liable to repay it to the company.\nWhich words correctly complete this sentence?",
      options: ["jointly and severally", "never", "only if they are members"],
      answer: 0,
      wrong: { 1: "Directors who authorise an unlawful dividend breach their duty to the company.", 2: "Their liability arises as directors, whether or not they hold shares." },
      why: "Directors who pay a dividend out of capital breach their duties and are jointly and severally liable to restore the amount to the company (Flitcroft's Case).",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-03", o: "e3d", type: "mc", marks: 1, diff: 2,
      stem: "A member received a dividend knowing the facts that made it unlawful, but not knowing the law. Following It's a Wrap v Gula, which of the following is correct?",
      options: ["The member need not repay, as it did not know the law", "The member must repay only if a director acted fraudulently", "The member must repay the dividend"],
      answer: 2,
      wrong: { 0: "Ignorance of the law is no defence where the member knew the facts.", 1: "The member's own knowledge of the facts decides; no fraud by a director is needed." },
      why: "In It's a Wrap v Gula, members who knew the facts that made the payments unlawful were liable to repay, even though they said they did not know the legal rules.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-04", o: "e3d", type: "mc", marks: 1, diff: 2,
      stem: "Directors who honestly and reasonably relied on properly prepared accounts were held not liable for dividends paid out of capital in ________.\nWhich words correctly complete this sentence?",
      options: ["Flitcroft's Case", "It's a Wrap v Gula", "Dovey v Cory"],
      answer: 2,
      wrong: { 0: "Flitcroft's Case held directors liable to restore dividends paid out of capital.", 1: "It's a Wrap v Gula concerned the liability of members, not a defence for directors." },
      why: "In Dovey v Cory a director who honestly relied on accounts and reports from the company's officers was not liable for dividends that turned out to be paid out of capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-05", o: "e3d", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following would NOT be liable to the company for an unlawful dividend?",
      options: ["A director who authorised the unlawful dividend", "A member who received it knowing it was unlawful", "A member with no grounds to suspect anything"],
      answer: 2,
      wrong: { 0: "Directors who authorise an unlawful dividend are liable to the company.", 1: "A member who knew, or had reasonable grounds to believe, it was unlawful must repay." },
      why: "Directors who authorise an unlawful dividend are liable, and members who knew or had reasonable grounds to believe it unlawful must repay. A member with no such knowledge or grounds is not caught.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-06", o: "e3d", type: "match", marks: 1, diff: 2,
      stem: "Match each case to what it decided about liability for unlawful dividends.",
      rows: ["Moxham v Grant", "Re Thomas Gerrard and Son"],
      cols: ["Directors may claim an indemnity from members who knew", "A negligent auditor may be liable for dividends paid as a result"],
      answer: [0, 1],
      why: "In Moxham v Grant directors who repaid could recover from members who received money knowing it came from capital. In Re Thomas Gerrard a negligent auditor was liable for dividends paid out of capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-07", o: "e3d", type: "mc", marks: 1, diff: 2,
      stem: "Nico Ferraby holds 2% of Ormsby Ltd and has no part in running it. He receives a dividend later found to be unlawful; nothing he saw suggested a problem. Must he repay it?",
      options: ["Yes, every member who received it must repay", "No, he had no reason to suspect it", "Yes, but only if the directors cannot pay"],
      answer: 1,
      wrong: { 0: "Only members who knew or had reasonable grounds to believe must repay.", 2: "The directors' ability to pay does not change Nico's liability, which depends on his knowledge." },
      why: "A member is liable to repay only if they knew or had reasonable grounds to believe the payment was unlawful. Nico had neither.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-08", o: "e3d", type: "mc", marks: 2, diff: 2,
      stem: "In which case were directors who paid dividends out of capital, using accounts they knew to be false, held liable to restore the money to the company?",
      options: [
        "Dovey v Cory",
        "Trevor v Whitworth",
        "Flitcroft's Case",
        "Ooregum Gold Mining v Roper"
      ],
      answer: 2,
      wrong: { 0: "Dovey v Cory gave a defence to a director who honestly relied on the accounts.", 1: "Trevor v Whitworth concerned a company buying its own shares.", 3: "Ooregum concerned issuing shares at a discount." },
      why: "In Flitcroft's Case directors who knowingly paid dividends out of capital on false accounts were held liable to the company to make the money good.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-09", o: "e3d", type: "mc", marks: 2, diff: 3,
      stem: "Petra Jolley and Sven Carrow own all the shares of Kilnsey Ltd and are its only directors. On their accountant's warning they knew the company had no distributable profits, but they paid themselves dividends anyway, saying they thought the rules applied only to public companies. What is the position?",
      options: [
        "They need not repay, because they did not know the law",
        "They need not repay, because they own all the shares",
        "They must repay, because they knew the relevant facts",
        "They must repay only if the company is now insolvent"
      ],
      answer: 2,
      wrong: { 0: "Ignorance of the law is no defence where the facts were known (It's a Wrap v Gula).", 1: "Owning all the shares does not let members take capital that protects creditors.", 3: "Liability does not depend on later insolvency." },
      why: "A member who knew or had reasonable grounds to believe the facts that made a distribution unlawful must repay it, even without knowing the law (It's a Wrap v Gula). As directors they are also liable.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-10", o: "e3d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Directors who repay an unlawful dividend may seek an indemnity from members who received it knowing it was unlawful.\n2. An auditor whose negligence led to an unlawful dividend can never be liable for it.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a negligent auditor may be liable (Re Thomas Gerrard), and statement 1 is right.", 2: "Statement 2 is wrong.", 3: "Statement 1 is right (Moxham v Grant)." },
      why: "Directors who repay can recover from knowing members (Moxham v Grant), and an auditor whose negligence led to dividends paid out of capital may be liable to the company (Re Thomas Gerrard).",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-11", o: "e3d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a consequence of a company paying an unlawful dividend?",
      options: [
        "Directors who authorised it may have to restore it to the company",
        "Members who knew it was unlawful must repay it",
        "Every member, however innocent, must repay it",
        "A negligent auditor may be liable for loss caused"
      ],
      answer: 2,
      wrong: { 0: "Directors who authorised it are jointly and severally liable.", 1: "Knowing members must repay.", 3: "An auditor's negligence can make it liable (Re Thomas Gerrard)." },
      why: "The repayment rule catches only members who knew or had reasonable grounds to believe the distribution was unlawful; innocent members keep what they received.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-12", o: "e3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about directors' liability for unlawful dividends are correct?",
      options: [
        "It can be a defence that they honestly and reasonably relied on properly prepared accounts",
        "They are liable only if the company is later wound up",
        "Each director who authorised it can be made to repay the whole unlawful amount",
        "They are liable only for dividends paid to themselves",
        "Members can release them from liability by ordinary resolution"
      ],
      answer: [0, 2],
      wrong: { 1: "Liability arises when the unlawful payment is made, not only in a winding up.", 3: "They are liable for the unlawful amount, whoever received it.", 4: "Members cannot by ordinary resolution approve a payment out of capital that the law forbids." },
      why: "Directors who authorise an unlawful dividend are jointly and severally liable, so each may be made to pay the whole. Honest and reasonable reliance on proper accounts can be a defence (Dovey v Cory).",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-13", o: "e3d", type: "match", marks: 2, diff: 2,
      stem: "After Wildmoor Ltd paid an unlawful dividend, is each person liable to the company?",
      rows: [
        "Ursula Penge, the finance director, who proposed the payment knowing profits were too low",
        "Desmond Hale, a small shareholder abroad with no information about the accounts",
        "Ines Roke, a shareholder who sat in on the board meeting where the shortfall was explained",
        "Barnaby Coyle, a director who voted for the payment relying on Ursula's figures without checking them, though they were plainly incomplete"
      ],
      cols: ["Liable", "Not liable"],
      answer: [0, 1, 0, 0],
      why: "Ursula authorised it knowingly. Ines knew the facts, so must repay. Desmond had no knowledge or grounds. Barnaby cannot rely on Dovey v Cory, since relying on plainly incomplete figures is not reasonable.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-14", o: "e3d", type: "mc", marks: 2, diff: 3,
      stem: "Rowena Crisp, a director of Elmsett Ltd, approved a dividend on the basis of accounts prepared by the company's experienced finance staff and audited without comment. Fraud by a manager, which she had no reason to suspect, meant the profits were false. What is her likely position?",
      options: [
        "She is liable, because directors are always liable for unlawful dividends",
        "She is liable only for her own dividend",
        "She is liable only if she holds shares",
        "She has a defence of honest, reasonable reliance"
      ],
      answer: 3,
      wrong: { 0: "Directors' liability is not absolute; honest and reasonable reliance can be a defence.", 1: "Directors' liability is for the unlawful amount, not their own dividend; here she has a defence.", 2: "Her liability turns on her conduct as a director, not on holding shares." },
      why: "In Dovey v Cory a director who honestly relied on accounts prepared by the company's officers, with no reason to suspect them, was not liable for dividends paid out of capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-15", o: "e3d", type: "mc", marks: 2, diff: 1,
      stem: "To whom must an unlawful dividend be repaid?",
      options: [
        "The company",
        "The company's creditors directly",
        "The registrar of companies",
        "The other members"
      ],
      answer: 0,
      wrong: { 1: "Creditors benefit because the money goes back into the company, but it is not paid to them directly.", 2: "The registrar does not receive repaid dividends.", 3: "The other members have no right to receive it." },
      why: "Repayment restores the company's capital, so the money goes back to the company, where it again protects creditors.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24 (audit against the specimen and examiner's reports)
    {
      id: "e3b-16", o: "e3b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about reducing capital and buying back shares true or false?",
      rows: [
        "A private company may reduce its capital by special resolution supported by a solvency statement",
        "A public company needs the court's confirmation to reduce its capital",
        "On an application to confirm a reduction, the court is concerned above all with the company's creditors",
        "A company may buy back only shares that are fully paid"
      ],
      cols: ["True","False"],
      answer: [0, 0, 0, 0],
      why: "All four are true. A private company may use a solvency statement; a public company must go to court, which makes sure creditors are protected; and only fully paid shares may be bought back.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-16", o: "e3c", type: "mc", marks: 2, diff: 3,
      stem: "Pennant plc's statement of financial position shows called-up share capital of $500,000, share premium of $100,000 and realised profits not yet distributed of $300,000. It also has an unrealised loss of $120,000 on land and no unrealised profits, so its net assets are $780,000. What is the most Pennant may pay as a dividend?",
      table: { caption: "Pennant plc", head: ["Item","$"], rows: [["Called-up share capital","500,000"],["Share premium","100,000"],["Realised profits not distributed","300,000"],["Unrealised loss on land","(120,000)"],["Net assets","780,000"]] },
      options: ["$180,000", "$200,000", "$280,000", "$300,000"],
      answer: 0,
      steps: [
        "Realised profits available: $300,000.",
        "A public company also deducts net unrealised losses: $300,000 - $120,000 = $180,000.",
        "Check by the net asset test: net assets $780,000 less (called-up capital $500,000 + share premium $100,000) = $180,000."
      ],
      wrong: { 1: "This deducts the share premium from the profits instead of the unrealised loss.", 2: "This compares net assets with called-up capital only, leaving out the undistributable share premium.", 3: "This is the private company rule; a public company must also cover its net unrealised losses." },
      why: "A public company may pay only so much that its net assets are not then below its called-up capital plus undistributable reserves: $780,000 - $600,000 = $180,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-16", o: "e3d", type: "mc", marks: 1, diff: 2,
      stem: "Kirsty holds 10% of the shares in Lomax Ltd. At the general meeting she heard the finance director say that the company had made a loss for the third year running and had no reserves of any kind, yet the directors paid a dividend and she received $4,000. Lomax is now short of money. Must Kirsty repay the dividend?",
      options: [
        "Yes, as she knew the facts that made it unlawful",
        "No, as only the directors who paid it are liable",
        "Yes, but only if Lomax is later wound up"
      ],
      answer: 0,
      wrong: { 1: "Directors are liable, but so is a member who knew or had reasonable grounds to believe the payment was unlawful.", 2: "The duty to repay does not wait for a winding up." },
      why: "A member who knew, or had reasonable grounds to believe, that a dividend was paid without distributable profits must repay it. Not knowing the law is no excuse (It's a Wrap v Gula).",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-e3-01", area: "e", o: ["e3b", "e3c", "e3d"],
      scenario: "Grantley Moor plc has called-up share capital of 500 and a share premium account of 100. Over its life it has realised profits of 260 and realised losses of 80. A revaluation of its offices produced unrealised losses of 60 and no unrealised profits (all figures in thousands). Its finance director, Lucinda Thorne, proposes a dividend of 180. Shareholder Ambrose Kettle, who sits on the audit committee, has seen the revaluation figures; most other shareholders are members of the public who have not. The board is also thinking about buying back some shares from a retiring founder in a private deal.",
      items: [
        {
          id: "mtq-e3-01-1", type: "mc", marks: 2, diff: 3,
          stem: "What is the largest dividend Grantley Moor plc may lawfully pay?",
          options: ["180", "120", "240", "100"],
          answer: 1,
          wrong: { 0: "This applies only the private company rule and ignores the net unrealised loss of 60.", 2: "This adds the losses instead of deducting them.", 3: "This deducts the realised losses twice." },
          why: "Realised profits less realised losses: 260 − 80 = 180. As a public company it must also deduct the net unrealised loss of 60: 180 − 60 = 120. Check: net assets 720 less capital and share premium 600 = 120.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-01-2", type: "match", marks: 2, diff: 2,
          stem: "Suppose the board pays the full 180. Are the following statements true or false?",
          rows: [
            "The directors who authorised it may have to make good the unlawful payment to the company",
            "Ambrose must repay what he received if he knew the facts that made it unlawful",
            "Members of the public who had no reason to suspect a problem must repay",
            "The directors escape liability because a dividend needs only an ordinary resolution"
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 1],
          why: "Directors who authorise an unlawful dividend are jointly and severally liable. A member who knew or had reasonable grounds to believe must repay; innocent members need not. The resolution used does not make an unlawful payment lawful.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-01-3", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements about the proposed buy-back from the founder are correct?",
          options: [
            "It is an off-market purchase, so the members must approve the contract in advance",
            "It may be paid for out of share capital, as for a private company",
            "The founder's shares must be fully paid",
            "No approval from the members is needed",
            "The board may pay for the shares in instalments over several years"
          ],
          answer: [0, 2],
          wrong: { 1: "Only a private company may use capital for a buy-back.", 3: "An off-market purchase needs the members' approval of the contract.", 4: "Shares bought back must be paid for when they are bought." },
          why: "A private deal outside a recognised exchange is an off-market purchase, whose terms the members approve in advance. Only fully paid shares may be bought, paid for at once, from distributable profits or a fresh issue.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
