// ACCA TX-UK part A5: Compliance checks and appeals. Original content (see acca/tools/FORMAT.md). Finance Act 2025, tax year 2025/26.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).a5 = {
  lessons: {
    a5a: {
      cap: "Compliance checks",
      tldr: "HMRC may check a return within 12 months of an on-time filing, or later for a late one; after that it needs a discovery assessment.",
      icon: "search",
      points: [
        {
          h: "What a check is",
          t: "A **compliance check** (enquiry) is HMRC's examination of a return. It may cover the whole return or one aspect, and may be opened **at random** or because of risk; HMRC need give **no reason**."
        },
        {
          h: "Return filed on time",
          t: "HMRC must give written notice of a check within **12 months of the day the return was filed**. A 2025/26 return filed on 15 December 2026 can be checked until 15 December 2027."
        },
        {
          h: "Return filed late",
          t: "HMRC has until the **quarter day** after the **first anniversary** of the day it was filed. Quarter days: **31 January, 30 April, 31 July, 31 October**."
        },
        {
          h: "Companies too",
          t: "The same windows apply to a single company's corporation tax return: 12 months from filing if on time, the quarter day rule if late."
        },
        {
          h: "Information and documents",
          t: "HMRC may issue an **information notice** for documents reasonably required. The taxpayer can appeal against it, except against a demand for **statutory records**."
        },
        {
          h: "Closing a check",
          t: "A check ends with a **closure notice** giving HMRC's conclusions and any amendments. The taxpayer may ask the **First-tier Tribunal** to direct HMRC to close a check."
        },
        {
          h: "After the window",
          t: "HMRC can still raise a **discovery assessment** if tax was lost and the loss was **careless or deliberate**, or the officer could not reasonably have known of it from the information given."
        },
        {
          h: "Discovery time limits",
          t: "**4 years** normally, **6 years** if careless, **20 years** if deliberate, all from the **end of the tax year** (or a company's accounting period): for 2025/26, 5 April 2030, 2032 or 2046."
        }
      ],
      visual: {
        kind: "compare",
        title: "How long HMRC has (tax year 2025/26)",
        cols: ["Rule", "Last date"],
        rows: [
          { h: "Check: filed on time, 15 December 2026", cells: ["12 months from filing day", "15 December 2027"] },
          { h: "Check: filed late, 20 March 2027", cells: ["Quarter day after first anniversary", "30 April 2028"] },
          { h: "Discovery: normal", cells: ["4 years from the year's end", "5 April 2030"] },
          { h: "Discovery: careless", cells: ["6 years from the year's end", "5 April 2032"] },
          { h: "Discovery: deliberate", cells: ["20 years from the year's end", "5 April 2046"] }
        ]
      },
      terms: [
        {
          t: "Compliance check",
          d: "HMRC's enquiry into a tax return, opened by written notice within a time limit."
        },
        { t: "Quarter day", d: "One of 31 January, 30 April, 31 July and 31 October, used to set some time limits." },
        {
          t: "Information notice",
          d: "A notice requiring a taxpayer to provide documents or information reasonably needed to check a return."
        },
        {
          t: "Closure notice",
          d: "HMRC's notice ending a compliance check, stating its conclusions and any amendment."
        },
        {
          t: "Discovery assessment",
          d: "An assessment HMRC raises after the check window when it discovers tax has been lost."
        },
        { t: "Statutory records", d: "The records a taxpayer is required by law to keep." }
      ],
      example: {
        scenario: "Elowen Marsh is late with her 2025/26 return and files it online on 10 August 2027. HMRC later wants to look at it.",
        steps: [
          "The return was due on 31 January 2027, so it is late.",
          "First anniversary of filing: 10 August 2028.",
          "Next quarter day after that: 31 October 2028, the last date for notice of a compliance check.",
          "After that HMRC needs a discovery assessment: by 5 April 2030, or 5 April 2032 if the loss was careless, 5 April 2046 if deliberate."
        ],
        answer: "HMRC can open a check until 31 October 2028; filing late gives HMRC a longer window."
      },
      traps: [
        { wrong: "HMRC must explain why it opened a check.", right: "It need give no reason; checks may be random." },
        {
          wrong: "The 12 months run from the filing date (31 January).",
          right: "For an on-time return they run from the day it was actually filed."
        },
        {
          wrong: "Once the window closes, the year is safe.",
          right: "A discovery assessment can still be made if the loss was careless or deliberate."
        },
        {
          wrong: "Discovery time limits run from the filing date.",
          right: "They run from the end of the tax year or accounting period."
        }
      ],
      check: {
        q: "A 2025/26 return is filed on time on 30 June 2026. By when must HMRC give notice of a check?",
        options: ["31 January 2027", "30 June 2027", "31 January 2028"],
        answer: 1,
        why: "For a return filed on time, notice must be given within 12 months of the day it was filed."
      }
    },
    a5b: {
      cap: "Appeals and tribunals",
      tldr: "Direct tax appeals go to HMRC within 30 days, then review or tribunal; VAT appeals go straight to the tribunal; law to the Upper Tribunal.",
      icon: "scale",
      points: [
        {
          h: "Making an appeal",
          t: "A taxpayer who disagrees with a **direct tax** decision (income tax, CGT, corporation tax: an amendment, an assessment, a penalty) appeals **in writing to HMRC** within **30 days**, stating the **grounds**."
        },
        {
          h: "Indirect taxes: straight to tribunal",
          t: "An appeal on an **indirect tax** such as **VAT** (a VAT assessment, or a penalty for late VAT registration) is made **directly to the First-tier Tribunal**, not first to HMRC."
        },
        {
          h: "Settling it",
          t: "Most appeals are settled by agreement. HMRC may also offer **alternative dispute resolution**, in which a trained HMRC facilitator not involved in the case helps the two sides."
        },
        {
          h: "Internal review",
          t: "The taxpayer may ask for, or accept, an **internal review** by an HMRC officer not involved in the decision. It is normally finished within **45 days**; the taxpayer then has **30 days** to go to the tribunal."
        },
        {
          h: "Or straight to the tribunal",
          t: "The taxpayer need not have a review: they may **notify the appeal** to the **First-tier Tribunal** instead."
        },
        {
          h: "First-tier Tribunal",
          t: "The **First-tier Tribunal (Tax Chamber)** is independent of HMRC and hears most tax appeals first, deciding facts and law. A **complex** case may be moved to the Upper Tribunal."
        },
        {
          h: "Upper Tribunal and beyond",
          t: "Appeals from the First-tier Tribunal go to the **Upper Tribunal** on a **point of law** only. Its decisions bind the First-tier Tribunal. Further appeal: **Court of Appeal**, then **Supreme Court**."
        },
        {
          h: "Paying while appealing",
          t: "For a direct tax, the taxpayer may apply to **postpone** payment of the **disputed** tax; the undisputed tax is paid on time. Postponed tax found due carries interest from its original due date."
        }
      ],
      visual: {
        kind: "flow",
        title: "The route of a tax dispute",
        steps: [
          { h: "HMRC decision", t: "Amendment, assessment or penalty" },
          { h: "Appeal to HMRC", t: "Direct taxes: in writing, within 30 days (VAT: to the tribunal)" },
          { h: "Review or tribunal", t: "Internal review, or notify the First-tier Tribunal" },
          { h: "First-tier Tribunal", t: "Facts and law; independent of HMRC" },
          { h: "Upper Tribunal", t: "Points of law; binding precedent" },
          { h: "Court of Appeal, Supreme Court", t: "Further appeals on law" }
        ]
      },
      terms: [
        { t: "Appeal", d: "A taxpayer's formal challenge to an HMRC decision, made in writing within 30 days." },
        { t: "Internal review", d: "A fresh look at a disputed decision by an HMRC officer not involved in it." },
        { t: "First-tier Tribunal", d: "The independent tribunal that hears most tax appeals first." },
        {
          t: "Upper Tribunal",
          d: "The tribunal that hears appeals on points of law from the First-tier Tribunal and some complex cases."
        },
        { t: "Postponement", d: "Agreement that disputed tax need not be paid until the appeal is settled." },
        {
          t: "Alternative dispute resolution",
          d: "A process in which an impartial HMRC facilitator helps the taxpayer and HMRC settle a dispute."
        }
      ],
      example: {
        scenario: "A closure notice amends Gareth Vosper's return, adding £20,000 of tax. Gareth accepts £8,000 of it and disputes £12,000.",
        steps: [
          "Gareth appeals in writing to HMRC within 30 days of the notice, stating his grounds.",
          "He applies to postpone the £12,000 in dispute and pays the £8,000 he accepts by its due date.",
          "He may accept an internal review, finished normally within 45 days, or notify his appeal to the First-tier Tribunal.",
          "If he loses at the First-tier Tribunal and believes it misapplied the law, he may seek to appeal to the Upper Tribunal."
        ],
        answer: "Gareth pays £8,000 now; the £12,000 waits for the appeal, with interest from the original due date if he loses."
      },
      traps: [
        {
          wrong: "A direct tax appeal is sent straight to the tribunal.",
          right: "An appeal on income tax, CGT or corporation tax is first made to HMRC, in writing, within 30 days."
        },
        {
          wrong: "A VAT appeal goes to HMRC first, like income tax.",
          right: "Appeals on indirect taxes such as VAT go directly to the First-tier Tribunal."
        },
        {
          wrong: "An internal review must come before the tribunal.",
          right: "It is optional; the taxpayer may go to the tribunal instead."
        },
        {
          wrong: "The Upper Tribunal rehears the facts.",
          right: "Appeals to it from the First-tier Tribunal are on points of law."
        },
        {
          wrong: "All the tax is postponed during an appeal.",
          right: "For a direct tax only the disputed tax can be postponed; the rest is paid on time."
        }
      ],
      check: {
        q: "Within how many days must a taxpayer appeal against an HMRC decision?",
        options: ["30 days", "45 days", "12 months"],
        answer: 0,
        why: "An appeal is made within 30 days of the decision: in writing to HMRC for a direct tax, to the First-tier Tribunal for VAT."
      }
    }
  },
  questions: [
    {
      id: "a5a-01", o: "a5a", type: "mc", marks: 2, diff: 1,
      stem: "Ivo Petrović files his 2025/26 return online on 15 December 2026. What is the last date on which HMRC can give notice of a compliance check into it?",
      options: ["31 January 2028", "5 April 2030", "31 January 2027", "15 December 2027"],
      answer: 3,
      wrong: {
        0: "For a return filed on time, the 12 months run from the day of filing, not from 31 January.",
        1: "This is the normal discovery assessment limit, not the check window.",
        2: "This is the filing date itself."
      },
      why: "For a return filed by the due date, notice must be given within 12 months of the day it was filed.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-02", o: "a5a", type: "mc", marks: 2, diff: 2,
      stem: "Kester Bloom files his 2025/26 return online on 5 June 2027, after the due date. What is the last date on which HMRC can give notice of a compliance check?",
      options: ["5 June 2028", "30 April 2028", "31 July 2028", "31 October 2028"],
      answer: 2,
      wrong: {
        0: "For a late return, the limit runs to the next quarter day after the first anniversary.",
        1: "This quarter day falls before the first anniversary of filing.",
        3: "31 October 2028 is a later quarter day; 31 July 2028 comes first after the anniversary."
      },
      why: "For a late return, notice may be given up to the quarter day following the first anniversary of filing: 5 June 2028, then 31 July 2028.",
      rev: ['solve', 'fact']
    },
    {
      id: "a5a-03", o: "a5a", type: "mc", marks: 2, diff: 3,
      stem: "Elowen Marsh files her 2025/26 return online on 10 August 2027. What is the last date on which HMRC can give notice of a compliance check?",
      options: ["10 August 2028", "31 July 2028", "31 January 2029", "31 October 2028"],
      answer: 3,
      wrong: {
        0: "The return was late, so the window ends on a quarter day.",
        1: "This quarter day is before the first anniversary of filing.",
        2: "31 October 2028 comes first after the anniversary."
      },
      why: "The return was late (due 31 January 2027). First anniversary of filing: 10 August 2028; the next quarter day is 31 October 2028.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-04", o: "a5a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about HMRC compliance checks are correct?",
      options: [
        "HMRC need not give a reason for opening a check",
        "A return may be selected for a check at random",
        "HMRC must show evidence of fraud before opening a check",
        "A check must always cover the whole return",
        "The taxpayer chooses the HMRC officer who carries out the check"
      ],
      answer: [0, 1],
      wrong: {
        2: "No suspicion or evidence is needed to open a check.",
        3: "A check may cover the whole return or one aspect.",
        4: "HMRC decides who carries out the check."
      },
      why: "HMRC may open a check at random or on risk, without giving a reason, into all or part of a return.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-05", o: "a5a", type: "mc", marks: 2, diff: 2,
      stem: "Brevond Co, a company with no group, files its return for the year ended 31 March 2026 on 30 November 2026, before the filing date. What is the last date on which HMRC can give notice of a compliance check?",
      options: ["31 March 2027", "30 November 2027", "31 March 2028", "31 January 2028"],
      answer: 1,
      wrong: {
        0: "This is the filing date, not the check limit.",
        2: "The 12 months run from the day of filing, not from the filing date.",
        3: "31 January is an individuals' date and is not used here."
      },
      why: "For a single company's return filed on time, notice must be given within 12 months of the day it was filed.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-06", o: "a5a", type: "mc", marks: 2, diff: 2,
      stem: "HMRC opened a compliance check into Imelda Royce's return 14 months ago. She has supplied everything asked for, but HMRC has not closed the check. What can she do?",
      options: [
        "Nothing until HMRC chooses to close it",
        "Treat the check as closed after 12 months",
        "Apply to the First-tier Tribunal for a direction that HMRC close it",
        "Appeal to the Supreme Court"
      ],
      answer: 2,
      wrong: {
        0: "The taxpayer has a remedy if a check drags on.",
        1: "A check does not end automatically.",
        3: "The Supreme Court hears appeals on law from the Court of Appeal, not requests to close checks."
      },
      why: "A taxpayer may apply to the First-tier Tribunal, which can direct HMRC to issue a closure notice unless HMRC has reasonable grounds to continue.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-07", o: "a5a", type: "mc", marks: 2, diff: 2,
      stem: "HMRC issues Bilal Qureshi a closure notice that amends his return and increases his tax. He disagrees. What should he do?",
      options: [
        "Appeal in writing to HMRC within 30 days",
        "Refile the original return and ask HMRC to accept it",
        "Wait for HMRC to open a second check",
        "Ask his Member of Parliament to cancel the notice for him"
      ],
      answer: 0,
      wrong: {
        1: "Refiling does not undo an amendment made by a closure notice.",
        2: "The disagreement is settled through an appeal, not another check.",
        3: "Members of Parliament cannot cancel an HMRC notice."
      },
      why: "Amendments in a closure notice can be appealed against in writing within 30 days.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-08", o: "a5a", type: "mc", marks: 2, diff: 2,
      stem: "After the compliance check window has closed, HMRC discovers that Perrin Shaw carelessly understated his income for 2025/26. What is the last date for a discovery assessment?",
      options: ["5 April 2030", "31 January 2032", "5 April 2046", "5 April 2032"],
      answer: 3,
      wrong: {
        0: "4 years is the limit where the taxpayer was neither careless nor deliberate.",
        1: "Discovery limits run from the end of the tax year, not from 31 January.",
        2: "20 years is for deliberate behaviour."
      },
      why: "Where the loss is due to careless behaviour, the limit is 6 years from the end of the tax year: 5 April 2032.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-09", o: "a5a", type: "mc", marks: 2, diff: 2,
      stem: "Calvenor Co deliberately understated its profits for the year ended 31 December 2025. What is the last date for HMRC to make a discovery assessment?",
      options: ["31 December 2031", "31 December 2045", "31 December 2029", "5 April 2046"],
      answer: 1,
      wrong: {
        0: "6 years is the limit for careless behaviour.",
        2: "4 years is the normal limit.",
        3: "A company's limit runs from the end of its accounting period, not a tax year."
      },
      why: "For deliberate behaviour the limit is 20 years from the end of the accounting period.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-10", o: "a5a", type: "match", marks: 2, diff: 3,
      stem: "All of the following concern the tax year 2025/26. For each, choose the last date.",
      rows: [
        "Discovery assessment where the taxpayer took reasonable care but HMRC could not have known of the loss",
        "Discovery assessment for a deliberate understatement",
        "Notice of a check into a return filed on 31 January 2027",
        "Discovery assessment for a careless understatement"
      ],
      cols: ["31 January 2028", "5 April 2030", "5 April 2032", "5 April 2046"],
      answer: [1, 3, 0, 2],
      why: "Discovery: 4 years normally, 6 careless, 20 deliberate, from 5 April 2026. A return filed on 31 January 2027 is on time, so the check window is 12 months from that day.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-11", o: "a5a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) HMRC can open a compliance check even if it has no reason to suspect an error. (2) Once the compliance check window has closed, HMRC can never collect further tax for that year. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: a discovery assessment may still be made.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is correct: checks may be random."
      },
      why: "Checks need no suspicion. After the window, a discovery assessment can recover tax lost through careless or deliberate behaviour or missing information.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-12", o: "a5a", type: "mc", marks: 2, diff: 3,
      stem: "During a compliance check, HMRC issues Tomasz Wierzba an information notice. Against which part of it can Tomasz NOT appeal?",
      options: [
        "A request for documents not reasonably required",
        "A request for documents older than the law requires",
        "A request for information about his private holidays",
        "A requirement to produce his statutory records"
      ],
      answer: 3,
      wrong: {
        0: "He may appeal against a request for documents not reasonably required.",
        1: "He may challenge a request beyond what he must keep or is reasonably needed.",
        2: "He may appeal if the information is not reasonably required to check his return."
      },
      why: "A taxpayer may appeal against an information notice, except where it requires statutory records, which he must keep and produce.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-13", o: "a5a", type: "mc", marks: 2, diff: 1,
      stem: "A compliance check ends when HMRC issues a ________ notice. Which word correctly completes this sentence?",
      options: ["determination", "closure", "discovery", "penalty"],
      answer: 1,
      wrong: {
        0: "A determination is made when no return is filed.",
        2: "A discovery assessment is made outside a check.",
        3: "A penalty notice charges a penalty; it does not end a check."
      },
      why: "The closure notice states HMRC's conclusions and any amendment to the return, and ends the check.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-14", o: "a5a", type: "mc", marks: 2, diff: 3,
      stem: "The compliance check window for Thea Vance's 2025/26 return has closed. In which case can HMRC NOT make a discovery assessment?",
      options: [
        "Tax was lost because Thea was careless",
        "Tax was lost because Thea acted deliberately",
        "Thea took reasonable care and disclosed the point fully, and HMRC now takes a different view",
        "The officer could not reasonably have known of the loss from what Thea told HMRC in her return"
      ],
      answer: 2,
      wrong: {
        0: "Careless behaviour allows discovery, within 6 years.",
        1: "Deliberate behaviour allows discovery, within 20 years.",
        3: "Missing information allows discovery, within 4 years."
      },
      why: "With reasonable care and full disclosure, HMRC had its chance in the check window; a change of view later is not a discovery it can act on.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-15", o: "a5a", type: "mc", marks: 2, diff: 1,
      stem: "Seren Lusk files her 2025/26 return on paper on 30 June 2026. What is the last date on which HMRC can give notice of a compliance check?",
      options: ["30 June 2027", "31 October 2027", "31 July 2027", "31 January 2028"],
      answer: 0,
      wrong: {
        1: "The 12 months run from the day of filing, not from the paper filing date.",
        2: "The quarter day rule applies only to late returns.",
        3: "This is the amendment deadline for an online return, not the check window."
      },
      why: "The return was filed on time, so HMRC has 12 months from the day it was filed.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-01", o: "a5b", type: "mc", marks: 2, diff: 1,
      stem: "Nkechi Eze receives an HMRC decision she disagrees with. Within what period must she appeal?",
      options: ["45 days", "60 days", "30 days", "12 months"],
      answer: 2,
      wrong: {
        0: "45 days is the normal time HMRC takes to complete an internal review.",
        1: "There is no 60-day appeal period.",
        3: "12 months is the amendment window, not the appeal period."
      },
      why: "An appeal must be made in writing to HMRC within 30 days of the decision, stating the grounds.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-02", o: "a5b", type: "mc", marks: 2, diff: 2,
      stem: "Sunniva Brekke accepts HMRC's offer of an internal review of a disputed decision. Which statement about the review is correct?",
      options: [
        "It is carried out by the officer who made the decision",
        "It is carried out by the First-tier Tribunal",
        "It is normally completed within 45 days",
        "It removes her right to go to the tribunal"
      ],
      answer: 2,
      wrong: {
        0: "The reviewer is an HMRC officer not involved in the decision.",
        1: "A review is internal to HMRC; the tribunal is separate.",
        3: "She may still go to the tribunal after the review."
      },
      why: "An internal review is done by an HMRC officer not previously involved and is normally completed within 45 days.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-03", o: "a5b", type: "mc", marks: 2, diff: 2,
      stem: "HMRC's internal review upholds the decision Farida Haidari disputes. How long does she have to notify her appeal to the First-tier Tribunal?",
      options: ["14 days", "30 days", "45 days", "12 months"],
      answer: 1,
      wrong: {
        0: "There is no 14-day limit.",
        2: "45 days is the review period, not the time to go to the tribunal.",
        3: "There is no 12-month period after a review."
      },
      why: "After the review's conclusion, the taxpayer has 30 days to notify the appeal to the tribunal.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-04", o: "a5b", type: "mr", marks: 2, diff: 1,
      stem: "Kwame Asante has appealed to HMRC against an amendment, and the two sides cannot agree. Which TWO routes are open to him?",
      options: [
        "Ask for an internal review by HMRC",
        "Notify his appeal to the First-tier Tribunal",
        "Appeal directly to the Supreme Court",
        "Ask HM Treasury to decide the case",
        "Ask Parliament to change the decision"
      ],
      answer: [0, 1],
      wrong: {
        2: "The Supreme Court is the last step, reached only on appeal from the Court of Appeal.",
        3: "The Treasury does not decide individual cases.",
        4: "Parliament makes law; it does not decide individual disputes."
      },
      why: "After appealing, a taxpayer may take an internal review or go to the First-tier Tribunal.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-05", o: "a5b", type: "match", marks: 2, diff: 2,
      stem: "For each description, choose the court or tribunal.",
      rows: [
        "Hears appeals on points of law from the First-tier Tribunal",
        "Hears most tax appeals in the first instance",
        "The final court of appeal",
        "Hears appeals from the Upper Tribunal"
      ],
      cols: ["First-tier Tribunal", "Upper Tribunal", "Court of Appeal", "Supreme Court"],
      answer: [1, 0, 3, 2],
      why: "The First-tier Tribunal hears appeals first; the Upper Tribunal hears appeals on law from it; the Court of Appeal hears appeals from the Upper Tribunal; the Supreme Court is the last step.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-06", o: "a5b", type: "num", marks: 2, diff: 2,
      stem: "An HMRC amendment increases Noor Haddad's tax by £15,600. She disputes £10,500 of it and appeals, and HMRC agrees to postpone the disputed amount. How much of the extra tax must Noor pay by the normal due date? Give your answer to the nearest £.",
      answer: { value: 5100, dp: 0, unit: "£" },
      steps: ["Disputed tax of £10,500 is postponed.", "Undisputed tax due on time = £15,600 - £10,500 = £5,100."],
      why: "Only disputed tax can be postponed; tax the taxpayer accepts is paid by the normal due date.",
      rev: ['solve', 'fact']
    },
    {
      id: "a5b-07", o: "a5b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) An appeal from the First-tier Tribunal to the Upper Tribunal can be made on a point of law. (2) The Upper Tribunal rehears the facts of every case appealed to it. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: appeals to the Upper Tribunal are on points of law.",
        2: "Statement 2 is wrong, so both cannot be correct.",
        3: "Statement 1 is correct."
      },
      why: "The First-tier Tribunal decides the facts; appeal to the Upper Tribunal lies on a point of law.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-08", o: "a5b", type: "mc", marks: 2, diff: 2,
      stem: "The First-tier Tribunal treats Lumivar Co's appeal as a complex case. Where may it be heard instead?",
      options: ["The Upper Tribunal", "The Court of Appeal", "An HMRC internal review", "The Supreme Court"],
      answer: 0,
      wrong: {
        1: "The Court of Appeal hears appeals from the Upper Tribunal, not first hearings.",
        2: "A review is HMRC's own; it is not a court or tribunal.",
        3: "The Supreme Court hears only final appeals."
      },
      why: "A case allocated as complex may be transferred to the Upper Tribunal to be heard there first.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-09", o: "a5b", type: "mc", marks: 2, diff: 1,
      stem: "Decisions of the ________ Tribunal on points of law are binding on the First-tier Tribunal. Which word correctly completes this sentence?",
      options: ["First-tier", "Lower", "Upper", "Employment"],
      answer: 2,
      wrong: {
        0: "First-tier decisions do not bind other tribunals.",
        1: "There is no Lower Tribunal for tax.",
        3: "The Employment Tribunal does not hear tax appeals."
      },
      why: "The Upper Tribunal is a superior court of record: its decisions set precedent for the First-tier Tribunal.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-10", o: "a5b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about the First-tier Tribunal is NOT correct?",
      options: [
        "It is independent of HMRC",
        "It hears most tax appeals first",
        "Its decisions bind other tribunals as precedent",
        "A taxpayer may go to it after an internal review"
      ],
      answer: 2,
      wrong: {
        0: "It is a judicial body, independent of HMRC.",
        1: "Most appeals start there.",
        3: "A taxpayer can notify it within 30 days of a review's conclusion."
      },
      why: "First-tier decisions apply to the case decided; binding precedent comes from the Upper Tribunal and the courts.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-11", o: "a5b", type: "mc", marks: 2, diff: 1,
      stem: "Ilinca Dobrescu receives a penalty notice for filing her income tax return late and wants to appeal. To whom does she first send her appeal?",
      options: ["The First-tier Tribunal", "HMRC", "The Upper Tribunal", "HM Treasury"],
      answer: 1,
      wrong: {
        0: "The tribunal is notified later, if HMRC and the taxpayer do not settle.",
        2: "The Upper Tribunal hears appeals on law from the First-tier Tribunal.",
        3: "The Treasury does not handle individual appeals."
      },
      why: "An appeal on a direct tax, such as an income tax penalty, is first made in writing to HMRC within 30 days. Only indirect taxes such as VAT go straight to the tribunal.",
      rev: ['solve', 'fact']
    },
    {
      id: "a5b-12", o: "a5b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about tax appeals true or false?",
      rows: [
        "An appeal against an HMRC decision must normally be made within 30 days.",
        "A taxpayer must have an internal review before going to the tribunal.",
        "An appeal must state the grounds on which it is made.",
        "All the tax in an assessment can be postponed while it is appealed."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Appeals are made within 30 days, with grounds. A review is optional, and only the disputed tax can be postponed.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-13", o: "a5b", type: "mc", marks: 2, diff: 2,
      stem: "Ronan Teague and HMRC are stuck on a dispute. HMRC offers a process in which a trained HMRC facilitator, not involved in the case, helps them reach agreement. What is this called?",
      options: ["A compliance check", "A closure notice", "A discovery assessment", "Alternative dispute resolution"],
      answer: 3,
      wrong: {
        0: "A compliance check is HMRC's enquiry into a return.",
        1: "A closure notice ends a check.",
        2: "A discovery assessment collects tax found to be lost."
      },
      why: "Alternative dispute resolution uses an impartial HMRC facilitator to help both sides settle without a tribunal hearing.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-14", o: "a5b", type: "mc", marks: 2, diff: 3,
      stem: "Lucía Benítez postpones £7,400 of disputed tax and later loses her appeal. How is the £7,400 treated?",
      options: [
        "It becomes due with no interest, as payment was postponed",
        "It is cancelled because it was postponed",
        "It becomes due with interest only from the tribunal's decision",
        "It becomes due with interest from the original due date"
      ],
      answer: 3,
      wrong: {
        0: "Postponement delays payment but does not stop interest.",
        1: "Postponement does not cancel tax.",
        2: "Interest runs from the date the tax was first due."
      },
      why: "Postponed tax that turns out to be due carries interest from its original due date.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-15", o: "a5b", type: "mc", marks: 2, diff: 2,
      stem: "Joaquín Ibarra loses his appeal on a point of law at the Upper Tribunal. Where may he appeal next?",
      options: ["The First-tier Tribunal", "The Court of Appeal", "HMRC internal review", "The GAAR Advisory Panel"],
      answer: 1,
      wrong: {
        0: "The First-tier Tribunal is below the Upper Tribunal.",
        2: "A review is an early step in the process, not an appeal from a tribunal.",
        3: "The Panel gives opinions on GAAR cases; it does not hear appeals."
      },
      why: "Appeals from the Upper Tribunal go to the Court of Appeal, and from there to the Supreme Court.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-16", o: "a5b", type: "mc", marks: 2, diff: 2,
      stem: "Tamsin Okoro runs a bakery as a sole trader and is registered for VAT. In 2026 HMRC makes three decisions she disputes: (1) a closure notice amending her 2024/25 income tax return, (2) an assessment of VAT underpaid for the quarter to 30 June 2026, and (3) a penalty for an error in one of her VAT returns. Which of these does she appeal directly to the First-tier Tribunal, rather than first to HMRC?",
      options: ["(1) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
      answer: 2,
      wrong: {
        "0": "This reverses the rule: the income tax amendment is the one appealed first to HMRC.",
        "1": "The income tax decision goes first to HMRC; only the VAT decisions go straight to the tribunal.",
        "3": "The income tax amendment is a direct tax decision, appealed in writing to HMRC within 30 days."
      },
      why: "Appeals on indirect taxes such as VAT, including VAT penalties, go directly to the First-tier Tribunal. A direct tax decision such as an income tax amendment is appealed first to HMRC.",
      rev: ['solve', 'fact']
    },
    {
      id: "a5b-17", o: "a5b", type: "mc", marks: 2, diff: 1,
      stem: "An appeal against a VAT assessment is made ________. Which words correctly complete this sentence?",
      options: ["in writing to HMRC within 30 days", "to HMRC within 45 days of the decision", "directly to the Upper Tribunal on appeal", "directly to the First-tier Tribunal"],
      answer: 3,
      wrong: {
        "0": "This is the route for direct taxes such as income tax, not for VAT.",
        "1": "45 days is the normal length of an internal review, not an appeal period.",
        "2": "The Upper Tribunal hears appeals on points of law from the First-tier Tribunal."
      },
      why: "Appeals on indirect taxes, such as VAT, go directly to the First-tier Tribunal instead of first to HMRC.",
      rev: ['solve', 'fact']
    },
    {
      id: "a5b-18", o: "a5b", type: "match", marks: 2, diff: 2,
      stem: "Kenji Arakawa, a VAT-registered sole trader, disputes both an HMRC amendment to his income tax return and a penalty for registering late for VAT. His adviser makes four statements about the routes his appeals will take. Is each statement true or false?",
      rows: ["An appeal against an amendment to an income tax return is made first to HMRC.", "An appeal against a penalty for late VAT registration goes directly to the First-tier Tribunal.", "A VAT appeal decided by the First-tier Tribunal may go on to the Upper Tribunal on a point of law.", "A taxpayer appealing against an income tax amendment may apply to postpone the disputed tax."],
      cols: ["True", "False"],
      answer: [0, 0, 0, 0],
      why: "All four are true: direct tax appeals go first to HMRC, indirect tax (VAT) appeals straight to the tribunal; appeals on law go on to the Upper Tribunal; disputed direct tax can be postponed.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-a5-01", area: "a",
      o: ["a5a", "a5b"],
      scenario: "Perpetua Lowe files her 2025/26 return online on 18 November 2026. On 2 September 2027 HMRC gives notice of a compliance check into her rental income and asks for documents. On 10 March 2028 HMRC issues a closure notice amending her return, which adds £4,200 to her tax. Perpetua accepts £1,200 of the increase but disputes the other £3,000.",
      items: [
        {
          id: "mtq-a5-01-1", type: "mc", marks: 2, diff: 1,
          stem: "Was HMRC's notice of the compliance check given in time?",
          options: [
            "No: the window closed on 31 January 2027",
            "No: the window closed on 31 July 2027",
            "Yes: the window ran until 18 November 2027",
            "Yes: HMRC may open a check at any time"
          ],
          answer: 2,
          wrong: {
            0: "31 January 2027 is the filing date, not the end of the window.",
            1: "The quarter day rule is for late returns.",
            3: "There is a time limit: 12 months from filing for an on-time return."
          },
          why: "Her return was filed on time, so HMRC could give notice until 12 months after the day of filing: 18 November 2027.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a5-01-2", type: "mc", marks: 2, diff: 3,
          stem: "Suppose instead that Perpetua had filed her 2025/26 return late, on 20 March 2027. What would have been the last date for HMRC's notice?",
          options: ["20 March 2028", "30 April 2028", "31 January 2028", "31 July 2028"],
          answer: 1,
          wrong: {
            0: "For a late return the limit is a quarter day, not the anniversary itself.",
            2: "This quarter day comes before the first anniversary of filing.",
            3: "31 July 2028 is a later quarter day; 30 April 2028 comes first after the anniversary."
          },
          why: "For a late return, the window runs to the quarter day after the first anniversary of filing: 30 April 2028.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a5-01-3", type: "mc", marks: 2, diff: 1,
          stem: "How must Perpetua challenge the amendment in the closure notice?",
          options: [
            "By appealing in writing to HMRC within 30 days, stating her grounds",
            "By notifying the Upper Tribunal within 45 days of the closure notice",
            "By filing a new return for 2025/26",
            "By asking HMRC to open a second compliance check into her return"
          ],
          answer: 0,
          wrong: {
            1: "The appeal goes first to HMRC, and the Upper Tribunal deals mainly with points of law on appeal.",
            2: "A new return does not undo a closure notice amendment.",
            3: "A second check is not the way to dispute a conclusion."
          },
          why: "An amendment in a closure notice is appealed against in writing to HMRC within 30 days, with grounds.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-a5-01-4", type: "mc", marks: 2, diff: 2,
          stem: "Perpetua does not want to pay the disputed £3,000 until her appeal is settled. What must she do?",
          options: [
            "Apply to HMRC to postpone payment of the disputed tax",
            "Nothing: making an appeal postpones all of the extra tax",
            "Pay the £3,000 to the First-tier Tribunal to hold",
            "Ask for an internal review, which suspends the whole £4,200"
          ],
          answer: 0,
          wrong: {
            1: "An appeal does not postpone tax by itself; she must apply, and only the disputed part can be postponed.",
            2: "The tribunal does not hold tax; tax is paid to HMRC.",
            3: "A review does not suspend payment, and the £1,200 she accepts is due on time in any case."
          },
          why: "A taxpayer who appeals may apply to postpone the disputed tax; the £1,200 she accepts is still paid by its normal due date.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a5-01-5", type: "mr", marks: 2, diff: 2,
          stem: "Perpetua and HMRC cannot settle the £3,000. Which TWO statements about what happens next are correct?",
          options: [
            "She may accept an internal review by an HMRC officer not involved in the case",
            "She may notify her appeal to the First-tier Tribunal instead of having a review",
            "She must take an internal review before any tribunal will hear her",
            "Her appeal goes first to the Upper Tribunal",
            "If she loses, the £3,000 carries no interest because it was postponed"
          ],
          answer: [0, 1],
          wrong: {
            2: "A review is optional.",
            3: "Appeals start at the First-tier Tribunal.",
            4: "Postponed tax found due carries interest from its original due date."
          },
          why: "After an appeal, the taxpayer chooses an internal review or the First-tier Tribunal.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
