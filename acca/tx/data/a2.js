// ACCA TX-UK part A2: Tax law, HMRC and ethics. Original content (see acca/tools/FORMAT.md). Finance Act 2025, tax year 2025/26.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).a2 = {
  lessons: {
    a2a: {
      cap: "Sources of tax law",
      tldr: "Parliament makes tax law in Acts, ministers in statutory instruments; courts interpret it; HMRC guidance is not law.",
      icon: "law",
      points: [
        {
          h: "Budget then Finance Act",
          t: "Each year the Chancellor announces tax changes in the **Budget**; Parliament then passes a **Finance Act** that puts them into law. TX uses the **Finance Act 2025**."
        },
        {
          h: "Primary legislation",
          t: "**Acts of Parliament** are the main source: the annual Finance Acts and consolidating Acts such as the Income Tax Act 2007, the Corporation Tax Act 2010 and the Taxation of Chargeable Gains Act 1992."
        },
        {
          h: "Statutory instruments",
          t: "**Statutory instruments** are secondary legislation: detailed rules made by a minister under powers an Act gives, such as the PAYE regulations. They are law."
        },
        {
          h: "Case law",
          t: "Courts decide what the words of a tax Act mean when taxpayer and HMRC disagree. Decisions of the higher courts bind later cases as **precedent**."
        },
        {
          h: "HMRC guidance",
          t: "**Statements of practice** give HMRC's view of the law; **extra-statutory concessions** relax the strict law in set cases; manuals and guidance explain it. None of these is law, and none binds the courts."
        },
        {
          h: "Tax year and financial year",
          t: "Income tax and CGT run by the **tax year**, 6 April to 5 April (2025/26 ends on 5 April 2026). Corporation tax rates run by the **financial year**, 1 April to 31 March (FY2025 ends on 31 March 2026)."
        }
      ],
      visual: {
        kind: "compare",
        title: "Sources of UK tax rules",
        cols: ["Made by", "Is it law?"],
        rows: [
          { h: "Finance Acts and other Acts", cells: ["Parliament", "Yes: primary legislation"] },
          { h: "Statutory instruments", cells: ["A minister, under an Act", "Yes: secondary legislation"] },
          { h: "Case law", cells: ["The courts and tribunals", "Yes: interprets the Acts"] },
          { h: "Statements of practice, concessions", cells: ["HMRC", "No: guidance only"] }
        ]
      },
      terms: [
        { t: "Finance Act", d: "The Act of Parliament passed each year to make the Budget's tax changes law." },
        {
          t: "Statutory instrument",
          d: "Detailed law made by a minister under powers given by an Act of Parliament."
        },
        { t: "Case law", d: "Decisions of courts on what tax law means, which later cases follow." },
        { t: "Statement of practice", d: "HMRC's published view of how it interprets part of the tax law." },
        {
          t: "Extra-statutory concession",
          d: "A relaxation of the strict law that HMRC allows in set circumstances."
        },
        { t: "Tax year", d: "The year for income tax and CGT, from 6 April to the following 5 April." },
        {
          t: "Financial year",
          d: "The year for corporation tax rates, from 1 April to the following 31 March, named by the year it starts."
        }
      ],
      example: {
        scenario: "Halvard Co prepares accounts for the year ended 31 December 2025. Its finance director wants to know which financial years the period falls in, and where the rates for those years come from.",
        steps: [
          "FY2024 runs from 1 April 2024 to 31 March 2025, so it covers 1 January to 31 March 2025: 3 months.",
          "FY2025 runs from 1 April 2025 to 31 March 2026, so it covers 1 April to 31 December 2025: 9 months.",
          "The rates for each financial year are set by Parliament in a Finance Act; HMRC's guidance only explains them."
        ],
        answer: "The period falls 3 months in FY2024 and 9 months in FY2025; the rates for both come from statute (in TX they are the same, 19% and 25%)."
      },
      traps: [
        {
          wrong: "HMRC guidance is part of the law.",
          right: "It is HMRC's view; only Acts, statutory instruments and case law are law."
        },
        {
          wrong: "The tax year runs from 1 April.",
          right: "The tax year runs from 6 April; the financial year for companies runs from 1 April."
        },
        {
          wrong: "The Budget itself changes the law.",
          right: "The Budget announces changes; the Finance Act enacts them."
        },
        {
          wrong: "Financial year 2025 ends on 31 March 2025.",
          right: "A financial year is named by the year it starts: FY2025 ends on 31 March 2026."
        }
      ],
      check: {
        q: "Which of these is primary tax legislation?",
        options: ["A statement of practice", "The Finance Act 2025", "An HMRC manual"],
        answer: 1,
        why: "Acts of Parliament, such as the annual Finance Act, are primary legislation; HMRC's publications are guidance."
      }
    },
    a2b: {
      cap: "HM Revenue & Customs",
      tldr: "HMRC is the government department that runs and collects the UK's taxes; the Treasury sets policy and Parliament makes the law.",
      icon: "building",
      points: [
        {
          h: "What HMRC is",
          t: "**HM Revenue & Customs (HMRC)** is a **non-ministerial government department**, led by a board, that administers and collects the UK's taxes."
        },
        {
          h: "Taxes it runs",
          t: "HMRC collects **income tax, corporation tax, CGT, IHT, NIC and VAT**, and customs and excise duties. It also pays **child benefit**. Council tax and business rates belong to local authorities."
        },
        {
          h: "Policy is not HMRC's",
          t: "**HM Treasury**, under the Chancellor, decides tax policy; **Parliament** makes the law. HMRC applies the law as it stands and cannot change a rate."
        },
        {
          h: "What officers do",
          t: "**HMRC officers** process returns, collect tax, correct obvious errors, open **compliance checks**, ask for information and charge interest and penalties."
        },
        {
          h: "Collection at source",
          t: "Much tax reaches HMRC through others: employers deduct income tax and NIC under **PAYE** and pay it over; VAT-registered businesses pay over VAT they charge."
        },
        {
          h: "The HMRC Charter",
          t: "The **HMRC Charter** sets the standards of behaviour taxpayers can expect from HMRC (respect, help, fairness) and what HMRC expects from them in return."
        },
        {
          h: "Disputes go elsewhere",
          t: "HMRC does not have the final word in a dispute: an appeal goes to the independent **tribunals**, and a criminal prosecution to the courts."
        }
      ],
      visual: {
        kind: "flow",
        title: "From policy to payment",
        steps: [
          { h: "HM Treasury", t: "Sets tax policy; the Chancellor presents the Budget" },
          { h: "Parliament", t: "Passes the Finance Act" },
          { h: "HMRC", t: "Administers the law, collects tax, checks returns" },
          { h: "Tribunals and courts", t: "Settle disputes independently of HMRC" }
        ]
      },
      terms: [
        {
          t: "HM Revenue & Customs",
          d: "The non-ministerial government department that administers and collects UK taxes and NIC."
        },
        {
          t: "HM Treasury",
          d: "The government department, led by the Chancellor, that sets economic and tax policy."
        },
        {
          t: "HMRC officer",
          d: "An official of HMRC who deals with returns, collection, compliance checks and penalties."
        },
        {
          t: "HMRC Charter",
          d: "HMRC's published standards for how it treats taxpayers and what it expects from them."
        }
      ],
      example: {
        scenario: "Talvenor Co pays salaries, charges VAT and makes profits. Its director, Wren Halloway, asks who she deals with for each part of the company's tax.",
        steps: [
          "Salaries: the company deducts income tax and NIC under PAYE and pays them to HMRC.",
          "VAT: the company files VAT returns with HMRC and pays over the VAT due.",
          "Profits: the company files a corporation tax return with HMRC, which may check it.",
          "Rates: none of these is set by HMRC; they come from the Finance Act, passed by Parliament on the Treasury's proposals."
        ],
        answer: "HMRC administers and collects all three taxes; if Talvenor Co disagrees with an HMRC decision it can appeal to an independent tribunal."
      },
      traps: [
        {
          wrong: "HMRC sets the rates of tax.",
          right: "Parliament sets them in a Finance Act on the Treasury's proposals; HMRC applies them."
        },
        {
          wrong: "HMRC collects council tax.",
          right: "Council tax and business rates are collected by local authorities."
        },
        {
          wrong: "An HMRC decision is final.",
          right: "A taxpayer can appeal to the independent First-tier Tribunal."
        }
      ],
      check: {
        q: "Which body collects corporation tax?",
        options: ["HM Treasury", "HMRC", "The local authority"],
        answer: 1,
        why: "HMRC administers and collects corporation tax, as it does income tax, CGT, IHT, NIC and VAT."
      }
    },
    a2c: {
      cap: "Avoidance and evasion",
      tldr: "Evasion is illegal deception of HMRC; avoidance uses the law to cut tax. The GAAR lets HMRC counteract abusive avoidance arrangements.",
      icon: "shield",
      points: [
        {
          h: "Tax evasion",
          t: "**Tax evasion** is illegal: reducing tax by deceiving HMRC, such as hiding income, inventing expenses or not registering. It is a **criminal offence**, with penalties, interest and possible prosecution."
        },
        {
          h: "Tax avoidance",
          t: "**Tax avoidance** is reducing tax within the law. It is legal, but some schemes use artificial steps to get a result Parliament never intended, and HMRC challenges them."
        },
        {
          h: "Tax planning",
          t: "Using reliefs as Parliament intended (saving in an **ISA**, paying into a **pension**, using a spouse's lower band, timing a disposal) is acceptable tax planning, sometimes called **mitigation**."
        },
        {
          h: "The GAAR",
          t: "The **General Anti-Abuse Rule** counteracts **tax advantages** from **abusive** arrangements, where obtaining a tax advantage is the main purpose or one of the main purposes."
        },
        {
          h: "Double reasonableness",
          t: "An arrangement is **abusive** if entering into it or carrying it out **cannot reasonably be regarded as a reasonable course of action**, given the law's purpose and the arrangement's steps."
        },
        {
          h: "Signs of abuse",
          t: "Contrived or abnormal steps; a tax loss or deduction far bigger than any real economic loss; income or profits taxed far below their economic value; exploiting a gap in the law."
        },
        {
          h: "What follows",
          t: "HMRC **counteracts** the advantage on a **just and reasonable** basis, for example by adjusting the tax due. It must first refer the case to the independent **GAAR Advisory Panel**."
        }
      ],
      visual: {
        kind: "scale",
        title: "From planning to evasion",
        left: { h: "Tax planning", t: "Reliefs used as Parliament intended" },
        right: { h: "Tax evasion", t: "Illegal deception of HMRC" },
        marks: [
          { at: 10, h: "ISA, pension" },
          { at: 45, h: "Aggressive avoidance" },
          { at: 65, h: "GAAR counteracts" },
          { at: 90, h: "Hidden income" }
        ]
      },
      terms: [
        {
          t: "Tax evasion",
          d: "Illegally reducing tax by deceiving HMRC, for example by hiding income; a criminal offence."
        },
        { t: "Tax avoidance", d: "Reducing tax by legal means, sometimes through artificial arrangements." },
        { t: "Tax planning", d: "Arranging affairs to use reliefs and exemptions in the way the law intends." },
        {
          t: "General Anti-Abuse Rule",
          d: "The rule that lets HMRC counteract tax advantages from abusive tax arrangements."
        },
        {
          t: "Double reasonableness test",
          d: "The GAAR test: an arrangement is abusive if it cannot reasonably be regarded as a reasonable course of action."
        },
        {
          t: "GAAR Advisory Panel",
          d: "An independent panel whose opinion HMRC must obtain before counteracting under the GAAR."
        }
      ],
      example: {
        scenario: "Three clients of a tax firm cut their tax in 2025/26. Juno Park puts £20,000 into a cash ISA. Garnet Co enters a circular series of loans that creates a £400,000 deductible loss with no real loss of money. Tobias Nwachukwu leaves £9,000 of cash sales out of his accounts.",
        steps: [
          "Juno uses the ISA as Parliament intended: legal tax planning.",
          "Garnet Co's steps are contrived and the loss has no economic substance: legal in form, but abusive avoidance that HMRC can counteract under the GAAR.",
          "Tobias deceives HMRC about his income: tax evasion, a crime."
        ],
        answer: "Planning, abusive avoidance (GAAR) and evasion: only Tobias commits an offence, and only Garnet Co's advantage is counteracted under the GAAR."
      },
      traps: [
        {
          wrong: "Avoidance is illegal.",
          right: "Avoidance is legal; evasion is illegal. The GAAR counteracts abusive avoidance, it does not make it a crime."
        },
        {
          wrong: "The GAAR strikes down any plan that saves tax.",
          right: "It targets abusive arrangements; normal use of reliefs is a reasonable course of action."
        },
        {
          wrong: "HMRC can apply the GAAR on its own say.",
          right: "It must first refer the case to the GAAR Advisory Panel for an opinion."
        }
      ],
      check: {
        q: "Hiding cash takings from HMRC is an example of:",
        options: ["tax planning", "tax avoidance", "tax evasion"],
        answer: 2,
        why: "Deceiving HMRC about income is evasion, which is illegal."
      }
    },
    a2d: {
      cap: "Tax across borders",
      tldr: "Countries tax by residence and by source, so income can be taxed twice; double taxation agreements share taxing rights and give relief.",
      icon: "globe",
      points: [
        {
          h: "Residence and source",
          t: "A **UK resident** is generally taxed on worldwide income and gains; a **non-resident** is taxed only on UK income, such as rent from UK property. Other countries tax in similar ways."
        },
        {
          h: "Why double tax arises",
          t: "If the country where income arises (the **source** country) taxes it and the UK taxes its resident on it too, the same income bears **two taxes**."
        },
        {
          h: "Double taxation agreements",
          t: "A **double taxation agreement (DTA)** is a treaty between two countries, usually based on the **OECD model**, that decides which country may tax each kind of income and how relief is given."
        },
        {
          h: "Exemption or credit",
          t: "A DTA either **exempts** the income in one country or lets the residence country give **credit** for the source country's tax, up to its own tax on that income."
        },
        {
          h: "Dual residence",
          t: "If both countries treat a person as resident, the DTA's **tie-breaker** tests (permanent home, centre of vital interests, and so on) decide where the person is resident for the treaty."
        },
        {
          h: "More than relief",
          t: "DTAs often cut the tax **withheld** on interest and dividends paid across the border, and provide for **exchange of information** between tax authorities, which helps fight evasion."
        },
        {
          h: "No treaty",
          t: "Where no DTA applies, the UK can still give **unilateral relief**: credit for the overseas tax, limited to the UK tax on the same income."
        }
      ],
      visual: {
        kind: "flow",
        title: "How double taxation is relieved",
        steps: [
          { h: "Income arises abroad", t: "The source country taxes it" },
          { h: "UK resident", t: "The UK taxes worldwide income too" },
          { h: "Double charge", t: "Same income, two taxes" },
          { h: "DTA or unilateral relief", t: "Exemption, or credit up to the UK tax" }
        ]
      },
      terms: [
        { t: "Double taxation", d: "The same income or gain being taxed by two countries." },
        {
          t: "Double taxation agreement",
          d: "A treaty between two countries deciding which may tax each kind of income and how relief is given."
        },
        {
          t: "Credit relief",
          d: "Relief that deducts overseas tax from the UK tax on the same income, up to that UK tax."
        },
        {
          t: "Unilateral relief",
          d: "Credit for overseas tax given by the UK under its own law when no treaty applies."
        },
        {
          t: "Tie-breaker rules",
          d: "Tests in a treaty that decide a single country of residence for a person resident in both."
        }
      ],
      example: {
        scenario: "Ottilie Brand, a UK resident higher rate taxpayer, has rental income from a flat overseas. The country where the flat is taxes the rent at 15%; the UK taxes it at her rate of 40%. A DTA gives credit relief. (This shows the principle; TX does not ask for the computation.)",
        steps: [
          "Rent of £8,000: overseas tax £8,000 x 15% = £1,200.",
          "UK tax on the rent before relief: £8,000 x 40% = £3,200.",
          "Credit relief is the lower of the overseas tax (£1,200) and the UK tax on the income (£3,200): £1,200.",
          "UK tax payable on the rent = £3,200 - £1,200 = £2,000."
        ],
        answer: "Ottilie pays £1,200 overseas and £2,000 in the UK: £3,200 in all, the same as UK tax alone, so the double charge is removed."
      },
      traps: [
        {
          wrong: "With a DTA, income is taxed in one country only.",
          right: "Under the credit method both countries tax it, and the residence country gives credit."
        },
        {
          wrong: "Credit relief refunds all overseas tax.",
          right: "Credit is capped at the UK tax on the same income."
        },
        {
          wrong: "A non-resident pays no UK tax at all.",
          right: "A non-resident is taxed on UK income, such as rent from UK property."
        }
      ],
      check: {
        q: "Why do countries sign double taxation agreements?",
        options: [
          "To set each other's tax rates",
          "To stop the same income being taxed twice",
          "To abolish taxes on foreign income"
        ],
        answer: 1,
        why: "A DTA allocates taxing rights and gives relief, so the same income is not fully taxed twice."
      }
    },
    a2e: {
      cap: "Acting ethically",
      tldr: "An adviser serves the client but never misleads HMRC: undisclosed income is disclosed, or the adviser stops acting and considers a report.",
      icon: "handshake",
      points: [
        {
          h: "Five principles",
          t: "ACCA's Code: **integrity**, **objectivity**, **professional competence and due care**, **confidentiality** and **professional behaviour**. They apply to every tax engagement."
        },
        {
          h: "Duty to client, not deceit",
          t: "An adviser acts in the **client's** interests and may help reduce tax legally, but must never knowingly mislead HMRC or help a client evade tax."
        },
        {
          h: "Confidentiality",
          t: "Client information is not given to anyone, HMRC included, without the client's **permission**, unless the law requires it, as with a money laundering report."
        },
        {
          h: "Undisclosed income",
          t: "If a client has not disclosed income or an error, the adviser explains the **interest and penalties** and advises the client to **disclose** to HMRC, preferably in writing."
        },
        {
          h: "If the client refuses",
          t: "The adviser **ceases to act**, tells HMRC only that the firm **no longer acts** (giving no reasons), and considers a report to the firm's **money laundering reporting officer** (MLRO)."
        },
        {
          h: "Money laundering",
          t: "Keeping the proceeds of tax evasion is money laundering, whatever the amount. A suspicion is reported to the MLRO, who decides whether to report to the **National Crime Agency**."
        },
        {
          h: "No tipping off",
          t: "Telling the client that a report has been made, or is being considered, is the offence of **tipping off**."
        },
        {
          h: "Other duties",
          t: "Check a new client's identity and agree terms in an **engagement letter**; take on only work within your **competence**; manage **conflicts of interest**, such as acting for both sides of a divorce."
        }
      ],
      visual: {
        kind: "flow",
        title: "When a client has not disclosed income",
        steps: [
          { h: "Explain", t: "The interest and penalties that follow" },
          { h: "Advise disclosure", t: "Ask the client to tell HMRC, in writing" },
          { h: "Client refuses", t: "Cease to act for the client" },
          { h: "Tell HMRC", t: "Only that the firm no longer acts, no reasons" },
          { h: "Consider a report", t: "To the MLRO; never tip off the client" }
        ]
      },
      terms: [
        {
          t: "Fundamental principles",
          d: "Integrity, objectivity, professional competence and due care, confidentiality and professional behaviour."
        },
        {
          t: "Confidentiality",
          d: "Not disclosing client information without permission unless there is a legal duty to do so."
        },
        {
          t: "Money laundering",
          d: "Dealing with the proceeds of crime, including tax saved by evasion, of any amount."
        },
        {
          t: "Money laundering reporting officer",
          d: "The person in a firm to whom staff report suspicions of money laundering."
        },
        {
          t: "Tipping off",
          d: "The offence of telling someone that a money laundering report has been or may be made."
        },
        {
          t: "Engagement letter",
          d: "A letter that sets out the work an adviser will do for a client and the terms."
        }
      ],
      example: {
        scenario: "Ingrid Haugeland's adviser finds that £6,000 of rent was left out of Ingrid's 2024/25 return, already filed. Ingrid tells the adviser not to say anything.",
        steps: [
          "Explain to Ingrid that the error leads to underpaid tax, interest and a penalty, which is smaller if she discloses before HMRC finds out.",
          "Advise her, in writing, to disclose the rent to HMRC.",
          "If she still refuses: cease to act and write to HMRC saying only that the firm no longer acts for her.",
          "Report the suspicion to the firm's MLRO, and say nothing to Ingrid about the report."
        ],
        answer: "The adviser keeps confidentiality (does not tell HMRC the details) but cannot carry on acting; the legal duty to report money laundering overrides confidentiality."
      },
      traps: [
        {
          wrong: "The adviser should tell HMRC the details at once.",
          right: "Confidentiality stops that without the client's permission; the adviser ceases to act and considers a money laundering report."
        },
        {
          wrong: "Small amounts of evasion need not be reported.",
          right: "There is no lower limit for money laundering."
        },
        {
          wrong: "It is courteous to warn the client of a report.",
          right: "That is tipping off, a criminal offence."
        },
        {
          wrong: "Ceasing to act means saying nothing to HMRC.",
          right: "HMRC is told that the firm no longer acts, without reasons."
        }
      ],
      check: {
        q: "A client refuses to disclose income to HMRC. What should the adviser do?",
        options: ["Carry on acting", "Cease to act for the client", "Tell HMRC the details"],
        answer: 1,
        why: "The adviser cannot keep acting on a return known to be wrong; they cease to act, tell HMRC only that they no longer act, and consider a report."
      }
    }
  },
  questions: [
    {
      id: "a2a-01", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "The Chancellor announces in the Budget that a tax relief will be widened. Which body makes the change part of UK law?",
      options: ["HM Revenue & Customs", "HM Treasury", "Parliament", "The First-tier Tribunal"],
      answer: 2,
      wrong: {
        0: "HMRC applies the law; it cannot make it.",
        1: "The Treasury proposes the change but cannot enact it.",
        3: "A tribunal decides disputes about the law as it stands."
      },
      why: "Budget proposals become law when Parliament passes the Finance Act.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-02", o: "a2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are HMRC guidance rather than law?",
      options: [
        "A statement of practice",
        "An extra-statutory concession",
        "The Finance Act 2025",
        "A statutory instrument",
        "A Supreme Court decision on a tax case"
      ],
      answer: [0, 1],
      wrong: {
        2: "An Act of Parliament is primary legislation.",
        3: "A statutory instrument is secondary legislation, made under an Act.",
        4: "Decisions of the courts are case law, which binds later cases."
      },
      why: "Statements of practice and extra-statutory concessions are published by HMRC to explain or relax the law; they are not law themselves.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-03", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "Detailed tax rules made by a minister under powers given by an Act of Parliament are ________. Which words correctly complete this sentence?",
      options: ["statutory instruments", "statements of practice", "extra-statutory concessions", "case law"],
      answer: 0,
      wrong: {
        1: "A statement of practice is HMRC's view of the law, not law made under an Act.",
        2: "A concession relaxes the law; it is not made under powers in an Act.",
        3: "Case law is made by the courts, not by ministers."
      },
      why: "Statutory instruments are secondary legislation: law made by a minister using powers an Act delegates, such as the PAYE regulations.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-04", o: "a2a", type: "match", marks: 2, diff: 2,
      stem: "For each source of tax rules, choose what kind of source it is.",
      rows: [
        "A Court of Appeal ruling on the meaning of a section",
        "The Finance Act 2025",
        "The PAYE regulations",
        "An extra-statutory concession"
      ],
      cols: ["Primary legislation", "Secondary legislation", "Case law", "HMRC guidance, not law"],
      answer: [2, 0, 1, 3],
      why: "A court's ruling is case law; an Act is primary legislation; regulations made under an Act are secondary legislation; a concession is HMRC guidance.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-05", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Ansel Morrow reads in an HMRC manual that a type of expense is not deductible. A later decision of the Court of Appeal holds that, under the statute, the expense is deductible. Which applies to Ansel's own claim?",
      options: [
        "The manual, because HMRC administers the tax",
        "Neither, until Parliament passes a new Act",
        "The manual, because it was published first",
        "The court's ruling, as it interprets the Act"
      ],
      answer: 3,
      wrong: {
        0: "HMRC's manuals are guidance; they do not override the law as the courts interpret it.",
        1: "No new Act is needed: the statute already says what the court found.",
        2: "Guidance gives way to case law whatever the dates."
      },
      why: "Case law interprets statute and binds; HMRC manuals only set out HMRC's view and do not bind the courts.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-06", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A statement of practice sets out how HMRC interprets a part of the tax law. (2) An extra-statutory concession changes the law passed by Parliament. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: a concession relaxes how HMRC applies the law; it does not change the law.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is correct: that is what a statement of practice is."
      },
      why: "Both are HMRC publications. Only Parliament (or a minister under an Act) can change the law.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-07", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "Lysander Oakes is completing his self-assessment tax return for 2025/26. Which period must it cover?",
      options: [
        "6 April 2025 to 5 April 2026",
        "1 January 2025 to 31 December 2025",
        "1 April 2025 to 31 March 2026",
        "6 April 2026 to 5 April 2027"
      ],
      answer: 0,
      wrong: {
        1: "The tax year is not the calendar year.",
        2: "1 April to 31 March is the financial year used for corporation tax.",
        3: "This is the tax year 2026/27."
      },
      why: "The tax year 2025/26 runs from 6 April 2025 to 5 April 2026.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-08", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Halvard Co prepares accounts for the year ended 31 December 2025. How many months of the period fall in the financial year 2025?",
      options: ["12 months", "3 months", "9 months", "None"],
      answer: 2,
      wrong: {
        0: "The period starts before FY2025, which begins on 1 April 2025.",
        1: "3 months (January to March 2025) fall in FY2024.",
        3: "FY2025 runs from 1 April 2025 to 31 March 2026, so it covers the last 9 months."
      },
      why: "FY2025 is 1 April 2025 to 31 March 2026, so April to December 2025, 9 months, fall in it; the first 3 months fall in FY2024.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-09", o: "a2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about UK tax law true or false?",
      rows: [
        "A statutory instrument can be made only under powers given by an Act.",
        "HMRC's published guidance binds the courts.",
        "The Finance Act is passed each year to put the Budget into law.",
        "The courts may decide the meaning of words in a tax Act."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Secondary legislation needs a parent Act; the annual Finance Act enacts the Budget; the courts interpret statute. HMRC guidance does not bind the courts.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-10", o: "a2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are primary legislation?",
      options: [
        "The Income Tax Act 2007",
        "The PAYE regulations",
        "The Taxation of Chargeable Gains Act 1992",
        "An HMRC statement of practice",
        "An HMRC manual"
      ],
      answer: [0, 2],
      wrong: {
        1: "Regulations are made by a minister under an Act: secondary legislation.",
        3: "A statement of practice is HMRC guidance.",
        4: "A manual is HMRC guidance."
      },
      why: "Acts of Parliament, such as the Income Tax Act 2007 and the Taxation of Chargeable Gains Act 1992, are primary legislation.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-11", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a source of UK tax law?",
      options: [
        "The Finance Act 2025",
        "The PAYE regulations",
        "A Supreme Court decision on a tax case",
        "An HMRC internal manual"
      ],
      answer: 3,
      wrong: {
        0: "An Act of Parliament is primary legislation.",
        1: "Regulations made under an Act are secondary legislation.",
        2: "A Supreme Court decision is case law and binds lower courts."
      },
      why: "HMRC's manuals explain how HMRC applies the law; they are guidance, not law.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-12", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Bettany Crisp asks where the corporation tax rates that apply to her company for the financial year 2025 are set. Which answer is correct?",
      options: [
        "In a statement of practice issued by HMRC",
        "In the HMRC Charter",
        "In a Finance Act passed by Parliament",
        "In the Chancellor's Budget speech alone"
      ],
      answer: 2,
      wrong: {
        0: "A statement of practice gives HMRC's interpretation; it does not set rates.",
        1: "The Charter sets standards of behaviour, not rates.",
        3: "The Budget announces proposals; they need a Finance Act to become law."
      },
      why: "Rates of tax are set by statute: Parliament enacts them in a Finance Act.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-13", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "HMRC's published view of how it interprets a part of the tax law is a ________. Which words correctly complete this sentence?",
      options: ["statutory instrument", "statement of practice", "Finance Act", "binding court precedent"],
      answer: 1,
      wrong: {
        0: "A statutory instrument is law made by a minister, not HMRC's view.",
        2: "A Finance Act is law made by Parliament.",
        3: "A binding precedent comes from a court decision."
      },
      why: "Statements of practice set out HMRC's interpretation; they help taxpayers but are not law.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-14", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Which describes the financial year 2025 used for corporation tax?",
      options: [
        "6 April 2025 to 5 April 2026",
        "1 January 2025 to 31 December 2025",
        "1 April 2024 to 31 March 2025",
        "1 April 2025 to 31 March 2026"
      ],
      answer: 3,
      wrong: {
        0: "6 April to 5 April is the tax year for income tax and CGT.",
        1: "The financial year is not the calendar year.",
        2: "This is FY2024: a financial year is named by the year in which it starts."
      },
      why: "A financial year runs from 1 April to 31 March and takes the name of the year it starts in, so FY2025 ends on 31 March 2026.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2a-15", o: "a2a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements. (1) Decisions of the higher courts on tax cases are binding precedents for later cases. (2) Case law can be overridden by a later Act of Parliament. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also correct: Parliament can change the law a court has applied.",
        1: "Statement 1 is also correct: higher courts' decisions bind later cases.",
        3: "Both statements are correct."
      },
      why: "Higher courts' decisions bind as precedent, but Parliament is sovereign and can pass an Act that changes the law a case decided.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-01", o: "a2b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are responsibilities of HM Revenue & Customs?",
      options: [
        "Collecting VAT",
        "Administering national insurance contributions",
        "Deciding the rates of income tax",
        "Passing the Finance Act",
        "Hearing appeals against its own decisions as the final judge"
      ],
      answer: [0, 1],
      wrong: {
        2: "Rates are decided by Parliament on the Treasury's proposals.",
        3: "Parliament passes the Finance Act.",
        4: "Appeals are heard by the independent tribunals."
      },
      why: "HMRC administers and collects taxes, including VAT, and national insurance contributions.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-02", o: "a2b", type: "match", marks: 2, diff: 2,
      stem: "For each task, choose which body carries it out.",
      rows: [
        "Opening a compliance check into a tax return",
        "Presenting the Budget",
        "Deciding an appeal the taxpayer and HMRC cannot settle",
        "Passing the Finance Act"
      ],
      cols: ["HM Treasury (the Chancellor)", "Parliament", "HMRC", "The tribunals"],
      answer: [2, 0, 3, 1],
      why: "HMRC checks returns; the Chancellor, head of the Treasury, presents the Budget; Parliament enacts it; the independent tribunals decide unresolved appeals.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-03", o: "a2b", type: "mc", marks: 2, diff: 1,
      stem: "HM Revenue & Customs is a ________ government department. Which word correctly completes this sentence?",
      options: ["locally elected", "non-ministerial", "devolved", "judicial"],
      answer: 1,
      wrong: {
        0: "HMRC is a national department; locally elected councils collect council tax.",
        2: "HMRC is a UK-wide department, not a devolved body.",
        3: "HMRC is not a court; disputes go to the independent tribunals."
      },
      why: "HMRC is a non-ministerial department: it is run by its board and officials, while ministers at the Treasury set policy.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-04", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) HMRC can raise the rate of income tax by issuing new guidance. (2) HMRC is responsible for collecting national insurance contributions. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: {
        0: "Statement 1 is wrong: rates are set by Parliament in a Finance Act.",
        2: "Statement 1 is wrong, so both cannot be correct.",
        3: "Statement 2 is correct: HMRC collects NIC."
      },
      why: "HMRC applies the law and collects tax and NIC; only Parliament can change a rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-05", o: "a2b", type: "mc", marks: 2, diff: 1,
      stem: "What does the HMRC Charter set out?",
      options: [
        "The rates of tax for the year",
        "The standards of behaviour taxpayers can expect from HMRC",
        "The penalties for filing returns late and paying tax late",
        "The rules for appealing to the tribunals"
      ],
      answer: 1,
      wrong: {
        0: "Rates are in the Finance Act.",
        2: "Penalties are set by statute.",
        3: "Appeal rules are set by statute and the tribunals' procedure rules."
      },
      why: "The Charter states the standards of behaviour and values HMRC aims to meet, and what it expects from taxpayers in return.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-06", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a role of HMRC?",
      options: [
        "Collecting income tax deducted by employers under PAYE",
        "Paying child benefit",
        "Charging penalties for late returns",
        "Collecting council tax"
      ],
      answer: 3,
      wrong: {
        0: "Employers pay PAYE deductions over to HMRC.",
        1: "HMRC administers child benefit.",
        2: "HMRC officers charge penalties for late filing."
      },
      why: "Council tax is collected by local authorities, not by HMRC.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-07", o: "a2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about HMRC true or false?",
      rows: [
        "HMRC sets the rates of corporation tax.",
        "HMRC collects inheritance tax.",
        "HMRC officers can open compliance checks into returns.",
        "HMRC collects business rates."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "HMRC collects IHT and checks returns. Rates of tax are set by Parliament, and business rates are collected by local authorities.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-08", o: "a2b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following taxes are administered by HMRC?",
      options: ["Capital gains tax", "Council tax", "Corporation tax", "Business rates"],
      answer: [0, 2],
      wrong: {
        1: "Council tax is a local tax collected by local authorities.",
        3: "Business rates are collected by local authorities."
      },
      why: "HMRC administers the UK's national taxes, including CGT and corporation tax.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-09", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Rosalind Achterberg is employed by Brivault Co and has no other income. How does the income tax on her salary reach HMRC?",
      options: [
        "She pays it herself each 31 January",
        "Brivault Co deducts it under PAYE and pays it to HMRC",
        "HM Treasury collects it from her bank",
        "Her local authority collects it along with her council tax"
      ],
      answer: 1,
      wrong: {
        0: "Self-assessment payments are for tax not collected at source; PAYE collects tax on salaries.",
        2: "The Treasury sets policy; it does not collect tax.",
        3: "Local authorities collect council tax, not income tax."
      },
      why: "Under PAYE the employer deducts income tax and NIC from pay and pays them over to HMRC.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-10", o: "a2b", type: "mc", marks: 2, diff: 1,
      stem: "What is HM Treasury's main role in the UK tax system?",
      options: ["Collecting VAT from businesses", "Processing tax returns", "Hearing tax appeals", "Setting tax policy"],
      answer: 3,
      wrong: { 0: "HMRC collects VAT.", 1: "HMRC processes tax returns.", 2: "The tribunals hear tax appeals." },
      why: "The Treasury, under the Chancellor, decides tax policy and presents the Budget; HMRC carries the law into effect.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-11", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following can an HMRC officer do without going to a court or tribunal?",
      options: [
        "Convict a taxpayer of tax fraud",
        "Change a rate set by the Finance Act",
        "Charge a penalty for a late tax return",
        "Decide an appeal against HMRC's own penalty finally"
      ],
      answer: 2,
      wrong: {
        0: "A conviction needs a criminal court.",
        1: "Only Parliament can change a rate.",
        3: "A taxpayer can take an appeal to the independent tribunal; HMRC is not the final judge."
      },
      why: "HMRC officers charge penalties under statute; the taxpayer may then appeal to the tribunal.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-12", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Lindqvist Co imports goods into the UK. Which body collects the import VAT and customs duty?",
      options: ["The local authority", "HM Treasury", "HM Revenue & Customs", "The First-tier Tribunal"],
      answer: 2,
      wrong: {
        0: "Local authorities collect local taxes such as council tax.",
        1: "The Treasury sets policy; it does not collect tax.",
        3: "The tribunal hears disputes, not collection."
      },
      why: "HMRC is responsible for customs as well as revenue: it collects import VAT and customs duties.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-13", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Talvenor Co disagrees with an HMRC officer's decision to refuse a claim, and the two sides cannot settle the matter. Who decides the dispute?",
      options: ["A more senior HMRC officer, whose decision is final", "Parliament", "HM Treasury", "An independent tribunal"],
      answer: 3,
      wrong: {
        0: "HMRC can review its decision internally, but the taxpayer can still go to the tribunal.",
        1: "Parliament makes law; it does not decide individual disputes.",
        2: "The Treasury sets policy and does not decide individual cases."
      },
      why: "A dispute that cannot be settled goes to the independent tribunals, so HMRC is not the judge of its own decisions.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-14", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) The HMRC Charter describes what HMRC expects of taxpayers as well as what taxpayers can expect of HMRC. (2) HMRC is led by the Chancellor of the Exchequer. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: the Chancellor heads the Treasury; HMRC is a non-ministerial department led by its board.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is correct: the Charter sets out both sides."
      },
      why: "The Charter covers both sides of the relationship. HMRC, being non-ministerial, is run by its board, not by a minister.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2b-15", o: "a2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are tasks of HMRC officers?",
      options: [
        "Correcting obvious errors in a tax return",
        "Asking a taxpayer for documents in a compliance check",
        "Drafting the Finance Bill",
        "Setting the annual exempt amount",
        "Fixing the rates of business rates"
      ],
      answer: [0, 1],
      wrong: {
        2: "The Finance Bill is drafted for the Treasury and passed by Parliament.",
        3: "The annual exempt amount is set by statute.",
        4: "Business rates are a local tax."
      },
      why: "HMRC officers process returns, correct obvious errors and gather information in compliance checks; policy and rates are set elsewhere.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-01", o: "a2c", type: "match", marks: 2, diff: 1,
      stem: "For each action, choose whether it is tax evasion or legal tax planning.",
      rows: [
        "Leaving cash takings out of a business's records",
        "Saving £20,000 in a cash ISA",
        "Claiming a deduction for an invoice that was never issued",
        "Paying into a registered pension scheme to get tax relief"
      ],
      cols: ["Tax evasion", "Legal tax planning"],
      answer: [0, 1, 0, 1],
      why: "Hiding income and inventing expenses deceive HMRC: evasion. Using an ISA or pension relief is using the law as intended.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-02", o: "a2c", type: "mc", marks: 2, diff: 1,
      stem: "Which describes tax evasion?",
      options: [
        "Reducing tax by deceiving HMRC",
        "Reducing tax by using reliefs as Parliament intended",
        "Reducing tax through an artificial but legal scheme",
        "Delaying a disposal to a later tax year"
      ],
      answer: 0,
      wrong: {
        1: "This is tax planning, which is legal.",
        2: "This is avoidance: legal, though HMRC may counteract it.",
        3: "Timing a disposal is legal planning."
      },
      why: "Evasion is illegal: it reduces tax by deceit, such as hiding income or overstating expenses.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-03", o: "a2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are tax evasion?",
      options: [
        "Not declaring rent received from a lodger above the relief limit",
        "Deliberately overstating business expenses in a tax return",
        "Transferring shares to a spouse who pays a lower rate of tax",
        "Claiming the annual investment allowance on new plant",
        "Waiting until after 5 April to sell shares"
      ],
      answer: [0, 1],
      wrong: {
        2: "Gifts between spouses to use a lower rate are legal planning.",
        3: "The AIA is a relief Parliament gives for investment.",
        4: "Timing a disposal to fall in a later tax year is legal."
      },
      why: "Hiding income and overstating expenses deceive HMRC about the true tax due, which is evasion.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-04", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Under the General Anti-Abuse Rule, tax arrangements are abusive if entering into or carrying them out ________. Which words correctly complete this sentence?",
      options: [
        "saves any amount of tax",
        "is not shown in the accounts",
        "cannot reasonably be regarded as a reasonable course of action",
        "has been used by many other taxpayers in the same position as well"
      ],
      answer: 2,
      wrong: {
        0: "Saving tax alone is not abuse; ordinary planning saves tax too.",
        1: "Accounting presentation is not the test.",
        3: "How many people use an arrangement is not the test."
      },
      why: "This is the double reasonableness test: abuse is judged by whether the arrangement could reasonably be seen as a reasonable course of action.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-05", o: "a2c", type: "mc", marks: 2, diff: 1,
      stem: "Consider these two statements. (1) Tax avoidance is a criminal offence. (2) Tax evasion is a criminal offence. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: {
        0: "Statement 1 is wrong: avoidance is legal, even if HMRC can counteract abusive schemes.",
        2: "Statement 1 is wrong, so both cannot be correct.",
        3: "Statement 2 is correct: evasion is illegal."
      },
      why: "Avoidance works within the law; evasion is deceit and a crime.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-06", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "What is the purpose of the General Anti-Abuse Rule?",
      options: [
        "To counteract tax advantages from abusive tax arrangements",
        "To make every form of tax avoidance into a criminal offence",
        "To stop taxpayers using ISAs and pension relief",
        "To fix penalties for late returns"
      ],
      answer: 0,
      wrong: {
        1: "The GAAR counteracts advantages; it does not create a crime.",
        2: "Normal use of reliefs is not abusive.",
        3: "Late filing penalties are separate rules."
      },
      why: "The GAAR lets HMRC remove the tax advantage from arrangements that are abusive, on a just and reasonable basis.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-07", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Desmond Vey agrees to sell some shares on 3 April 2026 but delays completion to 7 April 2026, so that the gain falls in 2026/27 and he can use that year's annual exempt amount. How is this best described?",
      options: [
        "Tax evasion",
        "Abusive avoidance counteracted by the GAAR",
        "Legal tax planning",
        "A failure to notify chargeability"
      ],
      answer: 2,
      wrong: {
        0: "Nothing is hidden from HMRC; the gain is simply taxed in a later year.",
        1: "Timing a genuine disposal is a reasonable course of action, not abuse.",
        3: "Desmond will report the gain for the year in which it falls."
      },
      why: "Choosing when a genuine sale happens, to use an exemption Parliament gives each year, is acceptable planning.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-08", o: "a2c", type: "mc", marks: 2, diff: 3,
      stem: "Hollivar Co enters a series of pre-arranged circular loans that creates a deductible loss of £500,000 for corporation tax, though the company loses no money. HMRC considers the arrangement abusive. What follows under the General Anti-Abuse Rule?",
      options: [
        "The directors are prosecuted and convicted for tax evasion offences",
        "The company's whole tax return is void",
        "The company's tax for the period is doubled",
        "HMRC counteracts the advantage on a just and reasonable basis"
      ],
      answer: 3,
      wrong: {
        0: "The GAAR is a civil rule; it does not make the arrangement a crime.",
        1: "Only the tax advantage is counteracted; the return stands.",
        2: "The GAAR removes the advantage; it does not double the tax."
      },
      why: "Where the GAAR applies, HMRC adjusts the tax, for example by denying the artificial loss, after referring the case to the GAAR Advisory Panel.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-09", o: "a2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about avoidance, evasion and the GAAR true or false?",
      rows: [
        "The GAAR applies only where obtaining a tax advantage is a main purpose of the arrangement.",
        "Using a relief in the way Parliament intended is unlikely to be abusive.",
        "Not telling HMRC about income on which tax is due can be evasion.",
        "Tax avoidance always breaks the law."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 1],
      why: "The GAAR targets arrangements with a main purpose of tax advantage that fail the reasonableness test; normal use of reliefs passes it. Hiding taxable income is evasion. Avoidance is legal.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-10", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Hollis Grange, a higher rate taxpayer, gives a portfolio of shares to his wife, who pays only basic rate tax, so that the dividends are taxed at her rates. How is this best described?",
      options: ["Tax evasion", "Legal tax planning", "Money laundering", "An abusive arrangement under the GAAR"],
      answer: 1,
      wrong: {
        0: "Nothing is hidden: the dividends are declared and taxed on the wife, who owns the shares.",
        2: "No proceeds of crime are involved.",
        3: "An outright gift between spouses to use lower rates is a reasonable course of action."
      },
      why: "Transferring income-producing assets outright to a spouse is a long-accepted use of the rules.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-11", o: "a2c", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO features suggest that tax arrangements may be abusive under the General Anti-Abuse Rule?",
      options: [
        "Contrived or abnormal steps",
        "A deductible loss far greater than any real economic loss",
        "Use of the full ISA allowance",
        "Pension contributions within the annual allowance",
        "A claim for capital allowances on plant actually bought"
      ],
      answer: [0, 1],
      wrong: {
        2: "Using the ISA allowance is what Parliament intended.",
        3: "Contributions within the annual allowance get the relief the law gives.",
        4: "Allowances on genuine spending are not abusive."
      },
      why: "Contrived steps and losses with no economic substance are the kinds of feature the GAAR points to as indicating abuse.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-12", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Which best describes what can follow when HMRC finds that Lesley Marr has deliberately hidden income and concealed it with false records?",
      options: [
        "Only the tax due, with no interest",
        "A penalty up to 100% of tax lost, interest, and prosecution risk",
        "A fixed penalty of £100",
        "Counteraction of the tax advantage under the GAAR, and nothing more"
      ],
      answer: 1,
      wrong: {
        0: "Interest runs on late tax, and deliberate errors carry penalties.",
        2: "£100 is a late filing penalty, not the penalty for deliberate concealment.",
        3: "The GAAR deals with abusive avoidance, not with concealment of income."
      },
      why: "Deliberate and concealed errors carry a penalty of up to 100% of the potential lost revenue, plus interest, and evasion can be prosecuted.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-13", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Before HMRC can counteract a tax advantage under the General Anti-Abuse Rule, to whom must it refer the case?",
      options: ["The Supreme Court", "The taxpayer's own accountant", "Parliament", "The GAAR Advisory Panel"],
      answer: 3,
      wrong: {
        0: "The courts may hear an appeal later; referral is to the Panel.",
        1: "The taxpayer's adviser is not an independent reviewer.",
        2: "Parliament makes law; it does not review individual cases."
      },
      why: "HMRC must obtain the opinion of the independent GAAR Advisory Panel before it counteracts under the GAAR.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-14", o: "a2c", type: "mc", marks: 2, diff: 1,
      stem: "Reducing tax by using reliefs in the way Parliament intended, such as saving in an ISA, is often called tax ________. Which word correctly completes this sentence?",
      options: ["evasion", "fraud", "abuse", "mitigation"],
      answer: 3,
      wrong: {
        0: "Evasion is illegal deception.",
        1: "Fraud is deception, a crime.",
        2: "Abuse describes arrangements the GAAR counteracts, not intended use of reliefs."
      },
      why: "Tax mitigation, or tax planning, uses the law as intended and is accepted by HMRC.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2c-15", o: "a2c", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements about the General Anti-Abuse Rule. (1) An arrangement can be abusive even though each of its steps is legal. (2) An arrangement counteracted under the GAAR is a criminal offence. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: the GAAR is a civil rule that removes the advantage.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is correct: abusive avoidance is legal in form."
      },
      why: "The GAAR targets legal but abusive arrangements and counteracts their tax advantage; it does not turn avoidance into a crime.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-01", o: "a2d", type: "mc", marks: 2, diff: 1,
      stem: "Why are double taxation agreements needed?",
      options: [
        "Because two countries may both tax the same income",
        "Because UK residents pay no tax on overseas income",
        "Because overseas income is always exempt in the UK",
        "Because HMRC cannot tax non-residents"
      ],
      answer: 0,
      wrong: {
        1: "UK residents are generally taxed on worldwide income, which is why double tax arises.",
        2: "Overseas income of a UK resident is generally taxable in the UK.",
        3: "Non-residents are taxed on UK income."
      },
      why: "One country may tax income because it arises there and another because the person lives there; a DTA removes the double charge.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-02", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "Ottilie Brand is UK resident. She receives rent from a flat in another country, which taxes the rent because the flat is there. The UK also taxes her on it. What is the mechanism that stops her bearing the full tax twice?",
      options: [
        "Her UK personal allowance is doubled",
        "Double taxation relief, under a treaty or the UK's own rules",
        "The rent is ignored for UK tax because it arises outside the UK",
        "HMRC refunds the overseas tax in full"
      ],
      answer: 1,
      wrong: {
        0: "There is no doubling of allowances for overseas income.",
        2: "A UK resident is generally taxed on worldwide income, so the rent is not ignored.",
        3: "Credit is capped at the UK tax on the same income; HMRC does not refund foreign tax."
      },
      why: "A DTA, or unilateral relief where there is no treaty, gives relief for the overseas tax, usually as a credit against the UK tax.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-03", o: "a2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are usual features of a double taxation agreement?",
      options: [
        "Rules deciding which country may tax each type of income",
        "Tie-breaker tests for a person resident in both countries",
        "A requirement for both countries to use the same tax rates",
        "A right for the taxpayer to choose which country taxes them",
        "Exemption of all overseas income from UK tax"
      ],
      answer: [0, 1],
      wrong: {
        2: "Each country keeps its own rates.",
        3: "The treaty's rules decide; the taxpayer does not choose.",
        4: "A treaty may exempt some income or give credit; it does not exempt all overseas income."
      },
      why: "DTAs allocate taxing rights between the two countries and settle dual residence with tie-breaker tests.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-04", o: "a2d", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the idea it describes.",
      rows: [
        "A country taxes a person on income because the person lives in that country",
        "A country taxes income because the business that earns it is located there",
        "A treaty gives only one of two countries the right to tax an item of income"
      ],
      cols: ["Residence basis", "Source basis", "Relief from double taxation"],
      answer: [0, 1, 2],
      why: "Countries tax by residence (where the person lives) and by source (where income arises); where both apply, the same income is taxed twice, and a treaty relieves this, for example by giving one country the sole right to tax.",
      rev: ["fact"]
    },
    {
      id: "a2d-05", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best explains why countries enter into double taxation agreements with each other?",
      options: [
        "To make both countries charge the same rates of tax",
        "To stop double taxation deterring trade and investment between them",
        "To let each taxpayer choose the country with the lower tax",
        "To replace each country's own tax law with one shared system"
      ],
      answer: 1,
      wrong: {
        0: "Each country keeps its own rates; a treaty deals with how the two systems interact.",
        2: "Taxing rights are set by the treaty's rules, not by the taxpayer's choice.",
        3: "Each country keeps its own tax law; the treaty sits alongside it."
      },
      why: "When residence and source rules overlap, the same income can be taxed twice. That extra cost deters cross-border trade and investment, so countries agree treaties that share taxing rights and relieve the double charge.",
      rev: ["fact"]
    },
    {
      id: "a2d-06", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A double taxation agreement may give one country the sole right to tax a type of income. (2) Where a double taxation agreement applies, income is never taxed in more than one country. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: under the credit method both countries tax the income.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is correct: that is the exemption approach."
      },
      why: "A treaty may exempt income in one country, or let both tax it with credit given; the second still taxes it in two places.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-07", o: "a2d", type: "mc", marks: 2, diff: 1,
      stem: "Where no double taxation agreement applies, the UK may still give credit for overseas tax under its own law. This is called ________ relief. Which word correctly completes this sentence?",
      options: ["treaty", "unilateral", "group", "overpayment"],
      answer: 1,
      wrong: {
        0: "Treaty relief is relief under a DTA.",
        2: "Group relief is a corporation tax loss relief.",
        3: "Overpayment relief is a claim to recover tax overpaid through an error in a return."
      },
      why: "Unilateral relief is given by the UK alone, by credit for overseas tax up to the UK tax on the same income.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-08", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "Alaric Penn is resident under the domestic rules of both the UK and another country with which the UK has a double taxation agreement. How is his residence for the purposes of the agreement decided?",
      options: [
        "By the treaty's tie-breaker tests",
        "He chooses the country with lower tax",
        "By whichever country taxes him first",
        "He is treated as resident in neither country"
      ],
      answer: 0,
      wrong: {
        1: "The taxpayer does not choose.",
        2: "The order of assessment is irrelevant.",
        3: "The treaty settles one country of residence; it does not make him resident nowhere."
      },
      why: "Tie-breaker tests, such as where he has a permanent home and his centre of vital interests, give him one residence for the treaty.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-09", o: "a2d", type: "mc", marks: 2, diff: 1,
      stem: "Most of the UK's double taxation agreements are based on a model treaty drawn up by the ________. Which words correctly complete this sentence?",
      options: ["Bank of England", "First-tier Tribunal", "HMRC Charter", "OECD"],
      answer: 3,
      wrong: {
        0: "The Bank of England sets monetary policy, not treaty models.",
        1: "The tribunal decides disputes.",
        2: "The Charter is about HMRC's standards with taxpayers."
      },
      why: "The Organisation for Economic Co-operation and Development publishes the model tax convention on which most treaties are based.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-10", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a purpose of a double taxation agreement?",
      options: [
        "To relieve double taxation",
        "To allow tax authorities to exchange information",
        "To set the UK's rates of income tax",
        "To allocate taxing rights between two countries"
      ],
      answer: 2,
      wrong: {
        0: "Relief from double tax is the main purpose.",
        1: "Exchange of information helps prevent evasion and is a common treaty article.",
        3: "Treaties decide which country may tax each kind of income."
      },
      why: "UK rates are set by Parliament in the Finance Act; a treaty deals with how two systems interact.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-11", o: "a2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about income that crosses borders true or false?",
      rows: [
        "A UK resident individual is generally taxed on income that arises overseas.",
        "Double taxation agreements usually provide for tax authorities to exchange information.",
        "Double taxation can arise when one country taxes by residence and another by source.",
        "Double taxation agreements can be made only between members of the European Union."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 1],
      why: "Residence brings a UK resident's worldwide income into UK tax while the source country taxes income arising there, so the two bases overlap. Treaties, agreed between any two countries, also provide for exchange of information.",
      rev: ["fact"]
    },
    {
      id: "a2d-12", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "Veltra Co, resident in one country, pays interest to a lender resident in another, and the two countries have a double taxation agreement. What is a common effect of the agreement on this interest?",
      options: [
        "The interest becomes exempt from tax in both of the two countries",
        "The paying country must double its withholding tax",
        "It may reduce or remove the tax withheld in the paying country",
        "The lender must become resident in the paying country"
      ],
      answer: 2,
      wrong: {
        0: "Treaties relieve double tax; they do not usually make income exempt everywhere.",
        1: "Treaties lower withholding tax, not raise it.",
        3: "Residence is decided by facts and tie-breakers, not by the payment."
      },
      why: "Treaties commonly cap or remove withholding tax on cross-border interest and dividends, leaving the lender's home country to tax it.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-13", o: "a2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are methods by which double taxation relief is given?",
      options: [
        "Exempting the income in one of the countries",
        "Giving credit for the overseas tax against the UK tax",
        "Doubling the personal allowance",
        "Refunding all overseas tax through PAYE",
        "Taxing the income at the higher of the two countries' rates"
      ],
      answer: [0, 1],
      wrong: {
        2: "Allowances are not changed to relieve double tax.",
        3: "Overseas tax is never refunded by HMRC.",
        4: "Charging the higher rate is the result credit relief gives at most, not a relief method."
      },
      why: "Relief is given by exemption in one country, or by credit in the residence country for tax paid at source.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2d-14", o: "a2d", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements about double taxation agreements. (1) An agreement can give one country the sole right to tax an item of income that both countries' own laws would tax. (2) An agreement binds only the two countries that sign it. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also correct: a treaty is a bilateral agreement between the two signing countries.",
        1: "Statement 1 is also correct: allocating taxing rights is a treaty's main job.",
        3: "Both statements describe how treaties work."
      },
      why: "A double taxation agreement is a treaty between two countries. It allocates taxing rights where both countries' rules would tax the same income, and it has no effect on any other country.",
      rev: ["fact"]
    },
    {
      id: "a2d-15", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "How does a double taxation agreement help the UK fight tax evasion?",
      options: [
        "It makes all overseas income exempt",
        "It provides for the exchange of information between tax authorities",
        "It lets HMRC tax people resident only abroad on their overseas income",
        "It abolishes withholding taxes"
      ],
      answer: 1,
      wrong: {
        0: "Exempting income would not help detect evasion.",
        2: "A treaty does not extend UK tax to non-residents' overseas income.",
        3: "Treaties may reduce withholding tax, which does not detect evasion."
      },
      why: "Information exchange lets HMRC learn of income its residents hold abroad, which deters and detects evasion.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2e-01", o: "a2e", type: "mc", marks: 2, diff: 2,
      stem: "Ingrid Haugeland's tax adviser finds that £6,000 of rent was left out of her 2024/25 return. The adviser has explained the consequences and advised disclosure, but Ingrid refuses to tell HMRC. What should the adviser now do?",
      options: [
        "Write to HMRC at once giving full details of the omitted rent and its amount",
        "Carry on acting and say nothing",
        "Amend the return without Ingrid's consent",
        "Cease to act, notify HMRC of that alone, and consider an MLRO report"
      ],
      answer: 3,
      wrong: {
        0: "Confidentiality prevents disclosing the details without her permission.",
        1: "An adviser cannot keep acting on affairs known to be wrong.",
        2: "The return is the taxpayer's; the adviser cannot amend it without authority."
      },
      why: "The adviser must not be party to the error: they cease to act, notify HMRC of that alone, and consider a money laundering report.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2e-02", o: "a2e", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are fundamental principles in ACCA's Code of Ethics and Conduct?",
      options: ["Integrity", "Objectivity", "Profitability", "Loyalty to the client above the law", "Speed of service"],
      answer: [0, 1],
      wrong: {
        2: "Profitability is a business aim, not an ethical principle.",
        3: "No principle puts the client above the law.",
        4: "Speed is a service standard, not a principle."
      },
      why: "The five principles are integrity, objectivity, professional competence and due care, confidentiality and professional behaviour.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2e-03", o: "a2e", type: "mc", marks: 2, diff: 2,
      stem: "An HMRC officer telephones Calla Moss, a tax adviser, and asks for details of a client's income. The client has not authorised Calla to discuss her affairs with HMRC, and no legal duty applies. What should Calla do?",
      options: [
        "Give the details, as HMRC is entitled to them",
        "Decline to give details without the client's permission",
        "Give the details if the officer promises not to charge penalties",
        "Send the client's file to HMRC"
      ],
      answer: 1,
      wrong: {
        0: "Confidentiality applies to HMRC too unless the client consents or the law requires disclosure.",
        2: "A promise does not override the duty of confidentiality.",
        3: "Sending the file breaches confidentiality."
      },
      why: "Client information is confidential and is disclosed only with the client's permission or under a legal duty.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2e-04", o: "a2e", type: "mc", marks: 2, diff: 2,
      stem: "Edric Hale, a tax adviser, reports a suspicion about a client to his firm's money laundering reporting officer. He then tells the client that a report has been made. Which offence may Edric commit?",
      options: ["Tipping off", "Tax evasion", "Failure to notify chargeability", "Breach of the GAAR"],
      answer: 0,
      wrong: {
        1: "Edric is not evading tax.",
        2: "Failure to notify is a taxpayer's failure to tell HMRC of a liability.",
        3: "The GAAR counteracts abusive arrangements; it is not an offence."
      },
      why: "Telling a person that a money laundering report has been made, or may be made, is tipping off, a criminal offence.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2e-05", o: "a2e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) An adviser who finds that a client has not disclosed income should give HMRC the details without the client's consent. (2) If the client refuses to disclose, the adviser should cease to act. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: {
        0: "Statement 1 is wrong: confidentiality prevents disclosure without consent, apart from a money laundering report.",
        2: "Statement 1 is wrong, so both cannot be correct.",
        3: "Statement 2 is correct: the adviser cannot keep acting."
      },
      why: "The adviser advises disclosure, ceases to act if the client refuses, and considers a report; they do not give HMRC the details themselves.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2e-06", o: "a2e", type: "match", marks: 2, diff: 2,
      stem: "For each action by a tax adviser, choose the fundamental principle it breaches most directly.",
      rows: [
        "Discussing a client's income at a party",
        "Taking on a complex inheritance tax case with no knowledge of the tax",
        "Agreeing to include in a return a figure she knows is false",
        "Letting a large fee from the client sway her advice"
      ],
      cols: ["Integrity", "Objectivity", "Professional competence and due care", "Confidentiality"],
      answer: [3, 2, 0, 1],
      why: "Gossip breaches confidentiality; work beyond one's skill breaches competence; a known falsehood breaches integrity; letting a fee bias advice breaches objectivity.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2e-07", o: "a2e", type: "mc", marks: 2, diff: 2,
      stem: "HMRC repays Oriel Dace £2,300 more than she is owed. Her adviser notices the error. What should the adviser advise Oriel to do?",
      options: [
        "Keep the money, as the mistake is HMRC's",
        "Spend it on pension contributions to cover it",
        "Keep the money until HMRC asks for it",
        "Tell HMRC and return the overpayment"
      ],
      answer: 3,
      wrong: {
        0: "Knowingly keeping tax not due can be evasion, whoever made the error.",
        1: "Using the money does not remove the debt to HMRC.",
        2: "Waiting while knowing of the error is the same as keeping it."
      },
      why: "An HMRC error in the client's favour is treated like any other error: the client should tell HMRC; if she refuses, the adviser follows the same steps as for undisclosed income.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2e-08", o: "a2e", type: "mc", marks: 2, diff: 2,
      stem: "Nell and Bram Vermeulen, a married couple who are divorcing, both ask Ambrel & Co to advise them on dividing their assets. What does this raise for Ambrel & Co?",
      options: ["A conflict of interest", "Tipping off", "A failure to notify", "An abusive arrangement"],
      answer: 0,
      wrong: {
        1: "Tipping off concerns money laundering reports.",
        2: "Failure to notify is about a taxpayer telling HMRC of a liability.",
        3: "Nothing in the request is a tax arrangement."
      },
      why: "The two clients' interests conflict; the firm must disclose this to both and act only with adequate safeguards and their consent, or act for one only.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2e-09", o: "a2e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about money laundering true or false?",
      rows: [
        "Tax saved by evasion can be the proceeds of crime.",
        "Evasion below £1,000 need not be reported.",
        "An adviser who suspects money laundering should report to the firm's MLRO.",
        "An adviser may tell the client that a report has been made."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Proceeds of evasion are criminal property, with no lower limit; suspicions go to the MLRO; telling the client is tipping off.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2e-10", o: "a2e", type: "mc", marks: 2, diff: 1,
      stem: "Before acting for a new client, Quentril & Co should ________. Which words correctly complete this sentence?",
      options: [
        "file the client's last return again",
        "verify the client's identity and agree terms in an engagement letter",
        "write to HMRC setting out the client's income and gains for the year",
        "obtain the client's bank passwords"
      ],
      answer: 1,
      wrong: {
        0: "There is no need to refile a return.",
        2: "That would breach confidentiality.",
        3: "Passwords are never needed and must not be held."
      },
      why: "Client due diligence (checking identity) is required under the money laundering rules, and an engagement letter sets the scope and terms of the work.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2e-11", o: "a2e", type: "mr", marks: 2, diff: 2,
      stem: "A client asks Sabine Holt, her tax adviser, to help with a scheme that a promoter says will cut her tax. Which TWO actions are consistent with Sabine's professional duties?",
      options: [
        "Explain the risks, including challenge under the GAAR",
        "Refuse to help with any step that relies on misleading HMRC",
        "Promise the client that HMRC will not find out",
        "Backdate documents so the scheme works",
        "Leave the scheme out of the return to avoid questions"
      ],
      answer: [0, 1],
      wrong: {
        2: "An adviser must not suggest concealment from HMRC.",
        3: "Backdating documents is dishonest and breaches integrity.",
        4: "Leaving it out would mislead HMRC."
      },
      why: "An adviser may advise on legal arrangements and their risks but must not mislead HMRC or help conceal anything.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2e-12", o: "a2e", type: "mc", marks: 2, diff: 2,
      stem: "Zorvane & Co has ceased to act for a client who refused to disclose income. What should its letter to HMRC say?",
      options: [
        "That the firm no longer acts for the client, with no reasons",
        "The amount of the undisclosed income",
        "The firm's suspicion of evasion and all of the evidence behind it",
        "Nothing: no letter should be sent"
      ],
      answer: 0,
      wrong: {
        1: "Giving details would breach confidentiality.",
        2: "Suspicions go through the money laundering route, not a letter to HMRC.",
        3: "HMRC should be told the firm no longer acts."
      },
      why: "HMRC is told only that the firm has ceased to act; giving reasons could breach confidentiality or amount to tipping off.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2e-13", o: "a2e", type: "mc", marks: 2, diff: 2,
      stem: "A client refuses to correct a material error in a tax return already filed. Which of the following is NOT an appropriate step for the adviser?",
      options: [
        "Explaining the penalties and interest that may follow",
        "Advising the client in writing to disclose",
        "Disclosing the error to HMRC herself without consent",
        "Ceasing to act if the client still refuses"
      ],
      answer: 2,
      wrong: {
        0: "The client should understand the consequences.",
        1: "Written advice to disclose is the right step.",
        3: "Ceasing to act is required if the client refuses."
      },
      why: "Telling HMRC without consent breaches confidentiality; the adviser's legal duty is a money laundering report, not a disclosure to HMRC.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2e-14", o: "a2e", type: "mc", marks: 2, diff: 2,
      stem: "Rufus Clay's accountant prepares and files his 2024/25 tax return, and it later turns out to contain an error. Who is responsible for the accuracy of the return?",
      options: [
        "The accountant alone, as she prepared it",
        "HMRC, as it accepted the return",
        "Rufus, as the taxpayer",
        "No one, once the return is filed"
      ],
      answer: 2,
      wrong: {
        0: "An agent may prepare a return, but responsibility stays with the taxpayer.",
        1: "HMRC's acceptance does not make it responsible; it can still check the return.",
        3: "A filed return can still be checked and corrected."
      },
      why: "The taxpayer is responsible for his own return, even when an agent prepares it; whether a penalty arises depends on whether he took reasonable care.",
      rev: ["solve", "fact"]
    },
    {
      id: "a2e-15", o: "a2e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A duty to report money laundering can override the duty of confidentiality. (2) A tax adviser must act in the client's best interests even if that means misleading HMRC. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: an adviser must never knowingly mislead HMRC.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is correct: a legal duty to report overrides confidentiality."
      },
      why: "Confidentiality gives way to a legal duty such as money laundering reporting; serving the client never extends to misleading HMRC.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-a2-01", area: "a",
      o: ["a2c", "a2e"],
      scenario: "Mirela Stone is a tax adviser at Quillon & Co. Her client Dorran Fitch, a self-employed builder, mentions four things at a meeting. First, he has been paid £14,000 in cash for jobs in 2024/25 that he did not record, and his return for that year has been filed. Second, he saves £20,000 a year in a cash ISA. Third, he plans to give his wife, a basic rate taxpayer, a holding of shares outright so that she receives the dividends. Fourth, a promoter has offered him a scheme of pre-arranged circular loans that would create an artificial loss to set against his profits.",
      items: [
        {
          id: "mtq-a2-01-1", type: "match", marks: 2, diff: 2,
          stem: "For each of Dorran's four matters, choose how it is best described.",
          rows: ["Unrecorded cash jobs", "Saving in a cash ISA", "Gift of shares to his wife", "The circular loan scheme"],
          cols: ["Tax evasion", "Acceptable tax planning", "Abusive avoidance (GAAR)"],
          answer: [0, 1, 1, 2],
          why: "Hiding income is evasion; the ISA and an outright gift to a spouse use the law as intended; a contrived scheme creating an artificial loss is the kind of arrangement the GAAR counteracts.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a2-01-2", type: "mc", marks: 2, diff: 1,
          stem: "What should Mirela do first about the unrecorded £14,000?",
          options: [
            "Report Dorran to HMRC with the details",
            "Explain the consequences and advise Dorran to disclose to HMRC",
            "Add the income quietly to next year's return instead of this one",
            "Ignore it, as the return is already filed"
          ],
          answer: 1,
          wrong: {
            0: "Confidentiality stops her giving HMRC the details without his permission.",
            2: "Putting it in the wrong year still misstates both years' tax.",
            3: "A filed return can be corrected, and an adviser cannot ignore a known error."
          },
          why: "The first step is to explain the interest and penalties and advise Dorran to disclose; a prompt unprompted disclosure also lowers the penalty.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a2-01-3", type: "mr", marks: 2, diff: 2,
          stem: "Dorran refuses to disclose the £14,000. Which TWO steps should Mirela take?",
          options: [
            "Cease to act for Dorran",
            "Report her suspicion to Quillon & Co's MLRO",
            "Send HMRC full details of the cash jobs",
            "Tell Dorran she is reporting him",
            "Carry on acting but add a disclaimer to his returns"
          ],
          answer: [0, 1],
          wrong: {
            2: "Details go through the money laundering report, not to HMRC directly.",
            3: "That is tipping off.",
            4: "A disclaimer does not let her act on returns known to be wrong."
          },
          why: "She cannot keep acting, so she ceases to act (telling HMRC only that) and reports to the MLRO without tipping Dorran off.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a2-01-4", type: "mc", marks: 2, diff: 2,
          stem: "Which test would HMRC use to decide whether the circular loan scheme is abusive under the General Anti-Abuse Rule?",
          options: [
            "Whether the scheme saves more than £10,000 of tax in a single tax year",
            "Whether the scheme was sold by a promoter",
            "Whether it can reasonably be seen as a reasonable course of action",
            "Whether Dorran has used it before"
          ],
          answer: 2,
          wrong: {
            0: "There is no amount test; the size of the saving is not the test.",
            1: "Who sells a scheme does not decide whether it is abusive.",
            3: "Past use is not the test."
          },
          why: "The GAAR applies a double reasonableness test to arrangements whose main purpose, or one of whose main purposes, is a tax advantage.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a2-01-5", type: "mc", marks: 2, diff: 2,
          stem: "Consider these two statements. (1) Mirela may tell HMRC about the £14,000 without Dorran's permission as soon as she learns of it. (2) Once Mirela has reported to the MLRO, she must not tell Dorran about the report. Which is correct?",
          options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
          answer: 1,
          wrong: {
            0: "Statement 1 is wrong: confidentiality prevents it without consent.",
            2: "Statement 1 is wrong, so both cannot be correct.",
            3: "Statement 2 is correct: telling him would be tipping off."
          },
          why: "Confidentiality bars direct disclosure to HMRC, while the money laundering rules require a report and forbid tipping off.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: []
};
