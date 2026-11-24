// ACCA FA part D10: Capital structure and finance costs. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).d10 = {
  lessons: {
    d10a: {
      cap: "Financing a company",
      tldr: "A company raises equity from ordinary and irredeemable preference shares, and debt from loans and redeemable preference shares.",
      icon: "coins",
      points: [
        { h: "Limited liability", t: "A company is a **separate legal person**. Its shareholders can lose at most what they paid, or agreed to pay, for their shares; the company's debts are not theirs." },
        { h: "Nominal value", t: "Every share has a fixed **nominal (par) value**, such as $0.50. The share capital account always shows shares in issue x nominal value, whatever price they were sold for or trade at." },
        { h: "Ordinary shares", t: "Ordinary shareholders usually **vote**, receive dividends only if the directors choose to pay them, and are repaid **last** in a winding up. They carry the risk and reward of ownership: **equity**." },
        { h: "Preference shares", t: "A **fixed dividend** at a rate on nominal value, paid before any ordinary dividend; usually no vote. They rank ahead of ordinary shares for repayment in a winding up." },
        { h: "Redeemable or not", t: "**Irredeemable** preference shares are never bought back: equity, dividends through the statement of changes in equity. **Redeemable** ones must be repaid on a set date: a **liability**, dividends as **finance costs**." },
        { h: "Loans and loan notes", t: "Borrowings carry **interest** at a fixed rate on the amount borrowed, payable whether or not there is a profit, and must be repaid. Often **secured** on assets. A liability, never equity." },
        { h: "Current or non-current", t: "Borrowings repayable more than 12 months after the year end are **non-current liabilities**; any part due within 12 months is a **current liability**." }
      ],
      visual: {
        kind: "compare", title: "Sources of long-term finance",
        cols: ["Classified as", "Return", "Return shown in"],
        rows: [
          { h: "Ordinary shares", cells: ["Equity", "Dividend if directors choose", "Statement of changes in equity"] },
          { h: "Irredeemable preference", cells: ["Equity", "Fixed rate dividend", "Statement of changes in equity"] },
          { h: "Redeemable preference", cells: ["Liability", "Fixed rate dividend", "Finance costs"] },
          { h: "Loan notes", cells: ["Liability", "Fixed rate interest", "Finance costs"] }
        ]
      },
      terms: [
        { t: "Limited liability", d: "Shareholders' liability for the company's debts is limited to the amount unpaid on their shares." },
        { t: "Nominal value", d: "The fixed face value of a share, at which share capital is recorded; also called par value." },
        { t: "Market value", d: "The price at which a share currently trades; it is not recorded in the company's ledger." },
        { t: "Ordinary shares", d: "Shares carrying votes and the residual interest in the company, with dividends at the directors' discretion." },
        { t: "Preference shares", d: "Shares with a fixed rate of dividend paid before ordinary dividends, usually without votes." },
        { t: "Loan notes", d: "Long-term borrowings issued in units, carrying interest at a fixed rate; also called debentures." }
      ],
      example: {
        scenario: "Mardale Co is financed by 400,000 ordinary shares of $0.50, 100,000 irredeemable 6% preference shares of $1, 200,000 redeemable 5% preference shares of $1 repayable in 20X9, and $300,000 of 8% loan notes repayable in 20Y2. Its year end is 31 December 20X4.",
        steps: [
          "Ordinary share capital: 400,000 x $0.50 = $200,000, in equity.",
          "Irredeemable preference shares: 100,000 x $1 = $100,000, in equity; their $6,000 dividend goes through the statement of changes in equity.",
          "Redeemable preference shares: $200,000 must be repaid in 20X9, so they are a non-current liability; their $10,000 dividend is a finance cost.",
          "Loan notes: $300,000 repayable in 20Y2, a non-current liability; interest of $24,000 is a finance cost.",
          "Equity from shares = $200,000 + $100,000 = $300,000; non-current liabilities = $200,000 + $300,000 = $500,000."
        ],
        answer: "What matters is the obligation to pay: anything the company must repay is a liability, and its return is a finance cost."
      },
      traps: [
        { wrong: "All shares are equity.", right: "Redeemable preference shares must be repaid, so they are a liability." },
        { wrong: "Share capital is shown at market value.", right: "It is always shares in issue x nominal value; market value is not recorded." },
        { wrong: "Loan interest can be skipped in a bad year.", right: "Interest is a contractual obligation; only dividends depend on the directors' choice." },
        { wrong: "Loan notes are always non-current.", right: "Any amount repayable within 12 months of the year end is a current liability." }
      ],
      check: {
        q: "How are redeemable preference shares classified in the statement of financial position?",
        options: ["As equity", "As a liability", "As a reserve"],
        answer: 1,
        why: "The company must repay them on a set date, so they are an obligation: a liability."
      }
    },
    d10b: {
      cap: "Reserves and equity",
      tldr: "Equity is share capital plus reserves: retained earnings, share premium, revaluation surplus and others. It equals net assets, not cash.",
      icon: "layers",
      points: [
        { h: "Equity = net assets", t: "Total equity (share capital + reserves) always equals **total assets less total liabilities**. Reserves are a claim of the owners, **not a pile of cash**." },
        { h: "Retained earnings", t: "Profits kept in the company since it began, less losses and dividends. Each year: opening + profit for the year - dividends +/- transfers = closing. The usual source of **dividends**." },
        { h: "Share premium", t: "The amount received for shares **above their nominal value**. It cannot be paid out as a dividend but may be used to pay up **bonus shares**." },
        { h: "Revaluation surplus", t: "An upward revaluation of property, plant and equipment is credited to the **revaluation surplus** through **other comprehensive income**, not profit. It is not distributable while the asset is held." },
        { h: "Moving the surplus", t: "As a revalued asset is depreciated or sold, the surplus may be **transferred** to retained earnings (Dr Revaluation surplus, Cr Retained earnings). Total equity is unchanged." },
        { h: "Other reserves", t: "Directors may set profits aside in a **general reserve**: Dr Retained earnings, Cr General reserve. It moves amounts within equity and changes neither assets nor total equity." },
        { h: "Capital and revenue reserves", t: "**Capital reserves** (share premium, revaluation surplus) cannot fund dividends. **Revenue reserves** (retained earnings, general reserve) come from profits and can." }
      ],
      visual: {
        kind: "compare", title: "The parts of equity",
        cols: ["Created by", "Can pay dividends?"],
        rows: [
          { h: "Share capital", cells: ["Shares issued, at nominal value", "No"] },
          { h: "Share premium", cells: ["Issue price above nominal value", "No"] },
          { h: "Revaluation surplus", cells: ["Upward revaluation of assets", "No"] },
          { h: "General reserve", cells: ["Transfer from retained earnings", "Yes"] },
          { h: "Retained earnings", cells: ["Profits kept, less dividends", "Yes"] }
        ]
      },
      terms: [
        { t: "Reserves", d: "The parts of equity other than share capital, belonging to the shareholders." },
        { t: "Retained earnings", d: "Cumulative profits less losses and dividends, kept in the company." },
        { t: "Share premium", d: "The excess of the price received for shares over their nominal value." },
        { t: "Revaluation surplus", d: "The reserve holding gains from revaluing non-current assets upward." },
        { t: "Other comprehensive income", d: "Gains and losses, such as revaluation gains, recognised outside profit for the year." },
        { t: "Distributable reserves", d: "Reserves from realised profits that may be paid out as dividends." }
      ],
      example: {
        scenario: "Hollins Co has share capital of $150,000, share premium of $40,000 and retained earnings of $90,000 at the start of the year. During the year it makes a profit of $38,000, pays dividends of $12,000 and revalues its land upward by $25,000.",
        steps: [
          "Retained earnings: $90,000 + $38,000 - $12,000 = $116,000.",
          "Revaluation surplus: the $25,000 gain goes through other comprehensive income to the surplus, not to retained earnings.",
          "Share capital $150,000 and share premium $40,000 are unchanged: no shares were issued.",
          "Total equity = $150,000 + $40,000 + $25,000 + $116,000 = $331,000."
        ],
        answer: "Total equity at the year end is $331,000, which must equal the company's net assets."
      },
      traps: [
        { wrong: "Retained earnings are cash in the bank.", right: "They are a claim on all the net assets; the cash may long since have been spent." },
        { wrong: "A revaluation gain increases profit.", right: "It goes to other comprehensive income and the revaluation surplus." },
        { wrong: "Share premium can fund dividends.", right: "It is a capital reserve; dividends come from retained earnings." },
        { wrong: "A transfer to a general reserve reduces equity.", right: "It only moves an amount from one reserve to another." }
      ],
      check: {
        q: "Which reserve is normally the source of ordinary dividends?",
        options: ["Share premium", "Revaluation surplus", "Retained earnings"],
        answer: 2,
        why: "Dividends are paid out of accumulated realised profits, held in retained earnings."
      }
    },
    d10c: {
      cap: "Issuing shares",
      tldr: "Cash from a share issue is split: nominal value to share capital, anything above it to share premium.",
      icon: "money",
      points: [
        { h: "Full market value", t: "A company issuing new shares for cash usually charges about their **market price**, which is normally higher than their nominal value." },
        { h: "The entry", t: "**Dr Bank** with the cash received; **Cr Share capital** with shares issued x nominal value; **Cr Share premium** with shares issued x (issue price - nominal value)." },
        { h: "Nominal never changes", t: "However high the issue price, each share adds only its **nominal value** to share capital. The rest is premium." },
        { h: "Issue at nominal", t: "If shares are issued at exactly their nominal value there is **no premium**: Dr Bank, Cr Share capital with the whole amount." },
        { h: "Effect on the statements", t: "Assets (cash) and equity both rise by the **cash received**. Liabilities and retained earnings are untouched, and nothing goes through profit or loss." },
        { h: "Counting shares", t: "Shares in issue = **share capital ÷ nominal value**. Use it to find how many shares there are before an issue, or to check a ledger balance after one." }
      ],
      visual: {
        kind: "flow", title: "Splitting the cash from a share issue",
        steps: [
          { h: "Cash received", t: "Shares issued x issue price: Dr Bank" },
          { h: "Share capital", t: "Shares issued x nominal value: Cr" },
          { h: "Share premium", t: "Shares issued x excess over nominal: Cr" },
          { h: "Equity rises", t: "By the whole cash received" }
        ]
      },
      terms: [
        { t: "Issue price", d: "The price per share the company charges when it issues new shares." },
        { t: "Share premium", d: "The amount by which the issue price exceeds nominal value, credited to the share premium account." },
        { t: "Issue at full market value", d: "An issue of new shares for cash at or near their current market price." },
        { t: "Shares in issue", d: "The number of shares the company has issued, found as share capital divided by nominal value." }
      ],
      example: {
        scenario: "Brackley Co issues 80,000 ordinary shares of $0.25 each at $1.10 each, for cash.",
        steps: [
          "Cash received: 80,000 x $1.10 = $88,000.",
          "Share capital: 80,000 x $0.25 = $20,000.",
          "Share premium: 80,000 x ($1.10 - $0.25) = 80,000 x $0.85 = $68,000.",
          "Check: $20,000 + $68,000 = $88,000.",
          "Journal: Dr Bank $88,000; Cr Share capital $20,000; Cr Share premium $68,000."
        ],
        answer: "Equity rises by $88,000: $20,000 in share capital and $68,000 in share premium."
      },
      traps: [
        { wrong: "Credit all the cash to share capital.", right: "Share capital takes nominal value only; the excess is share premium." },
        { wrong: "Share premium is income.", right: "It is a capital reserve in equity, never profit." },
        { wrong: "Nominal value rises when the price rises.", right: "Nominal value is fixed; the extra paid is premium." }
      ],
      check: {
        q: "A company issues 10,000 shares of $1 each at $3 each. What is credited to share premium?",
        options: ["$10,000", "$20,000", "$30,000"],
        answer: 1,
        why: "Premium = 10,000 x ($3 - $1) = $20,000; share capital takes the $10,000 nominal value."
      }
    },
    d10d: {
      cap: "Bonus and rights",
      tldr: "A bonus issue gives free shares paid for from reserves and raises no cash; a rights issue sells new shares to existing holders for cash.",
      icon: "growth",
      points: [
        { h: "Bonus issue", t: "Free new shares to existing shareholders in proportion to their holdings (e.g. 1 for 4). Also called a **capitalisation** or **scrip** issue. Reserves pay for them; **no cash** changes hands." },
        { h: "Bonus: the effect", t: "Share capital rises and reserves fall by the same amount, so **total equity and net assets are unchanged**. There are more shares, so the market price per share usually falls." },
        { h: "Which reserve", t: "Share premium is often used first, since it cannot fund dividends anyway. Using **retained earnings** shrinks what can be paid out as dividends." },
        { h: "Why make one", t: "A lower price per share makes shares easier to trade, and turning reserves into permanent share capital can signal confidence. It **raises no cash**." },
        { h: "Rights issue", t: "New shares offered to existing shareholders in proportion to their holdings, at a price usually **below market price**. It raises **cash**, and total equity rises by the cash received." },
        { h: "Shareholders' choices", t: "Take up the rights and pay, **sell the rights** to another investor, or let them lapse. Those who take up keep their percentage of the company." },
        { h: "Rights: gains and costs", t: "Cheaper and simpler than a public issue, and control stays with existing holders. But the discount means **less cash per share** than a full-price issue, and some holders may not take up." }
      ],
      visual: {
        kind: "compare", title: "Bonus issue and rights issue",
        cols: ["Bonus issue", "Rights issue"],
        rows: [
          { h: "Who gets shares", cells: ["Existing holders, pro rata", "Existing holders, pro rata"] },
          { h: "Price paid", cells: ["Nothing", "Usually below market price"] },
          { h: "Cash raised", cells: ["None", "Shares issued x rights price"] },
          { h: "Paid up from", cells: ["Reserves", "Cash received"] },
          { h: "Total equity", cells: ["Unchanged", "Rises by the cash"] },
          { h: "Shares in issue", cells: ["Rise", "Rise"] }
        ]
      },
      terms: [
        { t: "Bonus issue", d: "An issue of free shares to existing shareholders, paid up from reserves; also capitalisation or scrip issue." },
        { t: "Rights issue", d: "An offer of new shares for cash to existing shareholders in proportion to their holdings." },
        { t: "Rights price", d: "The price at which the new shares in a rights issue are offered, usually below market price." },
        { t: "Pro rata", d: "In proportion to each shareholder's existing holding." },
        { t: "Lapse", d: "What happens to rights a shareholder neither takes up nor sells by the closing date." }
      ],
      example: {
        scenario: "Kemble Co's shares trade at $2.40. It is weighing a 1 for 5 bonus issue against a 1 for 5 rights issue at $2.00. Anna Sorensen holds 10,000 of its shares.",
        steps: [
          "Bonus issue: Anna receives 2,000 new shares free. She pays nothing and the company receives nothing.",
          "Her percentage of the company is unchanged; the share price is expected to fall as the same company is split into more shares.",
          "Rights issue: Anna may buy 2,000 new shares for 2,000 x $2.00 = $4,000.",
          "If she takes up, her percentage stays the same and the company receives $4,000 from her.",
          "If she sells her rights or lets them lapse, her percentage falls."
        ],
        answer: "Only the rights issue raises cash; the bonus issue reshapes equity without changing its total."
      },
      traps: [
        { wrong: "A bonus issue raises money.", right: "No cash is received: reserves pay up the new shares." },
        { wrong: "A bonus issue increases total equity.", right: "It moves amounts from reserves to share capital; the total is unchanged." },
        { wrong: "A rights issue is offered to new investors.", right: "It is offered to existing shareholders, who may sell their rights to others." },
        { wrong: "Rights shares must be issued at market price.", right: "They are usually priced at a discount so the issue succeeds." }
      ],
      check: {
        q: "Which kind of share issue raises cash for the company?",
        options: ["A bonus issue", "A rights issue", "A capitalisation issue"],
        answer: 1,
        why: "In a rights issue shareholders pay for the new shares; a bonus (capitalisation) issue is paid up from reserves."
      }
    },
    d10e: {
      cap: "Bonus and rights sums",
      tldr: "Find shares in issue, apply the ratio, then post nominal value to share capital and the rest to share premium or from reserves.",
      icon: "target",
      points: [
        { h: "Shares in issue first", t: "Shares in issue = **share capital ÷ nominal value**. A 1 for 4 issue gives one new share for every four held: new shares = shares in issue ÷ 4." },
        { h: "Bonus entry", t: "New shares x nominal value: **Dr Share premium** (or another reserve), **Cr Share capital**. No cash; total equity unchanged." },
        { h: "Not enough premium", t: "If share premium is too small, use it all and take the rest from **retained earnings** (or another reserve the question names)." },
        { h: "Rights entry", t: "**Dr Bank** with new shares x rights price; **Cr Share capital** with new shares x nominal value; **Cr Share premium** with the excess." },
        { h: "Order matters", t: "When two issues happen in a year, the second is based on the shares in issue **after** the first. Work them in date order." },
        { h: "Check the totals", t: "After a bonus issue total equity is unchanged; after a rights issue it rises by exactly the **cash received**." }
      ],
      visual: {
        kind: "compare", title: "The entries",
        cols: ["Debit", "Credit"],
        rows: [
          { h: "Bonus issue", cells: ["Share premium or retained earnings", "Share capital, at nominal"] },
          { h: "Rights issue", cells: ["Bank, at rights price", "Share capital and share premium"] }
        ]
      },
      terms: [
        { t: "Issue ratio", d: "The number of new shares per existing shares held, such as 1 for 4." },
        { t: "Capitalisation", d: "Turning reserves into share capital, as a bonus issue does." },
        { t: "Shares in issue", d: "Share capital divided by nominal value per share." }
      ],
      example: {
        scenario: "Pryor Co has share capital of $200,000 in shares of $0.50 and share premium of $60,000. On 1 March it makes a 1 for 4 bonus issue from share premium. On 1 September it makes a 1 for 5 rights issue at $0.80, fully taken up.",
        steps: [
          "Shares in issue: $200,000 ÷ $0.50 = 400,000.",
          "Bonus: 400,000 ÷ 4 = 100,000 new shares x $0.50 = $50,000. Dr Share premium $50,000, Cr Share capital $50,000.",
          "After the bonus: share capital $250,000 (500,000 shares); share premium $10,000.",
          "Rights: 500,000 ÷ 5 = 100,000 new shares. Cash 100,000 x $0.80 = $80,000.",
          "Share capital +100,000 x $0.50 = $50,000; share premium +100,000 x $0.30 = $30,000.",
          "Closing: share capital $300,000; share premium $40,000. Equity rose by the $80,000 cash only."
        ],
        answer: "Share capital $300,000 and share premium $40,000 at the year end."
      },
      traps: [
        { wrong: "Base the second issue on the opening shares.", right: "Use the shares in issue at the date of each issue." },
        { wrong: "Treat share capital in $ as the number of shares.", right: "Divide by nominal value unless shares are $1 each." },
        { wrong: "Credit all the rights cash to share capital.", right: "Only nominal value goes to share capital; the excess is premium." }
      ],
      check: {
        q: "A company has 600,000 shares in issue and makes a 1 for 3 bonus issue. How many new shares are issued?",
        options: ["200,000", "300,000", "1,800,000"],
        answer: 0,
        why: "One new share for every three held: 600,000 ÷ 3 = 200,000."
      }
    },
    d10f: {
      cap: "Dividends",
      tldr: "Dividends are distributions of profit: deducted from retained earnings in the statement of changes in equity when paid or declared.",
      icon: "coins",
      points: [
        { h: "Per share", t: "An ordinary dividend is stated in **cents per share**: total = rate x **shares in issue** at the time. Find shares as share capital ÷ nominal value." },
        { h: "Preference dividends", t: "A fixed **percentage of nominal value**: 6% preference shares of $0.50 pay $0.03 a share a year, whatever their market price." },
        { h: "Not an expense", t: "Ordinary and irredeemable preference dividends are **distributions to owners**: Dr Retained earnings, Cr Bank (or Dividends payable). They appear in the **statement of changes in equity**, not profit or loss." },
        { h: "Redeemable preference", t: "Dividends on **redeemable** preference shares are a **finance cost** in profit or loss, accrued like interest." },
        { h: "Which dividends count", t: "In a year's statements: dividends **paid or declared during the year**, typically last year's final dividend and this year's interim." },
        { h: "After the year end", t: "A dividend **declared after the year end** is not a liability at the year end (IAS 10). It is disclosed in a **note** only." },
        { h: "Shares issued mid-year", t: "A dividend is paid on the shares in issue at its date. Shares issued before an interim dividend receive it; they were not there for last year's final." }
      ],
      visual: {
        kind: "flow", title: "Dividends through the year to 31 December 20X7",
        steps: [
          { h: "Mar 20X7", t: "Final 20X6 dividend paid: deduct in 20X7" },
          { h: "Sep 20X7", t: "Interim 20X7 dividend paid: deduct in 20X7" },
          { h: "31 Dec 20X7", t: "Year end: no liability for a final not yet declared" },
          { h: "Feb 20X8", t: "Final 20X7 declared: note in 20X7, deduct in 20X8" }
        ]
      },
      terms: [
        { t: "Dividend", d: "A distribution of profits to shareholders." },
        { t: "Interim dividend", d: "A dividend paid during the financial year, before its results are known." },
        { t: "Final dividend", d: "A dividend for a year, declared after that year ends once its results are known." },
        { t: "Dividend per share", d: "The dividend for each share in issue, usually in cents." }
      ],
      example: {
        scenario: "Tamsin Co has 600,000 ordinary shares of $0.25 at 1 January 20X5. In March it pays a final dividend of 4c a share for 20X4. In May it issues 200,000 more shares. In September it pays an interim dividend of 3c a share. In February 20X6 it declares a final dividend of 5c a share for 20X5. The year end is 31 December 20X5.",
        steps: [
          "March final: 600,000 x $0.04 = $24,000 (the new shares were not yet in issue).",
          "September interim: 800,000 x $0.03 = $24,000.",
          "Dividends deducted from retained earnings in 20X5: $24,000 + $24,000 = $48,000.",
          "The 5c final declared in February 20X6 is not a liability at 31 December 20X5: note only."
        ],
        answer: "$48,000 of dividends in the 20X5 statement of changes in equity; the 20X5 final is disclosed, not recognised."
      },
      traps: [
        { wrong: "Dividends are an expense in profit or loss.", right: "Ordinary dividends reduce retained earnings in the statement of changes in equity." },
        { wrong: "Accrue the final dividend declared after the year end.", right: "No obligation existed at the year end: disclose it in a note." },
        { wrong: "Apply cents per share to share capital in $.", right: "Apply it to the number of shares in issue." },
        { wrong: "Preference dividends depend on market price.", right: "They are a fixed rate on nominal value." }
      ],
      check: {
        q: "A company has 1,000,000 ordinary shares in issue and pays a dividend of 5c a share. What is the total dividend?",
        options: ["$5,000", "$50,000", "$500,000"],
        answer: 1,
        why: "1,000,000 x $0.05 = $50,000."
      }
    },
    d10g: {
      cap: "Interest on borrowings",
      tldr: "Interest is nominal x rate x months outstanding ÷ 12, charged as a finance cost and accrued if unpaid at the year end.",
      icon: "money",
      points: [
        { h: "The charge", t: "Interest for the year = amount borrowed x annual rate x **months outstanding ÷ 12**. Count months from the date of issue, or to the date of repayment." },
        { h: "Accruals basis", t: "The charge is the interest **for the year**, paid or not. Interest owing at the year end is accrued: **Dr Finance costs, Cr Accruals** (a current liability)." },
        { h: "Cash paid", t: "Payments are Dr Finance costs (or the accrual), Cr Bank. Cash paid = opening accrual + charge for the year - closing accrual." },
        { h: "In the statements", t: "Interest is a **finance cost** in the statement of profit or loss. Dividends on **redeemable** preference shares are finance costs too." },
        { h: "The loan itself", t: "Receiving a loan is Dr Bank, Cr Loan; repaying it is Dr Loan, Cr Bank. Neither touches profit: only the **interest** is an expense." },
        { h: "Where loans sit", t: "Borrowings repayable after more than 12 months are **non-current liabilities**; any amount due within 12 months, and interest owing, are **current liabilities**." }
      ],
      visual: {
        kind: "flow", title: "From loan to finance cost",
        steps: [
          { h: "Borrowing", t: "Amount x annual rate" },
          { h: "Time", t: "x months outstanding ÷ 12" },
          { h: "Charge", t: "Dr Finance costs for the year" },
          { h: "Unpaid part", t: "Cr Accruals, a current liability" }
        ]
      },
      terms: [
        { t: "Finance costs", d: "The line in profit or loss for interest and similar costs of borrowing." },
        { t: "Accrual", d: "An expense incurred in the period but not yet paid, shown as a current liability." },
        { t: "Coupon rate", d: "The fixed annual interest rate on loan notes, applied to their nominal amount." }
      ],
      example: {
        scenario: "Calder Co issues $240,000 of 6% loan notes on 1 May 20X6. Interest is paid half-yearly on 31 October and 30 April. Its year end is 31 December 20X6.",
        steps: [
          "Annual interest: $240,000 x 6% = $14,400; per month $1,200.",
          "Months outstanding in 20X6: May to December = 8. Charge = 8 x $1,200 = $9,600.",
          "Paid on 31 October for May to October: 6 x $1,200 = $7,200.",
          "Owing at 31 December for November and December: $9,600 - $7,200 = $2,400.",
          "Year-end entry: Dr Finance costs $2,400, Cr Accruals $2,400."
        ],
        answer: "Finance costs $9,600; accrual $2,400 in current liabilities; loan notes $240,000 in non-current liabilities."
      },
      traps: [
        { wrong: "Charge the interest actually paid.", right: "Charge the interest for the period: accrue what is owing." },
        { wrong: "Charge a full year on a loan taken mid-year.", right: "Count only the months it was outstanding." },
        { wrong: "Loan repayments are an expense.", right: "Repaying capital reduces the liability; only interest is a cost." },
        { wrong: "Redeemable preference dividends go in equity.", right: "Those shares are a liability, so their dividends are finance costs." }
      ],
      check: {
        q: "A company has $100,000 of 6% loan notes outstanding all year. What is the finance cost for the year?",
        options: ["$600", "$6,000", "$60,000"],
        answer: 1,
        why: "$100,000 x 6% = $6,000 for a full year."
      }
    },
    d10h: {
      cap: "Changes in equity",
      tldr: "The statement of changes in equity takes each part of equity from opening to closing balance: income, share issues, dividends.",
      icon: "layers",
      points: [
        { h: "What it does", t: "The **statement of changes in equity** shows, column by column (share capital, share premium, revaluation surplus, retained earnings, total), how each part moved from **opening to closing balance**." },
        { h: "Total comprehensive income", t: "**Profit for the year** goes to retained earnings; **other comprehensive income** such as a revaluation gain goes to the revaluation surplus. Together: total comprehensive income." },
        { h: "Owners' transactions", t: "**Issues of shares** (share capital and share premium columns) and **dividends** (retained earnings) are dealings with owners, shown separately from income." },
        { h: "Moves within equity", t: "A **bonus issue** and **transfers** between reserves appear as a decrease in one column and an increase in another: the total column shows nil." },
        { h: "What stays out", t: "Interest, redeemable preference dividends and other expenses are already inside profit. Dividends declared after the year end and loans are not equity movements at all." }
      ],
      visual: {
        kind: "compare", title: "Where each item goes in the statement",
        cols: ["Column", "Effect on total"],
        rows: [
          { h: "Profit for the year", cells: ["Retained earnings", "Increase"] },
          { h: "Revaluation gain", cells: ["Revaluation surplus", "Increase"] },
          { h: "Issue for cash", cells: ["Share capital and share premium", "Increase"] },
          { h: "Dividends paid", cells: ["Retained earnings", "Decrease"] },
          { h: "Bonus issue", cells: ["Reserve down, share capital up", "None"] },
          { h: "Transfer between reserves", cells: ["One down, one up", "None"] }
        ]
      },
      terms: [
        { t: "Statement of changes in equity", d: "The statement reconciling the opening and closing balance of each component of equity." },
        { t: "Total comprehensive income", d: "Profit for the year plus other comprehensive income." },
        { t: "Transactions with owners", d: "Changes in equity from share issues and dividends, rather than from performance." }
      ],
      example: {
        scenario: "Ellery Co starts the year with equity of $820,000. In the year: profit $115,000, revaluation gain on land $40,000, shares issued for cash $150,000, bonus issue from share premium $60,000, dividends paid $45,000. A final dividend of $50,000 is declared after the year end.",
        steps: [
          "Total comprehensive income: $115,000 + $40,000 = $155,000.",
          "Share issue for cash: +$150,000.",
          "Bonus issue: share premium down $60,000, share capital up $60,000; total nil.",
          "Dividends paid: -$45,000. The $50,000 declared after the year end is a note only.",
          "Closing equity = $820,000 + $155,000 + $150,000 - $45,000 = $1,080,000."
        ],
        answer: "Closing total equity is $1,080,000."
      },
      traps: [
        { wrong: "Put loan interest in the statement of changes in equity.", right: "It is a finance cost already deducted in profit." },
        { wrong: "A bonus issue raises total equity.", right: "It moves an amount between columns; the total is unchanged." },
        { wrong: "Revaluation gains are part of profit.", right: "They are other comprehensive income, in the revaluation surplus column." }
      ],
      check: {
        q: "In which column of the statement of changes in equity are ordinary dividends paid deducted?",
        options: ["Share capital", "Share premium", "Retained earnings"],
        answer: 2,
        why: "Dividends are paid from accumulated profits, so they reduce retained earnings."
      }
    }
  },
  questions: [
    // d10a: how a company is financed
    {
      id: "d10a-01", o: "d10a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is classified as a liability in a company's statement of financial position?",
      options: ["Irredeemable preference shares", "Redeemable preference shares", "Ordinary shares", "Share premium"],
      answer: 1,
      wrong: { 0: "Irredeemable preference shares are never repaid, so there is no obligation to transfer cash: they are equity.", 2: "Ordinary shares carry the residual interest in the company: equity.", 3: "Share premium is a reserve within equity." },
      why: "Redeemable preference shares must be bought back on a set date, so the company has an obligation to pay cash: a liability, with their dividends treated as finance costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10a-02", o: "d10a", type: "match", marks: 2, diff: 1,
      stem: "How is each of these sources of finance classified in the statement of financial position of Pentland Co?",
      rows: ["Ordinary shares of $0.50", "7% loan notes repayable in 20Y6", "5% irredeemable preference shares", "6% redeemable preference shares"],
      cols: ["Equity", "Liability"],
      answer: [0, 1, 0, 1],
      why: "Shares that are never repaid (ordinary and irredeemable preference) are equity. Loan notes and redeemable preference shares carry an obligation to repay cash, so both are liabilities.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10a-03", o: "d10a", type: "mc", marks: 2, diff: 1,
      stem: "In a limited liability company, a shareholder can lose at most ________. Which words correctly complete this sentence?",
      options: [
        "the market value of all their shares at the end of the year",
        "their share of all the company's liabilities",
        "the amount paid or agreed to be paid for their shares",
        "the nominal value of all the shares in issue"
      ],
      answer: 2,
      wrong: { 0: "Market value is not the limit: a shareholder's liability is fixed by what they paid or owe for the shares.", 1: "This is exactly what limited liability prevents: the company's debts are its own.", 3: "A shareholder is answerable only for their own shares, not for every share in issue." },
      why: "The company is a separate legal person, so its debts are its own. A shareholder risks only what they have paid, or still owe, for their own shares.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10a-04", o: "d10a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are normally features of ordinary shares?",
      options: [
        "A dividend fixed as a percentage of nominal value",
        "The right to vote at general meetings",
        "A dividend that must be paid every year",
        "Repayment last in a winding up, after all other claims",
        "Classification as a non-current liability"
      ],
      answer: [1, 3],
      wrong: { 0: "A fixed-rate dividend is the mark of a preference share.", 2: "Ordinary dividends are paid only if the directors decide to pay them.", 4: "Ordinary shares are never repaid on a set date: they are equity." },
      why: "Ordinary shareholders own the company: they vote and take whatever is left after every other claim, so they rank last. Their dividends depend on the directors' decision.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10a-05", o: "d10a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Interest on loan notes must be paid even in a year in which the company makes a loss. 2: A company must pay an ordinary dividend in every year in which it makes a profit. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: directors decide whether to pay an ordinary dividend, even in a profitable year.", 2: "Only statement 1 is true; ordinary dividends are never compulsory.", 3: "Statement 1 is true: interest is a contractual obligation whatever the profit." },
      why: "Interest is owed under the loan contract whether or not there is a profit. Ordinary dividends are distributions the directors may choose not to make.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10a-06", o: "d10a", type: "mc", marks: 2, diff: 2,
      stem: "Where are dividends on redeemable preference shares shown in a company's financial statements?",
      options: [
        "As finance costs in the statement of profit or loss",
        "As a deduction from retained earnings in the statement of changes in equity",
        "As other comprehensive income",
        "As a deduction from share premium"
      ],
      answer: 0,
      wrong: { 1: "That is the treatment of ordinary and irredeemable preference dividends, which are paid on equity.", 2: "Other comprehensive income holds items such as revaluation gains, not costs of finance.", 3: "Share premium is never used to pay dividends." },
      why: "Redeemable preference shares are a liability, so the return on them is a cost of borrowing: a finance cost in profit or loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10a-07", o: "d10a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about the shares and loan notes of a company true or false?",
      rows: [
        "The nominal value of a share rises when its market price rises",
        "Share capital is recorded at shares in issue x nominal value",
        "The market value of the company's shares appears in its statement of financial position",
        "Loan notes are often secured on the company's assets"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Nominal value is fixed when the shares are created and is what share capital records; market price changes daily and is not recorded in the ledger. Lenders often take security over assets.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10a-08", o: "d10a", type: "mc", marks: 2, diff: 2,
      stem: "Burnside Co has 1,000,000 ordinary shares of $0.50 in issue. They were issued at various prices and now trade at $3.20. What is shown as share capital in its statement of financial position?",
      options: ["$1,000,000", "$3,200,000", "$500,000", "$2,700,000"],
      answer: 2,
      wrong: { 0: "This treats the number of shares as dollars; each share is recorded at its $0.50 nominal value.", 1: "This is the market value of the shares, which is not recorded in the accounts.", 3: "This is market value less nominal value, which is not shown anywhere." },
      why: "Share capital is always shares in issue x nominal value: 1,000,000 x $0.50 = $500,000. Any amount received above nominal value is in share premium; market price is not recorded.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10a-09", o: "d10a", type: "mc", marks: 2, diff: 2,
      stem: "Mehmet Arslan holds 5% irredeemable preference shares of $1 in Corran Co. Which of the following describes his rights?",
      options: [
        "Interest of 5% that must be paid each year, and repayment on a fixed date",
        "A 5% dividend paid before any ordinary dividend, usually with no vote",
        "Whatever profit is left after ordinary dividends, with full voting rights",
        "A 5% dividend paid after ordinary dividends, and repayment on a fixed date"
      ],
      answer: 1,
      wrong: { 0: "This describes loan notes: preference shares pay dividends, and irredeemable ones are never repaid.", 2: "This describes ordinary shareholders, who take the residual profit and vote.", 3: "Preference dividends rank before ordinary dividends, and irredeemable shares have no repayment date." },
      why: "Preference shares carry a fixed-rate dividend that ranks ahead of ordinary dividends, usually without votes. Being irredeemable, his shares will never be bought back.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10a-10", o: "d10a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT part of equity in a company's statement of financial position?",
      options: ["Ordinary share capital", "Share premium", "8% loan notes", "Irredeemable preference share capital"],
      answer: 2,
      wrong: { 0: "Ordinary share capital is the core of equity.", 1: "Share premium is a reserve, part of equity.", 3: "Irredeemable preference shares are never repaid, so they are equity." },
      why: "Loan notes are borrowings the company must repay with interest: a liability. Shares that are never repaid and the reserves belong to equity.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10a-11", o: "d10a", type: "mc", marks: 2, diff: 2,
      stem: "Tolland Co's year end is 30 June 20X5. It has $150,000 of 9% loan notes due for repayment on 28 February 20X6. How are the loan notes shown at 30 June 20X5?",
      options: ["As a non-current liability", "As part of equity", "In a note only", "As a current liability"],
      answer: 3,
      wrong: { 0: "Only borrowings due more than 12 months after the year end are non-current; these fall due in eight months.", 1: "Loan notes are an obligation to repay cash, never equity.", 2: "An existing obligation is recognised in the statement of financial position, not only disclosed." },
      why: "The loan notes are repayable within 12 months of the year end, so they are a current liability.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10a-12", o: "d10a", type: "mr", marks: 2, diff: 2,
      stem: "The directors of Grisedale Co are choosing between issuing loan notes and issuing new ordinary shares to outside investors. Which TWO of the following are reasons to prefer the loan notes?",
      options: [
        "The interest rate is fixed when the notes are issued, so the cost is known",
        "Loan notes increase the company's equity",
        "Lenders do not usually vote, so the present shareholders keep control",
        "Interest need not be paid in a year in which there is a loss",
        "Loan notes never have to be repaid"
      ],
      answer: [0, 2],
      wrong: { 1: "Loan notes are a liability; they do not increase equity.", 3: "Interest is a contractual obligation, payable whether there is a profit or a loss.", 4: "Loan notes are borrowings with a repayment date." },
      why: "Loan notes carry a fixed rate, so the cost is predictable, and lenders get no votes, so control is unchanged. The price is an obligation to pay interest and repay the capital.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10a-13", o: "d10a", type: "match", marks: 2, diff: 2,
      stem: "In which statement is each of these returns to providers of finance shown?",
      rows: ["Interest on a bank loan", "Dividend on ordinary shares", "Dividend on irredeemable preference shares", "Dividend on redeemable preference shares"],
      cols: ["Statement of profit or loss", "Statement of changes in equity"],
      answer: [0, 1, 1, 0],
      why: "Returns on liabilities (the bank loan and redeemable preference shares) are finance costs in profit or loss. Returns on equity (ordinary and irredeemable preference shares) are distributions in the statement of changes in equity.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10a-14", o: "d10a", type: "mc", marks: 2, diff: 2,
      stem: "Preference shares that the company must buy back on a set date are classified as ________ because ________. Which words correctly complete this sentence?",
      options: [
        "equity; they are shares in the company",
        "a liability; they carry votes at the company's general meetings",
        "equity; their dividend is a fixed rate",
        "a liability; the company is obliged to pay out cash"
      ],
      answer: 3,
      wrong: { 0: "Being called shares does not decide the classification; the obligation to repay does.", 1: "Preference shares usually carry no votes, and votes do not decide the classification.", 2: "A fixed dividend rate does not make them equity; the obligation to redeem makes them a liability." },
      why: "Classification follows substance: a contractual obligation to deliver cash makes redeemable preference shares a liability, whatever they are called.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10a-15", o: "d10a", type: "num", marks: 2, diff: 1,
      stem: "Larkhill Co's share capital account shows a credit balance of $150,000. Its ordinary shares have a nominal value of $0.25 each and trade at $1.40. How many shares are in issue? Give your answer to the nearest whole share.",
      answer: { value: 600000, dp: 0, unit: "shares" },
      steps: [
        "Share capital is recorded at shares in issue x nominal value.",
        "Shares in issue = $150,000 ÷ $0.25 = 600,000.",
        "The $1.40 market price plays no part: it is not recorded in the accounts."
      ],
      why: "The share capital account holds nominal value only, so dividing it by the nominal value per share gives the number of shares in issue.",
      rev: ["solve", "fact"]
    },
    // d10b: reserves and other parts of equity
    {
      id: "d10b-01", o: "d10b", type: "mc", marks: 2, diff: 1,
      stem: "From which of the following is a company normally able to pay an ordinary dividend?",
      options: ["Share premium", "Retained earnings", "Revaluation surplus", "Share capital"],
      answer: 1,
      wrong: { 0: "Share premium is a capital reserve and cannot be distributed as a dividend.", 2: "A revaluation gain is unrealised while the asset is held, so it cannot fund dividends.", 3: "Share capital is the shareholders' permanent investment, not a source of dividends." },
      why: "Dividends are paid from accumulated realised profits, which are held in retained earnings (and other revenue reserves set aside from them).",
      rev: ["solve", "fact"]
    },
    {
      id: "d10b-02", o: "d10b", type: "match", marks: 2, diff: 1,
      stem: "How is each of these reserves created?",
      rows: ["Revaluation surplus", "General reserve", "Share premium", "Retained earnings"],
      cols: ["Issuing shares above nominal value", "Revaluing assets upward", "Keeping profits not paid out", "Transfer from retained earnings"],
      answer: [1, 3, 0, 2],
      why: "Revaluation gains build the revaluation surplus; directors set profits aside in a general reserve; the excess over nominal value on issue is share premium; undistributed profits stay in retained earnings.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10b-03", o: "d10b", type: "num", marks: 2, diff: 2,
      stem: "What is Ashcombe Co's retained earnings balance at 31 March 20X6? Give your answer to the nearest $.",
      table: { caption: "Ashcombe Co: year to 31 March 20X6", head: ["Item", "$"], rows: [["Retained earnings at 1 April 20X5", "84,000"], ["Profit for the year", "46,500"], ["Gain on revaluation of land", "20,000"], ["Ordinary dividends paid", "18,000"], ["Transfer to general reserve", "10,000"]] },
      answer: { value: 102500, dp: 0, unit: "$" },
      steps: [
        "Start with the opening balance: $84,000.",
        "Add profit for the year: $84,000 + $46,500 = $130,500.",
        "Deduct dividends paid and the transfer to general reserve: $130,500 - $18,000 - $10,000 = $102,500.",
        "The revaluation gain goes to the revaluation surplus, not retained earnings."
      ],
      why: "Retained earnings grow by profit and fall by dividends and transfers to other reserves. Revaluation gains are other comprehensive income held in the revaluation surplus.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10b-04", o: "d10b", type: "mc", marks: 2, diff: 2,
      stem: "What is the total equity of Fairbourne Co at its year end?",
      table: { caption: "Fairbourne Co: balances at the year end", head: ["Balance", "$"], rows: [["Ordinary share capital", "200,000"], ["Share premium", "50,000"], ["Revaluation surplus", "30,000"], ["Retained earnings", "120,000"], ["8% loan notes", "100,000"]] },
      options: ["$500,000", "$370,000", "$400,000", "$200,000"],
      answer: 2,
      wrong: { 0: "This adds the loan notes, which are a liability, not equity.", 1: "This leaves out the revaluation surplus, which is part of equity even though it cannot be distributed.", 3: "This is share capital only; equity includes all the reserves." },
      why: "Equity is share capital plus all reserves: $200,000 + $50,000 + $30,000 + $120,000 = $400,000. Loan notes are a liability.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10b-05", o: "d10b", type: "mc", marks: 2, diff: 2,
      stem: "Selsey Co owns land that cost $350,000. It revalues the land to $500,000. Which journal records the revaluation?",
      options: [
        "Dr Land $150,000, Cr Revaluation surplus $150,000",
        "Dr Land $150,000, Cr Retained earnings $150,000",
        "Dr Revaluation surplus $150,000, Cr Land $150,000",
        "Dr Land $500,000, Cr Revaluation surplus $500,000"
      ],
      answer: 0,
      wrong: { 1: "A revaluation gain is other comprehensive income, held in the revaluation surplus, not profit taken to retained earnings.", 2: "Debit and credit are swapped: the asset rises (debit) and so does the surplus (credit).", 3: "Only the increase of $150,000 is recorded; the land's $350,000 cost is already in the ledger." },
      why: "The land rises by $500,000 - $350,000 = $150,000 (Dr Land) and the gain is credited to the revaluation surplus through other comprehensive income.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10b-06", o: "d10b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A company's reserves are amounts of cash it has set aside. 2: A company's total equity equals its total assets less its total liabilities. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: reserves are part of the owners' claim on all net assets, not cash.", 2: "Statement 1 is false, so both cannot be correct.", 3: "Statement 2 is true: it is the accounting equation." },
      why: "Equity, share capital plus reserves, is the owners' interest in net assets. Reserves are not a fund of cash; the matching assets may be buildings, inventory or anything else.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10b-07", o: "d10b", type: "mc", marks: 2, diff: 1,
      stem: "The directors of Wenlock Co transfer $25,000 from retained earnings to a general reserve. What is the effect on its total equity?",
      options: ["An increase of $25,000", "A decrease of $25,000", "No change", "An increase of $50,000"],
      answer: 2,
      wrong: { 0: "Nothing comes into the company; one reserve rises as another falls.", 1: "The amount stays within equity; it is not paid out.", 3: "This counts the credit to the general reserve twice and ignores the debit to retained earnings." },
      why: "Dr Retained earnings, Cr General reserve moves an amount between two parts of equity. Assets, liabilities and total equity are unchanged.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10b-08", o: "d10b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about reserves true or false?",
      rows: [
        "Share premium may be used to pay up bonus shares",
        "Share premium may be used to pay ordinary dividends",
        "A gain on revaluing property is reported in other comprehensive income",
        "The revaluation surplus is part of retained earnings"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Share premium is a capital reserve: it can fund a bonus issue but not dividends. Revaluation gains go through other comprehensive income to a separate revaluation surplus.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10b-09", o: "d10b", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO of the following increase a company's retained earnings?",
      options: [
        "A gain on revaluing land",
        "Profit for the year",
        "Issuing shares at a premium",
        "A transfer from the revaluation surplus for depreciation on the revalued amount",
        "A transfer to the general reserve"
      ],
      answer: [1, 3],
      wrong: { 0: "A revaluation gain goes to the revaluation surplus, not retained earnings.", 2: "The premium is credited to share premium.", 4: "A transfer to the general reserve reduces retained earnings." },
      why: "Profit is added to retained earnings. As a revalued asset is used up, the part of the surplus realised may be transferred to retained earnings (Dr Revaluation surplus, Cr Retained earnings).",
      rev: ["solve", "fact"]
    },
    {
      id: "d10b-10", o: "d10b", type: "num", marks: 2, diff: 3,
      stem: "Coldharbour Co has total assets of $900,000 and total liabilities of $340,000, including its loan notes. Its share capital is $220,000 and its share premium is $60,000. It has no other reserves apart from retained earnings. What are its retained earnings? Give your answer to the nearest $.",
      answer: { value: 280000, dp: 0, unit: "$" },
      steps: [
        "Total equity = total assets - total liabilities = $900,000 - $340,000 = $560,000.",
        "Equity = share capital + share premium + retained earnings.",
        "Retained earnings = $560,000 - $220,000 - $60,000 = $280,000."
      ],
      why: "Equity always equals net assets, so the one unknown reserve is what remains after the known parts of equity are deducted.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10b-11", o: "d10b", type: "mc", marks: 2, diff: 1,
      stem: "A gain on revaluing a company's property is reported in ________ and accumulated in ________. Which words correctly complete this sentence?",
      options: [
        "profit for the year; retained earnings",
        "other comprehensive income; the revaluation surplus",
        "other comprehensive income; share premium",
        "profit for the year; the separate revaluation surplus reserve"
      ],
      answer: 1,
      wrong: { 0: "An unrealised revaluation gain is not part of profit for the year.", 2: "Share premium arises only from issuing shares above nominal value.", 3: "The surplus is right, but the gain is reported outside profit, in other comprehensive income." },
      why: "Under IAS 16 an upward revaluation is recognised in other comprehensive income and accumulated in equity as a revaluation surplus.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10b-12", o: "d10b", type: "mc", marks: 2, diff: 2,
      stem: "Ama Boateng, a director of Lyncombe Co, says: 'Our retained earnings are $300,000, so we have $300,000 in the bank to pay as dividends.' Which reply is correct?",
      options: [
        "She is right: retained earnings are always held as a balance of cash at the bank",
        "She is right, once the revaluation surplus is added",
        "She is wrong: only share premium is held in cash",
        "She is wrong: retained earnings are past profits kept, not cash"
      ],
      answer: 3,
      wrong: { 0: "No reserve is a cash balance; the profits kept may have been spent on assets.", 1: "Adding the revaluation surplus would make things worse: it cannot fund dividends.", 2: "Share premium is no more cash than any other reserve." },
      why: "Retained earnings show how much of the net assets was built from kept profits. Whether cash is available to pay a dividend is a separate question.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10b-13", o: "d10b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT shown in the equity section of a company's statement of financial position at its year end?",
      options: ["A final dividend declared after the year end", "Revaluation surplus", "Share premium", "General reserve"],
      answer: 0,
      wrong: { 1: "The revaluation surplus is a reserve, part of equity.", 2: "Share premium is a reserve, part of equity.", 3: "A general reserve is profit set aside within equity." },
      why: "A dividend declared after the year end was not an obligation at the year end and does not change equity until it is declared; it is disclosed in a note.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10b-14", o: "d10b", type: "match", marks: 2, diff: 2,
      stem: "Under which heading of Radstock Co's statement of financial position does each item appear?",
      rows: ["Share premium", "10% loan notes repayable in 20Y2", "Loan note interest owing at the year end", "Revaluation surplus"],
      cols: ["Equity", "Non-current liabilities", "Current liabilities"],
      answer: [0, 1, 2, 0],
      why: "Share premium and the revaluation surplus are reserves in equity. Loan notes due after more than a year are non-current liabilities; interest owing is payable soon, a current liability.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10b-15", o: "d10b", type: "num", marks: 2, diff: 2,
      stem: "What is Hayling Co's revaluation surplus at the end of the year? Give your answer to the nearest $.",
      table: { caption: "Hayling Co: revaluation surplus", head: ["Item", "$"], rows: [["Balance at the start of the year", "45,000"], ["Gain on revaluing a warehouse in the year", "30,000"], ["Transfer to retained earnings: depreciation on the revalued amount above cost", "4,000"]] },
      answer: { value: 71000, dp: 0, unit: "$" },
      steps: [
        "Opening balance: $45,000.",
        "Add the revaluation gain: $45,000 + $30,000 = $75,000.",
        "Deduct the transfer to retained earnings: $75,000 - $4,000 = $71,000."
      ],
      why: "Revaluation gains are credited to the surplus; the transfer of excess depreciation moves part of it to retained earnings (Dr Revaluation surplus, Cr Retained earnings).",
      rev: ["solve", "fact"]
    },
    // d10c: changes in share capital and share premium
    {
      id: "d10c-01", o: "d10c", type: "mc", marks: 2, diff: 1,
      stem: "Ormsby Co issues 50,000 ordinary shares of $1 each at $1.80 each for cash. Which journal records the issue?",
      options: [
        "Dr Bank $90,000, Cr Share capital $90,000",
        "Dr Bank $90,000, Cr Share capital $50,000, Cr Share premium $40,000",
        "Dr Share capital $50,000, Dr Share premium $40,000, Cr Bank $90,000",
        "Dr Bank $50,000, Cr Share capital $50,000"
      ],
      answer: 1,
      wrong: { 0: "Share capital takes nominal value only; the $0.80 a share above nominal is share premium.", 2: "Debit and credit are swapped: cash comes in (debit) and equity rises (credit).", 3: "This records only the nominal value; the company received $90,000." },
      why: "Cash received 50,000 x $1.80 = $90,000. Share capital 50,000 x $1 = $50,000; share premium 50,000 x $0.80 = $40,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10c-02", o: "d10c", type: "num", marks: 2, diff: 1,
      stem: "Fenby Co issues 300,000 ordinary shares of $0.25 each at $1.10 each for cash. What amount is credited to share premium? Give your answer to the nearest $.",
      answer: { value: 255000, dp: 0, unit: "$" },
      steps: [
        "Premium per share = $1.10 - $0.25 = $0.85.",
        "Share premium = 300,000 x $0.85 = $255,000.",
        "Check: cash $330,000 = share capital $75,000 + share premium $255,000."
      ],
      why: "Share premium is the excess of the issue price over nominal value, for every share issued.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10c-03", o: "d10c", type: "num", marks: 2, diff: 2,
      stem: "At the start of the year Kirkby Co's share capital is $400,000 in ordinary shares of $0.50. During the year it issues 120,000 more shares at $2.00 each for cash. What is its share capital at the end of the year? Give your answer to the nearest $.",
      answer: { value: 460000, dp: 0, unit: "$" },
      steps: [
        "The new shares add nominal value only: 120,000 x $0.50 = $60,000.",
        "Closing share capital = $400,000 + $60,000 = $460,000.",
        "The other 120,000 x $1.50 = $180,000 received goes to share premium."
      ],
      why: "Share capital always holds shares in issue x nominal value; the issue price above nominal value is share premium.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10c-04", o: "d10c", type: "match", marks: 2, diff: 1,
      stem: "Tregony Co issues 80,000 ordinary shares of $0.50 each at $0.75 each for cash. Which entry, if any, is made in each account?",
      rows: ["Bank", "Share capital", "Share premium", "Retained earnings"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 1, 2],
      why: "Cash in: Dr Bank $60,000. Nominal value: Cr Share capital $40,000. Excess: Cr Share premium $20,000. A share issue is not profit, so retained earnings are untouched.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10c-05", o: "d10c", type: "mc", marks: 2, diff: 3,
      stem: "During the year Ventnor Co issued ordinary shares of $0.20 each for cash, all at the same price. Its share capital rose by $30,000 and its share premium by $90,000. How many shares did it issue, and at what price?",
      options: [
        "600,000 shares at $0.20",
        "150,000 shares at $0.60",
        "30,000 shares at $4.00",
        "150,000 shares at $0.80"
      ],
      answer: 3,
      wrong: { 0: "This assumes the shares were issued at nominal value, but a premium arose.", 1: "$0.60 is the premium per share; the price also includes the $0.20 nominal value.", 2: "This treats the $30,000 rise in share capital as the number of shares." },
      why: "Shares issued = $30,000 ÷ $0.20 = 150,000. Cash received = $30,000 + $90,000 = $120,000, so the price = $120,000 ÷ 150,000 = $0.80.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10c-06", o: "d10c", type: "mc", marks: 2, diff: 1,
      stem: "A company issues ordinary shares at a premium for cash. What is the effect on its statement of financial position?",
      options: [
        "Assets and liabilities both rise by the cash received",
        "Equity rises and liabilities fall by the cash received",
        "Assets and equity both rise by the cash received",
        "Equity rises but total assets do not change"
      ],
      answer: 2,
      wrong: { 0: "Shares are equity, not a liability.", 1: "No liability is paid off; cash comes in.", 3: "Cash, an asset, rises by the amount received." },
      why: "Dr Bank raises assets; Cr Share capital and Cr Share premium raise equity, both by the cash received.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10c-07", o: "d10c", type: "num", marks: 2, diff: 2,
      stem: "Rowsley Co's share premium is $75,000 at the start of the year. During the year it issues 200,000 ordinary shares of $0.50 each at $0.90 each for cash. What is its share premium at the end of the year? Give your answer to the nearest $.",
      answer: { value: 155000, dp: 0, unit: "$" },
      steps: [
        "Premium on the issue = 200,000 x ($0.90 - $0.50) = 200,000 x $0.40 = $80,000.",
        "Closing share premium = $75,000 + $80,000 = $155,000."
      ],
      why: "The share premium account grows by the excess over nominal value on each share issued.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10c-08", o: "d10c", type: "mc", marks: 2, diff: 1,
      stem: "Dunmere Co issues 40,000 ordinary shares of $1 each at $1 each for cash. Which journal records the issue?",
      options: [
        "Dr Bank $40,000, Cr Share premium $40,000",
        "Dr Bank $40,000, Cr Share capital $40,000",
        "Dr Bank $40,000, Cr Share capital $20,000, Cr Share premium $20,000",
        "Dr Share capital $40,000, Cr Bank $40,000"
      ],
      answer: 1,
      wrong: { 0: "There is no premium: the issue price equals nominal value.", 2: "No premium arises when shares are issued at exactly nominal value.", 3: "Debit and credit are swapped: cash comes in and share capital rises." },
      why: "Shares issued at nominal value create no premium: the whole $40,000 is credited to share capital.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10c-09", o: "d10c", type: "mc", marks: 2, diff: 1,
      stem: "When shares are issued for cash, the amount credited to share capital depends on ________, not on ________. Which words correctly complete this sentence?",
      options: [
        "the issue price; the nominal value",
        "the cash received; the number of shares",
        "the market price of the shares at the year end; the price at which they were issued",
        "the number of shares and their nominal value; the issue price"
      ],
      answer: 3,
      wrong: { 0: "This is the wrong way round: the issue price affects share premium, not share capital.", 1: "Cash received includes the premium; share capital is set by the shares issued.", 2: "Market prices after the issue are never recorded in share capital." },
      why: "Share capital = shares issued x nominal value. However much the company charges, the excess is credited to share premium.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10c-10", o: "d10c", type: "num", marks: 2, diff: 3,
      stem: "Gwennap Co made one issue of ordinary shares of $0.50 for cash during the year. How much cash did it receive? Give your answer to the nearest $.",
      table: { caption: "Gwennap Co: equity balances", head: ["Balance", "Start of year $", "End of year $"], rows: [["Share capital", "500,000", "650,000"], ["Share premium", "120,000", "345,000"], ["Retained earnings", "260,000", "298,000"]] },
      answer: { value: 375000, dp: 0, unit: "$" },
      steps: [
        "Rise in share capital: $650,000 - $500,000 = $150,000.",
        "Rise in share premium: $345,000 - $120,000 = $225,000.",
        "Cash received = $150,000 + $225,000 = $375,000.",
        "The rise in retained earnings comes from profit less dividends, not the share issue."
      ],
      why: "An issue for cash credits share capital (nominal) and share premium (excess); together they equal the cash received.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10c-11", o: "d10c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following statements about share premium are true?",
      options: [
        "It is credited with the whole cash received on a share issue",
        "It arises when shares are issued for more than their nominal value",
        "It may be paid out as an ordinary dividend",
        "It is part of equity",
        "It is a liability owed to the shareholders"
      ],
      answer: [1, 3],
      wrong: { 0: "Only the excess over nominal value goes to share premium; nominal value goes to share capital.", 2: "Share premium is a capital reserve and cannot fund dividends.", 4: "Share premium belongs to the owners: it is equity, not an obligation." },
      why: "Share premium records the amount paid above nominal value. It is a capital reserve in equity.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10c-12", o: "d10c", type: "mc", marks: 2, diff: 2,
      stem: "Lukas Brandt, the bookkeeper of Polperro Co, credited all of the $210,000 received for 140,000 new ordinary shares of $1 each to share capital. Which journal corrects the error?",
      options: [
        "Dr Share premium $70,000, Cr Share capital $70,000",
        "Dr Bank $70,000, Cr Share premium $70,000",
        "Dr Share capital $70,000, Cr Share premium $70,000",
        "Dr Share capital $140,000, Cr Share premium $140,000"
      ],
      answer: 2,
      wrong: { 0: "Debit and credit are swapped: this would make share capital even larger.", 1: "The cash was recorded correctly; only the split within equity is wrong.", 3: "Share capital should keep the $140,000 nominal value; only the $70,000 excess moves." },
      why: "Share capital should be 140,000 x $1 = $140,000, but $210,000 was credited. The $70,000 excess is moved out of share capital into share premium.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10c-13", o: "d10c", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about an issue of shares at a premium true or false?",
      rows: [
        "Total equity rises by the cash received",
        "The nominal value of each share rises to the issue price",
        "Retained earnings rise by the premium",
        "Share capital ÷ nominal value still gives the number of shares in issue"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "The whole cash received is added to equity, split between share capital and share premium. Nominal value never changes, so share capital stays a count of shares x nominal value; nothing goes to retained earnings.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10c-14", o: "d10c", type: "num", marks: 2, diff: 2,
      stem: "At the start of the year Wadebridge Co's share capital is $360,000 in ordinary shares of $0.25. During the year it issues 240,000 more shares at $0.70 each for cash. How many shares are in issue at the end of the year? Give your answer to the nearest whole share.",
      answer: { value: 1680000, dp: 0, unit: "shares" },
      steps: [
        "Shares at the start = $360,000 ÷ $0.25 = 1,440,000.",
        "Add the new shares: 1,440,000 + 240,000 = 1,680,000.",
        "The $0.70 issue price affects share premium, not the number of shares."
      ],
      why: "Shares in issue = share capital ÷ nominal value, plus any shares issued since.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10c-15", o: "d10c", type: "mc", marks: 2, diff: 2,
      stem: "Crantock Co issues 100,000 ordinary shares of $0.50 each at $1.30 each for cash. By how much does its total equity increase?",
      options: ["$50,000", "$80,000", "$130,000", "Nil"],
      answer: 2,
      wrong: { 0: "This is the rise in share capital only; the premium is equity too.", 1: "This is the premium only; share capital rises as well.", 3: "This would be true of a bonus issue; here new cash comes in." },
      why: "Equity rises by the whole cash received: 100,000 x $1.30 = $130,000 ($50,000 share capital and $80,000 share premium).",
      rev: ["solve", "fact"]
    },
    // d10d: bonus issues and rights issues explained
    {
      id: "d10d-01", o: "d10d", type: "match", marks: 2, diff: 1,
      stem: "Which kind of share issue does each feature describe?",
      rows: ["It raises cash for the company", "New shares go to existing shareholders in proportion to their holdings", "Reserves are used to pay up the new shares", "The number of shares in issue increases"],
      cols: ["Bonus issue", "Rights issue", "Both"],
      answer: [1, 2, 0, 2],
      why: "Both issues give new shares to existing holders pro rata and increase the shares in issue. Only a rights issue brings in cash; a bonus issue is paid up from reserves.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10d-02", o: "d10d", type: "mc", marks: 2, diff: 1,
      stem: "What is the effect of a bonus issue on a company's total equity?",
      options: ["It rises by the nominal value of the new shares", "It does not change", "It falls by the nominal value of the new shares", "It rises by the market value of the new shares"],
      answer: 1,
      wrong: { 0: "Share capital rises by this amount, but reserves fall by the same amount.", 2: "Nothing leaves the company; amounts move within equity.", 3: "No cash is received, so market value is irrelevant to the entries." },
      why: "Dr Reserve, Cr Share capital moves an amount between two parts of equity. No cash is received, so total equity and net assets are unchanged.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10d-03", o: "d10d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages to a company of a rights issue compared with an issue of new shares to the public at full market price?",
      options: [
        "It raises more cash for each new share",
        "It is usually cheaper and simpler to arrange",
        "No shareholder has to pay anything",
        "It increases the company's retained earnings",
        "Existing shareholders can keep their share of control"
      ],
      answer: [1, 4],
      wrong: { 0: "Rights are usually priced at a discount, so they raise less per share than a full-price issue.", 2: "Shareholders who take up their rights pay the rights price.", 3: "A share issue credits share capital and share premium, never retained earnings." },
      why: "Offering shares to existing holders avoids the cost of a public offer, and holders who take up keep their percentage, so control does not pass to newcomers.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10d-04", o: "d10d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A bonus issue increases the company's cash. 2: After a bonus issue the market price per share usually falls. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: bonus shares are free, so no cash is received.", 2: "Statement 1 is false, so both cannot be correct.", 3: "Statement 2 is true: the same company is divided into more shares." },
      why: "A bonus issue is paid up from reserves and raises nothing. The company's value is spread over more shares, so the price per share usually falls.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10d-05", o: "d10d", type: "mc", marks: 2, diff: 2,
      stem: "Priya Nair owns 2,000 shares in Glenmore Co, which trade at $2.00. Glenmore makes a 1 for 4 rights issue at $1.50. Which of the following is NOT open to her?",
      options: [
        "Buying 500 new shares for $1.50 each",
        "Selling her right to buy the new shares",
        "Receiving 500 new shares without paying for them",
        "Letting the rights lapse"
      ],
      answer: 2,
      wrong: { 0: "This is taking up her rights: 2,000 ÷ 4 = 500 shares at $1.50.", 1: "Rights can be sold to another investor, who then buys the shares.", 3: "She may simply do nothing and let the rights lapse." },
      why: "Free shares come only from a bonus issue. In a rights issue she must pay the rights price to receive the new shares; otherwise she sells or ignores her rights.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10d-06", o: "d10d", type: "mc", marks: 2, diff: 1,
      stem: "A bonus issue is also known as ________ issue. Which words correctly complete this sentence?",
      options: ["a rights", "a capitalisation", "a preference", "an open market"],
      answer: 1,
      wrong: { 0: "A rights issue sells shares for cash; a bonus issue gives them free.", 2: "Preference shares are a class of share, not a kind of issue.", 3: "An issue on the open market sells shares to new investors for cash." },
      why: "A bonus issue turns reserves into share capital, so it is also called a capitalisation (or scrip) issue.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10d-07", o: "d10d", type: "mc", marks: 2, diff: 2,
      stem: "Why might the directors of a company make a bonus issue?",
      options: [
        "To raise cash to repay a bank loan",
        "To reduce the company's liabilities",
        "To increase the company's total equity and so its net assets",
        "To lower the market price per share so the shares trade more easily"
      ],
      answer: 3,
      wrong: { 0: "A bonus issue raises no cash.", 1: "No liability is affected; only equity accounts change.", 2: "Total equity is unchanged: reserves fall as share capital rises." },
      why: "More shares for the same company bring the price per share down, which can make the shares more marketable. A bonus issue raises nothing and leaves equity unchanged.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10d-08", o: "d10d", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about bonus and rights issues true or false?",
      rows: [
        "A rights issue is usually priced below the current market price",
        "A rights issue reduces total equity",
        "A bonus issue made from retained earnings reduces the amount available for dividends",
        "Shareholders pay nominal value for bonus shares"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Rights are priced at a discount so they are taken up, and the cash raised increases equity. Bonus shares are free; using retained earnings for them turns distributable profit into share capital.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10d-09", o: "d10d", type: "mc", marks: 2, diff: 2,
      stem: "Which account is often debited first when a company makes a bonus issue, and why?",
      options: [
        "Share premium, because it cannot be used for dividends anyway",
        "Retained earnings, because bonus shares must always come from profits",
        "Bank, because the new shares must be paid for",
        "Loan notes, because they are long-term finance"
      ],
      answer: 0,
      wrong: { 1: "Retained earnings may be used, but not 'always': using them reduces distributable profit, so share premium is usually used first.", 2: "No cash moves in a bonus issue.", 3: "Loan notes are a liability; a bonus issue moves amounts within equity only." },
      why: "Share premium cannot be distributed, so using it for bonus shares keeps retained earnings available for dividends.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10d-10", o: "d10d", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO of the following are drawbacks of raising finance by a rights issue?",
      options: [
        "It raises less cash per share than an issue at full market price",
        "It reduces the company's cash",
        "It requires a transfer out of retained earnings",
        "New investors gain control of the company",
        "Shareholders who do not take up their rights see their share of the company fall"
      ],
      answer: [0, 4],
      wrong: { 1: "A rights issue brings cash in.", 2: "Cash pays up the new shares; no reserve is used.", 3: "Shares go to existing holders, so control normally stays with them." },
      why: "The discount needed for success means less cash per share, and holders who cannot or will not pay are diluted.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10d-11", o: "d10d", type: "mc", marks: 2, diff: 1,
      stem: "A rights issue is fully taken up. Which describes its effect on the company's statement of financial position?",
      options: [
        "Cash unchanged; share capital rises and reserves fall",
        "Equity rises and liabilities fall",
        "Cash rises and liabilities rise",
        "Cash and equity both rise"
      ],
      answer: 3,
      wrong: { 0: "This describes a bonus issue, which raises no cash.", 1: "No liability is repaid by the issue itself.", 2: "Shares are equity, not a liability." },
      why: "Shareholders pay for the new shares: Dr Bank, Cr Share capital and Share premium. Assets and equity rise by the cash received.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10d-12", o: "d10d", type: "match", marks: 2, diff: 2,
      stem: "What is the effect of each of these on a company's total equity?",
      rows: ["A bonus issue from share premium", "A rights issue fully taken up", "A bonus issue from retained earnings", "An issue of shares at full market price for cash"],
      cols: ["Increase", "No change", "Decrease"],
      answer: [1, 0, 1, 0],
      why: "Bonus issues only move amounts from a reserve to share capital. Issues for cash, whether by rights or at full market price, increase equity by the cash received.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10d-13", o: "d10d", type: "mc", marks: 2, diff: 2,
      stem: "The directors of Hartwell Co want to raise $2 million of new equity while keeping each present shareholder's percentage of the company the same, if they wish. Which should they choose?",
      options: [
        "A bonus issue",
        "A rights issue",
        "An issue of new shares to one outside investor",
        "A capitalisation of retained earnings"
      ],
      answer: 1,
      wrong: { 0: "A bonus issue raises no cash.", 2: "An outside investor would take a share of the company, diluting present holders.", 3: "A capitalisation is a bonus issue: no cash is raised." },
      why: "A rights issue raises cash from existing shareholders in proportion to their holdings, so each can keep the same percentage by taking up.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10d-14", o: "d10d", type: "mc", marks: 2, diff: 1,
      stem: "In a rights issue, a shareholder who does not want to buy the new shares can ________. Which words correctly complete this sentence?",
      options: [
        "sell the rights to another investor",
        "ask the company to pay the discount in cash",
        "take bonus shares instead",
        "exchange the shares for loan notes"
      ],
      answer: 0,
      wrong: { 1: "The company pays nothing to shareholders in a rights issue.", 2: "A rights issue does not offer free shares as an alternative.", 3: "No such exchange is part of a rights issue." },
      why: "Rights have a value because the new shares are offered below market price, so a holder can sell them rather than let them lapse.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10d-15", o: "d10d", type: "mc", marks: 2, diff: 2,
      stem: "Before a 1 for 1 bonus issue, Callum Reid owns 1% of the ordinary shares of Strathy Co. What percentage does he own after it?",
      options: ["0.5%", "2%", "1%", "It depends on the share price"],
      answer: 2,
      wrong: { 0: "Every holder's shares double, so no one is diluted.", 1: "His shares double, but so does every other holder's.", 3: "The issue is in proportion to holdings, whatever the price." },
      why: "Bonus shares go to every shareholder in proportion to their holding, so each one's percentage of the company is unchanged.",
      rev: ["solve", "fact"]
    },
    // d10e: bonus and rights issue calculations
    {
      id: "d10e-01", o: "d10e", type: "num", marks: 2, diff: 1,
      stem: "Morvah Co has share capital of $300,000 in ordinary shares of $0.50 each. It makes a 1 for 4 bonus issue. What is its share capital after the issue? Give your answer to the nearest $.",
      answer: { value: 375000, dp: 0, unit: "$" },
      steps: [
        "Shares in issue = $300,000 ÷ $0.50 = 600,000.",
        "New shares = 600,000 ÷ 4 = 150,000; nominal value 150,000 x $0.50 = $75,000.",
        "Share capital after the issue = $300,000 + $75,000 = $375,000."
      ],
      why: "A bonus issue credits share capital with the nominal value of the new shares, taken from reserves.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10e-02", o: "d10e", type: "mc", marks: 2, diff: 2,
      stem: "Halsetown Co has 1,000,000 ordinary shares of $0.25 in issue. It makes a 1 for 5 rights issue at $1.20 a share, fully taken up. By how much does its share premium increase?",
      options: ["$190,000", "$240,000", "$50,000", "$40,000"],
      answer: 0,
      wrong: { 1: "This is the whole cash received; $50,000 of it is nominal value, credited to share capital.", 2: "This is the nominal value of the new shares, credited to share capital.", 3: "This treats the nominal value as $1 instead of $0.25." },
      why: "New shares = 1,000,000 ÷ 5 = 200,000. Premium = 200,000 x ($1.20 - $0.25) = $190,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10e-03", o: "d10e", type: "num", marks: 2, diff: 2,
      stem: "Lelant Co has share capital of $200,000 in ordinary shares of $0.50 and share premium of $90,000. It makes a 2 for 5 bonus issue, using share premium. What is its share premium after the issue? Give your answer to the nearest $.",
      answer: { value: 10000, dp: 0, unit: "$" },
      steps: [
        "Shares in issue = $200,000 ÷ $0.50 = 400,000.",
        "New shares = 400,000 x 2/5 = 160,000; nominal value 160,000 x $0.50 = $80,000.",
        "Dr Share premium $80,000, Cr Share capital $80,000.",
        "Share premium after = $90,000 - $80,000 = $10,000."
      ],
      why: "A bonus issue debits the reserve used with the nominal value of the new shares.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10e-04", o: "d10e", type: "mc", marks: 2, diff: 1,
      stem: "Zennor Co has 1,200,000 ordinary shares of $1 in issue and share premium of $500,000. It makes a 1 for 3 bonus issue from share premium. Which journal records it?",
      options: [
        "Dr Share capital $400,000, Cr Share premium $400,000",
        "Dr Bank $400,000, Cr Share capital $400,000",
        "Dr Retained earnings $400,000, Cr Share premium $400,000",
        "Dr Share premium $400,000, Cr Share capital $400,000"
      ],
      answer: 3,
      wrong: { 0: "Debit and credit are swapped: share capital rises and the reserve falls.", 1: "No cash is received in a bonus issue.", 2: "This moves profits into share premium; no shares are issued." },
      why: "New shares = 1,200,000 ÷ 3 = 400,000, nominal value $400,000. The reserve used is debited and share capital credited.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10e-05", o: "d10e", type: "num", marks: 2, diff: 2,
      stem: "Porthleven Co has share capital of $375,000 in ordinary shares of $0.50. It makes a 1 for 3 rights issue at $0.90 a share, fully taken up. How much cash does it raise? Give your answer to the nearest $.",
      answer: { value: 225000, dp: 0, unit: "$" },
      steps: [
        "Shares in issue = $375,000 ÷ $0.50 = 750,000.",
        "New shares = 750,000 ÷ 3 = 250,000.",
        "Cash raised = 250,000 x $0.90 = $225,000."
      ],
      why: "Cash raised is the number of new shares x the rights price; share capital takes $125,000 of it and share premium $100,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10e-06", o: "d10e", type: "num", marks: 2, diff: 3,
      stem: "During the year Mullion Co makes the two issues below, in this order. What is its share premium at the end of the year? Give your answer to the nearest $.",
      table: { caption: "Mullion Co: equity and share issues", head: ["Item", "Detail"], rows: [["Share capital at the start", "$400,000 in shares of $0.50"], ["Share premium at the start", "$150,000"], ["1 March", "1 for 4 bonus issue from share premium"], ["1 October", "1 for 5 rights issue at $1.10, fully taken up"]] },
      answer: { value: 170000, dp: 0, unit: "$" },
      steps: [
        "Shares at the start = $400,000 ÷ $0.50 = 800,000.",
        "Bonus: 800,000 ÷ 4 = 200,000 shares x $0.50 = $100,000 out of share premium; share premium $50,000; shares 1,000,000.",
        "Rights: 1,000,000 ÷ 5 = 200,000 shares; premium 200,000 x ($1.10 - $0.50) = $120,000.",
        "Share premium at the end = $50,000 + $120,000 = $170,000."
      ],
      why: "Issues are worked in date order: the rights issue is based on the shares in issue after the bonus issue.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10e-07", o: "d10e", type: "mc", marks: 2, diff: 3,
      stem: "Cadgwith Co has 600,000 ordinary shares of $1 in issue. On 1 February it makes a 1 for 2 rights issue at $1.60, fully taken up. On 1 August it makes a 1 for 3 bonus issue from share premium. What is its share capital after both issues?",
      options: ["$900,000", "$1,100,000", "$1,200,000", "$1,380,000"],
      answer: 2,
      wrong: { 0: "This leaves out the bonus issue.", 1: "This bases the bonus issue on the 600,000 shares before the rights issue.", 3: "This credits all the rights cash to share capital instead of nominal value only." },
      why: "Rights: 300,000 shares, share capital $900,000. Bonus: 900,000 ÷ 3 = 300,000 shares, share capital $1,200,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10e-08", o: "d10e", type: "match", marks: 2, diff: 2,
      stem: "Gorran Co has 2,000,000 ordinary shares of $0.10 in issue. It makes a 1 for 4 rights issue at $0.30 a share, fully taken up. What is the amount of each entry?",
      rows: ["Debit to bank", "Credit to share capital", "Credit to share premium"],
      cols: ["$50,000", "$100,000", "$150,000"],
      answer: [2, 0, 1],
      why: "New shares = 2,000,000 ÷ 4 = 500,000. Cash 500,000 x $0.30 = $150,000; share capital 500,000 x $0.10 = $50,000; share premium 500,000 x $0.20 = $100,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10e-09", o: "d10e", type: "num", marks: 2, diff: 3,
      stem: "Kynance Co has 3,000,000 ordinary shares of $0.25 in issue and total equity of $1,800,000. It makes a 1 for 5 bonus issue and then a 1 for 2 rights issue at $0.80, fully taken up. What is its total equity after both issues? Give your answer to the nearest $.",
      answer: { value: 3240000, dp: 0, unit: "$" },
      steps: [
        "Bonus: 3,000,000 ÷ 5 = 600,000 new shares; total equity unchanged; shares 3,600,000.",
        "Rights: 3,600,000 ÷ 2 = 1,800,000 new shares x $0.80 = $1,440,000 cash.",
        "Total equity = $1,800,000 + $1,440,000 = $3,240,000."
      ],
      why: "A bonus issue leaves total equity unchanged; a rights issue increases it by the cash received, worked on the shares in issue after the bonus.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10e-10", o: "d10e", type: "mc", marks: 2, diff: 2,
      stem: "Treen Co has share capital of $250,000 in ordinary shares of $0.25. It makes a 2 for 5 bonus issue. How many shares are in issue afterwards?",
      options: ["350,000", "1,400,000", "1,250,000", "3,500,000"],
      answer: 1,
      wrong: { 0: "This is share capital in $ after the issue ($250,000 + $100,000), not the number of shares.", 2: "This applies 1 for 4 instead of 2 for 5.", 3: "This reads 2 for 5 as five new shares for every two held." },
      why: "Shares = $250,000 ÷ $0.25 = 1,000,000. New shares = 1,000,000 x 2/5 = 400,000. Total = 1,400,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10e-11", o: "d10e", type: "num", marks: 2, diff: 3,
      stem: "Pendeen Co has 500,000 ordinary shares of $0.20 in issue, share premium of $30,000 and retained earnings of $260,000. It makes a 1 for 2 bonus issue, using share premium as far as possible and retained earnings for the rest. What are its retained earnings after the issue? Give your answer to the nearest $.",
      answer: { value: 240000, dp: 0, unit: "$" },
      steps: [
        "New shares = 500,000 ÷ 2 = 250,000; nominal value 250,000 x $0.20 = $50,000.",
        "Share premium covers $30,000 of it, leaving $20,000 from retained earnings.",
        "Retained earnings after = $260,000 - $20,000 = $240,000."
      ],
      why: "When the share premium is too small, it is used in full and the balance of the bonus is taken from retained earnings.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10e-12", o: "d10e", type: "mc", marks: 2, diff: 2,
      stem: "Trebarwith Co has 900,000 ordinary shares of $0.50 in issue and share premium of $40,000. It makes a 1 for 6 rights issue at $1.40 a share, fully taken up. What is its share premium after the issue?",
      options: ["$175,000", "$250,000", "$135,000", "$100,000"],
      answer: 0,
      wrong: { 1: "This adds the whole $210,000 cash to share premium; $75,000 of it is nominal value.", 2: "This is the premium on the issue alone; the opening $40,000 must be added.", 3: "This treats the nominal value as $1 instead of $0.50." },
      why: "New shares = 900,000 ÷ 6 = 150,000. Premium = 150,000 x ($1.40 - $0.50) = $135,000. Share premium = $40,000 + $135,000 = $175,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10e-13", o: "d10e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are true immediately after a company makes a 1 for 4 bonus issue?",
      options: [
        "Cash has risen by the nominal value of the new shares",
        "Total equity is unchanged",
        "Retained earnings have risen",
        "Share capital has risen by a quarter",
        "Each shareholder's percentage of the company has risen"
      ],
      answer: [1, 3],
      wrong: { 0: "Bonus shares are free: no cash is received.", 2: "Reserves fall (or stay the same if another reserve is used); they never rise.", 4: "Every holder gets new shares pro rata, so percentages are unchanged." },
      why: "One new share for every four held raises the shares in issue, and so share capital, by a quarter, paid for by an equal fall in reserves.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10e-14", o: "d10e", type: "num", marks: 2, diff: 2,
      stem: "Below is the share premium account of Constantine Co for the year. What is the balance carried down at the year end? Give your answer to the nearest $.",
      table: { caption: "Share premium account", head: ["Entry", "Debit $", "Credit $"], rows: [["Balance brought down", "", "70,000"], ["Bank: rights issue", "", "48,000"], ["Share capital: bonus issue", "60,000", ""]] },
      answer: { value: 58000, dp: 0, unit: "$" },
      steps: [
        "Credits: $70,000 + $48,000 = $118,000.",
        "Debits: $60,000.",
        "Balance = $118,000 - $60,000 = $58,000 (a credit balance, as reserves normally are)."
      ],
      why: "The rights issue premium is credited to share premium; the bonus issue debits it. The excess of credits is the balance carried down.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10e-15", o: "d10e", type: "mc", marks: 2, diff: 3,
      stem: "Westcliff Co has 800,000 ordinary shares of $1 and makes a 1 for 4 bonus issue from share premium. Ola Bakare, its accountant, records it as Dr Bank $200,000, Cr Share capital $200,000. What is the effect of the error on the statement of financial position?",
      options: [
        "Cash and share premium are both overstated by $200,000",
        "Share capital is overstated by $200,000",
        "Cash is overstated by $200,000 but equity is stated correctly",
        "There is no effect, as the entry balances"
      ],
      answer: 0,
      wrong: { 1: "Share capital correctly rises by 200,000 x $1 = $200,000.", 2: "Share premium should have fallen by $200,000, so equity is overstated too.", 3: "A balanced entry can still be wrong: the debit went to the wrong account." },
      why: "The correct entry is Dr Share premium $200,000, Cr Share capital $200,000. Debiting bank instead leaves cash $200,000 too high and share premium not reduced.",
      rev: ["solve", "fact"]
    },
    // d10f: dividends
    {
      id: "d10f-01", o: "d10f", type: "num", marks: 2, diff: 1,
      stem: "Bodmin Co has 2,000,000 ordinary shares of $0.25 in issue. It pays a dividend of 6c a share. What is the total dividend? Give your answer to the nearest $.",
      answer: { value: 120000, dp: 0, unit: "$" },
      steps: [
        "Dividend = shares in issue x dividend per share.",
        "2,000,000 x $0.06 = $120,000."
      ],
      why: "An ordinary dividend stated in cents per share is applied to the number of shares in issue, not to share capital in $.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10f-02", o: "d10f", type: "mc", marks: 2, diff: 2,
      stem: "Lostwithiel Co has 400,000 6% irredeemable preference shares of $0.50 each in issue. They trade at $1.25 a share. What is the annual preference dividend?",
      options: ["$24,000", "$12,000", "$30,000", "$6,000"],
      answer: 1,
      wrong: { 0: "This applies 6% to the number of shares as if each were $1, not $0.50.", 2: "This applies 6% to market value; the rate is applied to nominal value.", 3: "This is half a year's dividend; the question asks for the year." },
      why: "Nominal value = 400,000 x $0.50 = $200,000. Dividend = 6% x $200,000 = $12,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10f-03", o: "d10f", type: "mc", marks: 2, diff: 1,
      stem: "Fowey Co pays an interim ordinary dividend of $45,000 from its bank account. Which journal records the payment?",
      options: [
        "Dr Finance costs $45,000, Cr Bank $45,000",
        "Dr Bank $45,000, Cr Retained earnings $45,000",
        "Dr Retained earnings $45,000, Cr Bank $45,000",
        "Dr Share premium $45,000, Cr Bank $45,000"
      ],
      answer: 2,
      wrong: { 0: "Ordinary dividends are distributions to owners, not finance costs.", 1: "Debit and credit are swapped: cash goes out and retained earnings fall.", 3: "Share premium cannot be used to pay dividends." },
      why: "An ordinary dividend is paid out of accumulated profits: retained earnings fall (debit) and cash falls (credit).",
      rev: ["solve", "fact"]
    },
    {
      id: "d10f-04", o: "d10f", type: "num", marks: 2, diff: 2,
      stem: "What amount of ordinary dividends is deducted in Perranporth Co's statement of changes in equity for the year to 31 December 20X7? Give your answer to the nearest $.",
      table: { caption: "Perranporth Co: ordinary dividends", head: ["Dividend", "Date", "$"], rows: [["Final for 20X6", "Paid 15 April 20X7", "30,000"], ["Interim for 20X7", "Paid 20 September 20X7", "18,000"], ["Final for 20X7", "Declared 25 February 20X8", "35,000"]] },
      answer: { value: 48000, dp: 0, unit: "$" },
      steps: [
        "Count dividends paid or declared in the year: the 20X6 final ($30,000) and the 20X7 interim ($18,000).",
        "Total = $30,000 + $18,000 = $48,000.",
        "The 20X7 final was declared after the year end: no liability at 31 December 20X7, so it is a note only."
      ],
      why: "Under IAS 10 a dividend declared after the reporting date is not a liability at that date; it reduces equity in the year it is declared.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10f-05", o: "d10f", type: "mc", marks: 2, diff: 2,
      stem: "After its year end, but before its financial statements are approved, a company declares a final ordinary dividend for the year. How is it treated in those financial statements?",
      options: [
        "Accrued as a current liability",
        "Deducted from retained earnings for the year",
        "Charged as a finance cost",
        "Disclosed in a note only"
      ],
      answer: 3,
      wrong: { 0: "There was no obligation at the year end, so no liability is recognised.", 1: "Equity is reduced only when the dividend is declared, which is in the next year.", 2: "Ordinary dividends are never finance costs." },
      why: "IAS 10: dividends declared after the reporting period are not liabilities at the reporting date. They are disclosed in the notes.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10f-06", o: "d10f", type: "num", marks: 2, diff: 3,
      stem: "Probus Co's year runs from 1 January to 31 December 20X3. What total ordinary dividends does it deduct from retained earnings for 20X3? Give your answer to the nearest $.",
      table: { caption: "Probus Co: shares and dividends in 20X3", head: ["Date", "Event"], rows: [["1 January", "800,000 ordinary shares of $0.50 in issue"], ["1 March", "Final dividend for 20X2 paid: 4c a share"], ["1 June", "200,000 new shares issued for cash"], ["1 September", "Interim dividend for 20X3 paid: 5c a share"]] },
      answer: { value: 82000, dp: 0, unit: "$" },
      steps: [
        "Final for 20X2 on the shares in issue on 1 March: 800,000 x $0.04 = $32,000.",
        "Interim on the shares in issue on 1 September: 1,000,000 x $0.05 = $50,000.",
        "Total = $32,000 + $50,000 = $82,000."
      ],
      why: "Each dividend is paid on the shares in issue at its date, so the new shares receive the interim but not the earlier final.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10f-07", o: "d10f", type: "match", marks: 2, diff: 2,
      stem: "Is each of these dividends deducted in Mevagissey Co's statement of changes in equity for the year to 31 December 20X4?",
      rows: ["Final dividend for 20X3, paid in May 20X4", "Interim dividend for 20X4, paid in October 20X4", "Final dividend for 20X4, declared in March 20X5", "Dividend on redeemable preference shares, paid in December 20X4"],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 1],
      why: "Dividends paid during 20X4 reduce equity in 20X4. A dividend declared after the year end is a note only, and redeemable preference dividends are finance costs in profit or loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10f-08", o: "d10f", type: "mc", marks: 2, diff: 2,
      stem: "Dividends on irredeemable preference shares are ________, while dividends on redeemable preference shares are ________. Which words correctly complete this sentence?",
      options: [
        "deducted in the statement of changes in equity; charged as finance costs",
        "charged as finance costs; deducted in the statement of changes in equity",
        "charged as finance costs; charged as finance costs",
        "deducted in the statement of changes in equity; deducted in the statement of changes in equity"
      ],
      answer: 0,
      wrong: { 1: "This swaps the two: irredeemable shares are equity, redeemable shares a liability.", 2: "Irredeemable preference shares are equity, so their dividends are distributions.", 3: "Redeemable preference shares are a liability, so their dividends are finance costs." },
      why: "The treatment of a dividend follows the classification of the share: equity distributions go through equity; returns on liabilities are finance costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10f-09", o: "d10f", type: "num", marks: 2, diff: 2,
      stem: "Saltash Co has 300,000 7% irredeemable preference shares of $0.50 each. What is the annual preference dividend? Give your answer to the nearest $.",
      answer: { value: 10500, dp: 0, unit: "$" },
      steps: [
        "Nominal value = 300,000 x $0.50 = $150,000.",
        "Dividend = 7% x $150,000 = $10,500."
      ],
      why: "A preference dividend is a fixed rate on the nominal value of the shares, whatever their market price.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10f-10", o: "d10f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about ordinary dividends are true?",
      options: [
        "They reduce profit for the year",
        "They are a distribution of profit to owners, not an expense",
        "They are calculated on the market value of the shares",
        "A company has no obligation to declare one, even in a profitable year",
        "They are shown as finance costs"
      ],
      answer: [1, 3],
      wrong: { 0: "Dividends are deducted from retained earnings after profit is measured.", 2: "They are an amount per share decided by the directors, not a rate on market value.", 4: "Only dividends on redeemable preference shares are finance costs." },
      why: "Ordinary dividends are distributions to owners at the directors' discretion, shown in the statement of changes in equity.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10f-11", o: "d10f", type: "num", marks: 2, diff: 2,
      stem: "What are Liskeard Co's retained earnings at the end of the year? Give your answer to the nearest $.",
      table: { caption: "Liskeard Co: year's information", head: ["Item", "$"], rows: [["Retained earnings at the start", "210,000"], ["Profit for the year", "64,000"], ["Ordinary dividends paid in the year", "28,000"], ["Irredeemable preference dividends paid in the year", "6,000"], ["Final ordinary dividend declared after the year end", "20,000"]] },
      answer: { value: 240000, dp: 0, unit: "$" },
      steps: [
        "Start: $210,000; add profit: $210,000 + $64,000 = $274,000.",
        "Deduct dividends paid on equity shares: $274,000 - $28,000 - $6,000 = $240,000.",
        "The final dividend declared after the year end is not deducted."
      ],
      why: "Ordinary and irredeemable preference dividends paid in the year reduce retained earnings; a dividend declared after the year end is a note only.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10f-12", o: "d10f", type: "mc", marks: 2, diff: 3,
      stem: "Bude Co has share capital of $500,000 in ordinary shares of $0.25; no shares were issued in the year. It paid last year's final dividend of 2.5c a share and this year's interim of 3c a share. After the year end it declared a final of 3c a share. What dividends are deducted in this year's statement of changes in equity?",
      options: ["$110,000", "$170,000", "$27,500", "$60,000"],
      answer: 0,
      wrong: { 1: "This adds the final declared after the year end, which is a note only.", 2: "This applies the rates to share capital in $ instead of the 2,000,000 shares.", 3: "This counts the interim only; last year's final was paid this year too." },
      why: "Shares = $500,000 ÷ $0.25 = 2,000,000. Final paid 2,000,000 x $0.025 = $50,000; interim 2,000,000 x $0.03 = $60,000; total $110,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10f-13", o: "d10f", type: "match", marks: 2, diff: 2,
      stem: "On 20 December, before its year end, the directors of Polzeath Co declare an ordinary dividend that will be paid on 15 January. Which entry, if any, is made in each account on 20 December?",
      rows: ["Retained earnings", "Dividends payable", "Bank", "Share capital"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2, 2],
      why: "Once declared, the dividend is an obligation: Dr Retained earnings, Cr Dividends payable. Bank is credited only when it is paid in January; share capital is untouched.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10f-14", o: "d10f", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following statements about ordinary dividends paid in the year is NOT correct?",
      options: [
        "They are shown as an expense in the statement of profit or loss",
        "They are deducted from retained earnings",
        "They appear in the statement of changes in equity as a transaction with owners",
        "They reduce the company's cash when paid"
      ],
      answer: 0,
      wrong: { 1: "This is correct: dividends come out of retained earnings.", 2: "This is correct: they are a transaction with owners.", 3: "This is correct: Cr Bank when the dividend is paid." },
      why: "Ordinary dividends are distributions of profit to owners, not expenses, so they never appear in the statement of profit or loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10f-15", o: "d10f", type: "num", marks: 2, diff: 2,
      stem: "Padstow Co paid a total ordinary dividend of $72,000. Its share capital is $360,000 in ordinary shares of $0.50, and no shares were issued in the year. What was the dividend per share, in cents? Give your answer to the nearest cent.",
      answer: { value: 10, dp: 0, unit: "cents" },
      steps: [
        "Shares in issue = $360,000 ÷ $0.50 = 720,000.",
        "Dividend per share = $72,000 ÷ 720,000 = $0.10 = 10 cents."
      ],
      why: "Dividend per share is the total dividend divided by the number of shares in issue, not by share capital in $.",
      rev: ["solve", "fact"]
    },
    // d10g: interest on borrowings
    {
      id: "d10g-01", o: "d10g", type: "num", marks: 2, diff: 1,
      stem: "Lanivet Co issued $500,000 of 8% loan notes on 1 April 20X4. Its year end is 31 December 20X4. What is the finance cost for the year? Give your answer to the nearest $.",
      answer: { value: 30000, dp: 0, unit: "$" },
      steps: [
        "Annual interest = $500,000 x 8% = $40,000.",
        "Months outstanding: April to December = 9.",
        "Finance cost = $40,000 x 9/12 = $30,000."
      ],
      why: "Interest is charged for the months the loan notes were outstanding in the year, whether or not it has been paid.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10g-02", o: "d10g", type: "mc", marks: 2, diff: 2,
      stem: "Rillaton Co has had $300,000 of 6% loan notes outstanding for several years. Interest is paid half-yearly in arrears on 31 March and 30 September. What interest accrual is shown at its year end of 31 December?",
      options: ["$9,000", "$1,500", "$4,500", "$13,500"],
      answer: 2,
      wrong: { 0: "This is a full half-year; the 30 September payment covered interest up to that date.", 1: "This is one month; October, November and December are all unpaid.", 3: "This counts from 31 March, ignoring the payment on 30 September." },
      why: "Interest is unpaid for October to December: $300,000 x 6% x 3/12 = $4,500, a current liability.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10g-03", o: "d10g", type: "mc", marks: 2, diff: 1,
      stem: "At its year end Tintagel Co owes $4,000 of loan note interest that it has not yet paid or recorded. Which journal records it?",
      options: [
        "Dr Accruals $4,000, Cr Finance costs $4,000",
        "Dr Loan notes $4,000, Cr Finance costs $4,000",
        "Dr Finance costs $4,000, Cr Loan notes $4,000",
        "Dr Finance costs $4,000, Cr Accruals $4,000"
      ],
      answer: 3,
      wrong: { 0: "Debit and credit are swapped: the expense rises (debit) and so does the liability (credit).", 1: "The loan notes balance is the capital borrowed; interest owing is recorded separately.", 2: "Interest owing is a current liability (accrual); it does not increase the capital borrowed." },
      why: "Under the accruals basis the unpaid interest is an expense of the year (Dr Finance costs) and a current liability (Cr Accruals).",
      rev: ["solve", "fact"]
    },
    {
      id: "d10g-04", o: "d10g", type: "num", marks: 2, diff: 2,
      stem: "All of Marazion Co's finance below was in issue for the whole year, and every amount due was paid. What are its finance costs in the statement of profit or loss? Give your answer to the nearest $.",
      table: { caption: "Marazion Co: finance in issue", head: ["Finance", "Nominal $"], rows: [["10% loan notes", "200,000"], ["5% redeemable preference shares", "100,000"], ["6% irredeemable preference shares", "80,000"], ["Ordinary shares of $1", "400,000"]] },
      answer: { value: 25000, dp: 0, unit: "$" },
      steps: [
        "Loan note interest: $200,000 x 10% = $20,000.",
        "Redeemable preference dividends are finance costs: $100,000 x 5% = $5,000.",
        "Irredeemable preference dividends ($4,800) and any ordinary dividends go through equity.",
        "Finance costs = $20,000 + $5,000 = $25,000."
      ],
      why: "Finance costs are the returns on liabilities: loan interest and dividends on redeemable preference shares. Returns on equity shares are distributions.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10g-05", o: "d10g", type: "match", marks: 2, diff: 2,
      stem: "Where does each of these items appear in Lamorna Co's statement of financial position?",
      rows: ["$400,000 7% loan notes repayable in five years", "Loan note interest owing at the year end", "Bank overdraft", "Preference shares redeemable in six years"],
      cols: ["Non-current liabilities", "Current liabilities"],
      answer: [0, 1, 1, 0],
      why: "Amounts due more than 12 months after the year end are non-current; interest owing and an overdraft repayable on demand are current.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10g-06", o: "d10g", type: "num", marks: 2, diff: 3,
      stem: "How much loan interest did Porthcurno Co pay in cash during the year? Give your answer to the nearest $.",
      table: { caption: "Porthcurno Co: loan interest", head: ["Item", "$"], rows: [["Interest owing at the start of the year", "2,500"], ["Finance cost for the year", "12,000"], ["Interest owing at the end of the year", "4,000"]] },
      answer: { value: 10500, dp: 0, unit: "$" },
      steps: [
        "Cash paid = opening accrual + charge for the year - closing accrual.",
        "$2,500 + $12,000 - $4,000 = $10,500."
      ],
      why: "The company paid off what it owed at the start and part of this year's charge; what is still owed at the end was not paid.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10g-07", o: "d10g", type: "mc", marks: 2, diff: 1,
      stem: "Interest on loan notes is charged on the ________ basis, so the expense is the interest for the months the loan was outstanding, whether paid or not. Which word correctly completes this sentence?",
      options: ["accruals", "cash", "going concern", "consistency"],
      answer: 0,
      wrong: { 1: "On a cash basis only the interest paid would be charged; IFRS financial statements use accruals.", 2: "Going concern is the assumption that the business will continue; it does not set when expenses are recognised.", 3: "Consistency concerns using the same policies each year." },
      why: "The accruals basis matches expenses to the period they relate to, so interest for the period is charged and any unpaid part accrued.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10g-08", o: "d10g", type: "mc", marks: 2, diff: 2,
      stem: "Gunwalloe Co issued $360,000 of 5% loan notes on 1 August 20X8. Its year end is 31 March 20X9. What is the finance cost for the year?",
      options: ["$18,000", "$7,500", "$10,500", "$12,000"],
      answer: 3,
      wrong: { 0: "This is a full year; the notes were outstanding for eight months.", 1: "This stops at 31 December; the year runs to 31 March.", 2: "This counts seven months; August to March is eight." },
      why: "$360,000 x 5% = $18,000 a year, $1,500 a month. August to March = 8 months: $12,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10g-09", o: "d10g", type: "num", marks: 2, diff: 3,
      stem: "Coverack Co had a $240,000 loan at 9% a year on 1 January 20X2. On 30 June 20X2 it repaid $90,000 of the loan. Its year end is 31 December 20X2. What is the finance cost for the year? Give your answer to the nearest $.",
      answer: { value: 17550, dp: 0, unit: "$" },
      steps: [
        "January to June on $240,000: $240,000 x 9% x 6/12 = $10,800.",
        "July to December on $150,000: $150,000 x 9% x 6/12 = $6,750.",
        "Finance cost = $10,800 + $6,750 = $17,550."
      ],
      why: "Interest is charged on the balance outstanding in each part of the year; the repayment itself reduces the liability and is not an expense.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10g-10", o: "d10g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about interest on loan notes are true?",
      options: [
        "It must be paid even in a year in which the company makes a loss",
        "It is deducted in the statement of changes in equity",
        "It is shown as a finance cost in the statement of profit or loss",
        "It is calculated on the market value of the loan notes",
        "It is paid only if the directors declare it"
      ],
      answer: [0, 2],
      wrong: { 1: "Interest is an expense in profit or loss, not a distribution to owners.", 3: "The fixed rate is applied to the nominal amount borrowed.", 4: "Interest is a contractual obligation; it is dividends that the directors decide on." },
      why: "Loan notes are a liability carrying contractual interest, charged as a finance cost whether or not there is a profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10g-11", o: "d10g", type: "mc", marks: 2, diff: 2,
      stem: "Rosa Delgado prepares the accounts of Hilltop Co, which has had $250,000 of 8% loan notes all year. Interest of $15,000 was paid in the year and debited to finance costs; nothing else has been recorded. Which adjustment is needed at the year end?",
      options: [
        "Dr Finance costs $5,000, Cr Accruals $5,000",
        "Dr Accruals $5,000, Cr Finance costs $5,000",
        "Dr Finance costs $20,000, Cr Accruals $20,000",
        "Dr Loan notes $5,000, Cr Finance costs $5,000"
      ],
      answer: 0,
      wrong: { 1: "Debit and credit are swapped: this would reduce the charge below the interest for the year.", 2: "$15,000 has already been charged; only the unpaid $5,000 is added.", 3: "The loan notes balance is not affected by interest owing." },
      why: "Interest for the year is $250,000 x 8% = $20,000. $15,000 is recorded, so $5,000 is accrued: Dr Finance costs, Cr Accruals.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10g-12", o: "d10g", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about borrowings true or false?",
      rows: [
        "Interest owing at the year end is shown as a current liability",
        "Interest paid is debited to retained earnings",
        "Dividends on irredeemable preference shares are included in finance costs",
        "Loan notes repayable within 12 months of the year end are current liabilities"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Interest is a finance cost in profit or loss; any unpaid part is a current liability. Irredeemable preference shares are equity, so their dividends are not finance costs. Borrowings due within a year are current.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10g-13", o: "d10g", type: "num", marks: 2, diff: 2,
      stem: "Mousehole Co has $500,000 of 6% redeemable preference shares. It paid a half-year dividend of $15,000 on 30 June; the dividend for the second half of the year was unpaid at its year end of 31 December. What finance cost is shown for these shares for the year? Give your answer to the nearest $.",
      answer: { value: 30000, dp: 0, unit: "$" },
      steps: [
        "Redeemable preference shares are a liability, so their dividends are finance costs.",
        "Charge for the year = $500,000 x 6% = $30,000.",
        "$15,000 was paid; the other $15,000 is accrued as a current liability."
      ],
      why: "Like interest, the return on redeemable preference shares is charged for the whole period on the accruals basis.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10g-14", o: "d10g", type: "mc", marks: 2, diff: 3,
      stem: "During the year Sennen Co paid $21,000 of loan interest, of which $5,000 was owing at the start of the year. At the year end $6,000 of interest is owing. What is the finance cost for the year?",
      options: ["$21,000", "$20,000", "$22,000", "$32,000"],
      answer: 2,
      wrong: { 0: "This is the cash paid, which includes last year's interest and leaves out this year's unpaid interest.", 1: "This adds the opening accrual and deducts the closing one: the adjustments are the wrong way round.", 3: "This adds both accruals to the cash paid." },
      why: "Charge = cash paid - opening accrual + closing accrual = $21,000 - $5,000 + $6,000 = $22,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10g-15", o: "d10g", type: "mc", marks: 2, diff: 1,
      stem: "Polruan Co repays $100,000 of its loan notes in cash on the due date. Which journal records the repayment?",
      options: [
        "Dr Finance costs $100,000, Cr Bank $100,000",
        "Dr Loan notes $100,000, Cr Bank $100,000",
        "Dr Retained earnings $100,000, Cr Bank $100,000",
        "Dr Bank $100,000, Cr Loan notes $100,000"
      ],
      answer: 1,
      wrong: { 0: "Repaying capital is not an expense; only interest is a finance cost.", 2: "Repaying a loan is not a distribution to owners.", 3: "Debit and credit are swapped: this records borrowing, not repaying." },
      why: "Repayment reduces the liability (debit) and cash (credit). Profit is not affected.",
      rev: ["solve", "fact"]
    },
    // d10h: the statement of changes in equity
    {
      id: "d10h-01", o: "d10h", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following appear in a company's statement of changes in equity?",
      options: [
        "Dividends paid on ordinary shares",
        "Interest on loan notes",
        "A dividend declared after the year end",
        "An issue of shares for cash",
        "Sales revenue"
      ],
      answer: [0, 3],
      wrong: { 1: "Interest is a finance cost, already within profit for the year.", 2: "A dividend declared after the year end is disclosed in a note, not recognised.", 4: "Revenue is reported in the statement of profit or loss; only the resulting profit reaches equity." },
      why: "The statement of changes in equity shows transactions with owners (share issues, dividends) and total comprehensive income.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10h-02", o: "d10h", type: "match", marks: 2, diff: 1,
      stem: "In which column of the statement of changes in equity is each item shown?",
      rows: ["Profit for the year", "Gain on revaluing land", "Ordinary dividends paid", "Shares issued at nominal value for cash"],
      cols: ["Share capital", "Revaluation surplus", "Retained earnings"],
      answer: [2, 1, 2, 0],
      why: "Profit adds to retained earnings and dividends come out of it; revaluation gains go to the revaluation surplus; shares issued at nominal value add to share capital only.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10h-03", o: "d10h", type: "num", marks: 2, diff: 2,
      stem: "What is Truro Glass Co's total equity at the end of the year? Give your answer to the nearest $.",
      table: { caption: "Truro Glass Co: equity in the year", head: ["Item", "$"], rows: [["Total equity at the start", "640,000"], ["Profit for the year", "92,000"], ["Gain on revaluing property", "35,000"], ["Shares issued for cash", "120,000"], ["Bonus issue from share premium", "50,000"], ["Dividends paid", "38,000"], ["Dividend declared after the year end", "41,000"]] },
      answer: { value: 849000, dp: 0, unit: "$" },
      steps: [
        "Add total comprehensive income: $640,000 + $92,000 + $35,000 = $767,000.",
        "Add the share issue for cash: $767,000 + $120,000 = $887,000.",
        "Deduct dividends paid: $887,000 - $38,000 = $849,000.",
        "The bonus issue changes no total; the dividend declared after the year end is a note only."
      ],
      why: "Total equity moves with total comprehensive income, share issues for cash and dividends; a bonus issue only moves amounts between columns.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10h-04", o: "d10h", type: "mc", marks: 2, diff: 2,
      stem: "How is a bonus issue made from share premium shown in the statement of changes in equity?",
      options: [
        "As an increase in share capital and an equal increase in total equity",
        "As a decrease in share premium and an equal increase in share capital",
        "It is not shown, as no cash changes hands",
        "As a decrease in retained earnings only"
      ],
      answer: 1,
      wrong: { 0: "Share capital rises, but share premium falls by the same amount, so total equity does not change.", 2: "Two equity balances change, so the statement shows the movement even with no cash.", 3: "Share premium is the reserve used here, and share capital rises too." },
      why: "The bonus issue debits share premium and credits share capital: two columns move by equal and opposite amounts, and the total column shows nil.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10h-05", o: "d10h", type: "mc", marks: 2, diff: 2,
      stem: "St Agnes Co reports a profit for the year of $90,000, a gain of $25,000 on revaluing its land, and pays dividends of $20,000. What is its total comprehensive income for the year?",
      options: ["$90,000", "$65,000", "$115,000", "$95,000"],
      answer: 2,
      wrong: { 0: "This leaves out other comprehensive income (the revaluation gain).", 1: "This deducts the revaluation gain instead of adding it.", 3: "This deducts dividends, which are transactions with owners, not part of comprehensive income." },
      why: "Total comprehensive income = profit for the year + other comprehensive income = $90,000 + $25,000 = $115,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10h-06", o: "d10h", type: "match", marks: 2, diff: 2,
      stem: "Is each of these shown in Redruth Co's statement of changes in equity?",
      rows: ["A transfer to the general reserve", "Interest paid on a bank loan", "Last year's final dividend, paid this year", "Dividends on redeemable preference shares"],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Transfers between reserves and dividends on equity shares change equity balances. Interest and redeemable preference dividends are finance costs, already inside profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10h-07", o: "d10h", type: "num", marks: 2, diff: 3,
      stem: "What is the closing balance in the retained earnings column of Camborne Co's statement of changes in equity? Give your answer to the nearest $.",
      table: { caption: "Camborne Co: retained earnings in the year", head: ["Item", "$"], rows: [["Balance at the start", "300,000"], ["Profit for the year", "72,000"], ["Dividends paid", "30,000"], ["Transfer from revaluation surplus (excess depreciation)", "5,000"], ["Bonus issue made from retained earnings", "40,000"]] },
      answer: { value: 307000, dp: 0, unit: "$" },
      steps: [
        "Start: $300,000; add profit: $372,000.",
        "Deduct dividends: $372,000 - $30,000 = $342,000.",
        "Add the transfer from the revaluation surplus: $347,000.",
        "Deduct the bonus issue: $347,000 - $40,000 = $307,000."
      ],
      why: "Retained earnings rise with profit and transfers in, and fall with dividends and any bonus issue paid up from them.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10h-08", o: "d10h", type: "mc", marks: 2, diff: 1,
      stem: "For each part of equity, the statement of changes in equity shows the ________ balance, the changes during the year and the ________ balance. Which words correctly complete this sentence?",
      options: ["nominal; market", "authorised; issued", "cash; accrued", "opening; closing"],
      answer: 3,
      wrong: { 0: "Nominal and market describe share values, not balances in the statement.", 1: "These describe share capital, not the reconciliation the statement makes.", 2: "The statement is not a cash or accruals reconciliation." },
      why: "The statement reconciles each component of equity from its balance at the start of the year to its balance at the end.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10h-09", o: "d10h", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Profit for the year appears in the statement of changes in equity as part of total comprehensive income. 2: A rights issue at a price above nominal value increases both the share capital and the share premium columns. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: nominal value goes to share capital and the excess to share premium.", 1: "Statement 1 is also true: profit is carried into the retained earnings column.", 3: "Both statements are true." },
      why: "Profit enters equity through total comprehensive income; a rights issue above nominal value credits both share capital and share premium.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10h-10", o: "d10h", type: "num", marks: 2, diff: 3,
      stem: "Hayle Co has 2,000,000 ordinary shares of $0.25 and share premium of $120,000 at the start of the year. It makes a 1 for 4 rights issue at $0.60, fully taken up, and later a 1 for 10 bonus issue from share premium. What is the closing balance in the share premium column? Give your answer to the nearest $.",
      answer: { value: 232500, dp: 0, unit: "$" },
      steps: [
        "Rights: 2,000,000 ÷ 4 = 500,000 shares; premium 500,000 x ($0.60 - $0.25) = $175,000.",
        "Shares after the rights issue: 2,500,000.",
        "Bonus: 2,500,000 ÷ 10 = 250,000 shares x $0.25 = $62,500 out of share premium.",
        "Closing share premium = $120,000 + $175,000 - $62,500 = $232,500."
      ],
      why: "The share premium column rises with the premium on a rights issue and falls by the nominal value of bonus shares paid up from it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10h-11", o: "d10h", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following will NOT change a company's total equity?",
      options: ["A bonus issue", "A rights issue", "Dividends paid", "A revaluation gain on land"],
      answer: 0,
      wrong: { 1: "A rights issue brings in cash and increases equity.", 2: "Dividends paid reduce retained earnings and total equity.", 3: "A revaluation gain increases the revaluation surplus and total equity." },
      why: "A bonus issue moves an amount from a reserve to share capital; the total stays the same.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10h-12", o: "d10h", type: "mc", marks: 2, diff: 2,
      stem: "Tomasz Kowal prepares the statement of changes in equity of Newlyn Co. He shows $200,000 of loan notes issued in the year as an increase in share capital. What is the effect of the error?",
      options: [
        "There is no effect on the totals",
        "Equity is overstated and non-current liabilities are understated by $200,000",
        "Equity is understated by $200,000",
        "Current liabilities are overstated, and non-current liabilities understated, by $200,000"
      ],
      answer: 1,
      wrong: { 0: "Total assets are right, but $200,000 sits in equity instead of liabilities.", 2: "Equity includes an extra $200,000 that does not belong there, so it is overstated.", 3: "Current liabilities are not affected; the loan notes belong in non-current liabilities." },
      why: "Loan notes are a liability, not share capital. Showing them in equity overstates equity and leaves non-current liabilities $200,000 too low.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10h-13", o: "d10h", type: "mc", marks: 2, diff: 2,
      stem: "The extract below is one line from Penryn Co's statement of changes in equity. Which transaction does it show?",
      table: { caption: "Penryn Co: one line of the statement of changes in equity", head: ["Column", "$"], rows: [["Share capital", "100,000"], ["Share premium", "200,000"], ["Retained earnings", "0"], ["Total", "300,000"]] },
      options: [
        "A bonus issue of $300,000",
        "A revaluation gain of $300,000",
        "Profit for the year of $300,000",
        "An issue of shares for $300,000 cash"
      ],
      answer: 3,
      wrong: { 0: "A bonus issue would show a fall in a reserve and a total of nil.", 1: "A revaluation gain appears in the revaluation surplus column.", 2: "Profit is added in the retained earnings column." },
      why: "Share capital (nominal value) and share premium (the excess) both rise and total equity rises by $300,000: shares issued for cash.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10h-14", o: "d10h", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following make up total comprehensive income for the year in the statement of changes in equity?",
      options: [
        "Profit for the year",
        "Dividends paid",
        "Shares issued for cash",
        "Transfer to the general reserve",
        "Gain on revaluing land"
      ],
      answer: [0, 4],
      wrong: { 1: "Dividends are transactions with owners, shown separately.", 2: "A share issue is a transaction with owners, not income.", 3: "A transfer between reserves is not income: the total stays the same." },
      why: "Total comprehensive income is profit for the year plus other comprehensive income, such as revaluation gains.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10h-15", o: "d10h", type: "num", marks: 2, diff: 2,
      stem: "Bugle Co's retained earnings rose from $150,000 to $182,000 in the year. Profit for the year was $58,000 and the only other movement was dividends paid. What dividends were paid? Give your answer to the nearest $.",
      answer: { value: 26000, dp: 0, unit: "$" },
      steps: [
        "Opening + profit - dividends = closing.",
        "$150,000 + $58,000 - dividends = $182,000.",
        "Dividends = $208,000 - $182,000 = $26,000."
      ],
      why: "The retained earnings column reconciles opening and closing balances, so the one missing movement can be found from the others.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10f-16", o: "d10f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about dividends on the ordinary shares of a limited company are correct?",
      options: [
        "Dividends paid are deducted from retained earnings",
        "Dividends paid are an expense in profit or loss",
        "A dividend declared after the year end is disclosed in the notes",
        "Dividends may be paid out of the share premium account"
      ],
      answer: [0,2],
      wrong: { 1: "Dividends are a distribution to the owners, shown in the statement of changes in equity, not an expense.", 3: "Share premium cannot be paid out as a cash dividend; dividends come from retained earnings." },
      why: "Dividends are paid from retained earnings and shown in the statement of changes in equity. One declared after the reporting date is a non-adjusting event: disclosed in the notes, not recognised as a liability.",
      rev: ["solve", "fact"]
    },
    {
      id: "d10a-16", o: "d10a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about how a limited liability company is financed true or false?",
      rows: [
        "Ordinary shareholders receive a fixed rate of dividend",
        "Irredeemable preference shares are repaid on a set date",
        "The share premium account can be paid out as a cash dividend",
        "Loan notes form part of the company's equity"
      ],
      cols: ["True","False"],
      answer: [1,1,1,1],
      why: "All four are false. Ordinary dividends vary at the directors' discretion; irredeemable preference shares are never repaid; share premium cannot fund a cash dividend; and loan notes are liabilities.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
