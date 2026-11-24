// ACCA FM part F3: Valuing debt and preference shares. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).f3 = {
  lessons: {
    f3a: {
      cap: "Valuing debt",
      tldr: "Debt and preference shares are worth the present value of what investors will receive, discounted at the return they require before tax.",
      icon: "coins",
      points: [
        { h: "The principle", t: "**Market value = PV of future interest (or dividends) and any redemption payment**, discounted at the return investors require. Values are usually quoted per **$100 nominal**." },
        { h: "Before tax", t: "Investors receive interest **gross**, so discount at their **pre-tax** required return. The company's tax relief on interest affects its cost of debt, not the market value." },
        { h: "Irredeemable debt", t: "Interest for ever: **P0 = annual interest ÷ kd**. A $100 bond paying 6% when investors require 8% is worth $6 ÷ 0.08 = $75." },
        { h: "Redeemable debt", t: "**P0 = interest x annuity factor + redemption value x discount factor**, at kd, for the years to redemption. Redemption may be at par or at a premium." },
        { h: "Preference shares", t: "A fixed dividend: irredeemable **P0 = dividend ÷ kp**; redeemable ones are valued like redeemable debt. Dividends are not tax-deductible for the company." },
        { h: "Convertible debt", t: "At the end, holders take the **higher** of the redemption value and the **conversion value** (shares received x expected share price then). Discount interest and that terminal value at kd." },
        { h: "Floor and premium", t: "The **floor value** is the bond valued as straight debt. The **conversion premium** = market value - current conversion value, often shown as a % of the conversion value." },
        { h: "Rates and prices", t: "Values move **opposite** to required returns: when interest rates rise, fixed-interest bonds fall. A bond priced above par has a coupon above the yield investors require." }
      ],
      visual: {
        kind: "compare",
        title: "Valuing each kind of fixed-return security",
        cols: ["Cash flows to discount", "Value"],
        rows: [
          { h: "Irredeemable debt", cells: ["Interest for ever", "Interest ÷ kd"] },
          { h: "Redeemable debt", cells: ["Interest, then redemption value", "PV of both at kd"] },
          { h: "Convertible debt", cells: ["Interest, then higher of redemption or conversion", "PV of both at kd"] },
          { h: "Irredeemable preference", cells: ["Fixed dividend for ever", "Dividend ÷ kp"] },
          { h: "Redeemable preference", cells: ["Dividends, then redemption value", "PV of both at kp"] }
        ]
      },
      terms: [
        { t: "Irredeemable debt", d: "Debt that is never repaid, so its holders receive interest for ever." },
        { t: "Redeemable debt", d: "Debt repaid on a set date, at par or at a stated premium." },
        { t: "Convertible debt", d: "Debt that its holders may exchange for a set number of the company's ordinary shares at a set time." },
        { t: "Conversion value", d: "The market value of the shares a convertible bond can be exchanged for." },
        { t: "Floor value", d: "The value of a convertible bond as ordinary debt, ignoring the right to convert." },
        { t: "Conversion premium", d: "The amount by which a convertible bond's market value exceeds its current conversion value." },
        { t: "Ex-interest", d: "Without the right to an interest payment about to be made; a bond's price falls when it goes ex-interest." }
      ],
      example: {
        scenario: "Crombex Co has 5% loan notes, redeemable at par in four years, and 5% convertible loan notes that can be converted in four years into 20 ordinary shares per $100 nominal or redeemed at par. The share price is $4.20 and is expected to grow by 5% a year. Investors require 8% before tax. Discount factors at 8%: year 4, 0.735; years 1-4 annuity, 3.312.",
        steps: [
          "Straight loan notes: PV of interest = $5 x 3.312 = $16.56; PV of redemption = $100 x 0.735 = $73.50; value = $90.06.",
          "Convertible: expected share price in four years = $4.20 x 1.05^4 = $5.105.",
          "Conversion value = 20 x $5.105 = $102.10, above $100, so holders will convert.",
          "Value = $16.56 + $102.10 x 0.735 = $16.56 + $75.04 = $91.60 per $100 nominal."
        ],
        answer: "The straight loan notes are worth about $90.06 and the convertibles about $91.60; the right to convert adds $1.54, and $90.06 is the convertible's floor value."
      },
      traps: [
        { wrong: "Discount interest after tax to find market value.", right: "Investors receive gross interest, so use their pre-tax required return." },
        { wrong: "A convertible is always converted.", right: "Holders take the higher of the conversion value and the redemption value." },
        { wrong: "Use today's share price for the conversion value at the end.", right: "Grow the share price to the conversion date first." },
        { wrong: "Bond values rise when interest rates rise.", right: "They fall: future fixed payments are discounted at a higher rate." },
        { wrong: "Discount the redemption at par when there is a premium.", right: "Investors receive the premium too: redeemable at a 5% premium means $105 per $100 nominal in the final year." }
      ],
      check: { q: "An irredeemable bond pays $5 a year per $100 nominal. Investors require 10%. What is it worth?", options: ["$50", "$100", "$105"], answer: 0, why: "P0 = interest ÷ kd = $5 ÷ 0.10 = $50 per $100 nominal." }
    }
  },
  questions: [
    // f3a
    {
      id: "f3a-01", o: "f3a", type: "num", marks: 2, diff: 1,
      stem: "Arkvelo Co has irredeemable loan notes paying 7% interest a year. Investors require a return of 9% before tax. What is the ex-interest market value per $100 nominal? Give your answer in $ to two decimal places.",
      answer: { value: 77.78, dp: 2, unit: "$" },
      steps: ["P0 = annual interest ÷ kd = $7 ÷ 0.09 = $77.78."],
      why: "Irredeemable debt pays interest for ever, so its value is a perpetuity: interest divided by the investors' pre-tax required return.",
      rev: ["solve", "fact"]
    },
    {
      id: "f3a-02", o: "f3a", type: "num", marks: 2, diff: 2,
      stem: "Bampzo Co has 6% loan notes, redeemable at par in five years. Interest is paid annually and the next payment is in one year. Investors require 8% before tax. Using the discount factors in the tables, what is the ex-interest market value per $100 nominal? Give your answer in $ to two decimal places.",
      answer: { value: 92.06, dp: 2, unit: "$" },
      steps: [
        "PV of interest = $6 x 3.993 (5-year annuity factor at 8%) = $23.958.",
        "PV of redemption = $100 x 0.681 (year 5 factor at 8%) = $68.10.",
        "Market value = $23.958 + $68.10 = $92.06."
      ],
      why: "Redeemable debt is worth the PV of its interest and its redemption payment, discounted at the return investors require. The coupon is below 8%, so the value is below par.",
      rev: ["solve", "fact"]
    },
    {
      id: "f3a-03", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Cleavix Co has 4% loan notes, redeemable at a 5% premium to nominal value in four years. Interest is paid annually. Investors require 6% before tax, and corporation tax is 20%. Using the discount factors in the tables, what is the market value per $100 nominal?",
      options: ["$93.06", "$97.02", "$94.25", "$66.67"],
      answer: 1,
      wrong: {
        0: "This assumes redemption at par, $100, instead of at the 5% premium, $105.",
        2: "This uses interest after tax; investors receive gross interest, so tax relief does not affect market value.",
        3: "This treats the loan notes as irredeemable, ignoring redemption in four years."
      },
      why: "Value = $4 x 3.465 + $105 x 0.792 = $13.86 + $83.16 = $97.02. Corporation tax is not relevant to market value.",
      rev: ["solve", "fact"]
    },
    {
      id: "f3a-04", o: "f3a", type: "num", marks: 2, diff: 1,
      stem: "Dacrova Co has irredeemable 8% preference shares of $1 nominal value. Preference shareholders require a return of 10%. What is the market value of one preference share? Give your answer in $ to two decimal places.",
      answer: { value: 0.8, dp: 2, unit: "$" },
      steps: ["Annual dividend = 8% x $1 = $0.08.", "P0 = $0.08 ÷ 0.10 = $0.80."],
      why: "An irredeemable preference share pays a fixed dividend for ever, so it is valued as a perpetuity: dividend ÷ required return.",
      rev: ["solve", "fact"]
    },
    {
      id: "f3a-05", o: "f3a", type: "num", marks: 2, diff: 3,
      stem: "Emblaro Co has 6% convertible loan notes, with interest paid annually. Each $100 nominal can be converted in five years' time into 25 ordinary shares, or redeemed at par then. The share price is $3.60 and is expected to grow by 4% a year. Investors require 9% before tax. Using the discount factors in the tables, what is the market value per $100 nominal? Give your answer in $ to one decimal place.",
      answer: { value: 94.5, dp: 1, unit: "$" },
      steps: [
        "Share price in five years = $3.60 x 1.04^5 = $4.380.",
        "Conversion value = 25 x $4.380 = $109.50, above the $100 redemption value, so holders will convert.",
        "PV of interest = $6 x 3.890 (5-year annuity factor at 9%) = $23.34.",
        "PV of conversion value = $109.50 x 0.650 (year 5 factor at 9%) = $71.17.",
        "Market value = $23.34 + $71.17 = $94.51, or $94.5."
      ],
      why: "A convertible's terminal value is the higher of its conversion value and its redemption value. Interest and that terminal value are discounted at the investors' required return.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-06", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Felvrix Co's convertible loan notes trade at $112 per $100 nominal. Each $100 can be converted now into 25 ordinary shares, which trade at $4.00. Valued as straight debt, the loan notes would be worth $95. What is the conversion premium, as a percentage of the current conversion value?",
      options: ["10.7%", "17.9%", "12.0%", "15.2%"],
      answer: 2,
      wrong: {
        0: "This divides the $12 premium by the market value of $112 instead of the conversion value.",
        1: "This measures the premium over the floor value of $95, not over the conversion value.",
        3: "This takes the gap over the floor value and divides it by the market value."
      },
      why: "Conversion value = 25 x $4.00 = $100. Conversion premium = $112 - $100 = $12, which is 12.0% of the conversion value.",
      rev: ["solve", "fact"]
    },
    {
      id: "f3a-07", o: "f3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would raise the market value of a company's convertible loan notes, other things being equal?",
      options: [
        "A rise in the coupon rate the loan notes pay",
        "A rise in the return investors require on the loan notes",
        "A fall in investors' required return on the loan notes",
        "A fall in the number of shares received on conversion",
        "A fall in the expected growth of the share price"
      ],
      answer: [0, 2],
      wrong: {
        1: "A higher required return means a higher discount rate, which lowers the present value.",
        3: "Fewer shares on conversion lower the conversion value, so the value falls or, if holders would redeem, stays the same.",
        4: "Slower share price growth lowers the expected conversion value, so the value falls or stays the same."
      },
      why: "More interest raises the PV of the cash flows, and a lower discount rate raises the PV of every flow. Both raise the market value.",
      rev: ["solve", "fact"]
    },
    {
      id: "f3a-08", o: "f3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the market value of debt true or false?",
      rows: [
        "Market value is found by discounting at the return investors require before tax.",
        "The company's tax relief on interest raises the market value of its debt.",
        "The value of an irredeemable bond falls when the return investors require rises.",
        "A bond redeemable at par trades above par when its coupon exceeds the yield investors require."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Investors receive gross interest, so the company's tax relief does not change what they will pay; it lowers the company's cost of debt. Values move opposite to required returns, and a high coupon gives a value above par.",
      rev: ["solve", "fact"]
    },
    {
      id: "f3a-09", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Gilzano Co has 6% preference shares of $1 nominal value, redeemable at par in three years. Dividends are paid annually. Preference shareholders require 7%. Using the discount factors in the tables, what is the market value of one preference share?",
      options: ["$0.86", "$1.16", "$1.00", "$0.97"],
      answer: 3,
      wrong: {
        0: "This values the shares as irredeemable, $0.06 ÷ 0.07, ignoring redemption in three years.",
        1: "This adds the $1 redemption without discounting it.",
        2: "This assumes the shares are worth their nominal value, but the dividend rate is below the 7% required."
      },
      why: "Value = $0.06 x 2.624 + $1 x 0.816 = $0.157 + $0.816 = $0.973, or $0.97. Redeemable preference shares are valued like redeemable debt.",
      rev: ["solve", "fact"]
    },
    {
      id: "f3a-10", o: "f3a", type: "mc", marks: 2, diff: 3,
      stem: "Hawkvane Co's irredeemable 6% loan notes pay interest annually, and the next payment is due tomorrow. Investors require 8% before tax. Corporation tax is 20%. What is the cum-interest market value per $100 nominal?",
      options: ["$75.00", "$81.00", "$69.00", "$60.00"],
      answer: 1,
      wrong: {
        0: "This is the ex-interest value; a cum-interest price includes the $6 about to be paid.",
        2: "This deducts the interest due instead of adding it to the ex-interest value.",
        3: "This values the interest after tax; investors receive it gross."
      },
      why: "Ex-interest value = $6 ÷ 0.08 = $75. The buyer today also receives tomorrow's $6, so the cum-interest value is $75 + $6 = $81.",
      rev: ["solve", "fact"]
    },
    {
      id: "f3a-11", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) The market value of redeemable debt is the present value of its interest and redemption payments, discounted at the return its holders require. (2) The market value of debt is found by discounting its cash flows at the company's after-tax cost of debt. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: market value uses the holders' pre-tax required return.",
        2: "Only statement 1 is true; the after-tax cost of debt is the company's cost, not the investors' return.",
        3: "Statement 1 is true: it is the standard valuation of redeemable debt."
      },
      why: "Investors value debt on what they receive, gross interest and redemption, at their own required return. The after-tax cost of debt is used for the WACC, not for market value.",
      rev: ["solve", "fact"]
    },
    {
      id: "f3a-12", o: "f3a", type: "mc", marks: 2, diff: 3,
      stem: "Ivelza Co's convertible loan notes can be converted in three years' time into 25 shares per $100 nominal, or redeemed at par then. The share price is $3.50 and is expected to grow by 3% a year. What terminal value per $100 nominal should be used in valuing the loan notes?",
      options: ["$95.61", "$87.50", "$100.00", "$98.48"],
      answer: 2,
      wrong: {
        0: "This is the expected conversion value; it is below $100, so holders would choose redemption instead.",
        1: "This uses today's share price; and in any case conversion would be worth less than redemption.",
        3: "This grows the share price for four years instead of three; even so, it is below $100."
      },
      why: "Expected conversion value = 25 x $3.50 x 1.03^3 = $95.61. Holders take the higher of this and the $100 redemption value, so the terminal value is $100.",
      rev: ["solve", "fact"]
    },
    {
      id: "f3a-13", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Jarvolo Co has 9% loan notes, redeemable at par in three years. Interest is paid annually. Investors require 6% before tax. Using the discount factors in the tables, what is the market value per $100 nominal?",
      options: ["$124.06", "$100.00", "$108.06", "$24.06"],
      answer: 2,
      wrong: { 0: "This adds the $100 redemption without discounting it.", 1: "This discounts at the coupon rate of 9%; at 6% the value is above par.", 3: "This values the interest only and leaves out the redemption payment." },
      why: "Value = $9 x 2.673 + $100 x 0.840 = $24.06 + $84.00 = $108.06. The coupon of 9% is above the 6% investors require, so the bond is worth more than par.",
      rev: ["solve", "fact"]
    },
    {
      id: "f3a-14", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Kelvrin Co's 5% irredeemable loan notes are worth $83.33 per $100 when investors require 6%. Interest rates in the economy then rise, and investors now require 7.5%. What happens to the market value of the loan notes?",
      options: [
        "It rises, because the interest paid is now worth more",
        "It stays at $83.33, because the coupon is fixed",
        "It rises to par, because rates are above the coupon",
        "It falls, to about $66.67 per $100 nominal"
      ],
      answer: 3,
      wrong: {
        0: "The interest is fixed in money terms; a higher discount rate makes it worth less, not more.",
        1: "A fixed coupon is exactly why the value must fall when required returns rise.",
        2: "A required return above the coupon pushes the value further below par."
      },
      why: "Value = $5 ÷ 0.075 = $66.67. Fixed-interest values move opposite to required returns: a higher discount rate lowers the present value of the fixed payments.",
      rev: ["solve", "fact"]
    },
    {
      id: "f3a-15", o: "f3a", type: "mc", marks: 2, diff: 1,
      stem: "Which phrase correctly completes this sentence? \"The ________ of a convertible bond is its value as straight debt, ignoring the right to convert into shares.\"",
      options: ["conversion value", "conversion premium", "floor value", "redemption value"],
      answer: 2,
      wrong: {
        0: "Conversion value is the market value of the shares the bond converts into.",
        1: "Conversion premium is the market value less the conversion value.",
        3: "Redemption value is the amount repaid at the end, not the value of the bond as debt today."
      },
      why: "The floor value is the PV of the interest and redemption payments at the required return. A convertible should not trade below it, whatever the share price does.",
      rev: ["solve", "fact"]
    },
    {
      id: "f3a-16", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Ines owns 400,000 of Calder Co's 6% irredeemable preference shares, which have a nominal value of $0.50 each. Investors in preference shares of this risk now require a return of 8% a year, and the next dividend is due in one year. Ines wants to know what her holding is worth before she sells it. What is the market value of Ines's holding?",
      options: ["$300,000", "$266,667", "$200,000", "$150,000"],
      answer: 3,
      wrong: { 0: "This assumes a nominal value of $1.00, so a dividend of 6 cents; at $0.50 nominal the dividend is 3 cents a share.", 1: "This inverts the ratio, valuing the shares at nominal x 8% ÷ 6%; a higher required return lowers the value.", 2: "This is the holding's nominal value; market value depends on the dividend and the return investors require." },
      why: "Dividend = 6% x $0.50 = $0.03 a share. Value per share = $0.03 ÷ 0.08 = $0.375. Holding = 400,000 x $0.375 = $150,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-17", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Rowan Co has 6% loan notes that will be redeemed at a premium of 5% in three years' time. Interest is paid annually, and the next payment is due in one year. Investors require a pre-tax return of 8%, and corporation tax is 25%. Using the tables' discount and annuity factors, what is the market value of the loan notes per $100 nominal?",
      options: ["$94.86", "$98.83", "$99.86", "$104.24"],
      answer: 1,
      wrong: { 0: "This redeems the notes at par; the 5% premium means $105 is received in year 3.", 2: "This adds the $5 premium without discounting it: $94.86 + $5.00.", 3: "This discounts at 6%, the 8% after tax; investors value gross interest at their pre-tax return." },
      why: "Market value = PV of interest and redemption at the investors' pre-tax 8%: $6 x 2.577 + $105 x 0.794 = $15.46 + $83.37 = $98.83.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-f3-01",
      area: "f",
      o: ["f3a"],
      scenario: "Lorvanta Co is reviewing the market values of its long-term finance, shown below, to update its weighted average cost of capital. Interest and dividends are paid annually, and all values are ex-interest or ex-dividend. Corporation tax is 20%. The finance director notes that the convertible loan notes can be converted in five years' time into 30 ordinary shares per $100 nominal, or redeemed at par then. Lorvanta's share price is $2.90 and is expected to grow by 6% a year.",
      table: {
        caption: "Lorvanta Co: long-term finance",
        head: ["Security", "Terms", "Return investors require"],
        rows: [
          ["Irredeemable loan notes", "6% coupon", "7.5%"],
          ["Redeemable loan notes", "8% coupon, redeemable at a 5% premium in five years", "10%"],
          ["Convertible loan notes", "4% coupon, convertible or redeemable in five years", "10%"],
          ["Preference shares, $1 nominal", "7% dividend, irredeemable", "9%"]
        ]
      },
      items: [
        {
          id: "mtq-f3-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is the market value of the irredeemable loan notes per $100 nominal? Give your answer in $ to two decimal places.",
          answer: { value: 80, dp: 2, unit: "$" },
          steps: ["P0 = $6 ÷ 0.075 = $80.00."],
          why: "Irredeemable debt is a perpetuity of interest, valued at the investors' pre-tax required return.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f3-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Using the discount factors in the tables, what is the market value of the redeemable loan notes per $100 nominal?",
          options: ["$92.43", "$89.47", "$135.33", "$95.53"],
          answer: 3,
          wrong: { 0: "This assumes redemption at par instead of at the 5% premium.", 1: "This uses interest after tax at 20%; investors receive interest gross.", 2: "This adds the $105 redemption without discounting it." },
          why: "Value = $8 x 3.791 + $105 x 0.621 = $30.33 + $65.21 = $95.53 at 10%.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f3-01-3", type: "num", marks: 2, diff: 2,
          stem: "What is the expected conversion value of the convertible loan notes per $100 nominal in five years' time? Give your answer in $ to two decimal places.",
          answer: { value: 116.43, dp: 2, unit: "$" },
          steps: [
            "Share price in five years = $2.90 x 1.06^5 = $2.90 x 1.33823 = $3.8809.",
            "Conversion value = 30 x $3.8809 = $116.43."
          ],
          why: "The conversion value at the conversion date is the number of shares received times the share price expected then.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f3-01-4", type: "mc", marks: 2, diff: 2,
          stem: "What is the market value of one of Lorvanta's preference shares?",
          options: ["$0.78", "$0.62", "$1.29", "$1.00"],
          answer: 0,
          wrong: {
            1: "This takes 20% tax off the dividend; preference dividends are paid out of profit after tax and received in full.",
            2: "This divides the required return by the dividend, the wrong way round.",
            3: "This assumes the share is worth its nominal value, but the dividend rate is below the 9% required."
          },
          why: "Dividend = 7% x $1 = $0.07. P0 = $0.07 ÷ 0.09 = $0.78.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f3-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Lorvanta's finance true or false?",
          rows: [
            "Holders of the convertible loan notes will choose to convert only if 30 shares are then worth more than the $100 redemption value.",
            "The floor value of the convertible loan notes is their value as straight debt at 10%.",
            "Lorvanta's 20% tax rate reduces the market value of all its loan notes.",
            "The preference shares would be worth more if the return their holders require rose."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 1],
          why: "Holders take the higher of the conversion value of 30 shares and the $100 redemption value. The floor is the straight-debt value. Market values use pre-tax returns, and a higher required return lowers value.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
