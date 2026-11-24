// ACCA FM part E4: Capital structure theories. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).e4 = {
  lessons: {
    e4a: {
      cap: "The traditional view",
      tldr: "The traditional view says the WACC first falls as cheap debt is added, then rises as risk grows: there is an optimal gearing.",
      icon: "target",
      points: [
        { h: "The question", t: "Can a company lower its WACC, and so raise its value, by changing the mix of debt and equity? The **traditional view** answers yes, up to a point." },
        { h: "Low gearing", t: "At low gearing, shareholders hardly notice the extra financial risk, so the **cost of equity rises only slowly**. Replacing equity with cheaper debt makes the **WACC fall**." },
        { h: "High gearing", t: "As gearing grows, shareholders demand much more, so **ke rises steeply**; at high gearing lenders also demand more, so **kd rises**. The WACC then **rises**." },
        { h: "A U-shaped WACC", t: "The WACC curve is U-shaped. Its lowest point is the **optimal capital structure**, where the company's value is greatest." },
        { h: "Value and WACC", t: "With earnings fixed, **value = earnings ÷ WACC**: the lowest WACC gives the highest value. Managers should aim for the optimal gearing." },
        { h: "Its assumptions", t: "Earnings are constant in perpetuity and all paid out; business risk is constant; gearing changes by swapping debt for equity; there are **no taxes** and no issue costs." },
        { h: "Its weakness", t: "The view rests on judgement about how investors behave, not on a theory. It cannot say **where** the optimum lies, which must be found by trial and error." }
      ],
      visual: {
        kind: "curve", title: "The traditional view of capital structure",
        x: "Gearing", y: "Cost of capital",
        lines: [
          { label: "Cost of equity, ke", shape: "up" },
          { label: "WACC", shape: "u" },
          { label: "Cost of debt, kd", shape: "flat" }
        ],
        note: "ke rises slowly, then steeply; kd is flat until gearing is high. The WACC is lowest at the optimal gearing."
      },
      terms: [
        { t: "Traditional view of capital structure", d: "The view that the WACC falls and then rises as gearing increases, so there is an optimal level of gearing." },
        { t: "Optimal capital structure", d: "The mix of debt and equity at which the WACC is lowest and the company's value is highest." },
        { t: "Capital structure", d: "The mix of debt and equity that a company uses to finance itself." }
      ],
      example: {
        scenario: "Bravellan Co has PBIT of $6m a year in perpetuity, all paid out; there are no taxes. Its WACC is 10% at no gearing, 9.2% at 20% gearing, 8.6% at 40% and 9.6% at 60%.",
        steps: [
          "Value = PBIT ÷ WACC.",
          "0%: $6m ÷ 0.100 = $60.0m. 20%: $6m ÷ 0.092 = $65.2m.",
          "40%: $6m ÷ 0.086 = $69.8m. 60%: $6m ÷ 0.096 = $62.5m.",
          "The WACC is lowest, and value highest, at 40% gearing."
        ],
        answer: "On these figures Bravellan's optimal gearing is about 40%, where the company is worth $69.8m."
      },
      traps: [
        { wrong: "ke stays the same until high gearing.", right: "ke rises from the start, slowly at first, then steeply." },
        { wrong: "More debt always lowers the WACC.", right: "Only up to the optimum; beyond it the WACC rises." },
        { wrong: "The theory says where the optimum is.", right: "It says one exists; finding it is trial and error." },
        { wrong: "The lowest WACC gives the lowest value.", right: "With fixed earnings, the lowest WACC gives the highest value." }
      ],
      check: {
        q: "According to the traditional view, what shape is the WACC curve as gearing rises?",
        options: ["A straight line", "A U shape", "Steadily falling"],
        answer: 1,
        why: "The WACC falls at first as cheaper debt replaces equity, then rises as risk pushes up ke and kd: a U shape."
      }
    },
    e4b: {
      cap: "Modigliani and Miller",
      tldr: "MM: without tax, gearing leaves value and the WACC unchanged; with tax, the tax shield on interest makes value rise with debt.",
      icon: "scale",
      points: [
        { h: "Without tax (1958)", t: "In a perfect market, a company's value and WACC **do not depend on its gearing**. Value depends only on its earnings and business risk." },
        { h: "Why: ke rises exactly", t: "As cheap debt is added, **ke rises in a straight line**, just enough to cancel the benefit: keg = keu + (keu - kd) x Vd ÷ Ve. The WACC stays equal to keu." },
        { h: "Arbitrage", t: "If two companies with the same earnings and risk had different values, investors would **sell** the dearer shares and buy the cheaper, borrowing personally to copy the gearing, until values were equal." },
        { h: "With tax (1963)", t: "Interest is tax-deductible, so debt brings a **tax shield**. **Vg = Vu + TB**: a geared company is worth more by the PV of its tax savings, tax rate x debt." },
        { h: "WACC falls with debt", t: "With tax, keg = keu + (1 - T)(keu - kd) x Vd ÷ Ve. ke rises more slowly, so the **WACC falls** as gearing rises, and value is highest at almost **100% debt**." },
        { h: "Their assumptions", t: "**Perfect capital markets**: no transaction costs, free information, rational investors; investors can **borrow at the same rate** as companies; debt is **risk-free**; no costs of bankruptcy." },
        { h: "The formulae", t: "MM's formulae are **not** on the FM formulae sheet: a question gives them or asks you to explain the ideas. The asset beta formula on the sheet rests on MM with tax." }
      ],
      visual: {
        kind: "compare", title: "Modigliani and Miller: the two models",
        cols: ["Without tax (1958)", "With tax (1963)"],
        rows: [
          { h: "Company value", cells: ["Unaffected by gearing", "Rises with debt: Vu + TB"] },
          { h: "Cost of equity", cells: ["Rises in a straight line", "Rises, but more slowly"] },
          { h: "Cost of debt", cells: ["Constant: debt is risk-free", "Constant; after tax kd(1 - T)"] },
          { h: "WACC", cells: ["Constant, equal to keu", "Falls as gearing rises"] },
          { h: "Optimal gearing", cells: ["None: any mix will do", "Nearly 100% debt"] }
        ]
      },
      terms: [
        { t: "Arbitrage", d: "Buying and selling the same thing in different markets to make a risk-free profit, which removes price differences." },
        { t: "Tax shield", d: "The value of the tax saved on interest payments, which in MM's 1963 model is tax rate times debt." },
        { t: "Perfect capital market", d: "A market with no taxes or transaction costs, free information for all and rational investors." },
        { t: "Ungeared cost of equity", d: "The return shareholders require from a company with no debt, reflecting business risk only." }
      ],
      example: {
        scenario: "Under MM with tax: Ashvarrow Co, with no debt, is worth $80m and its cost of equity is 12%. Its twin, Ashvarrow Geared Co, has $30m of risk-free debt at 6%. Tax is 25%. Use Vg = Vu + TB and keg = keu + (1 - T)(keu - kd) x Vd ÷ Ve.",
        steps: [
          "Vg = $80m + 0.25 x $30m = $87.5m, so the geared company's equity is worth $87.5m - $30m = $57.5m.",
          "keg = 12% + 0.75 x (12% - 6%) x 30 ÷ 57.5 = 12% + 2.35% = 14.35%.",
          "WACC = 57.5 ÷ 87.5 x 14.35% + 30 ÷ 87.5 x 6% x 0.75 = 9.43% + 1.54% = 10.97%.",
          "The WACC is lower than the ungeared 12% because of the tax shield."
        ],
        answer: "With tax, debt adds $7.5m of value and lowers the WACC from 12% to about 10.97%."
      },
      traps: [
        { wrong: "MM without tax says debt is useless because it is dear.", right: "Debt is cheap, but ke rises to cancel the saving exactly." },
        { wrong: "MM with tax says ke falls with gearing.", right: "ke still rises; the WACC falls because of the tax shield." },
        { wrong: "MM's formulae are on the formulae sheet.", right: "They are not; questions supply them." },
        { wrong: "MM with tax predicts moderate gearing.", right: "It points to almost all debt; imperfections explain moderate gearing." }
      ],
      check: {
        q: "Under MM without tax, what happens to the WACC as gearing rises?",
        options: ["It falls", "It stays the same", "It rises"],
        answer: 1,
        why: "The rise in ke exactly offsets the cheaper debt, so the WACC, and the company's value, do not change."
      }
    },
    e4c: {
      cap: "Market imperfections",
      tldr: "Bankruptcy and agency costs, tax exhaustion and limited debt capacity stop MM's case for 100% debt: firms gear moderately.",
      icon: "warning",
      points: [
        { h: "The puzzle", t: "MM with tax says value is greatest at almost **100% debt**, yet few companies borrow that much. Real markets have **imperfections** that MM assumed away." },
        { h: "Bankruptcy costs", t: "At high gearing the risk of failure grows. **Direct** costs (the legal, administrative and court costs of insolvency) and **indirect** costs (lost sales, lost staff, tighter supplier terms, assets sold cheaply under pressure) reduce value." },
        { h: "Agency costs", t: "Lenders fear that managers acting for shareholders will take risks with their money. They impose **covenants** and monitoring, which cost money and restrict decisions." },
        { h: "Tax exhaustion", t: "Once interest exceeds taxable profit, extra debt brings **no more tax relief**, so the tax shield stops growing." },
        { h: "Debt capacity", t: "Lenders want **security**. When good assets are already pledged, more debt costs more or cannot be raised." },
        { h: "Personal borrowing", t: "MM assumed investors can borrow at the same rate as companies. In practice they pay more and face more limits, so **arbitrage** is weaker than MM supposed." },
        { h: "Static trade-off", t: "Weighing the tax shield against bankruptcy and agency costs gives an **optimal gearing** below 100%: value rises with debt at first, then falls." }
      ],
      visual: {
        kind: "compare", title: "Imperfections and their effect",
        cols: ["What happens", "Effect on MM with tax"],
        rows: [
          { h: "Bankruptcy costs", cells: ["Risk of failure grows with debt", "Offset the tax shield at high gearing"] },
          { h: "Agency costs", cells: ["Covenants and monitoring by lenders", "Cut the gain from more debt"] },
          { h: "Tax exhaustion", cells: ["Too little profit to use relief", "Tax shield stops growing"] },
          { h: "Debt capacity", cells: ["No more assets to secure loans", "New debt dearer or unavailable"] },
          { h: "Personal borrowing", cells: ["Investors borrow at higher rates", "Arbitrage does not fully work"] }
        ]
      },
      terms: [
        { t: "Bankruptcy costs", d: "The costs of failing or nearly failing, from legal, administrative and court fees to lost customers, staff and assets sold cheaply under pressure." },
        { t: "Agency costs", d: "The costs of the conflict between shareholders and lenders, such as covenants and monitoring." },
        { t: "Static trade-off theory", d: "The view that a company's optimal gearing balances the tax benefits of debt against the costs of financial distress." }
      ],
      example: {
        scenario: "Whitvarren Co is worth $100m with no debt. Under MM with tax, $40m of debt at 25% tax would add a tax shield of 0.25 x $40m = $10m. Analysts estimate the PV of the extra bankruptcy and agency costs at $3m for $40m of debt and $14m for $70m of debt.",
        steps: [
          "At $40m of debt: value = $100m + $10m - $3m = $107m.",
          "At $70m of debt: tax shield = 0.25 x $70m = $17.5m; value = $100m + $17.5m - $14m = $103.5m.",
          "Value rose with the first $40m of debt but fell with more.",
          "The costs of distress grow faster than the tax shield at high gearing."
        ],
        answer: "Once imperfections are counted, value peaks at moderate gearing, not at 100% debt."
      },
      traps: [
        { wrong: "Imperfections show MM were wrong about everything.", right: "MM's logic holds in their model; imperfections explain why practice differs." },
        { wrong: "Bankruptcy costs arise only on liquidation.", right: "Indirect costs begin as soon as others fear failure." },
        { wrong: "Tax relief on debt has no limit.", right: "It is lost once interest exceeds taxable profit." },
        { wrong: "Agency costs fall on shareholders only.", right: "They are the costs of the conflict between shareholders and lenders." }
      ],
      check: {
        q: "Which imperfection means extra debt brings no more tax relief?",
        options: ["Agency costs", "Tax exhaustion", "Debt capacity"],
        answer: 1,
        why: "Tax exhaustion: once interest exceeds taxable profit, there is no more profit for the extra interest to shelter."
      }
    },
    e4d: {
      cap: "Pecking order",
      tldr: "Pecking order theory says firms use retained earnings first, then debt, then new equity last, so gearing follows need, not a target.",
      icon: "layers",
      points: [
        { h: "The order", t: "Companies prefer **internal funds** (retained earnings) first, then **debt**, and issue **new equity** only as a last resort." },
        { h: "Why: issue costs", t: "Retained earnings cost nothing to raise. Debt issues are cheaper to arrange than share issues, which need prospectuses, advisers and underwriters." },
        { h: "Why: information", t: "Managers know more than investors (**information asymmetry**). A share issue may signal that managers think the shares are **overvalued**, so the share price falls." },
        { h: "Debt signals confidence", t: "Borrowing shows managers expect cash flows to cover interest, a more favourable signal than an equity issue." },
        { h: "No target gearing", t: "Gearing is the **result** of past financing needs, not a chosen optimum. Very profitable companies may have little debt because they fund themselves." },
        { h: "What it explains", t: "Why mature, profitable firms often have low gearing; why share issues are rare and often lower the share price; why firms keep spare cash and borrowing capacity." },
        { h: "Its limits", t: "It does not explain why some firms issue equity while they could still borrow, or how growth firms with little cash finance themselves." }
      ],
      visual: {
        kind: "flow", title: "The pecking order of finance",
        steps: [
          { h: "Retained earnings", t: "No issue costs, no signal, managers keep control" },
          { h: "Debt", t: "Cheaper to issue; signals confidence in cash flows" },
          { h: "New equity", t: "Dearest to issue; may signal shares are overvalued" }
        ]
      },
      terms: [
        { t: "Pecking order theory", d: "The theory that companies use retained earnings first, then debt, and new equity only as a last resort." },
        { t: "Information asymmetry", d: "A situation in which one side, such as managers, knows more than the other side, such as investors." },
        { t: "Signalling", d: "The way investors read a company's actions, such as a share issue, as hints of what managers know." }
      ],
      example: {
        scenario: "Kenvarra Co needs $15m for a project. It has $6m of retained cash, and its bank will lend up to $7m on acceptable terms.",
        steps: [
          "First, use the $6m of retained earnings.",
          "Next, borrow the $7m the bank will lend.",
          "That leaves $15m - $6m - $7m = $2m.",
          "Only this last $2m would be raised by issuing new shares."
        ],
        answer: "Under the pecking order, Kenvarra uses cash, then debt, and issues shares for only the final $2m."
      },
      traps: [
        { wrong: "Pecking order sets an optimal gearing.", right: "It has no target: gearing follows past needs for outside finance." },
        { wrong: "Equity comes before debt because it is safer.", right: "Equity comes last: it is dearest to issue and gives a bad signal." },
        { wrong: "Retained earnings have no cost.", right: "They have an opportunity cost; they just have no issue costs." },
        { wrong: "Profitable firms are highly geared.", right: "They tend to have low gearing, because they fund themselves." }
      ],
      check: {
        q: "Under pecking order theory, which source comes first?",
        options: ["New shares", "Debt", "Retained earnings"],
        answer: 2,
        why: "Retained earnings have no issue costs and send no signal, so they are used first."
      }
    }
  },
  questions: [
    // e4a: the traditional view
    {
      id: "e4a-01", o: "e4a", type: "num", marks: 2, diff: 2,
      stem: "Caldravel Co has estimated its costs of equity and debt at different levels of gearing, shown below. There are no taxes. What would its WACC be at a gearing of 40%? Give your answer as a percentage to one decimal place.",
      table: { caption: "Caldravel Co: estimated costs of capital", head: ["Gearing, debt ÷ (debt + equity)", "Cost of equity", "Cost of debt"], rows: [["0%", "10.0%", "–"], ["20%", "10.5%", "4.0%"], ["40%", "11.5%", "4.5%"], ["60%", "16.0%", "7.0%"]] },
      answer: { value: 8.7, dp: 1, unit: "%" },
      steps: [
        "At 40% gearing, equity is 60% and debt 40% of total finance.",
        "WACC = 0.60 x 11.5% + 0.40 x 4.5% = 6.9% + 1.8% = 8.7%."
      ],
      why: "The WACC weights each cost by its share of total finance. With no taxes, the cost of debt is used as it stands.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4a-02", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Dunvarren Co's estimated costs of capital are shown below; there are no taxes. According to the traditional view, which gearing gives its optimal capital structure?",
      table: { caption: "Dunvarren Co: estimated costs of capital", head: ["Gearing, debt ÷ (debt + equity)", "Cost of equity", "Cost of debt"], rows: [["0%", "12.0%", "–"], ["20%", "12.5%", "6.0%"], ["40%", "14.0%", "6.5%"], ["60%", "19.0%", "9.0%"]] },
      options: ["0%", "20%", "40%", "60%"],
      answer: 2,
      wrong: {
        0: "The WACC at 0% is 12.0%, the highest but one; cheaper debt lowers it from here.",
        1: "The WACC at 20% is 11.2%, but it falls further, to 11.0%, at 40%.",
        3: "The WACC at 60% is 13.0%: ke and kd have both risen steeply, so this is past the optimum."
      },
      why: "WACC: 0% 12.0%; 20% 0.8 x 12.5% + 0.2 x 6.0% = 11.2%; 40% 0.6 x 14.0% + 0.4 x 6.5% = 11.0%; 60% 0.4 x 19.0% + 0.6 x 9.0% = 13.0%. The lowest WACC, at 40%, is the optimum.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4a-03", o: "e4a", type: "num", marks: 2, diff: 2,
      stem: "Edgevarra Co earns PBIT of $3.3m a year in perpetuity and pays it all out; there are no taxes. Its WACC is 11.0% with no debt and 8.8% at its optimal gearing. By how much is the company worth more at its optimal gearing than with no debt? Give your answer in $m to one decimal place.",
      answer: { value: 7.5, dp: 1, unit: "$m" },
      steps: [
        "Value with no debt = $3.3m ÷ 0.110 = $30.0m.",
        "Value at the optimum = $3.3m ÷ 0.088 = $37.5m.",
        "Difference = $37.5m - $30.0m = $7.5m."
      ],
      why: "With constant earnings paid out in perpetuity, value = earnings ÷ WACC, so the lowest WACC gives the highest value.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-04", o: "e4a", type: "mc", marks: 2, diff: 1,
      stem: "According to the traditional view, what happens to the cost of equity as gearing rises from nil?",
      options: [
        "It stays constant until gearing is very high",
        "It rises slowly at first, then more steeply",
        "It falls at first, then rises",
        "It rises in a straight line at all levels"
      ],
      answer: 1,
      wrong: {
        0: "Under the traditional view, it is the cost of debt that stays constant until gearing is high.",
        2: "More debt always adds financial risk, so ke never falls.",
        3: "A straight-line rise is Modigliani and Miller's view, not the traditional one."
      },
      why: "Shareholders barely notice small amounts of debt, so ke rises slowly; as gearing grows they demand much more for the financial risk, and ke rises steeply.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4a-05", o: "e4a", type: "mc", marks: 2, diff: 1,
      stem: "Which phrase correctly completes this sentence? 'Under the traditional view, a company's value is at its highest where its ________.'",
      options: [
        "cost of equity is lowest",
        "cost of debt is lowest",
        "WACC is at its lowest",
        "gearing is highest"
      ],
      answer: 2,
      wrong: {
        0: "The cost of equity is lowest at nil gearing, but the WACC is not.",
        1: "The cost of debt is the same over a wide range of gearing, so it does not pick out one point.",
        3: "Beyond the optimum, more gearing raises the WACC and lowers value."
      },
      why: "Value = earnings ÷ WACC, so value is greatest where the WACC is smallest: the optimal capital structure.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4a-06", o: "e4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are assumptions of the traditional view of capital structure?",
      options: [
        "Earnings are constant in perpetuity and all paid out as dividends",
        "Debt is risk-free at every level of gearing",
        "Business risk is constant whatever the gearing",
        "Investors can borrow at the same rate as companies",
        "Debt is issued only to pay for new projects"
      ],
      answer: [0, 2],
      wrong: {
        1: "Under the traditional view, the cost of debt rises at high gearing, so debt is not risk-free throughout.",
        3: "Borrowing at the corporate rate is an assumption of Modigliani and Miller's arbitrage argument.",
        4: "Gearing is assumed to change by swapping debt for equity, with total finance unchanged."
      },
      why: "The view holds earnings and business risk constant, so only the financing mix changes, and assumes no taxes and no issue costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4a-07", o: "e4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the traditional view true or false?",
      rows: [
        "The WACC falls at first as cheaper debt replaces equity.",
        "The cost of debt rises steeply from the first dollar borrowed.",
        "There is an optimal level of gearing.",
        "The theory gives a formula for finding the optimal gearing."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "At low gearing cheap debt lowers the WACC; kd stays flat until gearing is high; the U-shaped WACC has a lowest point; but the view gives no way to locate it except trial and error.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4a-08", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Fenella, finance director of Grimvarra Co, believes in the traditional view. Its WACC has fallen each time it has added debt over the last five years. What should she conclude?",
      options: [
        "Grimvarra should borrow as much as lenders will allow",
        "Grimvarra has passed its optimal gearing",
        "Grimvarra's cost of equity must have fallen",
        "Grimvarra has not yet reached its optimal gearing"
      ],
      answer: 3,
      wrong: {
        0: "Under the traditional view the WACC eventually rises, so borrowing without limit would pass the optimum.",
        1: "Past the optimum, more debt raises the WACC; it is still falling.",
        2: "ke rises with gearing; the WACC falls because debt is cheaper than equity, not because ke falls."
      },
      why: "While extra debt keeps lowering the WACC, the company is on the falling side of the U-shaped curve, short of the optimum.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4a-09", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "According to the traditional view, why does the WACC eventually rise as gearing increases?",
      options: [
        "The tax relief on interest is used up",
        "Rising ke and kd outweigh the cheaper debt",
        "The cost of debt rises above the cost of equity",
        "Business risk rises as more debt is added"
      ],
      answer: 1,
      wrong: {
        0: "Tax exhaustion is an imperfection raised against MM's theory with tax, not the traditional view's reason.",
        2: "kd stays below ke at every level of gearing, as lenders rank first.",
        3: "Business risk is held constant; gearing adds financial risk."
      },
      why: "At high gearing shareholders demand much more and lenders charge more, so the benefit of replacing equity with debt is outweighed and the WACC rises.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4a-10", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about the traditional view. 1: It suggests managers can raise the value of the company by choosing the right gearing. 2: It is based on detailed evidence about how investors respond to gearing. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: the view rests on judgement about investors, not on a theory or firm evidence.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is right: an optimal gearing exists, so the financing mix matters to value."
      },
      why: "The traditional view says value is highest at the optimal gearing, so the mix matters, but its pattern of ke and kd is assumed rather than proven.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4a-11", o: "e4a", type: "num", marks: 2, diff: 3,
      stem: "Hollavane Co, which has no taxes, is financed 30% by debt and 70% by equity at market values. Its cost of debt is 5% and its WACC is 9.2%. What is its cost of equity? Give your answer as a percentage to one decimal place.",
      answer: { value: 11.0, dp: 1, unit: "%" },
      steps: [
        "WACC = 0.70 x ke + 0.30 x kd.",
        "9.2% = 0.70 x ke + 0.30 x 5% = 0.70 x ke + 1.5%.",
        "ke = (9.2% - 1.5%) ÷ 0.70 = 11.0%."
      ],
      why: "Rearranging the WACC formula gives the cost of equity implied by the WACC and the cost of debt at that gearing.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4a-12", o: "e4a", type: "mc", marks: 2, diff: 3,
      stem: "Under the traditional view, which of the following is the LEAST likely result of a company moving from moderate to very high gearing?",
      options: [
        "A steep rise in the cost of equity",
        "A rise in the cost of debt",
        "A rise in the WACC",
        "A rise in the company's value"
      ],
      answer: 3,
      wrong: {
        0: "At high gearing ke rises steeply: a likely result.",
        1: "At high gearing lenders demand more: a likely result.",
        2: "With ke and kd rising, the WACC rises past the optimum: a likely result."
      },
      why: "Past the optimum the WACC rises, so with constant earnings the company's value falls, not rises.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4a-13", o: "e4a", type: "match", marks: 2, diff: 2,
      stem: "Under the traditional view, match each cost to how it behaves as gearing rises from nil to very high.",
      rows: ["Cost of equity", "Cost of debt", "WACC"],
      cols: ["Rises throughout, steeply at the end", "Flat until high gearing, then rises", "Falls, then rises"],
      answer: [0, 1, 2],
      why: "ke rises from the start and steeply at high gearing; kd is flat until lenders see real risk; the WACC is U-shaped.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4a-14", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Inchavel Co has no debt. Its directors, who hold the traditional view, are considering issuing a modest amount of debt and using the cash to buy back shares. What do they expect?",
      options: [
        "The WACC will fall and the company's value will rise",
        "The WACC will rise and the company's value will fall",
        "The WACC and the company's value will not change",
        "The WACC will fall and the company's value will fall"
      ],
      answer: 0,
      wrong: {
        1: "At low gearing ke rises only slowly, so cheaper debt lowers the WACC.",
        2: "No change is Modigliani and Miller's view without tax.",
        3: "With constant earnings, a lower WACC means a higher value."
      },
      why: "At low gearing, replacing equity with cheaper debt lowers the WACC because ke rises only a little; value = earnings ÷ WACC rises.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4a-15", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "What is the main criticism of the traditional view of capital structure?",
      options: [
        "It assumes the cost of equity never changes",
        "It assumes the WACC is constant at all gearing levels",
        "It cannot show where the optimal gearing lies",
        "It ignores the cost of debt"
      ],
      answer: 2,
      wrong: {
        0: "The view has ke rising with gearing.",
        1: "A constant WACC is MM's conclusion without tax, not the traditional view.",
        3: "The cost of debt is part of the view: flat, then rising at high gearing."
      },
      why: "The traditional view says an optimum exists but rests on assumed investor behaviour, so it gives no way to locate it except trial and error.",
      rev: ["solve", "fact"]
    },
    // e4b: Modigliani and Miller
    {
      id: "e4b-01", o: "e4b", type: "num", marks: 2, diff: 2,
      stem: "Jarrowdale Co is ungeared, with a cost of equity of 12%. Its twin, identical except for its gearing, has risk-free debt at 6% and a debt to equity ratio of 1:2 at market values. Under Modigliani and Miller's theory without tax, keg = keu + (keu - kd) x Vd ÷ Ve. What is the twin's cost of equity? Give your answer as a percentage to one decimal place.",
      answer: { value: 15.0, dp: 1, unit: "%" },
      steps: [
        "Vd ÷ Ve = 1 ÷ 2 = 0.5.",
        "keg = 12% + (12% - 6%) x 0.5 = 12% + 3% = 15.0%."
      ],
      why: "Without tax, ke rises in a straight line with Vd ÷ Ve, just enough to cancel the benefit of the cheaper debt.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4b-02", o: "e4b", type: "num", marks: 2, diff: 1,
      stem: "Kilvarran Co is ungeared and worth $60m. A twin company in the same business risk class has $20m of debt. Corporation tax is 25%. Under Modigliani and Miller's theory with tax, Vg = Vu + TB. What is the geared company's value? Give your answer in $m to one decimal place.",
      answer: { value: 65.0, dp: 1, unit: "$m" },
      steps: [
        "Tax shield = T x B = 0.25 x $20m = $5m.",
        "Vg = $60m + $5m = $65.0m."
      ],
      why: "With tax, debt adds value equal to the present value of the tax saved on interest, which for permanent debt is tax rate x debt.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4b-03", o: "e4b", type: "num", marks: 2, diff: 2,
      stem: "Under Modigliani and Miller's theory with tax, keg = keu + (1 - T)(keu - kd) x Vd ÷ Ve. Lornwick Co has an ungeared cost of equity of 13%, risk-free debt at 6% and market values of debt and equity in the ratio 30:70. Tax is 20%. What is its cost of equity? Give your answer as a percentage to one decimal place.",
      answer: { value: 15.4, dp: 1, unit: "%" },
      steps: [
        "Vd ÷ Ve = 30 ÷ 70 = 0.4286.",
        "keg = 13% + 0.80 x (13% - 6%) x 0.4286 = 13% + 2.4%.",
        "keg = 15.4%."
      ],
      why: "With tax, ke still rises with gearing, but by (1 - T) times as much as without tax, because the tax shield reduces the risk added by the debt.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4b-04", o: "e4b", type: "mc", marks: 2, diff: 2,
      stem: "Marvenne Co is ungeared, with a cost of equity of 14%. Its twin has risk-free debt at 5% and is financed 20% by debt and 80% by equity at market values. Assuming Modigliani and Miller's theory without tax holds, what is the twin's WACC?",
      options: ["12.2%", "14.0%", "16.3%", "9.5%"],
      answer: 1,
      wrong: {
        0: "This weights the twin's debt with the ungeared ke (0.80 x 14% + 0.20 x 5%), forgetting that the twin's ke rises.",
        2: "This is (rounded) the twin's cost of equity: 14% + (14% - 5%) x 20 ÷ 80 = 16.25%.",
        3: "This is a simple average of 14% and 5%."
      },
      why: "Without tax, the WACC does not depend on gearing: it equals the ungeared cost of equity, 14%. Check: the twin's ke = 14% + 9% x 20 ÷ 80 = 16.25%, and 0.80 x 16.25% + 0.20 x 5% = 14%.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4b-05", o: "e4b", type: "num", marks: 2, diff: 3,
      stem: "Under Modigliani and Miller's theory with tax, WACC = keu x (1 - T x Vd ÷ (Vd + Ve)). Nethravin Co has an ungeared cost of equity of 10%, tax at 25% and debt making up 30% of its total market value. What is its WACC? Give your answer as a percentage to two decimal places.",
      answer: { value: 9.25, dp: 2, unit: "%" },
      steps: [
        "T x Vd ÷ (Vd + Ve) = 0.25 x 0.30 = 0.075.",
        "WACC = 10% x (1 - 0.075) = 9.25%."
      ],
      why: "With tax, the tax shield on interest lowers the WACC as gearing rises; at 30% debt it is below the ungeared 10%.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4b-06", o: "e4b", type: "num", marks: 2, diff: 2,
      stem: "Oxvarra Co is ungeared and has earnings of $6m a year in perpetuity, all paid out; its cost of equity is 12%. A twin with the same earnings and risk has $20m of debt. Assuming Modigliani and Miller's theory without tax holds, what is the market value of the twin's equity? Give your answer in $m to one decimal place.",
      answer: { value: 30.0, dp: 1, unit: "$m" },
      steps: [
        "Value of the ungeared company = $6m ÷ 0.12 = $50.0m.",
        "Without tax, Vg = Vu = $50.0m.",
        "Equity of the twin = $50.0m - $20m = $30.0m."
      ],
      why: "Without tax, gearing does not change a company's total value; the debt simply takes part of the same total, leaving the rest as equity.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4b-07", o: "e4b", type: "mc", marks: 2, diff: 1,
      stem: "What did Modigliani and Miller conclude about capital structure in their 1958 theory, without tax?",
      options: [
        "A company's value is greatest at moderate gearing",
        "A company's value rises with every increase in debt",
        "A company's value does not depend on its gearing",
        "A company's value is greatest with no debt"
      ],
      answer: 2,
      wrong: {
        0: "An optimum at moderate gearing is the traditional view (or the trade-off with imperfections).",
        1: "Value rising with debt is the conclusion of their 1963 theory, with tax.",
        3: "Without tax, an ungeared company is worth the same as a geared twin."
      },
      why: "In a perfect market without tax, value depends on earnings and business risk only; ke rises to offset cheaper debt exactly, so the WACC is constant.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4b-08", o: "e4b", type: "mc", marks: 2, diff: 2,
      stem: "Under Modigliani and Miller's 1963 theory, with corporate tax, why does a company's WACC fall as its gearing rises?",
      options: [
        "The cost of equity falls as debt is added",
        "Tax relief on interest outweighs the rise in ke",
        "The cost of debt falls as more and more debt is issued",
        "Business risk falls as debt replaces equity"
      ],
      answer: 1,
      wrong: {
        0: "ke still rises with gearing under MM with tax, but more slowly.",
        2: "MM assume debt is risk-free, so kd is constant.",
        3: "Business risk depends on operations and does not change."
      },
      why: "Without tax the rise in ke exactly cancels the benefit of cheaper debt; with tax, interest relief makes debt cheaper still, so the WACC falls.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4b-09", o: "e4b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are assumptions of Modigliani and Miller's theories of capital structure?",
      options: [
        "Investors can borrow at the same rate as companies",
        "Bankruptcy costs rise with gearing",
        "Capital markets are perfect, with no transaction costs",
        "Companies follow a pecking order of finance",
        "Debt becomes dearer at high gearing"
      ],
      answer: [0, 2],
      wrong: {
        1: "MM assume there are no bankruptcy costs; adding them is a criticism.",
        3: "Pecking order is a separate theory based on information asymmetry, which MM assume away.",
        4: "MM assume debt is risk-free, so its cost does not change with gearing."
      },
      why: "MM's arbitrage argument needs perfect markets and investors able to copy corporate gearing by borrowing personally at the same rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4b-10", o: "e4b", type: "match", marks: 2, diff: 2,
      stem: "Match each statement to the version of Modigliani and Miller's theory it belongs to.",
      rows: [
        "The WACC is constant at all levels of gearing",
        "The value of a geared company is Vu + TB",
        "The optimal capital structure is almost 100% debt",
        "Any mix of debt and equity is as good as any other"
      ],
      cols: ["Without tax (1958)", "With tax (1963)"],
      answer: [0, 1, 1, 0],
      why: "Without tax, gearing is irrelevant and the WACC constant. With tax, the tax shield adds T x B to value and the WACC falls as debt rises, pointing to almost all debt.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4b-11", o: "e4b", type: "mc", marks: 2, diff: 3,
      stem: "Two companies, Pexvarra Co (geared) and Quorvane Co (ungeared), have the same earnings and business risk, but Pexvarra's total value is higher. There are no taxes. According to Modigliani and Miller, what will investors do?",
      options: [
        "Buy Pexvarra's shares, as gearing adds value",
        "Lend to Pexvarra, as its debt is under-priced",
        "Hold both, as the difference reflects Pexvarra's tax shield",
        "Sell Pexvarra's shares, buy Quorvane's and borrow personally"
      ],
      answer: 3,
      wrong: {
        0: "Without tax, gearing adds no value; the higher price is the anomaly to be exploited.",
        1: "MM's debt is risk-free and fairly priced; the arbitrage is in the shares.",
        2: "There are no taxes here, so there is no tax shield to explain the gap."
      },
      why: "Investors can copy Pexvarra's gearing with personal borrowing and earn the same return for less outlay. This arbitrage drives the two values together.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4b-12", o: "e4b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about Modigliani and Miller's theory without tax. 1: As gearing rises, the cost of equity rises in a straight line. 2: A geared company is worth less than an ungeared one, because its shareholders carry more risk. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: without tax, the two companies are worth the same.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is right: keg = keu + (keu - kd) x Vd ÷ Ve is a straight line in Vd ÷ Ve."
      },
      why: "Shareholders of the geared company do carry more risk and are compensated by a higher ke, rising in a straight line, so total value is unchanged.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4b-13", o: "e4b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an assumption of Modigliani and Miller's theory without tax?",
      options: [
        "Debt is risk-free",
        "There are no transaction costs",
        "Investors act rationally",
        "There is an optimal level of gearing"
      ],
      answer: 3,
      wrong: {
        0: "MM assume debt is risk-free, so its cost does not change.",
        1: "No transaction costs is part of MM's perfect market.",
        2: "Rational investors are needed for arbitrage to work."
      },
      why: "An optimal gearing is a conclusion of the traditional view, not an assumption; MM's 1958 theory concludes there is no optimum.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4b-14", o: "e4b", type: "mc", marks: 2, diff: 2,
      stem: "Rosalind, a director of Sallowby Co, says: 'Modigliani and Miller proved that we should borrow as much as we can.' When is she right, within their theory?",
      options: [
        "Only in their theory with corporate tax",
        "Only in their theory without tax",
        "In both versions of their theory",
        "In neither version of their theory"
      ],
      answer: 0,
      wrong: {
        1: "Without tax, gearing makes no difference to value at all.",
        2: "The 1958 theory, without tax, says gearing is irrelevant.",
        3: "The 1963 theory, with tax, does point towards almost all debt."
      },
      why: "Only with tax does debt add value, through the tax shield, so value keeps rising with debt. Real-world imperfections, outside the theory, limit this.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4b-15", o: "e4b", type: "match", marks: 2, diff: 3,
      stem: "Are the following statements about Modigliani and Miller's theory with tax true or false?",
      rows: [
        "The cost of equity rises with gearing, but more slowly than without tax.",
        "The cost of debt rises as gearing increases.",
        "A geared company's value exceeds its ungeared twin's by the PV of the tax shield.",
        "The WACC rises once gearing passes an optimum."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "With tax, ke rises by (1 - T) times as much; debt is assumed risk-free, so kd is constant; Vg = Vu + TB; and the WACC falls continuously, with no optimum short of almost all debt.",
      rev: ["solve", "fact"]
    },
    // e4c: market imperfections
    {
      id: "e4c-01", o: "e4c", type: "mc", marks: 2, diff: 1,
      stem: "Modigliani and Miller's theory with tax suggests that companies should be financed almost entirely by debt. Why do few companies do this in practice?",
      options: [
        "Debt is more expensive than equity in practice",
        "Interest is not tax-deductible in most countries",
        "Shareholders refuse to accept any debt at all",
        "The costs of financial distress rise as gearing rises"
      ],
      answer: 3,
      wrong: {
        0: "Debt remains cheaper than equity, because lenders rank first and interest is tax-deductible.",
        1: "Interest relief is widely available; it is the basis of MM's 1963 theory.",
        2: "Shareholders accept moderate debt; most listed companies have some."
      },
      why: "At high gearing the risk of failure brings bankruptcy and distress costs that offset the tax shield, so value stops rising before 100% debt.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4c-02", o: "e4c", type: "match", marks: 2, diff: 2,
      stem: "Match each event at Tavrellin Co to the market imperfection it shows.",
      rows: [
        "Customers stop buying its products because they fear it will not survive to honour warranties",
        "Its new loan agreement limits dividends and requires quarterly reports to the lenders",
        "Its interest now exceeds its taxable profit",
        "Banks refuse further loans because all its property is already pledged"
      ],
      cols: ["Bankruptcy costs", "Agency costs", "Tax exhaustion", "Lack of debt capacity"],
      answer: [0, 1, 2, 3],
      why: "Lost customers are an indirect cost of possible failure; covenants and monitoring are agency costs; interest above taxable profit loses relief; pledged assets leave no security for more debt.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4c-03", o: "e4c", type: "num", marks: 2, diff: 2,
      stem: "Upravel Co has taxable profit before interest of $2.0m and pays interest of $3.0m. Corporation tax is 25%; tax relief on interest is available only up to the amount of taxable profit, and unused relief is lost. What is the after-tax cost of the interest to Upravel? Give your answer in $m to one decimal place.",
      answer: { value: 2.5, dp: 1, unit: "$m" },
      steps: [
        "Relief is available on $2.0m of the interest only: tax saved = $2.0m x 25% = $0.5m.",
        "After-tax cost = $3.0m - $0.5m = $2.5m.",
        "With full relief it would have been $3.0m x 0.75 = $2.25m."
      ],
      why: "Tax exhaustion: once interest exceeds taxable profit, extra interest brings no relief, so debt loses part of its tax advantage.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4c-04", o: "e4c", type: "num", marks: 2, diff: 2,
      stem: "Vervale Co is worth $80m with no debt. Under Modigliani and Miller's theory with tax, Vg = Vu + TB. Vervale plans to borrow $30m to buy back shares; tax is 25%. Its advisers estimate the present value of the extra costs of financial distress at this gearing at $4.0m. Allowing for these costs, what would Vervale be worth? Give your answer in $m to one decimal place.",
      answer: { value: 83.5, dp: 1, unit: "$m" },
      steps: [
        "Tax shield = 0.25 x $30m = $7.5m.",
        "MM value = $80m + $7.5m = $87.5m.",
        "Less PV of distress costs: $87.5m - $4.0m = $83.5m."
      ],
      why: "The static trade-off view sets the tax shield against the costs of financial distress; value is MM's Vg less the PV of those costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4c-05", o: "e4c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are indirect costs of financial distress?",
      options: [
        "Legal fees paid to the liquidator",
        "Suppliers insisting on cash on delivery",
        "Court costs of the insolvency proceedings",
        "Key staff leaving for more secure jobs",
        "Tax relief on interest"
      ],
      answer: [1, 3],
      wrong: {
        0: "Fees paid in a liquidation are a direct cost of bankruptcy.",
        2: "Court costs of insolvency are a direct cost of bankruptcy.",
        4: "Tax relief is a benefit of debt, not a cost of distress."
      },
      why: "Indirect costs arise because others fear failure: suppliers tighten terms, customers leave and staff move on, long before any liquidation.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4c-06", o: "e4c", type: "mc", marks: 2, diff: 2,
      stem: "According to the static trade-off theory, where is a company's optimal gearing?",
      options: [
        "At almost 100% debt, where the tax shield is at its greatest",
        "Where extra debt's tax saving equals its extra distress cost",
        "At nil gearing, where there is no risk of bankruptcy",
        "Wherever the company's existing finance has left it"
      ],
      answer: 1,
      wrong: {
        0: "That is MM's conclusion with tax, before distress costs are counted.",
        2: "At nil gearing the company forgoes the tax shield, which outweighs small distress costs.",
        3: "Gearing as the outcome of past finance is the pecking order view, not the trade-off."
      },
      why: "Debt adds value through tax relief but brings rising distress and agency costs; value is greatest where the gain from one more dollar of debt equals its extra cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4c-07", o: "e4c", type: "mc", marks: 2, diff: 2,
      stem: "Why does the fact that individual investors usually borrow at higher rates than companies weaken Modigliani and Miller's argument?",
      options: [
        "Companies cannot then deduct interest for tax",
        "The cost of equity then falls as gearing rises",
        "Arbitrage by investors becomes weaker",
        "Companies then have no reason to borrow at all"
      ],
      answer: 2,
      wrong: {
        0: "The rate investors pay has nothing to do with the company's tax relief.",
        1: "ke still rises with gearing; the point is about arbitrage.",
        3: "Companies still gain from cheap borrowing and tax relief."
      },
      why: "MM's arbitrage relies on investors creating 'home-made' gearing at the corporate rate. If personal borrowing costs more, price differences between geared and ungeared firms need not disappear.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4c-08", o: "e4c", type: "mc", marks: 2, diff: 3,
      stem: "Lenders to Wrennick Co are concerned that its directors, acting for shareholders, might take on very risky projects once the loan is made. What is the most likely result?",
      options: [
        "Tax exhaustion, as relief on interest is lost",
        "A fall in the cost of debt, as risk is shared",
        "A fall in Wrennick's business risk",
        "Restrictive covenants and a higher interest rate"
      ],
      answer: 3,
      wrong: {
        0: "Tax exhaustion depends on profit and interest, not on lenders' fears.",
        1: "Lenders who fear more risk charge more, not less.",
        2: "Business risk is not changed by lenders' concerns."
      },
      why: "This is an agency problem between shareholders and lenders. Lenders protect themselves with covenants and monitoring and charge more: agency costs that reduce the gain from debt.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4c-09", o: "e4c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about market imperfections true or false?",
      rows: [
        "Bankruptcy costs begin to affect a company only once it is liquidated.",
        "Tax exhaustion reduces the benefit of further debt.",
        "Agency costs between shareholders and lenders tend to grow with gearing.",
        "Imperfections strengthen MM's case for 100% debt."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Indirect distress costs start when others fear failure; once relief is exhausted, extra debt saves no tax; lenders' worries and covenants grow with gearing; imperfections point to moderate gearing, not 100% debt.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4c-10", o: "e4c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Companies with mostly intangible assets, such as software firms, tend to have lower debt capacity. 2: Companies with stable cash flows can usually carry more debt before distress costs become large. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also correct: steady cash flows make default less likely.",
        1: "Statement 1 is also correct: intangible assets give lenders little security.",
        3: "Both follow from how imperfections limit borrowing."
      },
      why: "Debt capacity depends on security and on the risk of default: tangible assets support borrowing, and stable cash flows make distress less likely at a given gearing.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4c-11", o: "e4c", type: "mc", marks: 2, diff: 2,
      stem: "Allowing for bankruptcy and agency costs, what shape does the WACC curve take as gearing rises from nil?",
      options: [
        "It falls steadily all the way to 100% debt",
        "It is flat at every level of gearing",
        "It rises steadily from the first dollar of debt",
        "It falls at first, then rises at high gearing"
      ],
      answer: 3,
      wrong: {
        0: "This is MM with tax, before imperfections are counted.",
        1: "A flat WACC is MM without tax.",
        2: "At low gearing the tax shield and cheaper debt lower the WACC."
      },
      why: "The tax shield lowers the WACC at first; at high gearing distress and agency costs raise ke and kd, so the WACC rises again, giving an optimum below 100% debt.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4c-12", o: "e4c", type: "mc", marks: 2, diff: 1,
      stem: "Which word correctly completes this sentence? 'When a company's interest exceeds its taxable profit, the company suffers from tax ________, and extra debt gives no further tax relief.'",
      options: ["exhaustion", "avoidance", "deferral", "neutrality"],
      answer: 0,
      wrong: {
        1: "Tax avoidance is legal planning to reduce tax, not a lack of profit to relieve.",
        2: "Deferral means paying tax later, not losing relief.",
        3: "Neutrality describes a tax that does not affect choices."
      },
      why: "Tax exhaustion: once taxable profit is used up, further interest cannot reduce the tax bill, so debt loses its tax advantage.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4c-13", o: "e4c", type: "mc", marks: 2, diff: 3,
      stem: "Xander, a consultant, says: 'Because of market imperfections, Modigliani and Miller's work is of no use to finance directors.' Which reply is best?",
      options: [
        "He is right: their conclusions never hold in practice",
        "He is wrong: their theory explains debt's value; imperfections its limits",
        "He is wrong: imperfections no longer exist in modern, efficient stock markets",
        "He is right: only the traditional view has any practical use"
      ],
      answer: 1,
      wrong: {
        0: "MM's logic, especially the tax shield, does shape practice, even if 100% debt does not.",
        2: "Distress, agency and tax effects are real and well documented.",
        3: "The traditional view has no theory or formula behind it; MM give a framework for thinking about gearing."
      },
      why: "MM explain how arbitrage and tax relief affect value. Imperfections such as distress and agency costs show why the optimum lies short of 100% debt: the two together guide practice.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4c-14", o: "e4c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would lead a company to choose lower gearing than Modigliani and Miller's theory with tax suggests?",
      options: [
        "High and volatile operating profits",
        "Large tangible assets to offer as security",
        "Little taxable profit to set interest against",
        "Low risk of financial distress",
        "A high rate of corporation tax"
      ],
      answer: [0, 2],
      wrong: {
        1: "Good security raises debt capacity, so it supports more debt.",
        3: "A low risk of distress makes high gearing less costly.",
        4: "A high tax rate makes the tax shield larger, which favours debt."
      },
      why: "Volatile profits raise the risk and cost of distress; little taxable profit means tax exhaustion, so the tax shield is small. Both point to lower gearing.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4c-15", o: "e4c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an imperfection that limits the benefit of debt in practice?",
      options: [
        "Costs of bankruptcy and financial distress",
        "Agency costs of protecting lenders",
        "Tax relief on interest payments",
        "Limited assets to offer as security"
      ],
      answer: 2,
      wrong: {
        0: "Distress costs offset the tax shield at high gearing.",
        1: "Covenants and monitoring are costs that reduce the gain from debt.",
        3: "Without security, more debt is dear or unavailable."
      },
      why: "Tax relief on interest is the benefit of debt in MM's 1963 theory, not an imperfection that limits it.",
      rev: ["solve", "fact"]
    },
    // e4d: pecking order theory
    {
      id: "e4d-01", o: "e4d", type: "mc", marks: 2, diff: 1,
      stem: "According to pecking order theory, in what order do companies prefer to use sources of finance?",
      options: [
        "New equity, then debt, then retained earnings",
        "Debt, then retained earnings, then new equity",
        "Retained earnings, then debt, then new equity",
        "Retained earnings, then new equity, then debt"
      ],
      answer: 2,
      wrong: {
        0: "This is the reverse: new equity is the last resort.",
        1: "Internal funds come before any outside finance.",
        3: "Debt comes before new equity, which is dearest to issue and sends a bad signal."
      },
      why: "Retained earnings need no issue and send no signal; debt is cheaper to issue and signals less than equity; new shares come last.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4d-02", o: "e4d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following help to explain the pecking order of finance?",
      options: [
        "Managers know more about the company's prospects than investors do",
        "Share issues are cheaper to arrange than loans",
        "Issuing new shares may suggest to investors that they are overvalued",
        "Debt is always cheaper than retained earnings",
        "Companies aim for an optimal level of gearing"
      ],
      answer: [0, 2],
      wrong: {
        1: "Share issues are the dearest to arrange, needing advisers, documents and underwriting.",
        3: "Retained earnings come first; they have no issue costs at all.",
        4: "Pecking order has no target gearing; that is the trade-off or traditional view."
      },
      why: "Information asymmetry means a share issue may signal that managers think the shares are overpriced, so firms avoid it; issue costs also favour internal funds, then debt.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4d-03", o: "e4d", type: "num", marks: 2, diff: 1,
      stem: "Yelvarrow Co needs $20m for an expansion. It has $7m of cash from retained earnings available, and its banks will lend up to $9m on acceptable terms. If Yelvarrow follows the pecking order, how much will it raise by issuing new shares? Give your answer in $m to the nearest whole number.",
      answer: { value: 4, dp: 0, unit: "$m" },
      steps: [
        "Use retained earnings first: $7m.",
        "Then debt: $9m.",
        "New equity = $20m - $7m - $9m = $4m."
      ],
      why: "Under the pecking order, new shares fill only the gap left once internal funds and acceptable debt are used up.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4d-04", o: "e4d", type: "mc", marks: 2, diff: 2,
      stem: "Zelvarn Co, a very profitable company, has almost no debt, even though its competitors are moderately geared. How does pecking order theory explain this?",
      options: [
        "Its profits have funded its investment",
        "It has chosen an optimal gearing of nil",
        "Its lenders refuse to lend to profitable companies",
        "Its cost of equity is lower than its cost of debt"
      ],
      answer: 0,
      wrong: {
        1: "Pecking order has no target gearing; low gearing is an outcome, not a choice of optimum.",
        2: "Profitable companies find borrowing easier, not harder.",
        3: "Equity always costs more than debt."
      },
      why: "Under the pecking order, gearing reflects the history of a company's needs for outside finance. A firm whose profits cover its spending rarely needs to borrow.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4d-05", o: "e4d", type: "mc", marks: 2, diff: 2,
      stem: "Corrivane Co, a listed company, announces a large issue of new shares. Its share price falls on the news. Which idea from pecking order theory explains this?",
      options: [
        "The tax shield on the new finance",
        "Signalling: the shares may be overvalued",
        "Tax exhaustion from the higher equity",
        "The dilution of earnings by the new shares"
      ],
      answer: 1,
      wrong: {
        0: "Equity carries no tax shield; that is a feature of debt.",
        2: "Tax exhaustion concerns interest exceeding taxable profit.",
        3: "EPS dilution is a mechanical effect; the pecking order explains the fall by the signal the issue sends."
      },
      why: "With information asymmetry, managers are more likely to issue shares when they believe them overpriced. Investors read the issue as bad news and mark the price down.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4d-06", o: "e4d", type: "mc", marks: 2, diff: 2,
      stem: "Which word correctly completes this sentence? 'Pecking order theory rests on information ________ between managers and investors.'",
      options: ["symmetry", "efficiency", "asymmetry", "overload"],
      answer: 2,
      wrong: {
        0: "Symmetry would mean both sides knew the same, so issues would send no signal.",
        1: "Efficiency is about how quickly prices reflect information.",
        3: "Overload is not a term used in the theory."
      },
      why: "Managers know more than investors: information asymmetry. That is why the choice of finance sends signals and why equity comes last.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4d-07", o: "e4d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about pecking order theory. 1: It predicts that companies keep spare cash and unused borrowing capacity for future projects. 2: It predicts that each company will move towards a target level of gearing. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: the pecking order has no target gearing.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is right: spare funds let firms avoid issuing equity later."
      },
      why: "To avoid issuing equity, firms keep financial slack: cash and borrowing capacity. Gearing is the result of past needs, not a target.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4d-08", o: "e4d", type: "match", marks: 2, diff: 2,
      stem: "Under pecking order theory, match each source of finance to the reason for its place in the order.",
      rows: [
        "New equity",
        "Retained earnings",
        "Debt"
      ],
      cols: ["Used first: no issue costs and no signal to investors", "Used second: lower issue costs and a less damaging signal", "Used last: highest issue costs and may signal overvalued shares"],
      answer: [2, 0, 1],
      why: "Internal funds need no issue and reveal nothing; debt is cheaper to arrange and suggests confidence in cash flows; a share issue is dearest and may suggest managers think the shares are overpriced.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4d-09", o: "e4d", type: "mc", marks: 2, diff: 3,
      stem: "Ingrid, finance director of Carvellin Co, must fund a $5m project. Carvellin has $8m of cash from retained profits, with no other use planned for it, and could also borrow easily. Under pecking order theory, how should the project be funded?",
      options: [
        "A share issue, to keep the cash in reserve",
        "A bank loan, as debt always comes first",
        "From the cash, as internal funds come first",
        "Half by debt and half by equity, to keep gearing on target"
      ],
      answer: 2,
      wrong: {
        0: "New equity is the last resort under the pecking order, used only when other funds run out.",
        1: "Debt comes after internal funds, not before.",
        3: "Pecking order has no target gearing to keep."
      },
      why: "Internal funds come first: they cost nothing to raise and send no signal. With spare cash and nothing else planned for it, the project is funded from cash; debt would come next only if the cash ran out.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4d-10", o: "e4d", type: "mc", marks: 2, diff: 2,
      stem: "Why does debt come before new equity in the pecking order?",
      options: [
        "Debt has no cost to the company",
        "Debt has lower issue costs and sends a less damaging signal",
        "Debt gives lenders votes in the company",
        "Debt must be repaid by a set date, which pleases investors"
      ],
      answer: 1,
      wrong: {
        0: "Debt has a cost: interest, even after tax relief.",
        2: "Lenders have no votes.",
        3: "Repayment is a burden on the company, not why debt is preferred."
      },
      why: "Debt is cheaper to arrange than a share issue, and borrowing shows confidence that cash flows will cover interest, while an equity issue may suggest the shares are overvalued.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4d-11", o: "e4d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about pecking order theory true or false?",
      rows: [
        "Retained earnings are used first because they have no issue costs.",
        "Profitable companies are predicted to have high gearing.",
        "A share issue may cause the share price to fall.",
        "The theory identifies an optimal capital structure."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Internal funds avoid issue costs and signals; profitable firms fund themselves, so they tend to have low gearing; share issues send a bad signal; and there is no optimal or target gearing.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4d-12", o: "e4d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST consistent with pecking order theory?",
      options: [
        "A firm issuing shares while holding large unused cash",
        "A company that pays for projects from retained profit",
        "A company that borrows when its cash runs out",
        "A company whose share price falls after it announces a share issue"
      ],
      answer: 0,
      wrong: {
        1: "Using retained profit first is exactly what the theory predicts.",
        2: "Turning to debt once internal funds run out is what the theory predicts.",
        3: "A falling price on a share issue is the signalling effect the theory describes."
      },
      why: "The theory says new equity is the last resort; issuing shares while holding spare cash contradicts it.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4d-13", o: "e4d", type: "mc", marks: 2, diff: 3,
      stem: "Dunmorvel Co is a young, fast-growing technology company with little cash, few tangible assets and high business risk. It needs large sums to grow. What is a limitation of pecking order theory in explaining its financing?",
      options: [
        "It predicts that Dunmorvel will borrow nothing",
        "It assumes Dunmorvel has an optimal gearing",
        "It ignores the effect of retained earnings",
        "Dunmorvel may need equity before debt"
      ],
      answer: 3,
      wrong: {
        0: "The theory predicts borrowing once internal funds run out, not borrowing nothing.",
        1: "Pecking order has no optimal gearing.",
        2: "Retained earnings come first in the theory."
      },
      why: "With little cash, no security and high risk, Dunmorvel may find debt unavailable and have to raise equity, for example from venture capital, before debt: the order breaks down.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4d-14", o: "e4d", type: "mc", marks: 2, diff: 2,
      stem: "Under pecking order theory, why might a company choose to cut its dividend to fund a new project?",
      options: [
        "To move its gearing towards the optimal level for its sector",
        "To keep more retained earnings and avoid issuing new shares",
        "To lower its cost of debt",
        "To increase the tax shield on interest"
      ],
      answer: 1,
      wrong: {
        0: "Pecking order has no optimal gearing; and retaining more profit lowers gearing.",
        2: "Retaining earnings does not change the rate lenders charge on existing debt.",
        3: "Retained earnings carry no tax shield."
      },
      why: "Retained earnings come first. Keeping more profit avoids the issue costs and bad signal of new equity, though a dividend cut may itself send a signal.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4d-15", o: "e4d", type: "mc", marks: 2, diff: 1,
      stem: "Which theory of capital structure explains gearing by the costs of issuing finance and information asymmetry, rather than by a balance of costs and benefits?",
      options: [
        "The traditional view",
        "Modigliani and Miller's theory with tax",
        "The static trade-off theory",
        "Pecking order theory"
      ],
      answer: 3,
      wrong: {
        0: "The traditional view rests on judgement of how ke and kd behave, giving a U-shaped WACC.",
        1: "MM with tax explain value by the tax shield on debt.",
        2: "The static trade-off is exactly a balance of the tax shield against distress costs."
      },
      why: "Pecking order theory explains the order of finance by issue costs and the signals sent when managers know more than investors.",
      rev: ["solve", "fact"]
    },
    {
      id: "e4b-16", o: "e4b", type: "mc", marks: 2, diff: 2,
      stem: "Hollis Co and Marne Co are identical in every way except their finance. Marne is financed entirely by equity, which is worth $80m. Hollis has $20m of irredeemable debt, which it will keep in perpetuity, as well as equity. Corporation tax is 25%. According to Modigliani and Miller's theory with corporate tax, what is the total value of Hollis Co?",
      options: ["$80m", "$100m", "$65m", "$85m"],
      answer: 3,
      wrong: { 0: "This is Modigliani and Miller's answer without tax; with tax, debt adds the value of the tax shield.", 1: "This adds the whole of the debt; only the tax shield, 25% x $20m, is added to the ungeared value.", 2: "This is the value of Hollis's equity ($85m - $20m); the question asks for the total value." },
      why: "With corporate tax, Vg = Vu + TD = $80m + 25% x $20m = $85m. The tax relief on interest paid in perpetuity is worth TD, so the geared company is worth more than the ungeared one.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4d-16", o: "e4d", type: "mc", marks: 2, diff: 1,
      stem: "Selbourne Co needs $6m for a new plant. It has $2m of surplus cash, unused bank borrowing capacity of $3m, and could also make a rights issue. Its finance director, Lucia, follows pecking order theory when choosing how to finance projects. In what order should she use these sources to raise the $6m?",
      options: [
        "Rights issue, then bank borrowing, then surplus cash",
        "Bank borrowing, then surplus cash, then a rights issue",
        "Surplus cash, then bank borrowing, then a rights issue",
        "Surplus cash, then a rights issue, then bank borrowing"
      ],
      answer: 2,
      wrong: { 0: "This is the pecking order reversed: new equity is the last resort, not the first.", 1: "Internal funds come before any external finance, as they have no issue costs and need no disclosure.", 3: "Debt comes before new equity: an equity issue may signal that managers think the shares are overvalued." },
      why: "Pecking order: internal funds first ($2m), then debt ($3m), then new equity last ($1m by rights issue), because of issue costs and the signals that external finance sends to less-informed investors.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-e4-01", area: "e", o: ["e4a", "e4b", "e4c", "e4d"],
      scenario: "Glenvarra Co has no debt. It is worth $120m and its cost of equity is 11%. The board is considering issuing $40m of 5% loan notes, which can be treated as risk-free, and using the cash to buy back shares. Corporation tax is 25%. Under Modigliani and Miller's theory with tax, Vg = Vu + TB and keg = keu + (1 - T)(keu - kd) x Vd ÷ Ve. At the board meeting, four directors gave their views. Ailsa: 'We should use our own profits first, then borrow, and issue shares only if we must.' Bram: 'Debt adds value through tax relief, but beyond some point the costs of possible failure outweigh it.' Chiara: 'In a perfect market it makes no difference how we are financed.' Dayo: 'A little debt lowers our cost of capital, but too much raises it again; we must find the right level by judgement.'",
      items: [
        {
          id: "mtq-e4-01-1", type: "num", marks: 2, diff: 1,
          stem: "Under Modigliani and Miller's theory with tax, what would Glenvarra be worth after the change? Give your answer in $m to the nearest whole number.",
          answer: { value: 130, dp: 0, unit: "$m" },
          steps: [
            "Tax shield = T x B = 0.25 x $40m = $10m.",
            "Vg = $120m + $10m = $130m."
          ],
          why: "With tax, debt adds the present value of the tax saved on interest, T x B for permanent debt, to the ungeared value.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e4-01-2", type: "num", marks: 2, diff: 2,
          stem: "Under Modigliani and Miller's theory with tax, what would Glenvarra's cost of equity be after the change? Give your answer as a percentage to one decimal place.",
          answer: { value: 13.0, dp: 1, unit: "%" },
          steps: [
            "Value of equity after the change = Vg - debt = $130m - $40m = $90m.",
            "keg = 11% + 0.75 x (11% - 5%) x 40 ÷ 90 = 11% + 2.0%.",
            "keg = 13.0%."
          ],
          why: "The shareholders now carry financial risk, so ke rises, by (1 - T) times the rise without tax; Ve is the geared value less the debt.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e4-01-3", type: "mc", marks: 2, diff: 2,
          stem: "If instead Modigliani and Miller's theory without tax held, what would Glenvarra be worth after the change?",
          options: ["$110m", "$80m", "$160m", "$120m"],
          answer: 3,
          wrong: {
            0: "This deducts a tax shield; without tax there is no shield to add or take away.",
            1: "This takes the debt off the total value; $80m would be the value of the equity only.",
            2: "This adds the debt to the value; issuing debt to buy back shares does not add $40m of value."
          },
          why: "Without tax, a company's value does not depend on its gearing: it stays at $120m, of which $40m is now debt and $80m equity.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e4-01-4", type: "match", marks: 2, diff: 2,
          stem: "Match each director to the theory of capital structure that their view reflects.",
          rows: ["Ailsa", "Bram", "Chiara", "Dayo"],
          cols: ["Pecking order", "Static trade-off", "MM without tax", "Traditional view"],
          answer: [0, 1, 2, 3],
          why: "Ailsa describes the pecking order; Bram balances the tax shield against distress costs; Chiara gives MM's 1958 irrelevance; Dayo gives the U-shaped WACC of the traditional view.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e4-01-5", type: "mr", marks: 2, diff: 2,
          stem: "The board is also asked whether Glenvarra should go on to borrow far more than $40m. Which TWO of the following are good reasons for it not to?",
          options: [
            "The costs of financial distress rise at high gearing",
            "Interest is tax-deductible",
            "Interest may come to exceed taxable profit, so relief is lost",
            "The cost of debt is lower than the cost of equity",
            "Modigliani and Miller's theory with tax favours more debt"
          ],
          answer: [0, 2],
          wrong: {
            1: "Tax relief on interest is a reason to borrow, not to stop.",
            3: "Cheaper debt is a reason to borrow, not to stop.",
            4: "MM with tax point towards more debt, so this is not a reason to hold back."
          },
          why: "Imperfections limit gearing: distress and bankruptcy costs grow with debt, and tax exhaustion removes the tax shield once interest exceeds taxable profit.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-e4-01", area: "e", o: ["e3d", "e4a", "e4b", "e4c", "e4d"],
      scenario: "Marlowen Co is a listed company that makes food packaging. It is considering a large project to make single-use medical devices, a business it has never been in before. The project would cost about $60m, a fifth of Marlowen's total market value, and the board wants a discount rate that reflects its risk before deciding whether to go ahead. The project would be financed so that Marlowen's gearing, measured by market values, stays as it is now. Marlowen has 90m ordinary shares, trading at $2.50 each, and bank loans of $75m, on which it pays interest at 6% a year before tax; the loans' market value equals their book value. Marlowen's equity beta is 1.10. Cendral Co is a listed company that makes only medical devices. It has 60m ordinary shares, trading at $5.00 each, and $100m (nominal) of loan notes, trading at $80 per $100. Cendral's equity beta is 1.44. The debt of both companies can be treated as risk-free. Corporation tax is 25%, the risk-free rate is 3.5% a year and the expected return on the market is 9.0% a year. Marlowen's board has usually appraised every project at the company's current WACC. The finance director, Rafael Moreno, has proposed a change of policy for future projects: 'We should finance future projects entirely with new debt. Modigliani and Miller showed that the more we borrow, the more the company is worth, and our cost of capital will fall each time.' Another director argues that the company should keep its present gearing, as 'lenders and shareholders will punish us if we borrow too much'.",
      table: {
        caption: "Market data",
        head: ["Item", "Marlowen Co", "Cendral Co"],
        rows: [
          ["Ordinary shares in issue", "90m", "60m"],
          ["Share price", "$2.50", "$5.00"],
          ["Debt (nominal)", "$75m bank loans", "$100m loan notes"],
          ["Market price of debt", "Equal to book value", "$80 per $100"],
          ["Equity beta", "1.10", "1.44"],
          ["Pre-tax cost of debt", "6%", "–"]
        ]
      },
      items: [
        {
          id: "cr-e4-01-1", type: "fill", marks: 6, diff: 2, unit: "Marlowen Co",
          stem: "Calculate the following. Use market values, and assume debt betas of nil.",
          lines: [
            { t: "Cendral Co's asset beta (two decimal places)", gap: { value: 1.2, dp: 2 } },
            { t: "Equity beta for the project at Marlowen's gearing (two decimal places)", gap: { value: 1.5, dp: 2 } },
            { t: "Cost of equity for the project (%, two decimal places)", gap: { value: 11.75, dp: 2 } },
            { t: "Marlowen's after-tax cost of debt (%, two decimal places)", gap: { value: 4.5, dp: 2 } },
            { t: "Project-specific WACC (%, two decimal places)", gap: { value: 9.94, dp: 2 } },
            { t: "Marlowen's current WACC, using its own equity beta (%, two decimal places)", gap: { value: 8.29, dp: 2 } }
          ],
          steps: [
            "Cendral: Ve = 60m x $5.00 = $300m; Vd = $100m x 0.80 = $80m; Vd(1 - T) = $60m.",
            "Cendral asset beta = 300 ÷ (300 + 60) x 1.44 = 1.20.",
            "Marlowen: Ve = 90m x $2.50 = $225m; Vd = $75m; Vd(1 - T) = $56.25m. Regeared βe = 1.20 x (225 + 56.25) ÷ 225 = 1.50.",
            "Project ke = 3.5% + 1.50 x (9.0% - 3.5%) = 11.75%.",
            "After-tax kd = 6% x 0.75 = 4.50%. Weights: equity 225 ÷ 300 = 0.75, debt 0.25.",
            "Project WACC = 0.75 x 11.75% + 0.25 x 4.50% = 9.94%.",
            "Current ke = 3.5% + 1.10 x 5.5% = 9.55%; current WACC = 0.75 x 9.55% + 0.25 x 4.50% = 8.29%."
          ],
          why: "Ungearing Cendral's beta isolates the business risk of medical devices; regearing at Marlowen's own market value gearing gives the risk its shareholders would bear; the CAPM then prices that risk.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-e4-01-2", type: "write", marks: 5, diff: 2,
          stem: "Explain why Marlowen Co should not appraise the medical devices project at its current WACC, and discuss the limitations of the method used in task 1 to find a project-specific discount rate.",
          guide: [
            { p: "The current WACC reflects the business risk of food packaging; medical devices have different (here higher) systematic risk, so the current WACC would understate the required return.", m: 1 },
            { p: "Marlowen's own asset beta is about 1.10 x 225 ÷ 281.25 = 0.88, against 1.20 for medical devices, which confirms the project's higher business risk.", m: 1 },
            { p: "The WACC suits only projects with the same business risk, no change in gearing and small in size; this project fails the first test and is large.", m: 1 },
            { p: "Using too low a rate could lead Marlowen to accept a project that destroys shareholder value (the gap between about 8.3% and 9.9%).", m: 1 },
            { p: "Cendral may not be a perfect proxy: it may differ in size, products, markets or operating gearing from Marlowen's project.", m: 1 },
            { p: "Betas are estimated from past share returns and may not reflect future risk; estimates have errors.", m: 1 },
            { p: "The formula assumes debt is risk-free (debt beta of nil); if debt carries some risk, the asset beta is understated.", m: 1 },
            { p: "The CAPM assumes a single period, perfect markets and well-diversified investors, which may not hold; Rf and E(rm) are themselves estimates.", m: 1 },
            { p: "The method assumes the project is financed at Marlowen's existing gearing; a different mix would change the rate.", m: 1 }
          ],
          model: "Marlowen's current WACC reflects the systematic business risk of its food packaging business and its present gearing. A WACC is a suitable discount rate only for a project with the same business risk as the company, financed without changing gearing, and small enough not to alter the company's risk. The medical devices project is in a new industry with different, and on the proxy's evidence higher, systematic risk, and it is large. Using the current WACC of about 8.3% instead of a project-specific rate of about 9.9% could lead Marlowen to accept a project whose return does not compensate shareholders for its risk, reducing their wealth.\n\nThe method in task 1 has limitations. Cendral may not be a perfect proxy: it may be of a different size, sell different devices in different markets, or have different operating gearing, all of which affect business risk. Its beta is estimated from past share returns, so it contains estimation error and may not reflect future risk. The ungearing formula assumes the debt of both companies is risk-free; if not, the asset beta is understated. The CAPM itself assumes a single period, perfect markets and well-diversified investors, and its inputs, the risk-free rate and the expected market return, are estimates. Finally, the rate assumes the project is financed at Marlowen's existing gearing; a different financing mix would change it.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-e4-01-3", type: "write", marks: 9, diff: 3,
          stem: "Discuss Rafael Moreno's proposal to finance future projects entirely with new debt, with reference to the traditional view of capital structure, Modigliani and Miller's theories without and with tax, the effect of market imperfections, and pecking order theory.",
          guide: [
            { p: "Traditional view: the WACC falls as cheap debt replaces equity at low gearing, then rises as ke rises steeply and kd rises; there is an optimal gearing, so unlimited debt would pass it.", m: 1 },
            { p: "The traditional view gives no way to find the optimum except judgement, so Marlowen cannot be sure where it lies.", m: 1 },
            { p: "MM without tax (1958): in a perfect market, value and the WACC do not depend on gearing; ke rises in a straight line to offset cheaper debt, so borrowing more would not add value.", m: 1 },
            { p: "MM with tax (1963): the tax shield on interest means Vg = Vu + TB and the WACC falls as gearing rises, so on this theory alone Rafael is right, pointing to almost 100% debt.", m: 1 },
            { p: "MM's assumptions are unrealistic: perfect markets, risk-free debt, investors able to borrow at the company's rate, no bankruptcy costs.", m: 1 },
            { p: "Bankruptcy and financial distress costs rise with gearing (lost customers, supplier terms, staff, forced sales), offsetting the tax shield.", m: 1 },
            { p: "Agency costs: lenders impose covenants and charge more as gearing rises, restricting Marlowen's decisions.", m: 1 },
            { p: "Tax exhaustion: if interest exceeds taxable profit, extra debt brings no more tax relief; debt capacity is limited by Marlowen's security.", m: 1 },
            { p: "Static trade-off: balancing the tax shield against distress and agency costs gives an optimal gearing below 100%, supporting the other director's view.", m: 1 },
            { p: "Pecking order: firms use retained earnings first, then debt, then equity; this supports using debt before new shares, but internal funds should come first and there is no target gearing.", m: 1 },
            { p: "Rafael's 'each time' claim is wrong in practice: at high gearing the costs of equity and debt both rise and the WACC would rise; a moderate increase may be justified, not all-debt financing.", m: 1 },
            { p: "Financing the $60m project wholly with debt would raise gearing from 33% to 60% debt ÷ equity (25% to 37.5% of total finance) at present values, adding financial risk and raising ke and kd.", m: 1 },
            { p: "A change in gearing would also change the project discount rate: the WACC used in task 1 assumes gearing stays as it is.", m: 1 }
          ],
          model: "Rafael's claim draws on only one theory. Under the traditional view, the cost of equity rises slowly at low gearing and steeply at high gearing, and the cost of debt rises once lenders see real risk. The WACC therefore falls at first as cheap debt replaces equity, then rises: there is an optimal gearing, and financing every project with debt would eventually take Marlowen past it. The view gives no formula for the optimum, which must be found by judgement.\n\nModigliani and Miller's 1958 theory, without tax, contradicts Rafael. In a perfect market, the cost of equity rises in a straight line with gearing, exactly cancelling the benefit of cheaper debt, so the WACC and the company's value do not depend on gearing at all. Their 1963 theory, with tax, does support him: interest is tax-deductible, so the value of a geared company is the ungeared value plus the tax shield, Vg = Vu + TB, and the WACC falls as gearing rises, pointing to almost 100% debt.\n\nBut MM's conclusions rest on assumptions that do not hold: perfect markets, risk-free debt, investors able to borrow at the company's rate and no costs of failure. In practice, as gearing rises, the risk of financial distress grows, bringing direct costs (legal, administrative and court costs of insolvency) and indirect costs (customers, suppliers and staff losing confidence, assets sold cheaply under pressure). Lenders impose covenants and charge more to protect themselves against shareholders taking risks with their money: agency costs. If interest comes to exceed taxable profit, tax exhaustion removes the tax shield, and Marlowen's debt capacity is limited by the security it can offer. Balancing the tax shield against these costs, the static trade-off theory gives an optimal gearing below 100%, which supports the other director's warning.\n\nPecking order theory suggests Marlowen should use retained earnings first, then debt, and issue new shares only as a last resort, because of issue costs and the negative signal of a share issue. This supports preferring debt to new equity, but not ignoring internal funds, and it implies no target gearing.\n\nIn conclusion, some extra debt may lower Marlowen's WACC, but financing every project with debt would raise financial risk, the costs of equity and debt and eventually the WACC. Rafael's claim that the cost of capital will fall 'each time' is not supported once real-world imperfections are considered. Financing the $60m project wholly with debt, for example, would raise gearing from 33% to 60% of equity at present market values, and any such change would also change the project discount rate found in task 1.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
