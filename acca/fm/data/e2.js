// ACCA FM part E2: The cost of capital. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).e2 = {
  lessons: {
    e2a: {
      cap: "Growth model Ke",
      tldr: "The dividend growth model finds the return shareholders require from the share price, next year's dividend and a constant growth rate.",
      icon: "growth",
      points: [
        { h: "The idea", t: "A share is worth the present value of its future dividends. If dividends grow at a **constant rate g**, the price P0 and the dividends reveal the return shareholders require, the **cost of equity**." },
        { h: "The formula", t: "**ke = D0(1 + g) ÷ P0 + g**, where D0 is the dividend just paid. If next year's dividend D1 is given, use it directly: ke = D1 ÷ P0 + g. It is on the formulae sheet." },
        { h: "Ex-dividend price", t: "P0 must be **ex div**. A cum-div price includes a dividend about to be paid, which the formula already counts as D0, so deduct it first." },
        { h: "Growth from the past", t: "Average growth over n years: **g = (latest dividend ÷ dividend n years earlier)^(1/n) − 1**. Count the years of growth, not the dividends: from year 1 to year 5 is four years." },
        { h: "Gordon's growth", t: "**g = b x re**: b is the share of earnings retained and re the return earned on what is reinvested. More retained, or a better return on it, means faster growth." },
        { h: "Assumptions", t: "Dividends grow at a constant rate **forever**; g is below ke; investors are rational and share the same expectations; Gordon's version also assumes a constant retention ratio and return, and all-equity funding." },
        { h: "Strengths and weaknesses", t: "Simple and based on market data. But future growth is hard to estimate, the answer is very **sensitive to g**, and it cannot be used for a company that pays no dividends or has irregular ones." }
      ],
      visual: {
        kind: "compare", title: "Two ways to estimate g",
        cols: ["Historical growth", "Gordon's model"],
        rows: [
          { h: "Formula", cells: ["(D0 ÷ Dn)^(1/n) − 1", "g = b x re"] },
          { h: "Uses", cells: ["Past dividends", "Retention and return on reinvestment"] },
          { h: "Assumes", cells: ["The past trend continues", "Constant retention and return"] },
          { h: "Risk", cells: ["Past growth may not repeat", "Accounting return may differ from economic return"] }
        ]
      },
      terms: [
        { t: "Cost of equity", d: "The return shareholders require on their investment, which is the company's cost of using their money." },
        { t: "Dividend growth model", d: "A model that values a share as the present value of dividends growing at a constant rate, rearranged to find the cost of equity." },
        { t: "Ex div", d: "Describes a share price that no longer includes the right to a dividend just declared." },
        { t: "Cum div", d: "Describes a share price that still includes the right to a dividend about to be paid." },
        { t: "Retention ratio", d: "The share of earnings kept in the business rather than paid as dividends." }
      ],
      example: {
        scenario: "Holvexa Co has just paid a dividend of 24 cents. Four years ago it paid 18 cents. Its shares trade at $3.12 cum div, the 24-cent dividend not yet having been paid.",
        steps: [
          "Ex-div price: $3.12 - $0.24 = $2.88.",
          "Growth: four years of growth from 18 cents to 24 cents: g = (24 ÷ 18)^(1/4) - 1 = 0.0746, or 7.46%.",
          "D0(1 + g) = $0.24 x 1.0746 = $0.2579.",
          "ke = $0.2579 ÷ $2.88 + 0.0746 = 0.0896 + 0.0746 = 0.1642, or 16.4%."
        ],
        answer: "Holvexa's cost of equity is about 16.4%, using an ex-div price and four years of growth."
      },
      traps: [
        { wrong: "Use the price as quoted.", right: "Take off any dividend about to be paid: the formula needs an ex-div price." },
        { wrong: "Five dividends mean five years of growth.", right: "Five dividends span four years of growth; use n = 4." },
        { wrong: "D0 + g gives next year's dividend.", right: "D1 = D0 x (1 + g); do not add g to the dividend." },
        { wrong: "Forget to add g at the end.", right: "ke = dividend yield + g; the yield alone understates the return." },
        { wrong: "Grow a forecast D1 again.", right: "If next year's dividend is given, use it as it is." }
      ],
      check: {
        q: "In the dividend growth model, which share price should be used?",
        options: ["The cum-div price", "The ex-div price", "The nominal value"],
        answer: 1,
        why: "The model values dividends from next year on; a cum-div price also includes the dividend about to be paid."
      }
    },
    e2b: {
      cap: "Risk and the CAPM",
      tldr: "Diversification removes unsystematic risk, so the CAPM prices only systematic risk, measured by beta: ke = Rf + beta x (Rm − Rf).",
      icon: "chart",
      points: [
        { h: "Two kinds of risk", t: "**Unsystematic** risk is specific to one company (a strike, a lost customer). **Systematic** risk comes from the whole economy (interest rates, recession) and affects all shares." },
        { h: "Diversification", t: "Portfolio theory: combining shares whose returns do not move together cuts risk. With about 15-20 shares across sectors, **unsystematic risk is almost gone**; systematic risk remains." },
        { h: "What is rewarded", t: "A diversified investor bears only systematic risk, so the market rewards **only systematic risk**. The CAPM turns this into a required return." },
        { h: "Beta", t: "Beta measures a share's systematic risk against the market. **Beta 1**: moves with the market. **Above 1**: aggressive, more volatile. **Below 1**: defensive. A portfolio's beta is the weighted average." },
        { h: "The CAPM", t: "**E(ri) = Rf + beta x (E(rm) − Rf)**. Rf is the risk-free rate; E(rm) − Rf is the **market risk premium**. If the premium is given, do not deduct Rf again." },
        { h: "Assumptions", t: "Investors are **well diversified**, can borrow and lend at the risk-free rate, and plan for a **single period**; markets are perfect, with no taxes or transaction costs." },
        { h: "Strengths and weaknesses", t: "It prices risk explicitly and works without dividends. But beta comes from **past** data and may change, Rf and the market premium are hard to choose, and it is a one-period model." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Portfolio risk falls as more shares are held",
        x: "Number of shares held", y: "Risk (standard deviation, %)",
        series: [{ label: "Total risk of the portfolio", points: [[1, 30], [2, 24], [5, 18], [10, 15], [15, 13.5], [20, 13], [30, 12.5], [40, 12.2]] }],
        note: "The curve flattens at the level of systematic risk, which diversification cannot remove."
      },
      terms: [
        { t: "Systematic risk", d: "Risk from factors that affect the whole market, such as interest rates or a recession, which diversification cannot remove." },
        { t: "Unsystematic risk", d: "Risk specific to one company or industry, which can be removed by holding a diversified portfolio." },
        { t: "Beta", d: "A measure of a share's systematic risk compared with the market as a whole, whose beta is 1." },
        { t: "Capital asset pricing model", d: "A model giving the return required on a security as the risk-free rate plus beta times the market risk premium." },
        { t: "Market risk premium", d: "The extra return the market portfolio gives above the risk-free rate: E(rm) − Rf." },
        { t: "Risk-free rate", d: "The return on an investment with no risk, usually taken as the yield on short-term government debt." }
      ],
      example: {
        scenario: "Garzena Co's equity beta is 1.4. Short-term government bonds yield 3% and the market is expected to return 8.5%. Analysts quote a market risk premium for Garzena's market of 5.5%.",
        steps: [
          "Market risk premium = 8.5% - 3% = 5.5% (matches the quoted figure).",
          "ke = 3% + 1.4 x 5.5% = 3% + 7.7% = 10.7%.",
          "Trap: using the market return as the premium gives 3% + 1.4 x 8.5% = 14.9%, which is wrong.",
          "Garzena's beta above 1 means its required return is above the market's 8.5%."
        ],
        answer: "Garzena's cost of equity by the CAPM is 10.7%."
      },
      traps: [
        { wrong: "Beta x market return, plus Rf.", right: "Beta multiplies the premium, E(rm) − Rf, not the market return." },
        { wrong: "Deduct Rf from a premium already given.", right: "If the question gives the premium, use it as it is." },
        { wrong: "Investors are paid for total risk.", right: "Unsystematic risk can be diversified away, so only systematic risk earns a premium." },
        { wrong: "A beta below 1 means no risk.", right: "It means less systematic risk than the market; only Rf is risk-free." }
      ],
      check: {
        q: "Which risk can an investor remove by diversifying?",
        options: ["Systematic risk", "Unsystematic risk", "Interest rate risk across the economy"],
        answer: 1,
        why: "Company-specific risks offset each other in a diversified portfolio; risks affecting the whole market do not."
      }
    },
    e2c: {
      cap: "Cost of debt",
      tldr: "Debt costs I(1 − T) ÷ P0 if irredeemable and the after-tax IRR if redeemable; preference shares cost D ÷ P0, with no tax relief.",
      icon: "money",
      points: [
        { h: "Irredeemable debt", t: "**kd = I(1 − T) ÷ P0**: after-tax interest per $100 nominal over the **ex-interest** market price. Interest is tax-deductible, so the company's cost is below the lender's return." },
        { h: "Redeemable debt", t: "The after-tax cost is the **IRR** of: the market price (time 0, out), interest after tax (each year, in) and the redemption value (final year, in, **no tax**)." },
        { h: "Interpolation", t: "Find the NPV at two rates, one positive and one negative. **IRR = a + NPVa ÷ (NPVa − NPVb) x (b − a)**. The exam does not give this; the candidate works it." },
        { h: "Convertible debt", t: "The redemption value is the **higher** of the cash redemption value and the **conversion value**: shares per $100 x the expected share price at conversion, P0 x (1 + g)^n. Then find the IRR as for redeemable debt." },
        { h: "Preference shares", t: "**kp = D ÷ P0**, the fixed dividend over the ex-div price. **No tax adjustment**: preference dividends are paid from after-tax profit." },
        { h: "Bank debt", t: "A bank loan has no market price; its cost is the **interest rate x (1 − T)**, and its book value is used as its market value." },
        { h: "Ex interest", t: "As with shares, use a price **without** interest about to be paid: deduct the interest from a cum-interest price before using it." }
      ],
      visual: {
        kind: "compare", title: "Cost of each source",
        cols: ["How to find it", "Tax relief?"],
        rows: [
          { h: "Irredeemable debt", cells: ["I(1 − T) ÷ P0", "Yes"] },
          { h: "Redeemable debt", cells: ["IRR of after-tax flows", "Yes, on interest only"] },
          { h: "Convertible debt", cells: ["IRR, higher of cash and conversion", "Yes, on interest only"] },
          { h: "Preference shares", cells: ["D ÷ P0", "No"] },
          { h: "Bank loan", cells: ["Interest rate x (1 − T)", "Yes"] }
        ]
      },
      terms: [
        { t: "Cost of debt", d: "The return lenders require, after allowing for the tax relief the company gets on interest." },
        { t: "Irredeemable debt", d: "Debt that is never repaid, so the lender receives interest for ever." },
        { t: "Redeemable debt", d: "Debt that will be repaid on a set date, usually at par or at a premium." },
        { t: "Ex interest", d: "Describes a debt price that no longer includes the interest about to be paid." },
        { t: "Conversion value", d: "The value of the shares a convertible bond can be exchanged for: the number of shares times the share price." },
        { t: "Internal rate of return", d: "The discount rate at which the present value of a set of cash flows is nil." }
      ],
      example: {
        scenario: "Kenvaro Co's 5% loan notes are redeemable at $105 per $100 nominal in five years and trade at $97 ex interest. Tax is 20%. Use discount rates of 5% and 6%.",
        steps: [
          "After-tax interest = $5 x (1 - 0.20) = $4.00 a year.",
          "At 5%: -97 + 4.00 x 4.329 + 105 x 0.784 = -97 + 17.32 + 82.32 = +2.64.",
          "At 6%: -97 + 4.00 x 4.212 + 105 x 0.747 = -97 + 16.85 + 78.44 = -1.72.",
          "IRR = 5% + 2.64 ÷ (2.64 + 1.72) x 1% = 5.61%.",
          "The redemption value of $105 is not taxed: only interest gets tax relief."
        ],
        answer: "Kenvaro's after-tax cost of these loan notes is about 5.6%."
      },
      traps: [
        { wrong: "Tax relief on the redemption value.", right: "Only interest is tax-deductible; the capital repaid is not." },
        { wrong: "Tax relief on preference dividends.", right: "Preference dividends come from after-tax profit: kp = D ÷ P0." },
        { wrong: "Use the cum-interest price.", right: "Deduct interest about to be paid; use the ex-interest price." },
        { wrong: "Divide the preference dividend by a cum-div price.", right: "Deduct the dividend about to be paid first: kp = D ÷ (cum-div price - D)." },
        { wrong: "A convertible is redeemed at the cash value.", right: "Investors take the higher of cash and conversion value, so use the higher." },
        { wrong: "Coupon rate = cost of debt.", right: "The coupon is on nominal value; the cost uses the market price and tax." }
      ],
      check: {
        q: "Why is the cost of preference shares not adjusted for tax?",
        options: ["Preference dividends are paid from after-tax profit", "Preference shares are never repaid", "Preference shareholders pay no tax"],
        answer: 0,
        why: "Only interest is tax-deductible for the company; preference dividends are an appropriation of after-tax profit."
      }
    },
    e2d: {
      cap: "The WACC",
      tldr: "The WACC weights each source's cost by its share of total finance, ideally at market values; the marginal cost is the cost of new finance.",
      icon: "layers",
      points: [
        { h: "What it is", t: "The **weighted average cost of capital**: the average return the company must earn for all its providers of finance, each cost weighted by that source's share of the total." },
        { h: "The formula", t: "**WACC = Ve ÷ (Ve + Vd) x ke + Vd ÷ (Ve + Vd) x kd(1 − T)**, extended for preference shares or several kinds of debt. Use **after-tax** costs of debt." },
        { h: "Market values", t: "Equity: shares x **ex-div** price. Traded debt: nominal ÷ 100 x **ex-interest** price per $100. Bank loans: the amount owed. Market values reflect what investors could get today." },
        { h: "Book values", t: "Equity at book = share capital **plus reserves**; debt at nominal value. Easy to find and stable, but out of date: book equity usually understates equity's true weight." },
        { h: "Average and marginal", t: "The WACC is an **average** of the costs of existing capital. The **marginal cost of capital** is the cost of the next $1 raised; it equals the WACC only if new finance keeps the same mix and costs." },
        { h: "Why the margin matters", t: "Raising large new sums may cost more: lenders want higher rates as gearing rises, and new equity has issue costs. Then the marginal cost is **above** the average." }
      ],
      visual: {
        kind: "flow", title: "Working out the WACC",
        steps: [
          { h: "Cost of equity", t: "Growth model or CAPM" },
          { h: "Cost of debt", t: "After tax: formula, IRR or rate x (1 − T)" },
          { h: "Market values", t: "Ex-div shares, ex-interest debt" },
          { h: "Weights", t: "Each value over the total" },
          { h: "WACC", t: "Sum of weight x cost" }
        ]
      },
      terms: [
        { t: "Weighted average cost of capital", d: "The average cost of a company's sources of finance, each weighted by its share of the total." },
        { t: "Market value weights", d: "Weights in the WACC based on the current market values of equity and debt." },
        { t: "Book value weights", d: "Weights in the WACC based on the values shown in the statement of financial position." },
        { t: "Marginal cost of capital", d: "The cost of raising one more unit of new finance." }
      ],
      example: {
        scenario: "Lynzora Co has 20m shares at $2.50 ex div (ke 12%) and $15m nominal of loan notes trading at $90 per $100 ex interest (kd after tax 5%). Its book equity is $30m.",
        steps: [
          "Market value of equity = 20m x $2.50 = $50m.",
          "Market value of debt = $15m x 90 ÷ 100 = $13.5m.",
          "Total = $63.5m; weights: equity 78.7%, debt 21.3%.",
          "WACC = (50 x 12% + 13.5 x 5%) ÷ 63.5 = ($6.0m + $0.675m) ÷ $63.5m = 10.51%.",
          "At book values: (30 x 12% + 15 x 5%) ÷ 45 = 9.67%, lower because book equity understates equity's weight here."
        ],
        answer: "WACC at market values is about 10.5%; book values give a misleading 9.7%."
      },
      traps: [
        { wrong: "Weight debt at nominal value.", right: "At market values use nominal x the market price per $100." },
        { wrong: "Use the pre-tax cost of debt.", right: "The WACC needs kd after tax: kd(1 − T)." },
        { wrong: "Book equity is share capital only.", right: "It is share capital plus all reserves." },
        { wrong: "The WACC is the cost of new finance.", right: "It is the average of existing costs; new finance may cost more at the margin." }
      ],
      check: {
        q: "Which price is used to value shares in a market-value WACC?",
        options: ["The cum-div price", "The nominal value", "The ex-div price"],
        answer: 2,
        why: "Market values should exclude a dividend about to be paid, so use the ex-div price."
      }
    }
  },
  questions: [
    // e2a: dividend growth model
    {
      id: "e2a-01", o: "e2a", type: "num", marks: 2, diff: 1,
      stem: "Barvixo Co has just paid a dividend of 30 cents a share. Dividends are expected to grow at 4% a year. The ex-div share price is $4.00. What is Barvixo's cost of equity? Give your answer as a percentage, to one decimal place.",
      answer: { value: 11.8, dp: 1, unit: "%" },
      steps: [
        "D0(1 + g) = $0.30 x 1.04 = $0.312.",
        "Dividend yield = $0.312 ÷ $4.00 = 0.078.",
        "ke = 0.078 + 0.04 = 0.118 = 11.8%."
      ],
      why: "Dividend growth model: ke = D0(1 + g) ÷ P0 + g, using the ex-div price.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-02", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Corzeta Co's shares trade at $3.85 cum div. A dividend of 25 cents a share is about to be paid, and dividends are expected to grow at 5% a year. What is Corzeta's cost of equity?",
      options: ["11.8%", "12.3%", "11.9%", "7.3%"],
      answer: 1,
      wrong: { 0: "This uses the cum-div price of $3.85 instead of the ex-div price.", 2: "This uses D0 instead of D0 x (1 + g).", 3: "This leaves out g after the dividend yield." },
      why: "Ex-div price = $3.85 - $0.25 = $3.60. ke = $0.25 x 1.05 ÷ $3.60 + 0.05 = 0.0729 + 0.05 = 12.3%.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-03", o: "e2a", type: "mc", marks: 2, diff: 2,
      table: { caption: "Dunzari Co: dividends per share", head: ["Year", "Dividend (cents)"], rows: [["20X1", "20.0"], ["20X2", "21.5"], ["20X3", "23.0"], ["20X4", "24.6"], ["20X5 (just paid)", "26.0"]] },
      stem: "From the dividends shown, what is Dunzari Co's average annual rate of dividend growth?",
      options: ["5.4%", "7.5%", "30.0%", "6.8%"],
      answer: 3,
      wrong: { 0: "This counts five years of growth; five dividends span only four.", 1: "This divides total growth of 30% by four instead of taking the compound rate.", 2: "This is total growth over the period, not an annual rate." },
      why: "g = (26.0 ÷ 20.0)^(1/4) - 1 = 1.3^0.25 - 1 = 0.0678, or 6.8% a year.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-04", o: "e2a", type: "num", marks: 2, diff: 3,
      stem: "Elvanta Co has earnings per share of 50 cents and pays out 40% as dividends; the dividend has just been paid. It earns 15% on the earnings it reinvests. Its ex-div share price is $3.00. Using Gordon's growth model to estimate growth, what is Elvanta's cost of equity? Give your answer as a percentage, to one decimal place.",
      answer: { value: 16.3, dp: 1, unit: "%" },
      steps: [
        "Retention ratio b = 1 - 0.40 = 0.60; g = b x re = 0.60 x 15% = 9%.",
        "D0 = 50 cents x 40% = 20 cents; D0(1 + g) = $0.20 x 1.09 = $0.218.",
        "ke = $0.218 ÷ $3.00 + 0.09 = 0.0727 + 0.09 = 0.1627 = 16.3%."
      ],
      why: "Gordon's growth approximation g = b x re feeds the dividend growth model ke = D0(1 + g) ÷ P0 + g.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-05", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Ferolta Co is expected to pay a dividend of 33 cents a share next year, which will then grow at 6% a year. Its ex-div share price is $5.50. What is Ferolta's cost of equity?",
      options: ["12.4%", "6.0%", "12.0%", "6.4%"],
      answer: 2,
      wrong: { 0: "This grows next year's dividend by 6% again.", 1: "This is the dividend yield alone, without g.", 3: "This grows D1 again and leaves out g." },
      why: "D1 is given, so ke = D1 ÷ P0 + g = $0.33 ÷ $5.50 + 0.06 = 0.06 + 0.06 = 12.0%.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-06", o: "e2a", type: "mr", marks: 2, diff: 2,
      stem: "Rhodri is using the dividend growth model to estimate a cost of equity. Which TWO of the following must he assume for the result to be valid?",
      options: [
        "Dividends grow at a constant rate for ever",
        "Investors hold well-diversified portfolios",
        "The growth rate is lower than the cost of equity",
        "The share's beta is stable over time",
        "Dividends are paid only in some years"
      ],
      answer: [0, 2],
      wrong: { 1: "Diversified investors are an assumption of the CAPM.", 3: "Beta belongs to the CAPM, not the growth model.", 4: "The model needs a regular, growing dividend." },
      why: "The model values a stream of dividends growing at a constant g for ever; the formula works only if g is below ke.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-07", o: "e2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the dividend growth model true or false?",
      rows: [
        "A small change in the estimate of g can change ke a great deal.",
        "The model cannot be used for a company that pays no dividends.",
        "Under Gordon's model, retaining a larger share of earnings at the same return on reinvestment gives a lower growth rate.",
        "Other things equal, a rise in the share price gives a lower cost of equity."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "ke depends heavily on g, and with no dividends there is nothing to grow. g = b x re, so a higher retention ratio b gives faster growth, not slower. A higher price lowers the dividend yield D0(1 + g) ÷ P0, and so ke.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-08", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Why must the share price used in the dividend growth model be ex div?",
      options: [
        "A cum-div price is not published",
        "The model counts dividends from next year, and a cum-div price also includes the one about to be paid",
        "Ex-div prices are always higher",
        "Tax is paid on the dividend about to be paid"
      ],
      answer: 1,
      wrong: { 0: "Cum-div prices are quoted every day before a share goes ex div.", 2: "An ex-div price is lower: the dividend has been taken out.", 3: "Tax on dividends is not why the price is adjusted." },
      why: "P0 must be the value of dividends from D1 on; a cum-div price also holds the dividend about to be paid, which would overstate P0.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-09", o: "e2a", type: "num", marks: 2, diff: 3,
      stem: "Gilvaro Co has just paid a dividend of 22 cents a share. Five years ago it paid 16 cents. Its ex-div share price is $2.60. Assuming past growth continues, what is Gilvaro's cost of equity? Give your answer as a percentage, to one decimal place.",
      answer: { value: 15.6, dp: 1, unit: "%" },
      steps: [
        "Five years of growth: g = (22 ÷ 16)^(1/5) - 1 = 1.375^0.2 - 1 = 0.0658.",
        "D0(1 + g) = $0.22 x 1.0658 = $0.2345.",
        "ke = $0.2345 ÷ $2.60 + 0.0658 = 0.0902 + 0.0658 = 0.1560 = 15.6%."
      ],
      why: "Estimate g from the compound growth of past dividends, then apply ke = D0(1 + g) ÷ P0 + g.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-10", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about the dividend growth model. (1) It cannot give a sensible result if the growth rate is equal to or above the cost of equity. (2) It ignores dividends paid more than five years ahead. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the model includes dividends growing for ever.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the formula breaks down when g is not below ke." },
      why: "The model is the present value of a perpetuity growing at g, which is finite only when g is below ke.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-11", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Harlexo Co, a young listed technology company, has never paid a dividend and plans to reinvest all its earnings for several years. Its analyst needs its cost of equity. What should she do?",
      options: [
        "Use the dividend growth model with a dividend of nil",
        "Use the CAPM with Harlexo's equity beta",
        "Use the cost of debt, as no dividend is paid",
        "Use the dividend growth model with a growth rate of nil"
      ],
      answer: 1,
      wrong: { 0: "With no dividend the model gives a cost of equity equal to g, which is meaningless.", 2: "Shareholders still require a return, which is higher than lenders'.", 3: "A nil dividend with nil growth gives a nil cost, which is wrong." },
      why: "The dividend growth model needs a dividend stream; the CAPM works from risk, so it can be used for a company that pays no dividends.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-12", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Nevora Co has just paid a dividend of 30 cents a share, and dividends are expected to grow at 4% a year. Its shareholders require a return of 10%. What ex-div share price is consistent with the dividend growth model?",
      options: ["$5.00", "$3.12", "$5.20", "$3.00"],
      answer: 2,
      wrong: { 0: "This uses D0 instead of D0 x (1 + g).", 1: "This divides D1 by ke instead of by ke - g.", 3: "This divides D0 by ke, leaving out growth altogether." },
      why: "The growth model gives P0 = D0(1 + g) ÷ (ke - g) = $0.30 x 1.04 ÷ (0.10 - 0.04) = $0.312 ÷ 0.06 = $5.20; rearranged, it is the same formula that gives ke.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-13", o: "e2a", type: "num", marks: 2, diff: 3,
      stem: "Investors require a return of 11% on Ingrevo Co's shares. Ingrevo has just paid a dividend of 25 cents, and its ex-div share price is $5.00. What constant growth rate are investors expecting? Give your answer as a percentage, to two decimal places.",
      answer: { value: 5.71, dp: 2, unit: "%" },
      steps: [
        "0.11 = 0.25(1 + g) ÷ 5.00 + g = 0.05 + 0.05g + g.",
        "0.06 = 1.05g.",
        "g = 0.06 ÷ 1.05 = 0.0571 = 5.71%."
      ],
      why: "Rearrange ke = D0(1 + g) ÷ P0 + g to solve for g; remember that g also grows the dividend.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-14", o: "e2a", type: "mc", marks: 2, diff: 3,
      stem: "Gordon's growth approximation, g = b x re, assumes that ________. Which words correctly complete this sentence?",
      options: [
        "the retention ratio and the return on reinvested funds stay constant",
        "all earnings are paid out as dividends",
        "the share's beta stays constant",
        "growth equals the risk-free rate"
      ],
      answer: 0,
      wrong: { 1: "With full payout b is nil, so the model would predict no growth.", 2: "Beta belongs to the CAPM.", 3: "Growth comes from retention and return, not from the risk-free rate." },
      why: "Growth comes from reinvested earnings: a constant share retained, earning a constant return, gives constant growth (with all-equity funding).",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-15", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Jarvessa Co's dividends grew by 9% a year over the last five years while it opened new stores. It now says it has few new sites left. Why might the dividend growth model overstate its cost of equity?",
      options: [
        "Historical growth of 9% may not continue",
        "The model ignores the dividend just paid",
        "The model needs the cum-div price",
        "Jarvessa's beta has probably fallen"
      ],
      answer: 0,
      wrong: { 1: "The model starts from the dividend just paid, D0.", 2: "The model needs the ex-div price.", 3: "Beta does not enter the growth model." },
      why: "The model assumes the past rate continues for ever. If growth slows, using 9% overstates g, and so overstates ke = D0(1 + g) ÷ P0 + g.",
      rev: ['solve', 'fact']
    },

    // e2b: risk and the CAPM
    {
      id: "e2b-01", o: "e2b", type: "num", marks: 2, diff: 1,
      stem: "Kenzolo Co has an equity beta of 1.3. The risk-free rate is 4% and the expected market return is 10%. What is Kenzolo's cost of equity by the CAPM? Give your answer as a percentage, to one decimal place.",
      answer: { value: 11.8, dp: 1, unit: "%" },
      steps: [
        "Market risk premium = 10% - 4% = 6%.",
        "ke = 4% + 1.3 x 6% = 4% + 7.8% = 11.8%."
      ],
      why: "CAPM: E(ri) = Rf + beta x (E(rm) - Rf).",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-02", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Lomvira Co's equity beta is 0.8. The risk-free rate is 3% and the market risk premium is 7%. What is Lomvira's cost of equity by the CAPM?",
      options: ["6.2%", "8.6%", "5.6%", "10.0%"],
      answer: 1,
      wrong: { 0: "This deducts Rf from the premium, as if 7% were the market return.", 2: "This leaves out the risk-free rate.", 3: "This ignores beta." },
      why: "The premium is given, so ke = 3% + 0.8 x 7% = 3% + 5.6% = 8.6%.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-03", o: "e2b", type: "num", marks: 2, diff: 2,
      stem: "Investors require a return of 13% on Marzeno Co's shares. The risk-free rate is 5% and the expected market return is 11%. If the CAPM holds, what is Marzeno's equity beta? Give your answer to two decimal places.",
      answer: { value: 1.33, dp: 2, unit: "" },
      steps: [
        "13% = 5% + beta x (11% - 5%).",
        "8% = beta x 6%.",
        "beta = 8 ÷ 6 = 1.33."
      ],
      why: "Rearrange the CAPM: beta = (required return - Rf) ÷ market risk premium.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-04", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Nadine holds 40% of her portfolio in shares with a beta of 1.5 and 60% in shares with a beta of 0.9. What is the beta of her portfolio?",
      options: ["1.20", "1.26", "2.40", "1.14"],
      answer: 3,
      wrong: { 0: "This is a simple average, ignoring the weights.", 1: "This swaps the weights.", 2: "This adds the two betas." },
      why: "A portfolio's beta is the weighted average: 0.40 x 1.5 + 0.60 x 0.9 = 0.60 + 0.54 = 1.14.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-05", o: "e2b", type: "mc", marks: 2, diff: 1,
      stem: "An investor moves from holding one share to holding 25 shares in different sectors. Which risk falls?",
      options: ["Systematic risk", "Unsystematic risk", "Market risk", "The risk-free rate"],
      answer: 1,
      wrong: { 0: "Systematic risk affects all shares, so diversification cannot remove it.", 2: "Market risk is another name for systematic risk.", 3: "The risk-free rate is a return, not a risk the investor bears." },
      why: "Company-specific events offset each other across many shares, so unsystematic risk falls almost to nil; systematic risk remains.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-06", o: "e2b", type: "match", marks: 2, diff: 2,
      stem: "Classify each risk faced by shareholders in Oxvira Co.",
      rows: [
        "A general rise in interest rates",
        "A fire at Oxvira's only factory",
        "A recession across the economy",
        "The loss of Oxvira's largest customer"
      ],
      cols: ["Systematic", "Unsystematic"],
      answer: [0, 1, 0, 1],
      why: "Interest rates and recession affect all companies (systematic). A factory fire and a lost customer are specific to Oxvira (unsystematic) and can be diversified away.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-07", o: "e2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are assumptions of the CAPM?",
      options: [
        "Investors hold well-diversified portfolios",
        "Investors are rewarded for unsystematic risk",
        "Investors can borrow and lend at the risk-free rate",
        "Dividends grow at a constant rate",
        "Investors plan over many periods at once"
      ],
      answer: [0, 2],
      wrong: { 1: "The CAPM holds that only systematic risk is rewarded.", 3: "Constant dividend growth is an assumption of the growth model.", 4: "The CAPM is a single-period model." },
      why: "The CAPM assumes diversified investors in a perfect market who can borrow and lend at Rf, over a single period.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-08", o: "e2b", type: "mc", marks: 2, diff: 1,
      stem: "Pryzola Co's equity beta is 1.0. What does this mean?",
      options: [
        "Its shares carry no systematic risk",
        "Its shares tend to move in line with the market",
        "Its shares earn the risk-free rate",
        "Its shares have no unsystematic risk"
      ],
      answer: 1,
      wrong: { 0: "A beta of nil would mean no systematic risk.", 2: "Only a beta of nil gives the risk-free rate; a beta of 1 gives the market return.", 3: "Beta says nothing about unsystematic risk." },
      why: "Beta measures systematic risk against the market, whose beta is 1; a beta of 1 means the same systematic risk as the market.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-09", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Quentin, an investment manager, expects a recession and wants shares whose returns fall less than the market's. Which shares should he choose?",
      options: ["Beta above 1", "Beta of 1", "Beta below 1", "Any beta, once diversified"],
      answer: 2,
      wrong: { 0: "Shares with beta above 1 move more than the market: aggressive.", 1: "These move with the market.", 3: "Diversification removes unsystematic risk only; beta still sets the response to the market." },
      why: "A beta below 1 means less systematic risk: such defensive shares move less than the market, in both directions.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-10", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Under the CAPM, the cost of equity rises as beta rises. (2) A well-diversified investor requires extra return for unsystematic risk. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: unsystematic risk can be diversified away, so it earns no premium.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: beta multiplies the market risk premium." },
      why: "Only systematic risk, measured by beta, is rewarded; the required return rises in a straight line with beta.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-11", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a practical problem in using the CAPM?",
      options: [
        "Betas estimated from past data may not hold in future",
        "There is no agreed choice of risk-free rate",
        "The market risk premium is unstable over time",
        "It needs a history of regular dividends"
      ],
      answer: 3,
      wrong: { 0: "Beta is measured from past returns and may change: a real problem.", 1: "Analysts differ on which government rate to use: a real problem.", 2: "Estimates of the premium vary with the period chosen: a real problem." },
      why: "The CAPM needs beta, Rf and the market premium, not dividends; needing a dividend history is a weakness of the growth model.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-12", o: "e2b", type: "num", marks: 2, diff: 1,
      stem: "Rudexa Co has an equity beta of 1.2. Government bonds yield 2.5% and the expected market return is 9.5%. What is Rudexa's cost of equity by the CAPM? Give your answer as a percentage, to one decimal place.",
      answer: { value: 10.9, dp: 1, unit: "%" },
      steps: [
        "Market risk premium = 9.5% - 2.5% = 7%.",
        "ke = 2.5% + 1.2 x 7% = 2.5% + 8.4% = 10.9%."
      ],
      why: "Beta multiplies the market risk premium, E(rm) - Rf, which is then added to the risk-free rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-13", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "How does portfolio theory lead to the CAPM?",
      options: [
        "Diversification removes unsystematic risk, so only systematic risk needs a reward",
        "Diversification removes systematic risk, so investors need only the risk-free rate",
        "Portfolios always earn the market return, so beta is always 1",
        "Investors hold one share each, so total risk must be rewarded"
      ],
      answer: 0,
      wrong: { 1: "It is unsystematic risk that diversification removes.", 2: "A portfolio's beta is the weighted average of its shares' betas, not always 1.", 3: "Portfolio theory assumes investors diversify." },
      why: "If investors diversify, the only risk they carry is systematic; the CAPM prices that risk, measured by beta.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-14", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Selina compares the CAPM with the dividend growth model for estimating Tamvero Co's cost of equity. Which is an advantage of the CAPM?",
      options: [
        "It needs no estimate of beta",
        "It takes account of the share's systematic risk explicitly",
        "It needs no market data",
        "It uses the company's own dividend history"
      ],
      answer: 1,
      wrong: { 0: "The CAPM depends on an estimate of beta.", 2: "It needs market data for beta, Rf and the market return.", 3: "Dividend history is what the growth model uses." },
      why: "The CAPM links the required return directly to systematic risk through beta, and it can be used whether or not the company pays dividends.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-15", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Under the CAPM, the extra return an investor requires above the risk-free rate is ________. Which words correctly complete this sentence?",
      options: [
        "beta times the market return",
        "beta times the market risk premium",
        "the market return less beta",
        "total risk times the market risk premium"
      ],
      answer: 1,
      wrong: { 0: "Beta multiplies the premium, not the whole market return.", 2: "The CAPM multiplies by beta; it does not subtract it.", 3: "Only systematic risk, measured by beta, is priced." },
      why: "E(ri) - Rf = beta x (E(rm) - Rf): the share's premium is its beta times the market's premium.",
      rev: ['solve', 'fact']
    },

    // e2c: cost of debt and preference shares
    {
      id: "e2c-01", o: "e2c", type: "num", marks: 2, diff: 1,
      stem: "Ulvexo Co has 7% irredeemable loan notes trading at $95 per $100 nominal ex interest. Corporation tax is 25%. What is the after-tax cost of these loan notes? Give your answer as a percentage, to two decimal places.",
      answer: { value: 5.53, dp: 2, unit: "%" },
      steps: [
        "After-tax interest = $7 x (1 - 0.25) = $5.25.",
        "kd = $5.25 ÷ $95 = 0.0553 = 5.53%."
      ],
      why: "For irredeemable debt, kd = I(1 - T) ÷ P0, using the ex-interest market price.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-02", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Varzino Co's 6% irredeemable loan notes trade at $104 per $100 nominal cum interest; this year's interest is about to be paid. Tax is 20%. What is the after-tax cost of the loan notes?",
      options: ["4.6%", "6.1%", "4.9%", "5.8%"],
      answer: 2,
      wrong: { 0: "This uses the cum-interest price.", 1: "This leaves out tax relief.", 3: "This leaves out tax relief and uses the cum-interest price." },
      why: "Ex-interest price = $104 - $6 = $98. kd = $6 x 0.80 ÷ $98 = $4.80 ÷ $98 = 4.9%.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-03", o: "e2c", type: "num", marks: 2, diff: 3,
      stem: "Wizora Co has 6% loan notes redeemable in four years at $110 per $100 nominal. They trade at $102 ex interest. Tax is 25%. Using discount rates of 6% and 7%, what is the after-tax cost of the loan notes? Give your answer as a percentage, to two decimal places.",
      answer: { value: 6.2, dp: 2, unit: "%" },
      steps: [
        "After-tax interest = $6 x 0.75 = $4.50 a year for four years; redemption $110 in year 4.",
        "NPV at 6% = -102 + 4.50 x 3.465 + 110 x 0.792 = -102 + 15.5925 + 87.12 = +0.7125.",
        "NPV at 7% = -102 + 4.50 x 3.387 + 110 x 0.763 = -102 + 15.2415 + 83.93 = -2.8285.",
        "IRR = 6% + 0.7125 ÷ (0.7125 + 2.8285) x 1% = 6% + 0.20% = 6.20%."
      ],
      why: "The after-tax cost of redeemable debt is the IRR of the price paid, after-tax interest and the untaxed redemption value.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-04", o: "e2c", type: "mc", marks: 2, diff: 3,
      stem: "Yedrova Co's 5% loan notes are redeemable at par in five years and trade at $96 ex interest. Tax is 30%. Using discount rates of 4% and 5%, what is the after-tax cost of the loan notes?",
      options: ["3.65%", "5.94%", "4.42%", "4.16%"],
      answer: 2,
      wrong: { 0: "This uses the irredeemable formula, ignoring the gain on redemption.", 1: "This is the cost before tax, with interest of $5 a year.", 3: "This takes 70% of the pre-tax yield, which is not the IRR of the after-tax flows." },
      why: "Interest after tax $3.50. NPV at 4% = -96 + 3.50 x 4.452 + 100 x 0.822 = +1.78; at 5% = -96 + 3.50 x 4.329 + 100 x 0.784 = -2.45. IRR = 4% + 1.78 ÷ 4.23 = 4.42%.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-05", o: "e2c", type: "num", marks: 2, diff: 1,
      stem: "Zenvaro Co has 8% preference shares of $1 each, trading at $0.90 ex div. Tax is 25%. What is the cost of the preference shares? Give your answer as a percentage, to two decimal places.",
      answer: { value: 8.89, dp: 2, unit: "%" },
      steps: [
        "Dividend = 8% x $1 = $0.08 a share.",
        "kp = $0.08 ÷ $0.90 = 0.0889 = 8.89%.",
        "No tax adjustment: preference dividends are not tax-deductible."
      ],
      why: "kp = D ÷ P0 with no tax relief, because preference dividends are paid from after-tax profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-06", o: "e2c", type: "mc", marks: 2, diff: 1,
      stem: "Abvessa Co has a bank loan at 7% a year. Tax is 25%. What is the after-tax cost of the loan?",
      options: ["7.00%", "1.75%", "9.33%", "5.25%"],
      answer: 3,
      wrong: { 0: "This leaves out the tax relief on interest.", 1: "This is the tax saved, not the cost.", 2: "This divides by (1 - T) instead of multiplying." },
      why: "A bank loan's cost is its interest rate after tax relief: 7% x (1 - 0.25) = 5.25%.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-07", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Each $100 of Belzaro Co's convertible loan notes can be converted into 20 shares in five years, or redeemed at par then. The share price is $4.50 now and is expected to grow by 4% a year. What redemption value should be used to find the cost of the convertible?",
      options: ["$90.00", "$100.00", "$109.50", "$108.00"],
      answer: 2,
      wrong: { 0: "This is today's conversion value; conversion happens in five years.", 1: "Investors will convert, because the shares will be worth more than $100.", 3: "This grows the price by simple, not compound, growth." },
      why: "Expected share price in five years = $4.50 x 1.04^5 = $5.475; conversion value = 20 x $5.475 = $109.50, above the $100 cash value, so investors convert.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-08", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Why is the redemption value of a convertible bond taken as the higher of its cash redemption value and its conversion value?",
      options: [
        "The holder will choose whichever is worth more",
        "The company will choose whichever costs it less",
        "Tax relief is higher on conversion",
        "The cash value is always ignored"
      ],
      answer: 0,
      wrong: { 1: "The holder, not the company, holds the option to convert.", 2: "Neither choice carries tax relief: only interest does.", 3: "If the shares are worth less than the cash value, investors take the cash." },
      why: "Conversion is the investor's option, so a rational investor takes the shares only if they are worth more than the cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-09", o: "e2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about the cost of finance are correct?",
      options: [
        "Tax relief applies to interest on debt but not to preference dividends",
        "The cost of irredeemable debt is I(1 - T) ÷ P0, P0 being ex interest",
        "Tax relief applies to the redemption value of debt",
        "The cost of preference shares is D(1 - T) ÷ P0",
        "The coupon rate is the cost of debt to the company"
      ],
      answer: [0, 1],
      wrong: { 2: "Repaying capital is not tax-deductible.", 3: "Preference dividends get no tax relief: kp = D ÷ P0.", 4: "The cost depends on the market price and tax, not the coupon alone." },
      why: "Interest is tax-deductible, so debt costs are after tax; preference dividends and capital repaid get no relief.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-10", o: "e2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the cost of debt true or false?",
      rows: [
        "Tax relief on interest makes the after-tax cost of debt lower than the return lenders receive.",
        "If the rate of corporation tax rises, the after-tax cost of a bank loan rises.",
        "Redeemable loan notes trading below their redemption value cost more than their after-tax interest divided by their market price.",
        "Two irredeemable loan notes with the same coupon have the same cost of debt, whatever their market prices."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Tax relief makes the company's cost lower than the lender's return, and a higher tax rate gives more relief, so the after-tax cost falls. A gain on redemption adds to the return. kd = I(1 - T) ÷ P0, so a lower price means a higher cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-11", o: "e2c", type: "num", marks: 2, diff: 3,
      table: { caption: "Carvento Co: convertible loan notes", head: ["Item", "Detail"], rows: [["Coupon", "6% a year"], ["Market price", "$104 per $100 ex interest"], ["Conversion", "25 shares per $100 in 4 years, or redeem at par"], ["Share price now", "$3.80, growing 5% a year"], ["Tax", "25%"]] },
      stem: "Using discount rates of 6% and 7%, what is the after-tax cost of Carvento Co's convertible loan notes? Give your answer as a percentage, to two decimal places.",
      answer: { value: 6.82, dp: 2, unit: "%" },
      steps: [
        "Share price in 4 years = $3.80 x 1.05^4 = $4.619; conversion value = 25 x $4.619 = $115.47, above $100, so use $115.47.",
        "After-tax interest = $6 x 0.75 = $4.50 a year.",
        "NPV at 6% = -104 + 4.50 x 3.465 + 115.47 x 0.792 = -104 + 15.59 + 91.45 = +3.05.",
        "NPV at 7% = -104 + 4.50 x 3.387 + 115.47 x 0.763 = -104 + 15.24 + 88.10 = -0.65.",
        "IRR = 6% + 3.05 ÷ (3.05 + 0.65) x 1% = 6.82%."
      ],
      why: "Find the redemption value as the higher of cash and conversion value, then the IRR of the after-tax flows.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-12", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) The cost of irredeemable debt uses the market price ex interest. (2) The after-tax cost of redeemable debt is the IRR of its market price, after-tax interest and redemption value. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: redeemable debt needs an IRR.", 1: "Statement 1 is also correct: interest about to be paid is taken out of the price.", 3: "Both statements are correct." },
      why: "Both rules hold: use ex-interest prices, and for redeemable debt find the IRR of price, after-tax interest and redemption value.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-13", o: "e2c", type: "mc", marks: 2, diff: 3,
      stem: "An analyst finds the after-tax cost of a redeemable loan note by linear interpolation between its NPVs at 5% and 10%, instead of at 5% and 6%. Why is the result likely to be less accurate?",
      options: [
        "Discount factors above 6% are not in the present value tables",
        "Tax relief on interest is given only at rates below 6%",
        "The NPV does not fall in a straight line as the rate rises, so the error grows with the gap between the rates",
        "Interpolation over a wide range leaves out the redemption value"
      ],
      answer: 2,
      wrong: { 0: "The tables give factors for rates from 1% to 20%.", 1: "Tax relief on interest does not depend on the discount rate.", 3: "The redemption value is in the NPV at both rates." },
      why: "Interpolation assumes the NPV changes in a straight line between the two rates; the true curve bends, so the closer the rates are to the IRR, the closer the estimate.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-14", o: "e2c", type: "num", marks: 2, diff: 1,
      stem: "Dalvexi Co has a bank loan at a variable rate of base rate plus 2.5%. Base rate is now 3%. Tax is 20%. What is the after-tax cost of the loan? Give your answer as a percentage, to one decimal place.",
      answer: { value: 4.4, dp: 1, unit: "%" },
      steps: [
        "Interest rate = 3% + 2.5% = 5.5%.",
        "After-tax cost = 5.5% x (1 - 0.20) = 4.4%."
      ],
      why: "A bank loan's cost is its current interest rate times (1 - T); it has no market price to use.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-15", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Erin's company has 5% preference shares and 5% loan notes, both irredeemable and both trading at par. Tax is 25%. Which statement is correct?",
      options: [
        "Both cost the company 5% after tax",
        "The loan notes cost 3.75% and the preference shares 5%",
        "Both cost 3.75% after tax",
        "The preference shares cost 3.75% and the loan notes 5%"
      ],
      answer: 1,
      wrong: { 0: "Interest gets tax relief, so the loan notes cost less than 5%.", 2: "Preference dividends get no tax relief.", 3: "This reverses the tax treatment." },
      why: "kd = 5 x 0.75 ÷ 100 = 3.75%; kp = 5 ÷ 100 = 5%, as preference dividends are paid from after-tax profit.",
      rev: ['solve', 'fact']
    },

    // e2d: the WACC
    {
      id: "e2d-01", o: "e2d", type: "num", marks: 2, diff: 2,
      table: { caption: "Farzolo Co", head: ["Source", "Detail", "Cost"], rows: [["Ordinary shares", "10m shares at $3.50 ex div", "ke 12%"], ["Loan notes", "$15m nominal at $96 per $100 ex interest", "kd after tax 5.2%"]] },
      stem: "What is Farzolo Co's weighted average cost of capital, using market values? Give your answer as a percentage, to two decimal places.",
      answer: { value: 10.02, dp: 2, unit: "%" },
      steps: [
        "Market value of equity = 10m x $3.50 = $35m.",
        "Market value of debt = $15m x 96 ÷ 100 = $14.4m; total = $49.4m.",
        "WACC = (35 x 12% + 14.4 x 5.2%) ÷ 49.4 = (4.2 + 0.7488) ÷ 49.4 = 10.02%."
      ],
      why: "WACC weights each source's cost by its market value; the cost of debt is after tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-02", o: "e2d", type: "mc", marks: 2, diff: 1,
      stem: "Garvenzo Co has $20m nominal of loan notes trading at $105 per $100 nominal ex interest. What market value should be used for them in the WACC?",
      options: ["$20.0m", "$21.0m", "$19.0m", "$2.1m"],
      answer: 1,
      wrong: { 0: "This is the nominal value, a book-value weight.", 2: "This deducts the premium instead of adding it.", 3: "This misplaces the decimal point." },
      why: "Market value = nominal value x price per $100 ÷ 100 = $20m x 1.05 = $21m.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-03", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Why are market values usually preferred to book values as weights in the WACC?",
      options: [
        "They reflect the current value of investors' claims on the company",
        "They never change",
        "They are shown in the statement of financial position",
        "They always give a lower WACC"
      ],
      answer: 0,
      wrong: { 1: "Market values change constantly; stability is a feature of book values.", 2: "Book values are the ones in the statement of financial position.", 3: "Market values may give a higher or lower WACC." },
      why: "The WACC should reflect the opportunity cost of the finance investors provide today, which market values measure; book values are historical.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-04", o: "e2d", type: "num", marks: 2, diff: 2,
      table: { caption: "Hexova Co: statement of financial position extract", head: ["Item", "$m", "Cost"], rows: [["Ordinary share capital", "10", ""], ["Reserves", "30", ""], ["Equity", "", "ke 14%"], ["Loan notes (nominal)", "20", "kd after tax 6%"]] },
      stem: "What is Hexova Co's weighted average cost of capital using book values? Give your answer as a percentage, to two decimal places.",
      answer: { value: 11.33, dp: 2, unit: "%" },
      steps: [
        "Book value of equity = share capital $10m + reserves $30m = $40m.",
        "Book value of debt = $20m; total = $60m.",
        "WACC = (40 x 14% + 20 x 6%) ÷ 60 = (5.6 + 1.2) ÷ 60 = 11.33%."
      ],
      why: "At book values, equity includes all reserves, and debt is taken at its nominal value.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-05", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "What is the marginal cost of capital?",
      options: [
        "The average cost of the company's existing finance",
        "The cost of raising the next unit of new finance",
        "The cost of equity less the cost of debt",
        "The lowest cost of any source the company uses"
      ],
      answer: 1,
      wrong: { 0: "That is the WACC, an average.", 2: "This difference has no special meaning in finance.", 3: "The cheapest source is not the marginal cost." },
      why: "The marginal cost is the cost of additional finance; it may differ from the average if new money costs more or comes in a different mix.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-06", o: "e2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are used in calculating a WACC at market values?",
      options: [
        "The number of shares times the ex-div share price",
        "The nominal value of the loan notes",
        "The nominal value of loan notes times their ex-interest price per $100",
        "Share capital plus reserves",
        "The number of shares times their nominal value"
      ],
      answer: [0, 2],
      wrong: { 1: "Nominal value is a book value.", 3: "Share capital plus reserves is book equity.", 4: "Nominal value of shares is a book figure, and far below market value." },
      why: "Market values use the ex-div share price and the ex-interest price of debt.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-07", o: "e2d", type: "num", marks: 2, diff: 2,
      table: { caption: "Ilvanta Co: market values and costs", head: ["Source", "Market value ($m)", "Cost"], rows: [["Ordinary shares", "60", "13%"], ["Preference shares", "10", "8%"], ["Loan notes", "30", "4.6% after tax"]] },
      stem: "What is Ilvanta Co's weighted average cost of capital? Give your answer as a percentage, to two decimal places.",
      answer: { value: 9.98, dp: 2, unit: "%" },
      steps: [
        "Total market value = 60 + 10 + 30 = $100m.",
        "Weighted costs: 60 x 13% = 7.80; 10 x 8% = 0.80; 30 x 4.6% = 1.38.",
        "WACC = (7.80 + 0.80 + 1.38) ÷ 100 = 9.98%."
      ],
      why: "Each source, including preference shares, is weighted by its market value; only debt's cost is after tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-08", o: "e2d", type: "mc", marks: 2, diff: 3,
      table: { caption: "Jesquiro Co", head: ["Source", "Detail", "Cost"], rows: [["Ordinary shares", "12m shares at $4.00 ex div", "ke 11%"], ["Loan notes", "$25m nominal at $92 per $100 ex interest", "kd 8% before tax"], ["Tax rate", "25%", ""]] },
      stem: "What is Jesquiro Co's WACC at market values?",
      options: ["10.03%", "9.29%", "9.38%", "8.50%"],
      answer: 2,
      wrong: { 0: "This uses the cost of debt before tax.", 1: "This weights debt at its nominal value of $25m.", 3: "This is a simple average of the two costs after tax, without weights." },
      why: "Equity $48m; debt $25m x 0.92 = $23m. kd after tax = 8% x 0.75 = 6%. WACC = (48 x 11% + 23 x 6%) ÷ 71 = (5.28 + 1.38) ÷ 71 = 9.38%.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-09", o: "e2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the WACC true or false?",
      rows: [
        "A rise in the share price, other things equal, raises the weight of equity at market values.",
        "The WACC uses the cost of debt before tax.",
        "Book value weights usually understate the weight of equity.",
        "Other things equal, adding a source of finance that costs more than the present WACC raises the WACC."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Market weights move with prices. The WACC uses kd after tax. Book equity is usually well below market value. An average rises when an item above it is added, if the other costs stay the same.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-10", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Kirvexo Co has 30m shares trading at $2.45 cum div; a dividend of 15 cents is about to be paid. What market value of equity should be used in the WACC?",
      options: ["$73.5m", "$69.0m", "$78.0m", "$4.5m"],
      answer: 1,
      wrong: { 0: "This uses the cum-div price.", 2: "This adds the dividend instead of taking it off.", 3: "This is the total dividend about to be paid." },
      why: "Ex-div price = $2.45 - $0.15 = $2.30; market value = 30m x $2.30 = $69.0m.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-11", o: "e2d", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements. (1) The WACC is an average of the current costs of a company's finance, weighted by each source's share. (2) The marginal cost of capital equals the WACC if new finance is raised in the same proportions and at the same costs. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: with the same mix and costs, new finance costs the average.", 1: "Statement 1 is also correct: it defines the WACC.", 3: "Both statements are correct." },
      why: "The WACC averages existing costs; new finance in the same mix at the same costs leaves the average, and so the marginal cost, unchanged.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-12", o: "e2d", type: "num", marks: 2, diff: 3,
      stem: "Linzaro Co's WACC is 10%. At market values, equity makes up 70% of its finance and debt 30%. The after-tax cost of debt is 5%. What is Linzaro's cost of equity? Give your answer as a percentage, to two decimal places.",
      answer: { value: 12.14, dp: 2, unit: "%" },
      steps: [
        "10% = 0.70 x ke + 0.30 x 5%.",
        "0.70 x ke = 10% - 1.5% = 8.5%.",
        "ke = 8.5% ÷ 0.70 = 12.14%."
      ],
      why: "Rearrange the WACC formula: the debt's weighted cost comes off the WACC, and the rest is divided by equity's weight.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-13", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Malvexa Co's WACC is 9%. To fund a large expansion it must borrow heavily, and its bank will lend only at a rate well above its existing debt. Which is most likely?",
      options: [
        "The marginal cost of the new finance will be above 9%",
        "The marginal cost of the new finance will be exactly 9%",
        "The new debt will lower the cost of equity",
        "The WACC will not change because debt is cheap"
      ],
      answer: 0,
      wrong: { 1: "The marginal cost equals the WACC only if new finance costs the same as existing finance.", 2: "Higher gearing raises financial risk, so the cost of equity is more likely to rise.", 3: "The new debt costs more and adds risk, so the WACC is likely to change." },
      why: "When new finance costs more than existing finance, the marginal cost of capital is above the average; using 9% would understate the cost of the expansion.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-14", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason to prefer market value weights to book value weights in the WACC?",
      options: [
        "Market values show what investors' claims are worth today",
        "Market values reflect investors' opportunity cost",
        "Book equity is often far below the market value of equity",
        "Book values are always available and do not move from day to day"
      ],
      answer: 3,
      wrong: { 0: "This is the main reason to use market values.", 1: "The WACC should reflect current opportunity costs: a reason for market values.", 2: "Book values understate equity's weight: a reason for market values." },
      why: "Availability and stability are reasons some firms use book values; they are not reasons to prefer market values.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-15", o: "e2d", type: "mc", marks: 2, diff: 1,
      stem: "A company's bank loan has no market price. In a market-value WACC, the loan is weighted at ________. Which words correctly complete this sentence?",
      options: [
        "nil, as it is not traded",
        "the amount owed on it",
        "the interest paid on it each year",
        "the market value of the company's shares"
      ],
      answer: 1,
      wrong: { 0: "Leaving the loan out would ignore finance the company uses.", 2: "Interest is the cost, not the value of the finance.", 3: "Share value is the weight for equity, not the loan." },
      why: "A bank loan is not traded, so its book value, the amount owed, is taken as its market value.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-16", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Fenwick Co's shares are quoted at $3.40 cum div. A dividend of $0.20 a share is about to be paid, and dividends are then expected to grow by 4% a year for the foreseeable future. The finance director, Nadia, wants an estimate of the cost of equity for a review of Fenwick's discount rate. Using the dividend growth model, what is Fenwick's cost of equity?",
      options: ["10.12%", "9.88%", "10.25%", "10.50%"],
      answer: 3,
      wrong: { 0: "This uses the cum-div price of $3.40; the model needs the ex-div price, $3.40 - $0.20 = $3.20.", 1: "This uses the cum-div price and does not grow the dividend: 0.20 ÷ 3.40 + 4%.", 2: "This uses the ex-div price but does not grow the dividend: 0.20 ÷ 3.20 + 4%." },
      why: "Ex-div price = $3.40 - $0.20 = $3.20. ke = D0(1 + g) ÷ P0 + g = (0.20 x 1.04) ÷ 3.20 + 0.04 = 0.065 + 0.04 = 10.50%.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-16", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Larchfield Co has 8% irredeemable preference shares with a nominal value of $0.50 each. They are quoted at $0.62 cum div, and this year's preference dividend is about to be paid. Corporation tax is 25%. The finance director needs the cost of the preference shares for a WACC calculation. What is Larchfield's cost of preference shares?",
      options: ["6.90%", "6.45%", "8.00%", "5.17%"],
      answer: 0,
      wrong: { 1: "This divides by the cum-div price; take off the dividend about to be paid first: $0.62 - $0.04 = $0.58.", 2: "8% is the dividend as a share of nominal value, not the return investors require at today's price.", 3: "This takes off tax; preference dividends are paid out of profit after tax and get no tax relief." },
      why: "Dividend = 8% x $0.50 = $0.04. Ex-div price = $0.62 - $0.04 = $0.58. kp = 0.04 ÷ 0.58 = 6.90%. There is no tax adjustment, because preference dividends are not tax-deductible.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-17", o: "e2c", type: "num", marks: 2, diff: 2,
      stem: "Mossgate Co's 6% irredeemable preference shares have a nominal value of $1.00 each. They are quoted at $0.84 cum div, and this year's dividend will be paid next week. What is Mossgate's cost of preference shares? Give your answer as a percentage to two decimal places.",
      answer: { value: 7.69, dp: 2, unit: "%" },
      steps: [
        "Dividend = 6% x $1.00 = $0.06 a share.",
        "Ex-div price = $0.84 - $0.06 = $0.78.",
        "kp = 0.06 ÷ 0.78 = 0.07692, or 7.69%."
      ],
      why: "kp = dividend ÷ ex-div price. A cum-div price includes the dividend about to be paid, so deduct it first; using $0.84 would give 7.14%. No tax adjustment applies to preference dividends.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-16", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Draycott Co has ordinary share capital of $8m in shares with a nominal value of $0.50 each, quoted at $2.50, and a cost of equity of 12%. It also has $10m (nominal) of irredeemable loan notes quoted at $95 per $100 nominal, with a pre-tax cost of 7%. Corporation tax is 25%. What is Draycott's weighted average cost of capital, using market values?",
      options: ["9.83%", "10.70%", "11.04%", "10.65%"],
      answer: 1,
      wrong: { 0: "This takes the $8m of share capital as 8m shares; there are $8m ÷ $0.50 = 16m shares, worth $40m.", 2: "This uses the pre-tax cost of debt; interest is tax-deductible, so use 7% x 0.75 = 5.25%.", 3: "This weights the debt at its nominal $10m; market values put it at $95 per $100, or $9.5m." },
      why: "Equity = 16m x $2.50 = $40m; debt = $10m x 0.95 = $9.5m. WACC = (40 x 12% + 9.5 x 5.25%) ÷ 49.5 = (4.8 + 0.499) ÷ 49.5 = 10.70%.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-e2-01", area: "e", o: ["e2a", "e2b", "e2c", "e2d"],
      scenario: "Bravessi Co is a listed company. Its finance director, Rhian Pugh, is estimating its cost of capital. Bravessi has 30 million ordinary shares trading at $3.40 ex div. It has just paid a dividend of 21 cents a share; four years ago the dividend was 16 cents. Its equity beta is 1.1. The risk-free rate is 3% and the expected market return is 9%. Bravessi also has $40m nominal of 5% loan notes, redeemable at par in five years and trading at $98 per $100 ex interest, and a bank loan of $10m at 6%. Tax is 25%.",
      table: { caption: "Bravessi Co: data", head: ["Item", "Detail"], rows: [["Ordinary shares", "30m at $3.40 ex div"], ["Dividend just paid", "21 cents (16 cents four years ago)"], ["Equity beta", "1.1"], ["Risk-free rate; market return", "3%; 9%"], ["5% loan notes", "$40m nominal at $98, redeemable at par in 5 years"], ["Bank loan", "$10m at 6%"], ["Tax rate", "25%"]] },
      items: [
        {
          id: "mtq-e2-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is Bravessi's cost of equity using the CAPM? Give your answer as a percentage, to one decimal place.",
          answer: { value: 9.6, dp: 1, unit: "%" },
          steps: [
            "Market risk premium = 9% - 3% = 6%.",
            "ke = 3% + 1.1 x 6% = 3% + 6.6% = 9.6%."
          ],
          why: "CAPM: ke = Rf + beta x (E(rm) - Rf).",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is Bravessi's cost of equity using the dividend growth model, with growth based on the last four years?",
          options: ["13.2%", "12.1%", "6.6%", "13.6%"],
          answer: 3,
          wrong: { 0: "This uses D0 instead of D0 x (1 + g).", 1: "This counts five years of growth instead of four.", 2: "This is the dividend yield alone, without g." },
          why: "g = (21 ÷ 16)^(1/4) - 1 = 7.0%. ke = $0.21 x 1.070 ÷ $3.40 + 0.070 = 0.066 + 0.070 = 13.6%.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-01-3", type: "num", marks: 2, diff: 3,
          stem: "Using discount rates of 4% and 5%, what is the after-tax cost of Bravessi's loan notes? Give your answer as a percentage, to two decimal places.",
          answer: { value: 4.21, dp: 2, unit: "%" },
          steps: [
            "After-tax interest = $5 x 0.75 = $3.75 a year for five years; redemption at $100.",
            "NPV at 4% = -98 + 3.75 x 4.452 + 100 x 0.822 = -98 + 16.695 + 82.2 = +0.895.",
            "NPV at 5% = -98 + 3.75 x 4.329 + 100 x 0.784 = -98 + 16.234 + 78.4 = -3.366.",
            "IRR = 4% + 0.895 ÷ (0.895 + 3.366) x 1% = 4.21%."
          ],
          why: "The after-tax cost of redeemable debt is the IRR of the price, after-tax interest and the redemption value.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-01-4", type: "mc", marks: 2, diff: 2,
          stem: "For a board paper, Rhian is told to use a cost of equity of 11% and an after-tax cost of 5% for the loan notes. What is Bravessi's WACC at market values, including the bank loan?",
          options: ["9.11%", "9.01%", "9.33%", "6.83%"],
          answer: 1,
          wrong: { 0: "This uses the bank loan's rate of 6% before tax.", 2: "This leaves out the bank loan.", 3: "This is a simple average of the three costs." },
          why: "Equity 30m x $3.40 = $102m; loan notes $40m x 0.98 = $39.2m; bank $10m at 6% x 0.75 = 4.5% after tax. WACC = (102 x 11% + 39.2 x 5% + 10 x 4.5%) ÷ 151.2 = (11.22 + 1.96 + 0.45) ÷ 151.2 = 9.01%.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Rhian's estimates true or false?",
          rows: [
            "The CAPM figure reflects only Bravessi's systematic risk.",
            "The growth model figure depends on past growth continuing.",
            "An equity beta of 1.1 means Bravessi's shares carry more systematic risk than the market as a whole.",
            "The CAPM figure would not change if the risk-free rate rose while the expected market return stayed at 9%."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 0, 1],
          why: "The CAPM prices systematic risk through beta, and a beta above 1 means more systematic risk than the market; the growth model assumes the past rate continues. ke = Rf + 1.1 x (9% - Rf) = 9.9% - 0.1 x Rf, so a higher Rf lowers ke slightly.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-e2-01", area: "e", o: ["e2b", "e2c", "e2d"],
      scenario: "Pelmoray Co is a listed manufacturer of food packaging. Its board is reviewing the discount rate it uses for investment appraisal, which has not been updated for five years, and has asked for a new estimate of the company's weighted average cost of capital. Pelmoray has 40 million ordinary shares in issue, trading at $2.75 ex div. Its equity beta, estimated by a firm of analysts from five years of monthly share returns, is 1.25. The yield on short-term government bonds is 3.5% and the expected return on the market is 9.9%. Pelmoray also has $50m nominal of 7% loan notes, redeemable at par in six years, trading at $98 per $100 nominal ex interest. Corporation tax is 25%. The finance director has also estimated the cost of equity with the dividend growth model, using the dividend of 18 cents just paid and growth of 6% a year, the average over the last ten years, when the company grew quickly by winning large supermarket contracts. That gives a cost of equity of 12.9%. Several of those contracts come up for renewal next year, and the market for packaging is now mature. The board is considering a $30m investment in cold-storage warehouses, which would let Pelmoray offer storage and distribution to its food customers. Cold storage is a different business from packaging: its profits depend on energy prices and the volume of food moving through the warehouses, and listed cold-storage companies have higher asset betas than packaging firms. The investment would be financed entirely by a new issue of loan notes, which would raise Pelmoray's gearing well above its present level. The project is large: about a fifth of Pelmoray's present market value.",
      items: [
        {
          id: "cr-e2-01-1", type: "fill", marks: 10, diff: 2, unit: "Pelmoray Co",
          stem: "Calculate Pelmoray's weighted average cost of capital at market values, using the CAPM for the cost of equity. For the loan notes, use discount rates of 5% and 6%.",
          lines: [
            { t: "Cost of equity by the CAPM (%, two decimal places)", gap: { value: 11.5, dp: 2 } },
            { t: "After-tax cost of the loan notes (%, two decimal places)", gap: { value: 5.66, dp: 2 } },
            { t: "Market value of equity ($m, one decimal place)", gap: { value: 110, dp: 1 } },
            { t: "Market value of the loan notes ($m, one decimal place)", gap: { value: 49, dp: 1 } },
            { t: "Weighted average cost of capital (%, two decimal places)", gap: { value: 9.7, dp: 2 }, total: true }
          ],
          steps: [
            "ke = 3.5% + 1.25 x (9.9% - 3.5%) = 3.5% + 1.25 x 6.4% = 3.5% + 8.0% = 11.50%.",
            "After-tax interest = $7 x 0.75 = $5.25 a year for six years; redemption at $100.",
            "NPV at 5% = -98 + 5.25 x 5.076 + 100 x 0.746 = -98 + 26.649 + 74.6 = +3.249.",
            "NPV at 6% = -98 + 5.25 x 4.917 + 100 x 0.705 = -98 + 25.814 + 70.5 = -1.686.",
            "kd = 5% + 3.249 ÷ (3.249 + 1.686) x 1% = 5.66%.",
            "Market value of equity = 40m x $2.75 = $110.0m; of debt = $50m x 0.98 = $49.0m; total $159m.",
            "WACC = (110 x 11.50% + 49 x 5.66%) ÷ 159 = (12.65 + 2.77) ÷ 159 = 9.70%."
          ],
          why: "The WACC weights the CAPM cost of equity and the after-tax IRR of the loan notes by their market values.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e2-01-2", type: "write", marks: 4, diff: 2,
          stem: "Explain why the cost of equity from the dividend growth model (12.9%) differs from the CAPM figure, and advise which is the more reliable for Pelmoray.",
          guide: [
            { p: "The growth model's result depends heavily on g; the 6% used is a ten-year average from a period of rapid growth that is unlikely to continue in a mature market with contracts up for renewal, so it probably overstates ke.", m: 1 },
            { p: "The growth model assumes constant growth for ever; with contracts at risk, future dividends may grow more slowly or be cut.", m: 1 },
            { p: "The CAPM prices the systematic risk shareholders bear, through beta, and does not depend on forecasting dividends.", m: 1 },
            { p: "The CAPM has its own weaknesses: beta is estimated from five years of past returns and may change, and Rf and the market return are estimates; it is a single-period model.", m: 1 },
            { p: "The two models rest on different data and assumptions, so they rarely agree exactly; a large gap is a sign one of the inputs is out of date.", m: 1 },
            { p: "A reasoned recommendation: the CAPM figure is likely more reliable here, because the growth estimate is based on past growth that is not expected to repeat; the board might test the WACC with both figures.", m: 1 }
          ],
          model: "The two figures differ because they rest on different data. The dividend growth model gives a cost of equity of 12.9%, but its result depends heavily on the growth rate. The 6% used is the average over a decade in which Pelmoray grew quickly by winning large supermarket contracts. The packaging market is now mature and several of those contracts are up for renewal, so growth of 6% a year for ever is unlikely; a lower g would give a lower cost of equity. The CAPM, by contrast, prices the systematic risk shareholders actually bear, measured by beta, and needs no forecast of dividends. It has weaknesses of its own: the beta of 1.25 comes from five years of past returns and may not hold in future, and the risk-free rate and market return are estimates. On balance, the CAPM figure of 11.5% is the more reliable for Pelmoray, because the growth model's key input reflects a period of growth that is not expected to continue. The board could show the WACC on both figures to see how much the choice matters.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e2-01-3", type: "write", marks: 6, diff: 2,
          stem: "Discuss whether Pelmoray's WACC can be used as the discount rate for the cold-storage investment.",
          guide: [
            { p: "The WACC is the right discount rate only if the project has the same business risk as the company's existing operations.", m: 1 },
            { p: "Cold storage is a different business, with profits driven by energy prices and food volumes, and cold-storage companies have higher asset betas, so its business risk is higher than packaging's; the WACC would understate the required return.", m: 1 },
            { p: "The WACC also assumes the project leaves the capital structure, and so financial risk, unchanged; financing it wholly by new loan notes would raise gearing well above the present level.", m: 1 },
            { p: "Higher gearing raises the financial risk to shareholders, so the cost of equity would rise, and new debt may cost more than existing debt: the WACC would change.", m: 1 },
            { p: "The WACC is an average of existing costs; it can stand for the marginal cost of the project's finance only if the project is small, but at about a fifth of Pelmoray's value this project is large.", m: 1 },
            { p: "Using the WACC could lead Pelmoray to accept a project whose return does not cover its true risk, reducing shareholder wealth.", m: 1 },
            { p: "A better rate would be project-specific: use a cold-storage company's asset beta, regear it to Pelmoray's gearing after the project, and use the CAPM to find a risk-adjusted cost of equity and project WACC.", m: 1 },
            { p: "Sensitivity analysis on the discount rate would show how far the decision depends on the rate chosen.", m: 1 }
          ],
          model: "Pelmoray's WACC of about 9.7% can be used to appraise a project only if three conditions hold. First, the project must have the same business risk as the company's existing operations. Cold storage is a different business from packaging: its profits depend on energy prices and the volume of food passing through the warehouses, and listed cold-storage companies have higher asset betas. The project is therefore riskier than Pelmoray's existing business, and investors would require a higher return than the WACC reflects. Secondly, the project's financing must leave the capital structure, and so the financial risk, unchanged. Financing the whole $30m with new loan notes would raise gearing well above its present level. Shareholders would bear more financial risk and require a higher return, and the new debt may cost more than the existing loan notes, so the WACC itself would change. Thirdly, the project should be small enough that the average cost of capital is a fair guide to the marginal cost of its finance. At about a fifth of Pelmoray's market value, this project is large. Using the current WACC could therefore lead Pelmoray to accept a project whose return does not cover its true risk, reducing shareholder wealth. A better approach is a project-specific rate: take the asset beta of a listed cold-storage company, regear it to reflect Pelmoray's gearing after the project, and use the CAPM to find a cost of equity, and then a WACC, that matches the project's risk and financing. Sensitivity analysis on the discount rate would show how much the decision depends on it.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
