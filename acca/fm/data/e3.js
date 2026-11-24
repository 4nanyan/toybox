// ACCA FM part E3: Finance, gearing and risk. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).e3 = {
  lessons: {
    e3a: {
      cap: "Debt versus equity",
      tldr: "Lenders are paid first and carry less risk than shareholders, so debt costs less than equity; tax relief on interest cuts it further.",
      icon: "layers",
      points: [
        { h: "Risk and return", t: "Investors want a return that matches the risk they carry. The more uncertain their income and the lower their claim on assets, the **higher** the return they require, and so the higher the cost to the company." },
        { h: "Lenders carry less risk", t: "Interest is a **contractual** payment that must be made whatever the profit, and debt is often **secured** on assets. Lenders are repaid before shareholders if the company fails." },
        { h: "Shareholders carry most", t: "Ordinary shareholders receive dividends only if the directors declare them, and are paid **last** in a liquidation, from whatever is left. So the cost of equity is always higher than the cost of debt." },
        { h: "The creditor hierarchy", t: "On a winding up: creditors with a **fixed charge**, then those with a **floating charge**, then **unsecured** creditors, then **preference** shareholders, and last **ordinary** shareholders." },
        { h: "Cost follows the order", t: "The higher a claim sits in the hierarchy, the lower its risk and its cost. Secured debt is the cheapest finance, ordinary equity the dearest, with preference shares in between." },
        { h: "Tax makes debt cheaper", t: "Interest is **tax-deductible**, so the after-tax cost of debt is kd(1 - T). Dividends are paid out of profit after tax and give no tax relief." },
        { h: "Cheap is not free", t: "Each extra slice of debt raises the risk borne by shareholders, who then demand more. The cost of a source depends on its risk, not just its coupon." }
      ],
      visual: {
        kind: "compare", title: "The creditor hierarchy and the cost of finance",
        cols: ["Paid on a winding up", "Risk to the investor", "Cost to the company"],
        rows: [
          { h: "Fixed charge debt", cells: ["First, from the charged asset", "Lowest", "Lowest"] },
          { h: "Floating charge debt", cells: ["Second", "Low", "Low"] },
          { h: "Unsecured creditors", cells: ["Third", "Moderate", "Moderate"] },
          { h: "Preference shares", cells: ["Fourth", "Higher", "Higher, no tax relief"] },
          { h: "Ordinary shares", cells: ["Last: whatever is left", "Highest", "Highest"] }
        ]
      },
      terms: [
        { t: "Creditor hierarchy", d: "The order in which the providers of finance are repaid when a company is wound up, from secured lenders to ordinary shareholders." },
        { t: "Fixed charge", d: "Security over a named asset, which the lender can sell to recover the debt." },
        { t: "Floating charge", d: "Security over a class of changing assets, such as inventory, which becomes fixed only on default." },
        { t: "Tax shield on debt", d: "The tax saved because interest is deductible, which lowers the cost of debt to kd(1 - T)." }
      ],
      example: {
        scenario: "Drevolin Co can borrow at 8% before tax. Corporation tax is 25%. Its shareholders require a return of 13%.",
        steps: [
          "After-tax cost of debt = 8% x (1 - 0.25) = 6%.",
          "Cost of equity = 13%, with no tax relief on dividends.",
          "Lenders accept less because interest is contractual and they rank before shareholders.",
          "The gap between 6% and 13% reflects both lower risk and the tax relief on interest."
        ],
        answer: "Debt costs Drevolin 6% after tax against 13% for equity, but more debt would raise the 13%."
      },
      traps: [
        { wrong: "Debt is cheaper only because of tax relief.", right: "Debt is cheaper even before tax, because lenders carry less risk than shareholders." },
        { wrong: "Preference shares rank before unsecured creditors.", right: "They rank after all creditors and before ordinary shareholders." },
        { wrong: "A floating charge ranks with a fixed charge.", right: "Fixed charge holders are paid first from the charged asset." },
        { wrong: "Cheap debt always lowers the cost of capital.", right: "More debt also raises the cost of equity; the net effect depends on gearing." }
      ],
      check: {
        q: "On a winding up, who is paid last?",
        options: ["Unsecured creditors", "Ordinary shareholders", "Preference shareholders"],
        answer: 1,
        why: "Ordinary shareholders rank last in the creditor hierarchy, which is why equity is the most expensive finance."
      }
    },
    e3b: {
      cap: "High gearing",
      tldr: "High gearing makes earnings swing more, raises the risk of default and the cost of equity, and limits further borrowing.",
      icon: "warning",
      points: [
        { h: "What gearing is", t: "**Financial gearing** is the share of a company's long-term finance that carries a fixed return, mainly debt. It is measured as debt ÷ equity or debt ÷ (debt + equity), by book or market value." },
        { h: "Earnings swing more", t: "Interest is fixed, so a change in operating profit causes a **bigger** percentage change in profit after interest and in EPS. Shareholders' returns become more volatile." },
        { h: "Cost of equity rises", t: "Shareholders carry this **financial risk** on top of business risk, so they require a higher return. Beyond some level the rising cost of equity outweighs the cheaper debt." },
        { h: "Default and distress", t: "Interest and repayments must be paid in cash. A fall in profit or cash flow can lead to **default**; the threat of it brings **financial distress costs**: lost customers, suppliers' tighter terms, staff leaving." },
        { h: "Covenants and capacity", t: "Lenders protect themselves with **covenants** (limits on gearing, minimum interest cover, dividend limits) that restrict managers. Once security and **debt capacity** are used up, further debt is hard or dear to raise." },
        { h: "Tax exhaustion", t: "If interest exceeds taxable profit, part of the **tax relief** cannot be used, and debt loses one of its main advantages." },
        { h: "Agency problems", t: "In a highly geared company, shareholders may be tempted to take risky projects at lenders' expense; lenders respond with tighter covenants and higher interest." }
      ],
      visual: {
        kind: "flow", title: "How high gearing harms shareholders",
        steps: [
          { h: "More debt", t: "Fixed interest and repayments rise" },
          { h: "Volatile earnings", t: "A small fall in PBIT cuts EPS sharply" },
          { h: "Higher risk", t: "Default becomes possible; covenants bite" },
          { h: "Higher returns demanded", t: "Cost of equity and cost of debt rise" },
          { h: "Lower value", t: "Beyond a point the WACC rises and value falls" }
        ]
      },
      terms: [
        { t: "Financial gearing", d: "The proportion of a company's long-term finance that has a fixed return, usually measured as debt to equity." },
        { t: "Financial risk", d: "The extra variability of shareholders' returns caused by fixed interest payments." },
        { t: "Debt covenant", d: "A condition in a loan agreement that restricts what the borrower may do, such as a limit on gearing." },
        { t: "Debt capacity", d: "The amount a company can borrow before lenders refuse or demand much higher interest, often limited by its assets." },
        { t: "Tax exhaustion", d: "The point at which a company's taxable profit is too small to use all the tax relief on its interest." }
      ],
      example: {
        scenario: "Pellamar Co has operating profit of $10m and interest of $6m. Its rival Tarnwick Co has the same operating profit and interest of $1m. Ignore tax. Operating profit falls by 20% at both.",
        steps: [
          "Pellamar: profit after interest falls from $4m to $8m - $6m = $2m, a fall of 50%.",
          "Tarnwick: profit after interest falls from $9m to $8m - $1m = $7m, a fall of about 22%.",
          "The same 20% fall in operating profit hits Pellamar's shareholders more than twice as hard.",
          "Pellamar's interest cover drops from 1.7 to 1.3 times, close to default."
        ],
        answer: "High gearing magnifies swings in operating profit and leaves Pellamar near the point where it cannot pay."
      },
      traps: [
        { wrong: "High gearing raises business risk.", right: "Business risk comes from operations; gearing adds financial risk on top." },
        { wrong: "Gearing harms shareholders at any level.", right: "Moderate gearing can raise EPS and lower the WACC; the problems grow as it gets high." },
        { wrong: "Covenants only matter if the company defaults.", right: "They restrict dividends, borrowing and asset sales every year." },
        { wrong: "Interest is always tax-deductible in full.", right: "Relief is lost once interest exceeds taxable profit: tax exhaustion." }
      ],
      check: {
        q: "Why does high gearing make EPS more volatile?",
        options: ["Interest is a fixed charge", "Dividends are fixed", "Tax rates change"],
        answer: 0,
        why: "Fixed interest must be paid whatever the profit, so changes in operating profit fall in full on profit after interest."
      }
    },
    e3c: {
      cap: "Finance and the ratios",
      tldr: "Test a financing choice by its effect on gearing, interest cover, EPS and cash flow; compare leasing with borrowing to buy by after-tax PV.",
      icon: "chart",
      points: [
        { h: "Gearing ratios", t: "**Debt ÷ equity** or **debt ÷ (debt + equity)**, by book or market value. Preference shares count with debt as **prior charge capital**. Compare with covenants, the sector and the company's own history." },
        { h: "Interest cover", t: "**Interest cover = PBIT ÷ interest.** It shows how far profit can fall before interest cannot be paid. The lower it is, the more lenders worry; covenants often set a minimum." },
        { h: "EPS", t: "**EPS = profit after tax and preference dividends ÷ ordinary shares.** Debt adds interest but no shares; an equity issue adds shares but no interest. Debt usually gives a higher EPS when PBIT is high enough." },
        { h: "Operating gearing", t: "**Operating gearing = contribution ÷ PBIT** (or fixed costs ÷ variable costs). High fixed operating costs make PBIT swing with sales; adding financial gearing on top doubles the risk." },
        { h: "Financial gearing effect", t: "A % change in PBIT gives a bigger % change in profit after interest: the multiplier is **PBIT ÷ (PBIT - interest)**. The higher the interest, the bigger the swing in EPS." },
        { h: "Cash flow forecasts", t: "Ratios use profit, but interest, repayments and dividends are paid in **cash**. A forecast shows whether the company can meet them, when a repayment falls due and whether covenants will hold." },
        { h: "Shareholder wealth", t: "Finance adds wealth if the project earns more than its cost and the market's view of risk does not rise too far. Higher EPS from debt may be offset by a lower P/E ratio." },
        { h: "Lease or buy", t: "Compare the PV of leasing (payments less tax relief) with the PV of borrowing to buy (cost less tax relief on depreciation, plus residual value), discounted at the **after-tax cost of borrowing**." }
      ],
      visual: {
        kind: "compare", title: "Debt or equity for the same project",
        cols: ["New debt", "Rights issue"],
        rows: [
          { h: "Shares in issue", cells: ["Unchanged", "Rise"] },
          { h: "Interest", cells: ["Rises", "Unchanged"] },
          { h: "EPS", cells: ["Usually higher if PBIT is high", "Diluted by the new shares"] },
          { h: "Gearing", cells: ["Rises", "Falls"] },
          { h: "Interest cover", cells: ["Falls", "Rises with the new profit"] },
          { h: "Control", cells: ["Unchanged, but covenants", "Unchanged if all take up"] }
        ]
      },
      terms: [
        { t: "Interest cover", d: "Profit before interest and tax divided by interest: how many times profit covers the interest charge." },
        { t: "Prior charge capital", d: "Finance with a claim on profit before ordinary shareholders, such as debt and preference shares." },
        { t: "Operating gearing", d: "The weight of fixed operating costs in a cost structure, measured as contribution divided by PBIT." },
        { t: "Earnings per share", d: "Profit after tax and preference dividends divided by the number of ordinary shares in issue." },
        { t: "EPS indifference point", d: "The level of PBIT at which two ways of financing give the same EPS." }
      ],
      example: {
        scenario: "Corlavin Co has 8m shares, PBIT of $6m and interest of $1m; tax is 25%. A new project needs $6m and will add $1.2m to PBIT. Option A: 7% loan notes. Option B: a rights issue at $3 a share.",
        steps: [
          "New PBIT = $6m + $1.2m = $7.2m.",
          "Debt: interest = $1m + 7% x $6m = $1.42m; EPS = ($7.2m - $1.42m) x 0.75 ÷ 8m = 54.2 cents.",
          "Equity: new shares = $6m ÷ $3 = 2m; EPS = ($7.2m - $1m) x 0.75 ÷ 10m = 46.5 cents.",
          "Interest cover: debt $7.2m ÷ $1.42m = 5.1 times; equity $7.2m ÷ $1m = 7.2 times."
        ],
        answer: "Debt gives the higher EPS (54.2 cents against 46.5) but lower interest cover: more return, more risk."
      },
      traps: [
        { wrong: "Leave tax out of the EPS comparison.", right: "EPS is after tax; tax at the same rate does not change which option wins, but it changes the figures." },
        { wrong: "Discount lease payments at the WACC.", right: "Leasing is a financing choice: discount at the after-tax cost of borrowing." },
        { wrong: "Higher EPS means higher shareholder wealth.", right: "Higher risk may lower the P/E ratio, so the share price need not rise." },
        { wrong: "Interest cover uses profit after tax.", right: "It uses profit before interest and tax." },
        { wrong: "Count payables and the overdraft as debt.", right: "Gearing uses long-term debt only: no trade payables, accruals or overdraft unless the question says the overdraft is long-term finance." },
        { wrong: "Market value of equity = shares x price + reserves.", right: "Shares x price only: the share price already values the reserves. Loan notes go in at their quoted price, which may be below par." },
        { wrong: "Gearing is always debt ÷ equity.", right: "Read the measure asked for: debt ÷ equity and debt ÷ (debt + equity) give different figures." },
        { wrong: "Take $5m of share capital as 5m shares.", right: "Shares = total nominal value ÷ nominal value per share; at $0.25 each, $5m is 20m shares." },
        { wrong: "Contribution = revenue - cost of sales.", right: "Deduct all variable costs, including variable selling and distribution costs, and divide by the operating profit given." }
      ],
      check: {
        q: "PBIT is $4.5m and interest is $0.9m. What is interest cover?",
        options: ["4 times", "5 times", "6 times"],
        answer: 1,
        why: "Interest cover = PBIT ÷ interest = $4.5m ÷ $0.9m = 5 times."
      }
    },
    e3d: {
      cap: "Project discount rates",
      tldr: "A lower cost of capital raises value; use the WACC only for like projects, else ungear and regear a proxy beta for the CAPM.",
      icon: "target",
      points: [
        { h: "Cost of capital and value", t: "A company's value is the **present value of its future cash flows** discounted at its cost of capital. A lower WACC, with the same cash flows, means a **higher** value." },
        { h: "When the WACC will do", t: "The WACC is the right rate for a project only if the project has the **same business risk** as the company, is financed so that **gearing does not change**, and is **small** relative to the company." },
        { h: "Why the CAPM is better", t: "A project in a new line of business has its own systematic risk. The CAPM prices that risk directly, giving a **project-specific** rate instead of the company's average." },
        { h: "Find a proxy", t: "Take a quoted company in the **same business** as the project. Its equity beta mixes its business risk with its own financial risk." },
        { h: "Ungear", t: "**βa = Ve ÷ (Ve + Vd(1 - T)) x βe** (with debt beta nil). The **asset beta** shows business risk alone. Use the proxy's market values of equity and debt." },
        { h: "Regear", t: "Turn the formula round with **your company's** gearing: **βe = βa x (Ve + Vd(1 - T)) ÷ Ve**. Then **ke = Rf + βe(E(rm) - Rf)**." },
        { h: "To a WACC", t: "If the project is financed in the company's usual proportions, combine this ke with the after-tax cost of debt in a WACC at the company's market value weights." },
        { h: "Limits", t: "Proxies differ in size and operating gearing; betas are estimated from the past; debt is assumed risk-free; and the CAPM's single-period, perfect-market assumptions may not hold." }
      ],
      visual: {
        kind: "flow", title: "A project-specific discount rate",
        steps: [
          { h: "Proxy equity beta", t: "From a quoted company in the project's business" },
          { h: "Ungear", t: "Strip out the proxy's financial risk: the asset beta" },
          { h: "Regear", t: "Add back your own company's financial risk" },
          { h: "CAPM", t: "ke = Rf + βe x market risk premium" },
          { h: "WACC", t: "Weight ke and kd(1 - T) by market values" }
        ]
      },
      terms: [
        { t: "Asset beta", d: "A beta that measures only the business risk of a company's operations, with the effect of its gearing removed." },
        { t: "Equity beta", d: "A beta that measures the systematic risk carried by shareholders, both business risk and financial risk." },
        { t: "Proxy company", d: "A quoted company in the same business as a project, whose beta is used to estimate the project's risk." },
        { t: "Project-specific discount rate", d: "A cost of capital that reflects the risk of one project rather than the company's average risk." }
      ],
      example: {
        scenario: "Vostrel Co, a food maker, plans a hotel. Hotel company Lantrow Co has an equity beta of 1.60 and market values of equity $600m and debt $200m. Vostrel's gearing is equity 80%, debt 20% by market value. Tax is 25%, Rf 4%, E(rm) 10%.",
        steps: [
          "Ungear: βa = 600 ÷ (600 + 200 x 0.75) x 1.60 = 600 ÷ 750 x 1.60 = 1.28.",
          "Regear: βe = 1.28 x (80 + 20 x 0.75) ÷ 80 = 1.28 x 95 ÷ 80 = 1.52.",
          "CAPM: ke = 4% + 1.52 x (10% - 4%) = 13.12%.",
          "If Vostrel's after-tax cost of debt is 4.5%: WACC = 0.8 x 13.12% + 0.2 x 4.5% = 11.40%."
        ],
        answer: "The hotel should be appraised at about 11.4%, not at Vostrel's own WACC for food."
      },
      traps: [
        { wrong: "Use the proxy's equity beta as it stands.", right: "It includes the proxy's financial risk; ungear it and regear at your own gearing." },
        { wrong: "Ungear with book values.", right: "Use market values of equity and debt." },
        { wrong: "Regear with the proxy's gearing.", right: "Regear with the gearing of the company taking on the project." },
        { wrong: "The WACC suits every project.", right: "Only one with the same business risk and no change in gearing, and small." }
      ],
      check: {
        q: "What does an asset beta measure?",
        options: ["Business risk only", "Financial risk only", "Business and financial risk"],
        answer: 0,
        why: "The asset beta removes the effect of gearing, so it measures business risk alone."
      }
    }
  },
  questions: [
    // e3a: risk, return and the creditor hierarchy
    {
      id: "e3a-01", o: "e3a", type: "match", marks: 2, diff: 1,
      stem: "Hollinbray Co is being wound up. Match each provider of finance to its place in the order of repayment.",
      rows: [
        "Bank holding a fixed charge over the factory",
        "Holders of unsecured loan notes",
        "Bank holding a floating charge over inventory",
        "Ordinary shareholders"
      ],
      cols: ["First", "Second", "Third", "Last"],
      answer: [0, 2, 1, 3],
      why: "The creditor hierarchy: fixed charge holders first, then floating charge holders, then unsecured creditors, with ordinary shareholders last.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-02", o: "e3a", type: "mc", marks: 2, diff: 1,
      stem: "Why is the cost of equity higher than the cost of debt for the same company?",
      options: [
        "Shareholders rank after lenders and have no right to a dividend",
        "Equity is repaid before debt when the company is wound up",
        "Dividends are a tax-deductible expense for the company",
        "Shareholders can force the company to pay a dividend"
      ],
      answer: 0,
      wrong: {
        1: "The order is the other way: lenders are repaid before shareholders.",
        2: "Interest, not dividends, is tax-deductible; dividends come out of profit after tax.",
        3: "Dividends are paid only when the directors declare them; shareholders cannot demand one."
      },
      why: "Shareholders' returns are uncertain and they are paid last in a winding up, so they carry more risk than lenders and require a higher return.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-03", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Where do preference shareholders rank in the creditor hierarchy?",
      options: [
        "Before unsecured creditors but after secured lenders",
        "Equally with ordinary shareholders",
        "After all creditors but before ordinary shareholders",
        "Before all creditors, because their dividend is fixed"
      ],
      answer: 2,
      wrong: {
        0: "Preference shares are share capital, so they rank after every creditor, secured or unsecured.",
        1: "Preference shares carry priority over ordinary shares for dividends and capital.",
        3: "A fixed dividend does not make preference shareholders creditors; they rank after all creditors."
      },
      why: "Preference shareholders are owners, not creditors, so they are paid after all creditors; their preference puts them ahead of ordinary shareholders.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-04", o: "e3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following explain why debt is cheaper for a company than ordinary equity?",
      options: [
        "Interest payments are deductible for corporation tax",
        "Lenders rank ahead of shareholders if the company is wound up",
        "Debt never has to be repaid",
        "Lenders share in any growth in the company's profits",
        "Interest can be missed in a bad year without consequence"
      ],
      answer: [0, 1],
      wrong: {
        2: "Most debt must be repaid at a set date, which is a source of risk to the company, not a reason for lower cost.",
        3: "Lenders receive a fixed return; it is shareholders who share in growth.",
        4: "Interest is a contractual obligation; missing it is a default."
      },
      why: "Lenders carry less risk because their return is contractual and they rank first, so they accept less; tax relief on interest lowers the cost of debt further.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-05", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Mirela, finance director of Quenvale Co, can issue loan notes secured by a fixed charge on the company's head office, or unsecured loan notes of the same term. What should she expect?",
      options: [
        "The unsecured notes will carry a lower interest rate",
        "The secured notes will carry a lower interest rate",
        "Both will carry the same rate, as the company is the same",
        "The secured notes will cost more, as security has to be arranged"
      ],
      answer: 1,
      wrong: {
        0: "Unsecured lenders rank lower and carry more risk, so they want more interest.",
        2: "The rate reflects the lender's risk, which depends on security and ranking, not just on the borrower.",
        3: "Arranging security costs little; the lower risk to the lender is what drives the rate down."
      },
      why: "A fixed charge puts the lender first in the creditor hierarchy for that asset, so its risk and its required return are lower.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-06", o: "e3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following lists sources of finance in order of cost to the company, from cheapest to dearest?",
      options: [
        "Ordinary shares, preference shares, unsecured debt, secured debt",
        "Preference shares, secured debt, unsecured debt, ordinary shares",
        "Secured debt, preference shares, unsecured debt, ordinary shares",
        "Secured debt, unsecured debt, preference shares, ordinary shares"
      ],
      answer: 3,
      wrong: {
        0: "This is the order from dearest to cheapest.",
        1: "Preference shares rank after all debt, so they cost more than secured debt.",
        2: "Preference shares rank after unsecured debt and give no tax relief, so they cost more."
      },
      why: "Cost follows the creditor hierarchy: the earlier a claim is paid, the lower its risk and cost. Ordinary shares, paid last, are dearest.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-07", o: "e3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the risk and return of finance true or false?",
      rows: [
        "Ordinary shareholders require a higher return than lenders to the same company.",
        "A preference dividend is tax-deductible for the company.",
        "A floating charge gives the lender security over a changing class of assets.",
        "Unsecured lenders rank after preference shareholders on a winding up."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Shareholders carry more risk, so they want more. Preference dividends are paid from after-tax profit. A floating charge covers changing assets such as inventory. All creditors rank before any shareholders.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-08", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Bastrell Co pays 8% interest on its loan notes and corporation tax is 25%. Its shareholders require 12%. Which statement is correct?",
      options: [
        "The after-tax cost of debt is 2% and the cost of equity is 9%",
        "The after-tax cost of debt is 6% and the cost of equity is 12%",
        "The after-tax cost of debt is 6% and the cost of equity is 9%",
        "The after-tax cost of debt is 8% and the cost of equity is 12%"
      ],
      answer: 1,
      wrong: {
        0: "This takes the tax saved (8% x 25%) as the cost of debt and wrongly takes tax off the cost of equity too.",
        2: "Dividends give no tax relief, so the cost of equity is not reduced by tax.",
        3: "Interest is tax-deductible, so the after-tax cost of debt is 8% x (1 - 0.25)."
      },
      why: "Interest attracts tax relief: 8% x 0.75 = 6%. Dividends come from profit after tax, so the 12% cost of equity is not adjusted.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-09", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Lenders accept a lower return than shareholders because their return is fixed in amount and paid first. 2: Preference shares are usually cheaper for a company than unsecured debt, because preference dividends can be passed in a bad year. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: preference shares rank after debt and their dividends give no tax relief, so they cost more.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is right: a fixed, prior claim means lower risk and a lower required return."
      },
      why: "Lenders' fixed, prior claims carry less risk. Preference shareholders rank after all creditors, and their dividends are not tax-deductible, so preference shares cost more than debt.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-10", o: "e3a", type: "mc", marks: 2, diff: 3,
      stem: "Kesterby Co is financed by secured bank loans, unsecured loan notes, preference shares and ordinary shares. Which of its investors carries the MOST risk?",
      options: [
        "The holders of the unsecured loan notes",
        "The preference shareholders",
        "The bank, because its loans are the largest",
        "The ordinary shareholders"
      ],
      answer: 3,
      wrong: {
        0: "Unsecured lenders rank before all shareholders and have a contractual right to interest.",
        1: "Preference shareholders rank before ordinary shareholders for both dividends and capital.",
        2: "The size of a claim does not make it riskier; the bank is secured and paid first."
      },
      why: "Ordinary shareholders receive only what is left after every other claim, both each year and on a winding up, so they bear the most risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-11", o: "e3a", type: "mr", marks: 2, diff: 2,
      stem: "Thorvenna Co is choosing between ordinary shares and loan notes. Which TWO statements about the loan notes, compared with the shares, are correct?",
      options: [
        "They commit Thorvenna to fixed payments whatever its profit",
        "They are riskier for the investor who buys them",
        "Their cost to Thorvenna is reduced by tax relief",
        "They give the holders votes at general meetings",
        "They rank after the shares on a winding up"
      ],
      answer: [0, 2],
      wrong: {
        1: "Loan notes are less risky for the investor: a contractual return and priority on a winding up.",
        3: "Loan note holders are creditors and have no votes.",
        4: "Creditors rank before shareholders on a winding up."
      },
      why: "Debt is less risky for the investor but riskier for the company, which must pay interest whatever its profit; interest is tax-deductible, lowering its cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-12", o: "e3a", type: "mc", marks: 2, diff: 3,
      stem: "Felwick Co's assets are worth $30m on a winding up. It owes $18m to a bank with a fixed charge on its property and $15m to unsecured creditors. There are $5m of preference shares. Ignore costs. What do the unsecured creditors receive?",
      options: [
        "$12m, with nothing for the shareholders",
        "$15m, with nothing for the shareholders",
        "$7m, with $5m to the preference shareholders",
        "$10m, shared with the preference shareholders"
      ],
      answer: 0,
      wrong: {
        1: "After the bank's $18m only $12m is left, so the unsecured creditors cannot be paid in full.",
        2: "Preference shareholders rank after all creditors, so they receive nothing until the unsecured creditors are paid in full.",
        3: "Creditors and shareholders do not share: creditors must be paid in full first."
      },
      why: "The fixed charge holder takes $18m, leaving $12m for the unsecured creditors, who are owed $15m. Shareholders receive nothing.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-13", o: "e3a", type: "mc", marks: 2, diff: 1,
      stem: "Which word correctly completes this sentence? 'The ________ the risk an investor carries, the higher the return the investor requires, so the higher the cost of that finance to the company.'",
      options: ["lower", "greater", "shorter", "more certain"],
      answer: 1,
      wrong: {
        0: "Lower risk leads to a lower required return, not a higher one.",
        2: "The length of an investment is not what the sentence describes.",
        3: "A more certain return means less risk and a lower required return."
      },
      why: "Investors are paid to carry risk: the greater the risk, the higher the required return and the cost of the finance.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-14", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Oswin, a shareholder in Grandell Co, argues that the company should replace its loan notes with new shares, 'because shares have no fixed cost'. Which reply is correct?",
      options: [
        "Agreed: shares have no cost to the company, so they are the cheapest finance",
        "Agreed: dividends are tax-deductible, which makes shares cheaper than loan notes",
        "Not so: shareholders expect a return higher than lenders', so equity costs more",
        "Not so: shares must be repaid at a fixed date, which makes them dearer"
      ],
      answer: 2,
      wrong: {
        0: "Equity has a cost: the return shareholders require, which is higher than lenders' because they carry more risk.",
        1: "Dividends are paid out of profit after tax and give no tax relief.",
        3: "Ordinary shares are normally permanent capital, not repaid at a fixed date."
      },
      why: "There is no contractual dividend, but shareholders still require a return for their risk, and it is higher than lenders' because they rank last.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3a-15", o: "e3a", type: "mc", marks: 2, diff: 3,
      stem: "Lenders to Cranvelle Co have agreed to subordinate their loan to the company's other debts, so that they are repaid only after all other creditors. What effect should this have on the interest they require?",
      options: [
        "It should fall, because they lend for longer",
        "It should rise, because they rank lower in the hierarchy",
        "It should be unchanged, because the company's risk is unchanged",
        "It should fall, because they now rank with the shareholders"
      ],
      answer: 1,
      wrong: {
        0: "Nothing in the change lengthens the loan; and longer loans usually cost more, not less.",
        2: "The lenders' own risk rises when they rank lower, even if the company's business risk is the same.",
        3: "Subordinated lenders are still creditors, ahead of shareholders; and ranking lower raises the rate."
      },
      why: "Required return follows a claim's place in the creditor hierarchy. Subordinated debt is paid after other creditors, so it is riskier and needs a higher rate.",
      rev: ["solve", "fact"]
    },
    // e3b: the problems of high gearing
    {
      id: "e3b-01", o: "e3b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are problems that a highly geared company is likely to face?",
      options: [
        "Lenders may impose covenants that limit its dividends",
        "Its business risk rises because of the debt",
        "Its earnings per share become more volatile",
        "Its interest is no longer tax-deductible at all",
        "Its shareholders lose their voting rights"
      ],
      answer: [0, 2],
      wrong: {
        1: "Business risk comes from the company's operations; gearing adds financial risk, not business risk.",
        3: "Interest stays deductible; relief is lost only on interest above taxable profit (tax exhaustion).",
        4: "Borrowing does not change shareholders' voting rights."
      },
      why: "Fixed interest magnifies swings in profit, so EPS becomes more volatile, and lenders protect themselves with covenants, such as dividend limits.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-02", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Yarrowby Co is already highly geared, and almost all its property is pledged as security for its existing loans. Its banks will lend only a small further sum, unsecured and at a rate well above its existing debt. Which problem of high gearing does this show?",
      options: [
        "Tax exhaustion",
        "Rising business risk",
        "A shortage of debt capacity",
        "A fall in operating gearing"
      ],
      answer: 2,
      wrong: {
        0: "Tax exhaustion is about relief on interest being lost, not about how much lenders will lend or at what rate.",
        1: "Business risk is not changed by borrowing.",
        3: "Operating gearing depends on fixed operating costs, not on borrowing."
      },
      why: "With its assets already pledged, Yarrowby has used up its debt capacity: lenders see more risk of default and little security, so they lend only small sums at high rates, or refuse.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-03", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Druscombe Co's taxable profit before interest is $3m. It pays interest of $4m. Which problem of high gearing does it face?",
      options: [
        "It cannot use all the tax relief on its interest",
        "Its operating gearing is too high",
        "Its cost of debt has fallen below zero",
        "Its shareholders must pay the interest personally"
      ],
      answer: 0,
      wrong: {
        1: "Operating gearing concerns fixed operating costs, not interest.",
        2: "A cost of debt cannot fall below zero; the issue is lost tax relief, which raises the after-tax cost.",
        3: "Shareholders have limited liability; the company owes the interest."
      },
      why: "Interest of $4m exceeds taxable profit of $3m, so relief on $1m of interest cannot be used: tax exhaustion. The after-tax cost of that debt rises.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-04", o: "e3b", type: "match", marks: 2, diff: 2,
      stem: "Match each event at highly geared Alvarrin Co to the problem of high gearing it shows.",
      rows: [
        "A key supplier now demands payment in advance",
        "The loan agreement stops the dividend rising while gearing is above 60%",
        "The share price fell when results showed a small dip in profit",
        "Interest now exceeds taxable profit"
      ],
      cols: ["Financial distress costs", "Restrictive covenants", "Volatile shareholder returns", "Tax exhaustion"],
      answer: [0, 1, 2, 3],
      why: "Suppliers tightening terms is a cost of distress; dividend limits are covenants; fixed interest magnifies profit swings for shareholders; interest above taxable profit loses relief.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-05", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "As a company's gearing rises to high levels, what happens to its cost of equity?",
      options: [
        "It falls, because cheap debt replaces equity",
        "It stays the same, because business risk is unchanged",
        "It rises, because shareholders carry more financial risk",
        "It rises, because the tax relief on interest is passed to shareholders"
      ],
      answer: 2,
      wrong: {
        0: "Debt is cheaper, but its presence makes equity riskier, so the cost of equity rises.",
        1: "Business risk is unchanged, but financial risk rises, and shareholders want to be paid for it.",
        3: "Tax relief benefits the company; it is not why shareholders demand more."
      },
      why: "Fixed interest ranks before dividends, so more debt makes shareholders' returns more uncertain. They require a higher return for that financial risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-06", o: "e3b", type: "mc", marks: 2, diff: 3,
      stem: "Petra, a director of highly geared Morvantle Co, proposes a very risky project that could make a large profit but would probably fail. Lenders complain that the shareholders gain if it succeeds and the lenders lose if it fails. What is this an example of?",
      options: [
        "Tax exhaustion",
        "An agency problem between shareholders and lenders",
        "Information asymmetry about the share price",
        "Rising operating gearing"
      ],
      answer: 1,
      wrong: {
        0: "Tax exhaustion concerns the loss of tax relief on interest.",
        2: "The problem is a conflict of interests over risk, not who knows more about the share price.",
        3: "Operating gearing concerns fixed operating costs, not who bears the risk of a project."
      },
      why: "When gearing is high, shareholders have little to lose and much to gain from risk, at lenders' expense. Lenders respond with covenants and higher interest: agency costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-07", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about a highly geared company. 1: A fall in operating profit causes a larger percentage fall in profit after interest. 2: Its lenders may restrict how much more it can borrow. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also correct: covenants often limit further borrowing.",
        1: "Statement 1 is also correct: fixed interest magnifies changes in operating profit.",
        3: "Both are standard consequences of high gearing."
      },
      why: "Interest is fixed, so profit after interest moves by a larger percentage than operating profit; lenders protect their position with covenants, including limits on new borrowing.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-08", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT normally a problem caused by high gearing?",
      options: [
        "Customers doubting that the company will survive to honour guarantees",
        "Restrictions in loan agreements on selling assets",
        "Dilution of existing shareholders' control",
        "Difficulty raising further debt at a reasonable rate"
      ],
      answer: 2,
      wrong: {
        0: "Lost customer confidence is a financial distress cost of high gearing.",
        1: "Covenants on asset sales are a typical restriction lenders impose.",
        3: "As debt capacity is used up, more debt becomes hard or dear to raise."
      },
      why: "Debt carries no votes, so borrowing does not dilute control; dilution comes from issuing shares to new investors. The others are all problems of high gearing.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-09", o: "e3b", type: "mc", marks: 2, diff: 3,
      stem: "Two companies, Rowvenna Co and Torvanel Co, have the same operating profit, which varies a lot from year to year. Rowvenna has no debt; Torvanel is highly geared. Which is correct?",
      options: [
        "Torvanel's shareholders face more variable returns and will require a higher return",
        "Both companies' shareholders face the same risk, as operating profit is the same",
        "Rowvenna's shareholders face more risk, as they have no lenders sharing it",
        "Torvanel's business risk is higher, so its asset beta is higher"
      ],
      answer: 0,
      wrong: {
        1: "Operating risk is the same, but Torvanel's fixed interest adds financial risk for its shareholders.",
        2: "Lenders take a fixed return and do not share the variability; Torvanel's shareholders bear more of it.",
        3: "Business risk and the asset beta depend on operations, which are the same; only the equity beta differs."
      },
      why: "Both carry the same business risk, but Torvanel's shareholders also bear financial risk from fixed interest, so their returns vary more and they require more.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-10", o: "e3b", type: "mr", marks: 2, diff: 2,
      stem: "Ilse, treasurer of Ostrabel Co, is warning the board about raising gearing further. Which TWO of the following could she correctly list as financial distress costs?",
      options: [
        "Suppliers refusing credit",
        "Higher tax relief on interest",
        "Skilled staff leaving for safer employers",
        "Lower dividends needed by shareholders",
        "A rise in the share price"
      ],
      answer: [0, 2],
      wrong: {
        1: "More interest may bring more tax relief, which is a benefit of debt, not a distress cost.",
        3: "Shareholders require more, not less, as risk rises.",
        4: "The share price tends to fall, not rise, as the risk of failure grows."
      },
      why: "Financial distress costs arise as others lose confidence that the company will survive: suppliers tighten terms, customers go elsewhere and staff leave.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-11", o: "e3b", type: "mc", marks: 2, diff: 1,
      stem: "Which phrase correctly completes this sentence? 'High gearing increases the ________ borne by shareholders.'",
      options: ["business risk", "financial risk", "operating risk", "inflation risk"],
      answer: 1,
      wrong: {
        0: "Business risk comes from the company's operations and is not changed by gearing.",
        2: "Operating risk is another name for business risk.",
        3: "Inflation affects all companies and is not caused by gearing."
      },
      why: "Financial risk is the extra variability of shareholders' returns caused by fixed interest. It rises with gearing; business risk does not.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-12", o: "e3b", type: "mc", marks: 2, diff: 3,
      stem: "Ambravel Co is highly geared and has a loan of $20m to repay in one payment in 18 months. Its profits are steady but its cash balance is small. Which is its MOST pressing problem?",
      options: [
        "Its interest cover is too low to pay any interest",
        "Its business risk will rise when the loan is repaid",
        "It must refinance or find cash to repay the loan",
        "Its shareholders will lose their votes at repayment"
      ],
      answer: 2,
      wrong: {
        0: "Nothing in the scenario says interest cannot be paid; profits are steady.",
        1: "Repaying debt reduces financial risk; business risk is unaffected.",
        3: "Lenders have no votes, and repaying them does not affect shareholders' votes."
      },
      why: "A large repayment with little cash creates refinancing risk: high gearing may make new debt hard to raise, and failure to repay is a default.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-13", o: "e3b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about high gearing true or false?",
      rows: [
        "It always lowers a company's weighted average cost of capital.",
        "It can lead lenders to require security over more of the company's assets.",
        "It makes earnings per share more sensitive to changes in operating profit.",
        "It changes the asset beta of the company's operations."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Beyond a point, the rising costs of equity and debt raise the WACC. Lenders seek more security as risk grows. Fixed interest magnifies changes in EPS. The asset beta reflects business risk only.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-14", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Highly geared Brennick Co has covenants requiring interest cover of at least 3 times. A recession is expected to cut its operating profit. Why is this a particular worry?",
      options: [
        "A breach could let lenders demand early repayment",
        "A breach would cancel the tax relief on its interest",
        "Operating profit falls faster in a highly geared company",
        "Interest payments rise automatically in a recession"
      ],
      answer: 0,
      wrong: {
        1: "A covenant breach does not change the tax treatment of interest.",
        2: "Gearing does not change how operating profit responds to a recession; it magnifies the effect on profit after interest.",
        3: "Interest on fixed-rate debt does not rise because of a recession."
      },
      why: "Covenants let lenders act on a breach, for example by demanding repayment or raising the rate. A fall in profit could push cover below 3 times.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3b-15", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST likely result of a company raising its gearing to a very high level?",
      options: [
        "A higher cost of equity",
        "A higher cost of new debt",
        "Tighter restrictions from lenders",
        "A lower risk of insolvency"
      ],
      answer: 3,
      wrong: {
        0: "Shareholders bear more financial risk and require more: a likely result.",
        1: "Lenders see more risk of default and charge more: a likely result.",
        2: "Lenders protect themselves with covenants as risk rises: a likely result."
      },
      why: "More debt means more fixed payments, so the risk of insolvency rises, not falls. The other three are typical consequences of high gearing.",
      rev: ["solve", "fact"]
    },
    // e3c: finance, the ratios and lease or buy
    {
      id: "e3c-01", o: "e3c", type: "num", marks: 2, diff: 1,
      stem: "Halvrin Co's statement of financial position shows ordinary share capital of $5m, reserves of $15m and 6% loan notes of $8m. It has no preference shares. What is its gearing, measured as debt ÷ equity at book value? Give your answer as a percentage to the nearest whole number.",
      answer: { value: 40, dp: 0, unit: "%" },
      steps: [
        "Equity = share capital + reserves = $5m + $15m = $20m.",
        "Debt = $8m.",
        "Gearing = $8m ÷ $20m x 100 = 40%."
      ],
      why: "Book value equity is share capital plus reserves; gearing as debt ÷ equity compares the loan notes with that total.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-02", o: "e3c", type: "num", marks: 2, diff: 2,
      stem: "Trevanna Co has 10m ordinary shares trading at $3.20 each. It also has $12m (nominal) of loan notes trading at $95 per $100. What is its gearing, measured as debt ÷ (debt + equity) at market values? Give your answer as a percentage to two decimal places.",
      answer: { value: 26.27, dp: 2, unit: "%" },
      steps: [
        "Market value of equity = 10m x $3.20 = $32.0m.",
        "Market value of debt = $12m x 95 ÷ 100 = $11.4m.",
        "Gearing = $11.4m ÷ ($11.4m + $32.0m) x 100 = $11.4m ÷ $43.4m x 100 = 26.27%."
      ],
      why: "At market values, equity is shares in issue x share price, and debt is its nominal value x market price per $100.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-03", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Ulverby Co has loan notes of $6m, preference shares of $3m and ordinary share capital and reserves of $15m, all at book value. What is its gearing, measured as prior charge capital ÷ equity?",
      table: { caption: "Ulverby Co: long-term finance at book value", head: ["Source", "$m"], rows: [["Ordinary share capital and reserves", 15], ["Preference shares", 3], ["Loan notes", 6]] },
      options: ["40.0%", "60.0%", "33.3%", "37.5%"],
      answer: 1,
      wrong: {
        0: "This leaves out the preference shares, which are prior charge capital.",
        2: "This counts the preference shares as equity: $6m ÷ $18m.",
        3: "This divides by total finance ($9m ÷ $24m) rather than by ordinary equity."
      },
      why: "Prior charge capital is debt plus preference shares: $6m + $3m = $9m. Divided by ordinary equity of $15m, gearing is 60%.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-04", o: "e3c", type: "num", marks: 2, diff: 2,
      stem: "Beckavel Co has PBIT of $3.6m and pays interest of $0.4m a year. It plans to borrow a further $5m at 6% a year to replace old equipment; PBIT will not change. What will its interest cover be after the new loan? Give your answer to two decimal places.",
      answer: { value: 5.14, dp: 2, unit: "times" },
      steps: [
        "New interest = $5m x 6% = $0.3m.",
        "Total interest = $0.4m + $0.3m = $0.7m.",
        "Interest cover = $3.6m ÷ $0.7m = 5.14 times."
      ],
      why: "Interest cover = PBIT ÷ interest. The new loan adds $0.3m of interest, so cover falls from 9.0 to 5.14 times.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-05", o: "e3c", type: "num", marks: 2, diff: 2,
      stem: "Pelvanto Co has 10m ordinary shares, PBIT of $5.0m and interest of $0.6m; corporation tax is 25%. A $4m project will raise PBIT by $0.8m. If the project is financed by 8% loan notes, what will EPS be? Give your answer in cents to one decimal place.",
      answer: { value: 36.6, dp: 1, unit: "cents" },
      steps: [
        "New PBIT = $5.0m + $0.8m = $5.8m.",
        "Interest = $0.6m + 8% x $4m = $0.6m + $0.32m = $0.92m.",
        "Profit after tax = ($5.8m - $0.92m) x 0.75 = $3.66m.",
        "EPS = $3.66m ÷ 10m = 36.6 cents."
      ],
      why: "Debt adds interest but no shares: EPS = (PBIT - interest) x (1 - tax) ÷ shares in issue.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-06", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Cossavane Co has 8m ordinary shares, PBIT of $4.4m and interest of $0.5m; corporation tax is 20%. A $3m project will raise PBIT by $0.9m. If the project is financed by a rights issue of 2m shares at $1.50 each, what will EPS be?",
      options: ["48.0 cents", "31.2 cents", "42.4 cents", "38.4 cents"],
      answer: 3,
      wrong: {
        0: "This leaves out the 2m new shares from the rights issue.",
        1: "This leaves out the $0.9m the project adds to PBIT.",
        2: "This takes tax off PBIT but forgets to deduct the interest."
      },
      why: "Shares after the issue = 8m + 2m = 10m. Profit after tax = ($4.4m + $0.9m - $0.5m) x 0.80 = $3.84m. EPS = $3.84m ÷ 10m = 38.4 cents.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-07", o: "e3c", type: "num", marks: 2, diff: 2,
      stem: "Felvarrow Co has sales of $20m, variable costs of $12m and fixed operating costs of $5m. What is its operating gearing, measured as contribution ÷ PBIT? Give your answer to two decimal places.",
      answer: { value: 2.67, dp: 2, unit: "times" },
      steps: [
        "Contribution = $20m - $12m = $8m.",
        "PBIT = $8m - $5m = $3m.",
        "Operating gearing = $8m ÷ $3m = 2.67 times."
      ],
      why: "Contribution ÷ PBIT shows how far fixed operating costs magnify changes in sales: a 1% change in sales moves PBIT by about 2.67%.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-08", o: "e3c", type: "num", marks: 2, diff: 3,
      stem: "Garvennick Co has PBIT of $4.0m and interest of $1.0m. Its PBIT is expected to rise by 10% next year, with interest unchanged. By what percentage will its profit after interest rise? Give your answer to two decimal places.",
      answer: { value: 13.33, dp: 2, unit: "%" },
      steps: [
        "New PBIT = $4.0m x 1.10 = $4.4m.",
        "Profit after interest rises from $4.0m - $1.0m = $3.0m to $4.4m - $1.0m = $3.4m.",
        "Rise = ($3.4m - $3.0m) ÷ $3.0m x 100 = 13.33%."
      ],
      why: "Fixed interest magnifies the change: the multiplier is PBIT ÷ (PBIT - interest) = 4.0 ÷ 3.0, so a 10% rise in PBIT gives a 13.33% rise after interest (and in EPS).",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-09", o: "e3c", type: "num", marks: 2, diff: 3,
      stem: "Marvellan Co has 6m ordinary shares and interest of $0.4m. To raise $3m it can issue 9% loan notes, or 1.5m new shares in a rights issue. At what level of PBIT would EPS be the same under both options? Give your answer in $'000 to the nearest whole number.",
      answer: { value: 1750, dp: 0, unit: "$'000" },
      steps: [
        "Debt: interest = $0.4m + 9% x $3m = $0.67m, with 6m shares. Equity: interest $0.4m, with 7.5m shares.",
        "Tax at the same rate cancels, so set (P - 0.67) ÷ 6 = (P - 0.40) ÷ 7.5.",
        "7.5P - 5.025 = 6P - 2.40, so 1.5P = 2.625 and P = $1.75m.",
        "PBIT = $1,750,000, or 1,750 in $'000."
      ],
      why: "At the indifference point both options give the same EPS. Above it debt gives the higher EPS, because extra profit is shared among fewer shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-10", o: "e3c", type: "num", marks: 2, diff: 2,
      stem: "Hallovane Co can lease a machine for 4 years at $20,000 a year, paid at the end of each year. The lease payments are tax-deductible at 30%, with the relief received in the same year as each payment. Its pre-tax cost of borrowing is 10%. What is the present value of the after-tax cost of leasing? Use the annuity factor from the tables and give your answer to the nearest $.",
      answer: { value: 47418, dp: 0, unit: "$" },
      steps: [
        "After-tax payment = $20,000 x (1 - 0.30) = $14,000 a year.",
        "After-tax cost of borrowing = 10% x (1 - 0.30) = 7%.",
        "4-year annuity factor at 7%, from the tables = 3.387.",
        "PV = $14,000 x 3.387 = $47,418."
      ],
      why: "Leasing is compared with borrowing to buy, so its after-tax cash flows are discounted at the after-tax cost of borrowing, not the WACC.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-11", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Danvelle Co expects its EPS to rise from 40 cents to 45 cents if it finances a new project with loan notes. Its shares now trade on a P/E ratio of 12, but analysts expect the market to apply a P/E ratio of 10 to the riskier earnings. If they are right, what happens to the share price?",
      options: [
        "It rises by 60 cents",
        "It falls by 30 cents",
        "It rises by 5 cents",
        "It falls by 80 cents"
      ],
      answer: 1,
      wrong: {
        0: "This keeps the P/E ratio at 12: 45 cents x 12 = $5.40, against $4.80 now.",
        2: "This is the rise in EPS, not the change in the share price.",
        3: "This applies the new P/E ratio to the old EPS: 40 cents x 10 = $4.00."
      },
      why: "Share price = EPS x P/E ratio. Now: 40 cents x 12 = $4.80. After the loan: 45 cents x 10 = $4.50, a fall of 30 cents. Higher EPS from debt need not raise shareholder wealth if the market values the riskier earnings at a lower multiple.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-12", o: "e3c", type: "mr", marks: 2, diff: 2,
      stem: "Quarravel Co will finance a new project by issuing loan notes rather than shares. Compared with a share issue, which TWO results are most likely?",
      options: [
        "A higher EPS if PBIT is well above the indifference point",
        "Higher interest cover",
        "A fall in financial gearing",
        "A rise in the variability of EPS",
        "Dilution of existing shareholders' control"
      ],
      answer: [0, 3],
      wrong: {
        1: "More interest lowers interest cover.",
        2: "More debt raises financial gearing.",
        4: "Debt carries no votes; a share issue to new investors dilutes control."
      },
      why: "Debt adds fixed interest but no shares: above the indifference point EPS is higher, but it varies more with PBIT because of the fixed charge.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-13", o: "e3c", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the kind of gearing it describes.",
      rows: [
        "Measured as contribution ÷ PBIT",
        "Rises when fixed-interest debt replaces equity",
        "Caused by high fixed production costs",
        "Measured as prior charge capital ÷ equity"
      ],
      cols: ["Operating gearing", "Financial gearing"],
      answer: [0, 1, 0, 1],
      why: "Operating gearing reflects fixed operating costs and how PBIT moves with sales; financial gearing reflects fixed-return finance and how profit after interest moves with PBIT.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-14", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about appraising a new loan. 1: A cash flow forecast shows whether the company can meet its interest and repayments when they fall due. 2: If the loan raises EPS, it must raise the share price. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: higher financial risk may lower the P/E ratio, so the share price need not rise.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is right: ratios use profit, but interest and repayments are paid in cash."
      },
      why: "A cash flow forecast tests whether payments can be met on time. Higher EPS is not enough for wealth: the market may value the riskier earnings at a lower multiple.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-15", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason why a company might lease an asset rather than borrow to buy it?",
      options: [
        "The lessor may be able to use tax relief the company cannot use",
        "The lessor may carry the risk of the asset becoming obsolete",
        "Leasing always has a lower present value cost than buying",
        "Leasing may be available when a bank loan is not"
      ],
      answer: 2,
      wrong: {
        0: "If the company has too little taxable profit, a lessor may pass on tax benefits in lower payments.",
        1: "With a short lease, the lessor keeps the risk of the asset going out of date.",
        3: "Lessors keep ownership of the asset as security, so they may lend when banks will not."
      },
      why: "Leasing is not always cheaper; the after-tax PV of each option must be worked out. The other three are genuine reasons to lease.",
      rev: ["solve", "fact"]
    },
    // e3d: the cost of capital, company value and project-specific rates
    {
      id: "e3d-01", o: "e3d", type: "num", marks: 2, diff: 2,
      stem: "Larkavel Co, a quoted engineering company, has an equity beta of 1.40. Its market values are equity 70% and debt 30% of its total finance. Corporation tax is 25% and its debt can be taken as risk-free. What is its asset beta? Give your answer to two decimal places.",
      answer: { value: 1.06, dp: 2, unit: "" },
      steps: [
        "Vd(1 - T) = 30 x 0.75 = 22.5.",
        "βa = Ve ÷ (Ve + Vd(1 - T)) x βe = 70 ÷ (70 + 22.5) x 1.40.",
        "βa = 70 ÷ 92.5 x 1.40 = 1.06."
      ],
      why: "Ungearing removes the effect of Larkavel's debt from its equity beta, leaving the asset beta, which measures business risk only. With a debt beta of nil, the second term of the formula drops out.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-02", o: "e3d", type: "num", marks: 2, diff: 2,
      stem: "A project's business risk is measured by an asset beta of 0.90. The company undertaking it is financed 60% by equity and 40% by debt at market values. Corporation tax is 25% and debt is risk-free. What equity beta should be used for the project? Give your answer to two decimal places.",
      answer: { value: 1.35, dp: 2, unit: "" },
      steps: [
        "βe = βa x (Ve + Vd(1 - T)) ÷ Ve.",
        "Ve + Vd(1 - T) = 60 + 40 x 0.75 = 90.",
        "βe = 0.90 x 90 ÷ 60 = 1.35."
      ],
      why: "Regearing adds back the financial risk of the company's own capital structure, so the beta reflects the risk its shareholders will carry.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-03", o: "e3d", type: "num", marks: 2, diff: 1,
      stem: "A project's regeared equity beta is 1.24. The risk-free rate is 3% and the expected return on the market is 8%. What is the project's cost of equity? Give your answer as a percentage to two decimal places.",
      answer: { value: 9.2, dp: 2, unit: "%" },
      steps: [
        "Market risk premium = 8% - 3% = 5%.",
        "ke = Rf + βe(E(rm) - Rf) = 3% + 1.24 x 5% = 9.20%."
      ],
      why: "The CAPM prices systematic risk: the risk-free rate plus the equity beta times the market risk premium, E(rm) - Rf.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3d-04", o: "e3d", type: "mc", marks: 2, diff: 3,
      stem: "Norvallen Co plans a project in a new industry. A quoted company in that industry has an equity beta of 1.50 and is financed by equity and debt in the ratio 2:1 at market values. Norvallen is financed by equity and debt in the ratio 4:1. Tax is 20%, debt is risk-free, Rf is 4% and E(rm) is 9%. What cost of equity should Norvallen use for the project?",
      options: ["10.43%", "11.50%", "9.36%", "10.25%"],
      answer: 0,
      wrong: {
        1: "This uses the proxy's equity beta of 1.50 without ungearing and regearing.",
        2: "This uses the asset beta (1.07) without regearing to Norvallen's gearing.",
        3: "This ungears and regears without the (1 - T) adjustment to debt."
      },
      why: "βa = 2 ÷ (2 + 1 x 0.8) x 1.50 = 1.071. βe = 1.071 x (4 + 1 x 0.8) ÷ 4 = 1.286. ke = 4% + 1.286 x 5% = 10.43%.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-05", o: "e3d", type: "num", marks: 2, diff: 2,
      stem: "For a new project, Ostravel Co has estimated a cost of equity of 12.4% from a regeared beta. Its pre-tax cost of debt is 6% and corporation tax is 20%. It is financed 70% by equity and 30% by debt at market values, and the project will not change this. What is the project-specific WACC? Give your answer as a percentage to two decimal places.",
      answer: { value: 10.12, dp: 2, unit: "%" },
      steps: [
        "After-tax cost of debt = 6% x (1 - 0.20) = 4.8%.",
        "WACC = 0.70 x 12.4% + 0.30 x 4.8%.",
        "WACC = 8.68% + 1.44% = 10.12%."
      ],
      why: "The project's own cost of equity is combined with the after-tax cost of debt, weighted by the company's market value gearing, which the project leaves unchanged.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-06", o: "e3d", type: "num", marks: 2, diff: 3,
      stem: "Pembrenna Co has an equity beta of 1.30 and a debt beta of 0.10. The market value of its equity is $600m and of its debt $300m. Corporation tax is 25%. Using the asset beta formula, what is its asset beta? Give your answer to two decimal places.",
      answer: { value: 0.97, dp: 2, unit: "" },
      steps: [
        "Vd(1 - T) = $300m x 0.75 = $225m; Ve + Vd(1 - T) = $825m.",
        "Equity part = 600 ÷ 825 x 1.30 = 0.9455.",
        "Debt part = 225 ÷ 825 x 0.10 = 0.0273.",
        "βa = 0.9455 + 0.0273 = 0.97."
      ],
      why: "When debt carries some systematic risk, the asset beta is the weighted average of the equity and debt betas, with debt weighted after tax.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-07", o: "e3d", type: "mc", marks: 2, diff: 2,
      stem: "Rillavant Co expects cash flows of $12m a year in perpetuity, discounted at its WACC of 10%. If a change in financing lowered its WACC to 8%, with the same cash flows, what would the company be worth?",
      options: ["$120m", "$132m", "$150m", "$600m"],
      answer: 2,
      wrong: {
        0: "This is the value at the old WACC of 10%.",
        1: "This adds 10% to the old value instead of discounting at the new rate.",
        3: "This discounts at the 2% fall in the WACC instead of at the new WACC."
      },
      why: "Value = cash flow ÷ WACC for a perpetuity: $12m ÷ 0.08 = $150m. A lower cost of capital raises the present value of the same cash flows.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-08", o: "e3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO conditions must hold for a company's current WACC to be a suitable discount rate for a new project?",
      options: [
        "The project has the same business risk as the company's existing operations",
        "The project is financed wholly by new debt",
        "The project's financing leaves the company's capital structure unchanged",
        "The project is large compared with the company",
        "The project is in a new industry"
      ],
      answer: [0, 2],
      wrong: {
        1: "All-debt finance would change the gearing, and so the cost of equity and the WACC.",
        3: "The project must be small, so that it does not change the company's risk or cost of capital.",
        4: "A new industry means different business risk, which the current WACC does not reflect."
      },
      why: "The WACC reflects the company's present business and financial risk. It suits a project only if neither changes, and the project is small enough not to alter them.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-09", o: "e3d", type: "mc", marks: 2, diff: 2,
      stem: "Tobias, the analyst at Kelvarra Co, a supermarket, is appraising a project to build a wind farm. Why should he not discount it at Kelvarra's own WACC?",
      options: [
        "The WACC ignores the cost of debt",
        "The wind farm's systematic risk differs from the supermarket business",
        "The WACC is always lower than the project-specific rate",
        "Only the CAPM includes tax relief on interest"
      ],
      answer: 1,
      wrong: {
        0: "The WACC includes the after-tax cost of debt.",
        2: "A project-specific rate can be higher or lower than the WACC, depending on its risk.",
        3: "Tax relief on interest is in the WACC; the CAPM gives only the cost of equity."
      },
      why: "Kelvarra's WACC reflects the business risk of retailing. A wind farm has different systematic risk, so a rate from a proxy beta, via the CAPM, fits it better.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-10", o: "e3d", type: "match", marks: 2, diff: 2,
      stem: "In finding a project-specific cost of equity, match each step to the data it uses.",
      rows: [
        "Ungearing the proxy's equity beta",
        "Regearing to find the project's equity beta",
        "Finding the project's cost of equity"
      ],
      cols: ["The proxy company's gearing", "The investing company's gearing", "The risk-free rate and market return"],
      answer: [0, 1, 2],
      why: "The proxy's own gearing is removed to give the asset beta; the investor's gearing is added back; the CAPM then needs Rf and E(rm).",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-11", o: "e3d", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is NOT a limitation of using a proxy company's beta to find a project's cost of equity?",
      options: [
        "The proxy may have different operating gearing from the project",
        "Betas are estimated from past returns and may change",
        "The proxy's other activities may carry different risks",
        "The CAPM ignores the project's systematic risk"
      ],
      answer: 3,
      wrong: {
        0: "Different fixed operating costs give different business risk, so this is a real limitation.",
        1: "Historic betas may not hold in future, which is a real limitation.",
        2: "A proxy rarely does only what the project does, so this is a real limitation."
      },
      why: "The CAPM measures exactly the project's systematic risk, through its beta; that is why it is used. The other three weaken the estimate of that beta.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-12", o: "e3d", type: "num", marks: 2, diff: 3,
      stem: "Sandravel Co, which has no debt, plans a project in a new industry. A quoted company in that industry has an equity beta of 1.75, equal market values of equity and debt, and risk-free debt. Tax is 30%, Rf is 5% and E(rm) is 11%. What cost of equity should Sandravel use for the project? Give your answer as a percentage to two decimal places.",
      answer: { value: 11.18, dp: 2, unit: "%" },
      steps: [
        "βa = 50 ÷ (50 + 50 x 0.70) x 1.75 = 50 ÷ 85 x 1.75 = 1.0294.",
        "Sandravel has no debt, so the project's equity beta equals the asset beta: 1.0294.",
        "ke = 5% + 1.0294 x (11% - 5%) = 5% + 6.18% = 11.18%."
      ],
      why: "An all-equity company's shareholders bear business risk only, so the ungeared asset beta is the beta to use in the CAPM.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-13", o: "e3d", type: "mc", marks: 2, diff: 2,
      stem: "Wenvarra Co, whose gearing is 20% debt at market value, will finance a large expansion of its existing business wholly with new loans, raising its gearing to 55%. Why may its current WACC be unsuitable for appraising the expansion?",
      options: [
        "The expansion has a different business risk",
        "The rise in gearing will change the cost of equity and debt",
        "Loans have no cost once tax relief is taken",
        "The WACC can only appraise projects financed by equity"
      ],
      answer: 1,
      wrong: {
        0: "It is an expansion of the existing business, so business risk is unchanged.",
        2: "Loans still cost kd(1 - T), which is positive.",
        3: "The WACC assumes finance in the existing proportions, not equity alone."
      },
      why: "The WACC assumes the capital structure stays the same. A large debt-financed project changes gearing, so the costs of equity and debt, and the WACC, change too.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-14", o: "e3d", type: "mc", marks: 2, diff: 2,
      stem: "When a proxy company's equity beta is ungeared, which values of its equity and debt should be used?",
      options: [
        "Book values, because they are audited",
        "Nominal values, because they are fixed",
        "Market values, because they reflect investors' view of risk",
        "Replacement values, because they are current"
      ],
      answer: 2,
      wrong: {
        0: "Book values reflect history, not the risk and claims investors price today.",
        1: "Nominal values ignore how investors currently value the securities.",
        3: "Replacement values apply to assets, not to a company's equity and debt."
      },
      why: "Betas come from market returns, and the asset beta formula weights equity and debt by their market values, as the WACC does.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3d-15", o: "e3d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the cost of capital and project appraisal true or false?",
      rows: [
        "A company's value falls if its cost of capital rises with its cash flows unchanged.",
        "An asset beta is always higher than the same company's equity beta.",
        "The CAPM gives a project-specific cost of equity from the project's systematic risk.",
        "A project with higher business risk than the company should be appraised at a lower rate."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Value is cash flows discounted at the cost of capital. Gearing adds risk, so the equity beta is at least the asset beta. The CAPM prices systematic risk. Higher risk needs a higher rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "e3c-16", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Rushmere Co's finance director must report its gearing to the bank, measured as debt ÷ equity at book value. Extracts from the statement of financial position are shown below. The overdraft is a short-term facility and is not part of Rushmere's long-term finance. What is Rushmere's gearing on the bank's measure?",
      table: {
        caption: "Rushmere Co: extracts from the statement of financial position",
        head: ["Item", "$m"],
        rows: [
          ["Ordinary shares of $0.50 each", "10.0"],
          ["Retained earnings", "22.0"],
          ["6% loan notes, redeemable in 2032", "12.0"],
          ["Bank loan, repayable in 2030", "4.0"],
          ["Trade payables", "7.0"],
          ["Overdraft", "1.5"]
        ]
      },
      options: ["54.7%", "76.6%", "50.0%", "33.3%"],
      answer: 2,
      wrong: { 0: "This includes the overdraft, which is short-term finance and is left out unless the question says it is used as long-term finance.", 1: "This adds the trade payables and the overdraft; gearing measures long-term debt, not current liabilities.", 3: "This is debt ÷ (debt + equity), $16m ÷ $48m; the bank asked for debt ÷ equity." },
      why: "Debt = loan notes $12m + bank loan $4m = $16m. Equity = share capital $10m + retained earnings $22m = $32m. Gearing = $16m ÷ $32m = 50.0%.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-17", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Kestrel Co has ordinary share capital of $10m, in shares with a nominal value of $0.25 each, and reserves of $35m. Its shares are quoted at $2.50. It also has $30m (nominal) of 5% loan notes, which are quoted at $92 per $100 nominal. The board wants to compare Kestrel's gearing with the sector's. What is Kestrel's gearing, measured as debt ÷ equity at market values?",
      options: ["27.6%", "30.0%", "110.4%", "21.6%"],
      answer: 0,
      wrong: { 1: "This values the loan notes at nominal; at $92 per $100 their market value is $27.6m.", 2: "This takes the $10m of share capital as 10m shares; there are $10m ÷ $0.25 = 40m shares.", 3: "This is debt ÷ (debt + equity), $27.6m ÷ $127.6m; the question asks for debt ÷ equity." },
      why: "Equity = 40m shares x $2.50 = $100m; reserves are not added, as the share price already values them. Debt = $30m x 0.92 = $27.6m. Gearing = $27.6m ÷ $100m = 27.6%.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-18", o: "e3c", type: "mc", marks: 2, diff: 3,
      stem: "Tolland Co has 20m ordinary shares quoted at $3.20, 16m 6% preference shares of $0.50 each quoted at $0.45, and $20m (nominal) of 7% loan notes quoted at $105 per $100 nominal. Its loan agreement measures gearing as prior charge capital ÷ (prior charge capital + ordinary equity), at market values. What is Tolland's gearing on this measure?",
      options: ["44.1%", "24.7%", "30.4%", "30.6%"],
      answer: 3,
      wrong: { 0: "This is prior charge capital ÷ ordinary equity; the agreement adds equity to the denominator.", 1: "This leaves out the preference shares, which are prior charge capital.", 2: "This takes the preference shares and loan notes at nominal value; the agreement uses market values." },
      why: "Preference shares = 16m x $0.45 = $7.2m; loan notes = $20m x 1.05 = $21.0m; prior charge capital = $28.2m. Equity = 20m x $3.20 = $64.0m. Gearing = 28.2 ÷ 92.2 = 30.6%.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-19", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Wendlow Co's statement of profit or loss for the year is summarised below. The finance director, Ahmed, wants to measure its operating gearing as contribution ÷ profit before interest and tax, to show the bank how sensitive profit is to sales. What is Wendlow's operating gearing on this measure?",
      table: {
        caption: "Wendlow Co: statement of profit or loss",
        head: ["Item", "$m"],
        rows: [
          ["Revenue", "20.0"],
          ["Variable cost of sales", "(9.0)"],
          ["Variable selling and distribution costs", "(2.0)"],
          ["Fixed operating costs", "(5.0)"],
          ["Operating profit", "4.0"],
          ["Interest", "(1.0)"],
          ["Profit before tax", "3.0"]
        ]
      },
      options: ["2.75 times", "2.25 times", "3.00 times", "0.45 times"],
      answer: 1,
      wrong: { 0: "This leaves out the variable selling and distribution costs; contribution is revenue less all variable costs.", 2: "This divides by profit before tax; operating gearing uses profit before interest and tax, $4.0m.", 3: "This is fixed costs ÷ variable costs, a different measure from the one Ahmed asked for." },
      why: "Contribution = $20.0m - $9.0m - $2.0m = $9.0m. Operating gearing = $9.0m ÷ $4.0m (the operating profit given) = 2.25 times: a 1% change in revenue changes PBIT by about 2.25%.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3c-20", o: "e3c", type: "mc", marks: 2, diff: 2,
      stem: "Bramcote Co has ordinary share capital of $6m, made up of shares with a nominal value of $0.50 each, and $4m of 5% preference shares. Its profit after tax for the year is $4.4m. The directors want to compare Bramcote's earnings per share with the sector average of 30 cents before deciding how to finance an expansion. What is Bramcote's earnings per share for the year?",
      options: ["70.0 cents", "36.7 cents", "35.0 cents", "73.3 cents"],
      answer: 2,
      wrong: { 0: "This takes the $6m of share capital as 6m shares; there are $6m ÷ $0.50 = 12m shares.", 1: "This leaves the $0.2m preference dividend in the earnings for ordinary shareholders.", 3: "This makes both mistakes: 6m shares and no deduction for the preference dividend." },
      why: "Shares = $6m ÷ $0.50 = 12m. Earnings for ordinary shareholders = $4.4m - (5% x $4m) = $4.2m. EPS = $4.2m ÷ 12m = 35.0 cents.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-e3-01", area: "e", o: ["e3c", "e3a"],
      scenario: "Corvanna Co needs a new packing machine costing $400,000, which will last four years and have no scrap value. The board has already decided that the machine is worth having and must now decide how to finance it. It can borrow $400,000 at a pre-tax rate of 8% to buy the machine, or lease it for four years at $112,000 a year, payable at the end of each year. Corporation tax is 25%; for simplicity, tax is paid or saved in the same year as the cash flow that gives rise to it. If Corvanna buys, it can claim tax-allowable depreciation at 25% a year on a reducing balance, with a balancing allowance in year 4. Corvanna's WACC is 11%. Its statement of financial position shows equity of $3.0m and long-term debt of $1.2m, and its existing loan agreement limits gearing (debt ÷ equity at book value) to 60%.",
      items: [
        {
          id: "mtq-e3-01-1", type: "mc", marks: 2, diff: 1,
          stem: "If Corvanna borrows to buy the machine, how much tax will it save in total over the four years from tax-allowable depreciation, before discounting?",
          options: ["$25,000", "$300,000", "$100,000", "$400,000"],
          answer: 2,
          wrong: {
            0: "This is the tax saved in year 1 only ($100,000 x 25%).",
            1: "This is the cost less 25%, not the tax saved on the allowances.",
            3: "This is the total of the allowances, not the tax they save."
          },
          why: "With no scrap value, the reducing balance allowances and the year 4 balancing allowance add up to the full cost of $400,000, so they save 25% x $400,000 = $100,000 of tax in total.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-01-2", type: "num", marks: 2, diff: 2,
          stem: "What is the present value of the after-tax cost of leasing, discounted at the after-tax cost of borrowing? Use the annuity factor from the tables and give your answer to the nearest $.",
          answer: { value: 291060, dp: 0, unit: "$" },
          steps: [
            "After-tax lease payment = $112,000 x (1 - 0.25) = $84,000 a year, years 1-4.",
            "After-tax cost of borrowing = 8% x 0.75 = 6%; 4-year annuity factor at 6%, from the tables = 3.465.",
            "PV = $84,000 x 3.465 = $291,060."
          ],
          why: "Each lease payment is tax-deductible, so its cost is the payment less 25% tax relief; an equal annual sum is discounted with the annuity factor.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e3-01-3", type: "num", marks: 2, diff: 2,
          stem: "If Corvanna borrows to buy the machine, how much tax will it save in year 2 from tax-allowable depreciation? Give your answer to the nearest $.",
          answer: { value: 18750, dp: 0, unit: "$" },
          steps: [
            "Year 1 allowance = $400,000 x 25% = $100,000; written-down value $300,000.",
            "Year 2 allowance = $300,000 x 25% = $75,000.",
            "Tax saved in year 2 = $75,000 x 25% = $18,750."
          ],
          why: "Reducing balance allowances are 25% of the written-down value each year, and each saves tax at 25% in the year it is claimed here.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e3-01-4", type: "num", marks: 2, diff: 1,
          stem: "If Corvanna borrows the $400,000, what will its gearing be, measured as debt ÷ equity at book value? Give your answer as a percentage to two decimal places.",
          answer: { value: 53.33, dp: 2, unit: "%" },
          steps: [
            "Debt = $1.2m + $0.4m = $1.6m; equity is unchanged at $3.0m.",
            "Gearing = $1.6m ÷ $3.0m x 100 = 53.33%."
          ],
          why: "Borrowing adds to debt but not to equity, so gearing rises from 40% to 53.33%, still inside the 60% limit.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e3-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Corvanna's lease or buy decision true or false?",
          rows: [
            "The cash the machine earns from packing is left out, because it is the same under both options.",
            "If Corvanna buys, the tax saved on tax-allowable depreciation is a cash inflow of buying.",
            "When buying, the loan interest must also be deducted as a separate cash flow.",
            "Corvanna should choose the option with the higher present value of cost."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 1],
          why: "Only the cash flows that differ are compared. Tax relief on depreciation belongs to buying. Discounting at the cost of borrowing already allows for interest, so it is not counted again. The lower PV of cost wins.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-e3-02", area: "e", o: ["e3c", "e1e", "e2a", "e4d"],
      scenario: "Pennard Co, a listed maker of office furniture, plans a $12m expansion of its main factory. Extracts from its latest financial statements are shown below. All of Pennard's cost of sales and its selling and distribution costs are variable; its other operating costs are fixed. The bank overdraft is a short-term facility used to manage day-to-day cash. The chief executive, Rhys, has made two suggestions. First, because retained earnings stand at $30.0m, the expansion can be paid for out of retained earnings without new finance. Second, the cost of equity should be estimated with the dividend growth model, because Pennard has paid a rising dividend for many years. The finance director, Bethan, prefers to follow the pecking order: she would use internal funds first, then new borrowing, and would issue new shares only as a last resort. Pennard's bank requires gearing, measured as long-term debt ÷ equity at book value, to stay below 60%.",
      table: {
        caption: "Pennard Co: extracts from the latest financial statements",
        head: ["Item", "$m"],
        rows: [
          ["Revenue", "48.0"],
          ["Cost of sales", "(26.4)"],
          ["Selling and distribution costs", "(4.8)"],
          ["Other operating costs (fixed)", "(10.8)"],
          ["Operating profit", "6.0"],
          ["Finance costs", "(1.2)"],
          ["Ordinary shares of $0.50 each", "10.0"],
          ["Retained earnings", "30.0"],
          ["8% loan notes", "15.0"],
          ["Bank loan, repayable in five years", "5.0"],
          ["Trade payables", "6.2"],
          ["Bank overdraft", "1.8"],
          ["Cash", "0.4"]
        ]
      },
      items: [
        {
          id: "mtq-e3-02-1", type: "mc", marks: 2, diff: 1,
          stem: "What is Pennard's gearing on the bank's measure?",
          options: ["54.5%", "50.0%", "70.0%", "33.3%"],
          answer: 1,
          wrong: { 0: "This includes the overdraft, a short-term facility; the bank measures long-term debt.", 2: "This adds the trade payables and the overdraft; current liabilities are not part of gearing.", 3: "This is debt ÷ (debt + equity), $20m ÷ $60m; the bank uses debt ÷ equity." },
          why: "Long-term debt = $15.0m + $5.0m = $20.0m. Equity = $10.0m + $30.0m = $40.0m. Gearing = $20.0m ÷ $40.0m = 50.0%.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-02-2", type: "num", marks: 2, diff: 2,
          stem: "What is Pennard's operating gearing, measured as contribution ÷ operating profit? Give your answer in times to two decimal places.",
          answer: { value: 2.8, dp: 2, unit: "times" },
          steps: [
            "Contribution = revenue less all variable costs = $48.0m - $26.4m - $4.8m = $16.8m.",
            "Operating gearing = $16.8m ÷ $6.0m = 2.80 times."
          ],
          why: "Contribution deducts every variable cost, including the variable selling and distribution costs; leaving those in would give 3.60 times. The operating profit given is the PBIT to use.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-02-3", type: "mr", marks: 2, diff: 1,
          stem: "Which TWO of the following are correct responses to Rhys's first suggestion?",
          options: [
            "Retained earnings are part of equity, not a fund of cash",
            "Pennard has only $0.4m of cash and is using an overdraft",
            "Retained earnings can be spent once shareholders approve it",
            "Retained earnings cost nothing, as no dividend is paid on them"
          ],
          answer: [0, 1],
          wrong: { 2: "No approval turns a reserve into cash: the profits retained have already been invested in assets.", 3: "Retained earnings have an opportunity cost: shareholders gave up dividends and expect the cost of equity on them." },
          why: "Retained earnings record profits kept in the business since it began; they are matched by assets, not by cash. Pennard's cash is $0.4m, so the $12m must come from new finance or released working capital.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-02-4", type: "mr", marks: 2, diff: 2,
          stem: "Which THREE of the following are limitations of the dividend growth model for estimating Pennard's cost of equity?",
          options: [
            "It assumes dividends will grow at a constant rate for ever",
            "It needs a share price, and Pennard's shares are not quoted",
            "Past growth may not continue, and future growth is hard to estimate",
            "It ignores whether enough profit is retained to fund the growth",
            "It cannot be used by a company that pays dividends",
            "It always gives a cost of equity below the cost of debt"
          ],
          answer: [0, 2, 3],
          wrong: { 1: "Pennard is listed, so its ex-div share price is available.", 4: "The model needs a dividend record; it is companies that pay no dividends that it cannot handle.", 5: "Shareholders carry more risk than lenders, so the cost of equity is above the cost of debt; nothing in the model reverses that." },
          why: "The model assumes constant growth for ever, rests on a growth estimate that past dividends may not support, and does not check that enough is retained, at a good enough return, to fund that growth. Small errors in g change the cost of equity a lot.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-02-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Bethan's preference for the pecking order true or false?",
          rows: [
            "Pecking order theory says that the order Bethan proposes gives Pennard its optimal capital structure.",
            "Internal funds come first because they need no issue costs and release no new information to investors.",
            "Issuing new shares last avoids the signal that managers think the shares are overvalued.",
            "Following the pecking order, Pennard would borrow before using its own cash."
          ],
          cols: ["True", "False"],
          answer: [1, 0, 0, 1],
          why: "Pecking order explains the order firms choose finance in, from information asymmetry and issue costs; it does not claim an optimal structure. Internal funds come first, then debt, and new equity last, because an issue may signal overvaluation.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-e3-01", area: "e", o: ["e3c", "e3a", "e3b"],
      scenario: "Sorvington Co makes kitchen equipment and is listed on a stock exchange. It plans to open a second factory, which will cost $12m and is expected to add $2.4m a year to profit before interest and tax (PBIT) from next year. The directors are considering two ways of raising the $12m. Option 1 is a rights issue of 4m new shares at $3.00 each; the current share price is $4.00. Option 2 is an issue of $12m of 7% loan notes, redeemable in eight years and secured on the new factory. Sorvington's existing 6% loan notes of $15m carry two covenants: interest cover must not fall below 4 times, and gearing, measured as debt ÷ equity at book value, must not exceed 60%. Sorvington has 20m ordinary shares in issue, and the book value of its equity is $40m. Corporation tax is 25%. The finance director expects the market to value next year's earnings at a price/earnings ratio of 12 if the rights issue goes ahead, but thinks that it might apply a lower ratio to the earnings if more debt is issued. The chief executive, Helena Marsh, favours the loan notes: 'Debt is much cheaper than equity, and the shareholders will see a higher EPS.' Some large shareholders have said that they may not be able to take up their rights in full. Ignore issue costs. Assume that the book value of equity rises by the amount raised by a rights issue and that next year's PBIT, before the new factory, will be the same as this year's.",
      table: {
        caption: "Sorvington Co: figures for the current year",
        head: ["Item", "$m"],
        rows: [
          ["PBIT", "9.10"],
          ["Interest on 6% loan notes", "(0.90)"],
          ["Profit before tax", "8.20"],
          ["Tax at 25%", "(2.05)"],
          ["Profit after tax", "6.15"],
          ["Book value of equity", "40.00"],
          ["6% loan notes", "15.00"]
        ]
      },
      items: [
        {
          id: "cr-e3-01-1", type: "fill", marks: 6, diff: 2, unit: "Next year",
          stem: "Calculate the following for next year under each financing option, including the new factory's PBIT.",
          lines: [
            { t: "Earnings per share", head: true },
            { t: "Option 1, rights issue (cents, one decimal place)", gap: { value: 33.1, dp: 1 } },
            { t: "Option 2, loan notes (cents, one decimal place)", gap: { value: 36.6, dp: 1 } },
            { t: "Gearing, debt ÷ equity at book value", head: true },
            { t: "Option 1, rights issue (%, one decimal place)", gap: { value: 28.8, dp: 1 } },
            { t: "Option 2, loan notes (%, one decimal place)", gap: { value: 67.5, dp: 1 } },
            { t: "Interest cover", head: true },
            { t: "Option 1, rights issue (times, two decimal places)", gap: { value: 12.78, dp: 2 } },
            { t: "Option 2, loan notes (times, two decimal places)", gap: { value: 6.61, dp: 2 } }
          ],
          steps: [
            "PBIT next year = $9.1m + $2.4m = $11.5m.",
            "Option 1: interest $0.9m; profit after tax = ($11.5m - $0.9m) x 0.75 = $7.95m; shares 20m + 4m = 24m; EPS = $7.95m ÷ 24m = 33.1 cents.",
            "Option 2: interest = $0.9m + 7% x $12m = $1.74m; profit after tax = ($11.5m - $1.74m) x 0.75 = $7.32m; EPS = $7.32m ÷ 20m = 36.6 cents.",
            "Option 1 gearing = $15m ÷ ($40m + $12m) x 100 = 28.8%.",
            "Option 2 gearing = ($15m + $12m) ÷ $40m x 100 = 67.5%.",
            "Option 1 interest cover = $11.5m ÷ $0.9m = 12.78 times; Option 2 = $11.5m ÷ $1.74m = 6.61 times."
          ],
          why: "Debt adds interest but no shares, so it raises EPS and gearing and lowers interest cover; a rights issue adds shares and equity but no interest.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e3-01-2", type: "num", marks: 2, diff: 3,
          stem: "Calculate the level of PBIT at which the two options would give the same EPS. Give your answer in $'000 to the nearest whole number.",
          answer: { value: 5940, dp: 0, unit: "$'000" },
          steps: [
            "Option 1: interest $0.90m, 24m shares. Option 2: interest $1.74m, 20m shares.",
            "Tax at the same rate cancels: (P - 0.90) ÷ 24 = (P - 1.74) ÷ 20.",
            "20P - 18.0 = 24P - 41.76, so 4P = 23.76 and P = $5.94m.",
            "PBIT = $5,940,000, or 5,940 in $'000."
          ],
          why: "Above the indifference point, debt gives the higher EPS; below it, equity does. Expected PBIT of $11.5m is well above $5.94m.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-e3-01-3", type: "num", marks: 2, diff: 1,
          stem: "Calculate the theoretical ex-rights price per share if Option 1 goes ahead. Give your answer in $ to two decimal places.",
          answer: { value: 3.83, dp: 2, unit: "$" },
          steps: [
            "Value before the issue = 20m x $4.00 = $80m; cash raised = 4m x $3.00 = $12m.",
            "Shares after the issue = 24m.",
            "TERP = ($80m + $12m) ÷ 24m = $3.83."
          ],
          why: "The theoretical ex-rights price is the market value of the shares before the issue plus the cash raised, divided by the shares in issue after it.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-e3-01-4", type: "write", marks: 6, diff: 2,
          stem: "Evaluate which financing option Sorvington Co should choose, discussing the effects of each on financial risk and shareholder wealth. Use the scenario, and your answers to tasks 1 to 3 where they help.",
          guide: [
            { p: "Option 2 gives the higher EPS (own task 1 figures: 36.6 cents against 33.1 cents), because expected PBIT of $11.5m is well above the $5.94m indifference point.", m: 1 },
            { p: "Option 1 still raises EPS above this year's 30.75 cents ($6.15m ÷ 20m), so the rights issue does not dilute earnings below today's level.", m: 1 },
            { p: "Option 2 raises gearing above the 60% covenant (own task 1 figure: 67.5%) on the existing loan notes: it breaches the covenant and is not possible unless the lenders agree.", m: 1 },
            { p: "A breach could let the existing lenders demand early repayment or raise their rate, or would need costly renegotiation.", m: 1 },
            { p: "Interest cover under Option 2 (6.61 times) stays above the 4-times covenant, and PBIT could fall by about 39% before it is breached, but cover is about half that under Option 1 (12.78 times).", m: 1 },
            { p: "Higher gearing adds financial risk: EPS will vary more with PBIT, and shareholders may require a higher return.", m: 1 },
            { p: "Higher EPS does not mean higher wealth: at a P/E of 12 the share price would be about $4.39 under Option 2, but a P/E below about 10.9 for the riskier earnings would take it below Option 1.", m: 1 },
            { p: "Under Option 1, at a P/E of 12 the share price would be about $3.98, above the TERP of $3.83, so shareholders who take up their rights gain.", m: 1 },
            { p: "If large shareholders cannot take up their rights, their control would be diluted; they could sell their rights, and the issue may need underwriting.", m: 1 },
            { p: "The factory secures the new loan notes, reducing Sorvington's debt capacity for later borrowing, and the notes must be repaid or refinanced in eight years.", m: 1 },
            { p: "A reasoned conclusion: Option 1 (or a mix, for example no more than $9m of new debt, which takes gearing to exactly 60%) is preferable, as Option 2 breaches the covenant.", m: 1 }
          ],
          model: "Option 2, the loan notes, gives the higher EPS next year: 36.6 cents against 33.1 cents for the rights issue. Both are above this year's 30.75 cents. The gap arises because the expected PBIT of $11.5m is far above the indifference point of $5.94m, so the extra profit is shared among 20m shares rather than 24m, and the fixed interest of $0.84m is small compared with the extra PBIT. On EPS alone, the chief executive is right.\n\nHowever, Option 2 would raise gearing to 67.5% of book equity, above the 60% limit in the covenant on the existing loan notes. Sorvington cannot issue the new debt without breaching that covenant unless the existing lenders agree, which they may do only for a higher rate or tighter terms; a breach could allow them to demand repayment. Interest cover of 6.61 times stays above the 4-times covenant (PBIT could fall by about 39% before that limit is reached), but it is about half the 12.78 times under Option 1. More debt adds financial risk: EPS would rise and fall more sharply with PBIT, and shareholders may demand a higher return. The higher EPS may not raise the share price. At a P/E of 12, Option 2 implies a price of about $4.39 against $3.98 under Option 1, but if the market applies a ratio below about 10.9 to the riskier earnings, Option 2 would leave shareholders worse off. The new loan notes would also use the factory as security, reducing Sorvington's capacity to borrow in future, and would have to be repaid or refinanced in eight years.\n\nOption 1 keeps gearing at a comfortable 28.8%. At a P/E of 12, the share price of about $3.98 is above the theoretical ex-rights price of $3.83, so shareholders who take up their rights gain. The main drawback is that some large shareholders may not be able to take up their rights; they could sell them, but their share of control would fall, and Sorvington may need the issue underwritten.\n\nOn balance, Sorvington should choose the rights issue, or a mix of equity and debt that keeps gearing within 60% (no more than $9m of new debt), because Option 2 breaches the existing covenant and adds risk that may cancel out its higher EPS.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e3-01-5", type: "write", marks: 4, diff: 2,
          stem: "Helena Marsh says that 'debt is much cheaper than equity'. Explain why the cost of debt is lower than the cost of equity, and why issuing more debt may nevertheless not make Sorvington's finance cheaper overall.",
          guide: [
            { p: "Lenders carry less risk than shareholders: interest is a contractual payment, whereas dividends are paid only if declared.", m: 1 },
            { p: "Lenders rank before shareholders in the creditor hierarchy on a winding up; the new notes would be secured on the factory, lowering their risk further.", m: 1 },
            { p: "Interest is tax-deductible, so the after-tax cost of the 7% notes is only 5.25%; dividends get no tax relief.", m: 1 },
            { p: "More debt raises the financial risk borne by shareholders, so the cost of equity rises, offsetting some or all of the benefit of cheaper debt.", m: 1 },
            { p: "At high gearing the costs of financial distress, covenants and a higher cost of new debt mean the WACC may rise rather than fall.", m: 1 },
            { p: "In Modigliani and Miller's theory without tax, the rise in the cost of equity exactly cancels the cheaper debt, so the WACC does not fall at all.", m: 1 },
            { p: "Sorvington would also breach its gearing covenant, which could raise the cost of its existing debt.", m: 1 }
          ],
          model: "Debt is cheaper than equity because lenders carry less risk than shareholders. Interest is a contractual payment that Sorvington must make whatever its profit, while dividends are paid only if the directors declare them. Lenders also rank ahead of shareholders in the creditor hierarchy if the company is wound up, and the new loan notes would be secured on the factory, which lowers their risk further. In addition, interest is tax-deductible, so the 7% notes would cost only 7% x 0.75 = 5.25% after tax, whereas dividends are paid out of taxed profit.\n\nBut cheap debt does not make finance cheaper overall in every case. Each extra slice of debt makes shareholders' returns more variable, because interest must be paid first, so shareholders require a higher return and the cost of equity rises, offsetting part of the saving. At high gearing, the risk of financial distress, tighter covenants and higher rates on new debt can make the weighted average cost of capital rise rather than fall. For Sorvington, the new notes would also breach the existing 60% gearing covenant, which could raise the cost of its existing debt.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
