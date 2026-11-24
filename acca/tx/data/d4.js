// ACCA TX-UK part D4: Paying inheritance tax. Original content (see acca/tools/FORMAT.md). Finance Act 2025, tax year 2025/26.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).d4 = {
  lessons: {
    d4a: {
      cap: "Who pays and when",
      tldr: "The giver pays lifetime tax, recipients pay tax arising on death on gifts, and personal representatives pay the estate's tax.",
      icon: "flag",
      points: [
        { h: "Lifetime tax: who", t: "Lifetime tax on a CLT is the **giver's** liability, so the gift is grossed up. If the **trustees** agree to pay instead, tax is 20% of the excess and there is no grossing up." },
        { h: "Lifetime tax: when", t: "A CLT made **6 April to 30 September**: due **30 April** in the following year. Made **1 October to 5 April**: due **six months after the end of the month** of the gift." },
        { h: "Tax on gifts at death", t: "Tax arising on death on a failed PET, or extra tax on a CLT, is paid by the **recipient**: the person given the PET, or the trustees of the trust." },
        { h: "Tax on the estate", t: "The **personal representatives** pay the tax on the death estate out of the estate's assets." },
        { h: "Due on death", t: "Tax arising on death, on lifetime gifts and on the estate, is due **six months after the end of the month of death**. The personal representatives must pay earlier if they deliver their account to HMRC sooner." }
      ],
      visual: {
        kind: "compare", title: "Who pays and by when",
        cols: ["Who pays", "Due date"],
        rows: [
          { h: "CLT, 6 Apr to 30 Sep", cells: ["Giver, or trustees if agreed", "30 April of the next year"] },
          { h: "CLT, 1 Oct to 5 Apr", cells: ["Giver, or trustees if agreed", "6 months after end of month of gift"] },
          { h: "Failed PET", cells: ["The recipient", "6 months after end of month of death"] },
          { h: "Extra tax on a CLT", cells: ["The trustees", "6 months after end of month of death"] },
          { h: "Death estate", cells: ["Personal representatives", "6 months after end of month of death"] }
        ]
      },
      terms: [
        { t: "Executor", d: "A person named in a will to deal with the dead person's estate; one kind of personal representative." },
        { t: "Trustees", d: "The people who hold and manage the property in a trust for the people it benefits." },
        { t: "Donee", d: "The person who receives a gift." }
      ],
      example: {
        scenario: "Petronella, who was divorced, gave £400,000 into a trust on 12 November 2023 and paid the lifetime tax herself. She gave £100,000 to her son on 3 August 2024. She died on 21 January 2026.",
        steps: [
          "The trust gift was made between 1 October and 5 April, so its lifetime tax was due six months after the end of November 2023: 31 May 2024.",
          "On her death, any extra tax on the trust gift is paid by the trustees.",
          "Tax on the failed PET is paid by her son.",
          "Tax on her estate is paid by her personal representatives.",
          "All the tax arising on death is due six months after the end of January 2026: 31 July 2026."
        ],
        answer: "Petronella paid the lifetime tax by 31 May 2024; the trustees, her son and her personal representatives each pay their share of the death tax by 31 July 2026."
      },
      traps: [
        { wrong: "The personal representatives pay the tax on failed PETs.", right: "The recipient of the gift pays it." },
        { wrong: "Lifetime tax is always due six months after the gift.", right: "Gifts from 6 April to 30 September are due the following 30 April." },
        { wrong: "Tax on death is due six months after the date of death.", right: "It is six months after the end of the month of death." },
        { wrong: "Trustees paying the tax still means grossing up.", right: "Grossing up applies only when the giver pays." }
      ],
      check: {
        q: "Who pays the inheritance tax on a death estate?",
        options: ["The personal representatives", "The trustees of any trust", "Each beneficiary separately"],
        answer: 0,
        why: "The personal representatives pay the tax on the death estate out of the estate's assets."
      }
    }
  },
  questions: [
    {
      id: "d4a-01", o: "d4a", type: "mc", marks: 2, diff: 1,
      stem: "On 15 June 2025 Quintus made a chargeable lifetime transfer on which lifetime tax is payable. By what date must the tax be paid?",
      options: ["31 December 2025", "15 December 2025", "30 April 2026", "31 January 2027"],
      answer: 2,
      wrong: { 0: "Six months after the end of the month applies to gifts from 1 October to 5 April.", 1: "Six months after the date of the gift is not a due date for inheritance tax.", 3: "31 January is a self-assessment date for income tax, not for inheritance tax." },
      why: "Lifetime tax on a CLT made between 6 April and 30 September is due on 30 April in the following year.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-02", o: "d4a", type: "mc", marks: 2, diff: 1,
      stem: "On 20 November 2025 Rosalind made a gift into a trust on which lifetime tax is payable. By what date must the tax be paid?",
      options: ["30 April 2026", "31 May 2026", "20 May 2026", "31 January 2027"],
      answer: 1,
      wrong: { 0: "30 April applies to gifts made from 6 April to 30 September.", 2: "The six months run from the end of the month of the gift, not the gift date.", 3: "31 January is an income tax date." },
      why: "A CLT made between 1 October and 5 April is due six months after the end of the month of the gift: 31 May 2026.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-03", o: "d4a", type: "mc", marks: 2, diff: 1,
      stem: "Sebastian gave £500,000 into a trust in 2025. Nothing was agreed about who would pay the tax. Who is liable for the lifetime inheritance tax, and how is it worked out?",
      options: ["The trustees, at 20% of the excess", "The beneficiaries of the trust, at 20%", "Sebastian, at 40% of the excess", "Sebastian, with the gift grossed up"],
      answer: 3,
      wrong: { 0: "The trustees pay only if they agree to; then there is no grossing up.", 1: "The beneficiaries are not liable for lifetime tax.", 2: "Lifetime tax is at 20%, grossed up when the giver pays; 40% is the death rate." },
      why: "Lifetime tax on a CLT is the giver's liability; because his estate falls by the tax too, the gift is grossed up at 20/80.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-04", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Thaddeus gave £400,000 to his daughter in 2022 and died on 8 January 2026. Who must pay the inheritance tax arising on the gift, and by when?",
      options: ["His daughter, by 31 July 2026", "His personal representatives, by 31 July 2026", "His daughter, by 8 July 2026", "His personal representatives, by 31 January 2027"],
      answer: 0,
      wrong: { 1: "The personal representatives pay the estate's tax; the recipient pays the tax on a failed PET.", 2: "The six months run from the end of the month of death.", 3: "This is neither the right payer nor the right date." },
      why: "Tax on a failed PET is paid by the recipient, due six months after the end of the month of death: 31 July 2026.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-05", o: "d4a", type: "match", marks: 2, diff: 2,
      stem: "Match each inheritance tax liability to the person who must pay it.",
      rows: ["Lifetime tax on a gift into a trust, nothing agreed", "Tax on a PET that fails on death", "Tax on the death estate", "Extra tax on a CLT because of the giver's death"],
      cols: ["The giver", "The recipient or trustees", "The personal representatives"],
      answer: [0, 1, 2, 1],
      why: "The giver pays lifetime tax unless the trustees agree to; tax arising on death on lifetime gifts falls on the recipients; the personal representatives pay the estate's tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-06", o: "d4a", type: "mc", marks: 2, diff: 1,
      stem: "Ulrika died on 17 March 2026. What is the normal due date for the inheritance tax on her estate?",
      options: ["17 September 2026", "31 January 2027", "30 April 2027", "30 September 2026"],
      answer: 3,
      wrong: { 0: "The six months run from the end of the month of death.", 1: "31 January is an income tax date.", 2: "30 April is the date for lifetime tax on CLTs made in the first half of a tax year." },
      why: "Tax on the death estate is due six months after the end of the month of death: 30 September 2026.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-07", o: "d4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about paying inheritance tax true or false?",
      rows: [
        "Tax arising on death on a lifetime gift is paid by the personal representatives out of the estate.",
        "Lifetime tax on a gift into a trust made on 20 December 2025 is due on 30 June 2026.",
        "When the trustees pay the lifetime tax, the gift is not grossed up.",
        "Lifetime tax on a gift into a trust made on 5 August 2025 is due on 28 February 2026."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Recipients pay the tax arising on death on lifetime gifts. December gifts are due six months after the end of the month; August gifts are due the following 30 April. Only a giver's payment is grossed up.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-08", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "On 1 March 2026 Valeria gave £360,000 into a trust and paid the lifetime tax herself. By what date must she pay it?",
      options: ["30 April 2027", "30 September 2026", "1 September 2026", "31 January 2027"],
      answer: 1,
      wrong: { 0: "30 April of the next year applies to gifts made from 6 April to 30 September.", 2: "The six months run from the end of the month of the gift.", 3: "31 January is an income tax date." },
      why: "A CLT made between 1 October and 5 April is due six months after the end of the month of the gift: 30 September 2026.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-09", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Extra tax on a CLT because of the giver's death is due six months after the end of the month of death.\n2. Lifetime tax paid on a CLT is repaid if the giver dies within three years.\nWhich of the statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: lifetime tax is never repaid; statement 1 is right.", 2: "Statement 2 is wrong: lifetime tax is deducted from the death tax but never repaid.", 3: "Statement 1 is right: all tax arising on death shares that due date." },
      why: "All tax arising because of a death is due six months after the end of the month of death; lifetime tax already paid is only deducted.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-10", o: "d4a", type: "mr", marks: 2, diff: 3,
      stem: "Wystan died on 22 November 2025. Which TWO of the following amounts are due on 31 May 2026?",
      options: [
        "The inheritance tax on his death estate",
        "The lifetime tax on a gift he made into a trust on 5 September 2025",
        "The tax arising on his death on a gift he made to his son in 2021",
        "The lifetime tax on a gift he made into a trust on 10 October 2025"
      ],
      answer: [0, 2],
      wrong: { 1: "Lifetime tax on a gift made from 6 April to 30 September is due on 30 April 2026.", 3: "Lifetime tax on an October gift is due six months after the end of October: 30 April 2026." },
      why: "Tax arising on death, on the estate and on failed PETs, is due six months after the end of November 2025: 31 May 2026.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-11", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "On 30 September 2025 Xerxes made a gift into a trust on which lifetime tax is payable. By what date must the tax be paid?",
      options: ["31 March 2026", "30 April 2026", "30 September 2026", "31 January 2027"],
      answer: 1,
      wrong: { 0: "Six months after the end of the month applies only to gifts from 1 October to 5 April.", 2: "Twelve months after the gift is not a due date.", 3: "31 January is an income tax date." },
      why: "30 September is the last day of the 6 April to 30 September period, so the tax is due on 30 April 2026.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-12", o: "d4a", type: "mc", marks: 2, diff: 1,
      stem: "Yolanda died in October 2025. Her will names her brother and her solicitor as executors and leaves her estate to her children. Who must pay the inheritance tax on her estate?",
      options: ["Her children, in proportion to what each inherits", "Her brother and her solicitor, as personal representatives", "Her brother alone, as the family executor", "Her children, but only once the estate is shared out"],
      answer: 1,
      wrong: { 0: "Beneficiaries do not pay the estate's tax themselves.", 2: "Both executors act together as personal representatives; neither is liable alone because of family ties.", 3: "The tax is paid by the personal representatives before the estate is shared out." },
      why: "The executors, as personal representatives, pay the tax on the death estate out of the estate's assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-13", o: "d4a", type: "mc", marks: 2, diff: 3,
      stem: "Saul died on 9 January 2026. Which of the following is NOT due on 31 July 2026?",
      options: ["The inheritance tax on his death estate", "The tax on a gift he made to his niece in 2020", "Extra tax on a gift into a trust he made in 2021", "The lifetime tax on a gift into a trust he made on 2 December 2025"],
      answer: 3,
      wrong: { 0: "Tax on the estate is due six months after the end of the month of death: 31 July 2026.", 1: "Tax on a failed PET is due six months after the end of the month of death.", 2: "Extra tax on a CLT because of death is due six months after the end of the month of death." },
      why: "The lifetime tax on the December 2025 gift keeps its own due date, six months after the end of December: 30 June 2026.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-14", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "On 1 August 2025 Zephyrine gave £375,000 (after exemptions) into a trust. She had made no earlier gifts. The trustees agreed to pay the lifetime tax. How much lifetime tax will they pay?",
      options: ["£12,500", "£20,000", "£0", "£10,000"],
      answer: 3,
      wrong: { 0: "This grosses up the gift, which applies only when the giver pays.", 1: "This uses the death rate of 40%.", 2: "The gift exceeds the £325,000 nil rate band, so tax is due." },
      why: "When the trustees pay, tax is 20% of the excess over the band: (£375,000 - £325,000) x 20% = £10,000.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d4-01", area: "d", o: ["d4a", "d2a"],
      scenario: "Talitha, who was divorced, died on 14 December 2025. On 3 August 2021 she gave cash into a trust and paid the lifetime tax herself; the gross chargeable transfer was £365,000, including tax of £8,000. On 1 February 2023 she gave £90,000 (after exemptions) to her son. On 12 October 2025 she made a second gift into a trust, of £260,000 after exemptions, and the trustees agreed to pay any lifetime tax. Her personal representatives are her two daughters.",
      items: [
        {
          id: "mtq-d4-01-1", type: "mc", marks: 2, diff: 2,
          stem: "By what date was the lifetime tax on the gift of 3 August 2021 due?",
          options: ["28 February 2022", "31 January 2023", "3 February 2022", "30 April 2022"],
          answer: 3,
          wrong: { 0: "Six months after the end of the month applies to gifts from 1 October to 5 April.", 1: "31 January is an income tax date.", 2: "Six months after the gift date is not a due date." },
          why: "A CLT made between 6 April and 30 September is due on 30 April in the following year: 30 April 2022.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-01-2", type: "num", marks: 2, diff: 2,
          stem: "What lifetime tax is payable by the trustees on the gift of 12 October 2025? Give your answer to the nearest £.",
          answer: { value: 52000, dp: 0, unit: "£" },
          steps: [
            "The 3 August 2021 CLT of £365,000 is within seven years before 12 October 2025; the PET is ignored for lifetime tax.",
            "Band available = £325,000 - £365,000, which is below nil: £0.",
            "Trustees pay: tax = £260,000 x 20% = £52,000."
          ],
          why: "The earlier CLT used the whole band, so the whole gift is taxed at 20%, with no grossing up as the trustees pay.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-01-3", type: "mc", marks: 2, diff: 2,
          stem: "By what date is the lifetime tax on the gift of 12 October 2025 due?",
          options: ["30 April 2026", "30 June 2026", "12 April 2026", "31 January 2027"],
          answer: 0,
          wrong: { 1: "This lifetime tax keeps its own date, based on the month of the gift, October, not the month of her death.", 2: "Six months after the gift date is not a due date.", 3: "31 January is an income tax date." },
          why: "An October gift is due six months after the end of October: 30 April 2026. Talitha's later death does not change this date.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-01-4", type: "match", marks: 2, diff: 2,
          stem: "Who must pay each amount of inheritance tax arising because of Talitha's death?",
          rows: ["Tax on the gift to her son", "Extra tax on the gift of 3 August 2021", "Tax on her death estate"],
          cols: ["Her son", "The trustees", "Her daughters as personal representatives"],
          answer: [0, 1, 2],
          why: "Recipients pay the tax arising on death on lifetime gifts, the trustees for a CLT; the personal representatives pay the estate's tax.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-01-5", type: "mc", marks: 2, diff: 1,
          stem: "By what date is the inheritance tax arising because of Talitha's death due?",
          options: ["14 June 2026", "30 June 2026", "31 December 2026", "31 January 2027"],
          answer: 1,
          wrong: { 0: "The six months run from the end of the month of death.", 2: "This is twelve months after the month of death.", 3: "31 January is an income tax date." },
          why: "Tax arising on death is due six months after the end of the month of death: 30 June 2026.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
