// ACCA LW part D2: Partnerships. Original content (see acca/tools/FORMAT.md).
(window.ACCA_LW_DATA = window.ACCA_LW_DATA || {}).d2 = {
  lessons: {
    d2a: {
      cap: "Kinds of partnership",
      tldr: "Ordinary partners are fully liable; limited partners risk only capital; an LLP is a body corporate whose members' liability is limited.",
      icon: "people",
      points: [
        { h: "What a partnership is", t: "A **partnership** is the relationship between persons who **carry on a business in common with a view of profit**. Two or more people are needed; one person in business alone is a sole trader." },
        { h: "Which law governs it", t: "Partnerships are governed by **general partnership law**, by **contract law** (the partners' own agreement) and by **agency law**, because each partner acts as an agent of the firm and of the other partners." },
        { h: "Ordinary partnership", t: "In an **ordinary (general) partnership** every partner has **unlimited liability**: each can be made to pay the firm's debts from their **own assets** if the firm's assets run out. No registration is needed to form one." },
        { h: "Limited partnership", t: "A **limited partnership** has at least one **general partner** with unlimited liability and one or more **limited partners**, whose liability is limited to the **capital they agreed to contribute**. It must be **registered** to exist as such." },
        { h: "The limited partner's bargain", t: "A limited partner must **not take part in managing** the business and has **no power to bind the firm**. One who does take part in management becomes liable for the firm's debts **like a general partner** while doing so." },
        { h: "Capital stays in", t: "A limited partner may **not withdraw** the capital contributed while still a partner. If capital is taken back, the limited partner stays liable up to the amount withdrawn." },
        { h: "Other differences", t: "Usually the **death or bankruptcy** of a limited partner does not end a limited partnership, and a limited partner cannot end the firm by giving notice. A limited partner's share may pass to another with the general partners' consent." },
        { h: "Limited liability partnership", t: "An **LLP** is a **body corporate**, a person separate from its members, formed by **registration**. It needs at least **two members**, and two **designated members** file its accounts and returns. Members risk only their **capital**: the LLP owes its debts." }
      ],
      visual: {
        kind: "compare", title: "Ordinary and limited partnerships, and the LLP",
        cols: ["Ordinary partnership", "Limited partnership", "LLP"],
        rows: [
          { h: "Liability", cells: ["Every partner unlimited", "General partners unlimited, limited partners to capital", "The LLP owes its debts; members risk capital"] },
          { h: "Formation", cells: ["No registration needed", "Must be registered", "Registered with the Registrar"] },
          { h: "Management", cells: ["Every partner may take part", "General partners only", "Every member may take part"] },
          { h: "Power to bind firm", cells: ["Every partner is an agent", "Limited partners cannot bind it", "Every member is the LLP's agent"] },
          { h: "Minimum partners", cells: ["Two partners", "One general and one limited", "Two members, two of them designated"] },
          { h: "Legal person", cells: ["No", "No", "Yes, a body corporate"] }
        ]
      },
      terms: [
        { t: "Partnership", d: "The relationship between persons carrying on a business in common with a view of profit." },
        { t: "Unlimited liability", d: "Personal liability for all the debts of a business, payable from a person's own assets." },
        { t: "General partner", d: "A partner with unlimited liability who may manage the firm and bind it." },
        { t: "Limited partner", d: "A partner in a registered limited partnership whose liability is limited to the capital contributed and who may not manage the firm." },
        { t: "Limited partnership", d: "A registered partnership with at least one general partner and at least one limited partner." }
      ],
      example: {
        scenario: "Ottilie Brandt puts capital into a registered limited partnership run by Corwin Fell, its general partner. Ottilie starts negotiating supply contracts and hiring staff. The firm later fails owing far more than its assets.",
        steps: [
          "Corwin is a general partner, so he is liable for all the firm's debts without limit.",
          "Ottilie is a limited partner, so as a rule she risks only the capital she contributed.",
          "But she took part in managing the business, which a limited partner must not do.",
          "While she managed, she is liable for the firm's debts like a general partner."
        ],
        answer: "Ottilie loses the protection of limited liability for debts incurred while she was managing the firm."
      },
      traps: [
        { wrong: "A limited partnership has no partner with unlimited liability.", right: "It must have at least one general partner whose liability is unlimited." },
        { wrong: "A limited partner may manage the firm as long as liability stays limited.", right: "Taking part in management makes the limited partner liable like a general partner." },
        { wrong: "An ordinary partnership must be registered.", right: "It can arise with no formality at all; the limited partnership is the one that is registered." },
        { wrong: "Limited partners can bind the firm in contracts.", right: "A limited partner is not an agent of the firm and has no power to bind it." },
        { wrong: "An LLP is a partnership with a registered name.", right: "It is a body corporate with its own legal personality; the LLP, not its members, owes its debts." },
        { wrong: "As in a limited partnership, some LLP members may not manage.", right: "Every LLP member may take part in management; designated members carry the filing duties." }
      ],
      check: {
        q: "In an ordinary partnership, how far is each partner liable for the firm's debts?",
        options: ["Up to their capital only", "Without limit", "Not at all"],
        answer: 1,
        why: "Every partner in an ordinary partnership has unlimited liability, so their own assets can be taken to pay the firm's debts."
      }
    },
    d2b: {
      cap: "Forming a partnership",
      tldr: "A partnership arises from the facts, with no formality; the partnership agreement sets the terms, and default rules fill any gap.",
      icon: "handshake",
      points: [
        { h: "No formality", t: "An ordinary partnership can be formed **without any formality**: by a written deed, by spoken agreement or simply **by conduct**. What matters is whether the facts show a business carried on in common with a view of profit." },
        { h: "Three elements", t: "There must be (1) a **business** (any trade, occupation or profession), (2) carried on **in common** by the partners, and (3) **with a view of profit**. A plan to make a profit is enough, even if none is made." },
        { h: "Profit sharing as evidence", t: "Sharing profits is **strong evidence** of a partnership but **not conclusive** (Cox v Hickman). Sharing gross returns, being paid a share of profits as wages, or as interest on a loan, does not by itself make someone a partner." },
        { h: "The partnership agreement", t: "Partners usually set their terms in a **partnership agreement**: the firm's name and business, capital, how **profits and losses** are shared, salaries and drawings, **management** and voting, admitting, **retiring** and **expelling** partners, and how the firm ends." },
        { h: "Default rules", t: "Where the agreement is **silent**, partnership law fills the gap: partners share **profits equally**, whatever capital each put in, bear **losses** in the same shares, may all **take part in management**, receive **no salary** and no interest on capital." },
        { h: "Decisions", t: "Ordinary matters are settled by a **majority** of partners. Changing the **nature of the business** or **admitting a new partner** needs **every partner's consent**. A partner can be **expelled** only if the agreement allows it." },
        { h: "Duties to each other", t: "Partners owe each other the **utmost good faith**: they must give true accounts and full information, hand over any **private profit** made from firm business and not run a **competing business** without consent." }
      ],
      visual: {
        kind: "flow", title: "Is there a partnership?",
        steps: [
          { h: "A business", t: "Any trade, occupation or profession" },
          { h: "Carried on in common", t: "The persons run it together, not one for another" },
          { h: "With a view of profit", t: "An aim of profit is enough, even with none made" },
          { h: "Partnership exists", t: "Terms from the agreement; default rules fill gaps" }
        ]
      },
      terms: [
        { t: "Partnership agreement", d: "The contract between partners setting out how their firm is run, financed and ended." },
        { t: "Default rules", d: "The terms partnership law supplies where the partners' agreement says nothing." },
        { t: "Utmost good faith", d: "The duty of complete honesty and openness that partners owe one another." },
        { t: "Partnership at will", d: "A partnership with no fixed term, which any partner may end by notice." }
      ],
      example: {
        scenario: "Wendell Arkwright and Pippa Sorrel start mending bicycles together in a rented shed, agree nothing in writing and split what is left after costs. After a year Wendell says they were never partners, and that he is owed two thirds of the profits because he works longer hours.",
        steps: [
          "Business: mending bicycles is a trade.",
          "In common: they run it together and share the profit after costs.",
          "View of profit: they aim to make money from it.",
          "Formality: none is needed, so the lack of a written agreement does not matter.",
          "Profit shares: with no agreement on shares, the default rule is equal shares."
        ],
        answer: "Wendell and Pippa are partners, and without any agreement to the contrary they share the profits equally."
      },
      traps: [
        { wrong: "A partnership needs a written agreement.", right: "It can arise by spoken agreement or by conduct alone." },
        { wrong: "Anyone who shares profits is a partner.", right: "Profit sharing is strong evidence but not conclusive; the whole facts decide." },
        { wrong: "Profits follow the capital each partner put in.", right: "Without an agreement, profits are shared equally, whatever capital each partner put in." },
        { wrong: "A majority can admit a new partner.", right: "Admitting a partner needs the consent of every existing partner." },
        { wrong: "Partners are paid a salary for their work.", right: "No partner is entitled to a salary unless the agreement provides one." }
      ],
      check: {
        q: "Which of these is needed to form an ordinary partnership?",
        options: ["Registration with a public registry", "A business carried on in common with a view of profit", "A written deed signed by all partners"],
        answer: 1,
        why: "An ordinary partnership needs no formality; it exists whenever persons carry on a business in common with a view of profit."
      }
    },
    d2c: {
      cap: "Partners as agents",
      tldr: "Each partner is the firm's agent and binds it for acts in the usual course of its business, unless the other party knows of a limit.",
      icon: "law",
      points: [
        { h: "Every partner an agent", t: "Each partner is an **agent of the firm** and of the **other partners** for the purposes of the business. A contract a partner makes with authority binds the **firm and every partner**." },
        { h: "Actual authority", t: "A partner has **actual authority** given by the agreement or by the other partners, **express** (stated) or **implied** (needed to do the job). Acting within it always binds the firm." },
        { h: "Usual (apparent) authority", t: "A partner also binds the firm when acting in the **usual way** of business of the **kind carried on by the firm**, even if the agreement forbids the act, unless the exception below applies." },
        { h: "The exception", t: "The firm is **not** bound where the partner had **no actual authority** and the third party **knew** that, or did **not know or believe** the person was a partner." },
        { h: "Mercantile Credit v Garrod", t: "A partner in a garage firm sold a car without the other partner's consent and against their agreement. Selling cars is **usual for a garage**, so the **firm was bound** and the other partner liable." },
        { h: "Trading or professional", t: "A partner in a **trading** firm (one that buys and sells) has implied power to **borrow** on the firm's credit and give security. In a **non-trading** firm, such as accountants, there is usually **no implied power to borrow**." },
        { h: "Wrongs and the inside account", t: "The firm is liable for **wrongs** a partner commits in the **ordinary course** of its business. A partner who binds the firm while breaking the agreement must **indemnify** the other partners for their loss." }
      ],
      visual: {
        kind: "flow", title: "Does the partner bind the firm?",
        steps: [
          { h: "Actual authority?", t: "Yes: the firm is bound" },
          { h: "If not, usual business?", t: "Is the act usual for a firm of this kind?" },
          { h: "Third party's knowledge", t: "Knew of no limit and believed the person a partner" },
          { h: "Firm bound", t: "Firm liable outside; the partner must indemnify the others" }
        ]
      },
      terms: [
        { t: "Actual authority", d: "Authority the partners have in fact given a partner, expressly or by implication." },
        { t: "Usual authority", d: "The power a partner appears to have to do what is usual in a firm of that kind." },
        { t: "Trading partnership", d: "A firm whose business is buying and selling, whose partners may borrow on its credit." },
        { t: "Indemnify", d: "To make good another person's loss." }
      ],
      example: {
        scenario: "Hollin & Drew is a firm of builders' merchants. Its agreement says no partner may order stock above 10,000 without the others' consent. Rafe Hollin orders 25,000 of timber from Tilbury Mills, which knows nothing of the limit, and his partner Juno Drew refuses to pay.",
        steps: [
          "Actual authority: Rafe had none, because the order broke the agreed limit.",
          "Usual business: buying timber stock is usual for builders' merchants.",
          "Third party: Tilbury Mills did not know of the limit and dealt with Rafe as a partner.",
          "So the exception does not apply, and the contract binds the firm.",
          "Inside the firm: Rafe broke the agreement, so he must indemnify Juno for any loss."
        ],
        answer: "Hollin & Drew must pay Tilbury Mills; Juno's remedy is against Rafe, not against the supplier."
      },
      traps: [
        { wrong: "A limit in the agreement always protects the firm.", right: "It binds outsiders only if they know of it; otherwise usual authority still binds the firm." },
        { wrong: "Every partner may borrow on the firm's credit.", right: "That implied power belongs to partners in trading firms, not usually to professional firms." },
        { wrong: "Only the partner who signed is liable.", right: "A contract made with authority binds the firm and so every partner." },
        { wrong: "The firm is never liable for a partner's wrongs.", right: "It is liable for wrongs done in the ordinary course of the firm's business." }
      ],
      check: {
        q: "Whose agent is a partner when acting for the business?",
        options: ["Only the senior partner's", "The firm's and the other partners'", "Nobody's: a partner acts alone"],
        answer: 1,
        why: "Partnership law makes each partner an agent of the firm and of the other partners for the purposes of the business."
      }
    },
    d2d: {
      cap: "Who pays the debts",
      tldr: "Partners answer for debts incurred while they are partners; new partners escape earlier debts, and retiring ones must give notice.",
      icon: "coins",
      points: [
        { h: "The basic rule", t: "Every general partner is liable for **all the firm's debts** incurred **while they are a partner**, without limit. A creditor may claim the whole debt from any one partner, who can then recover the others' shares." },
        { h: "New partners", t: "A new partner is **not liable** for debts the firm incurred **before they joined**, unless they agree to take them on, for example by a **novation** agreed with the creditor." },
        { h: "Retiring partners: old debts", t: "A retiring partner **stays liable** for debts incurred **while a partner**. Retiring does not end that liability; only an agreement with the creditor, such as a **novation**, can release them." },
        { h: "Retiring partners: new debts", t: "A retiring partner may also be liable for debts incurred **after leaving** unless notice is given: **actual notice** to people who dealt with the firm before, and **public notice** for everyone else." },
        { h: "Strangers to the partner", t: "A person who deals with the firm after the retirement and **never knew** the retired partner was a partner cannot hold them liable, even without notice (Tower Cabinet v Ingram)." },
        { h: "Holding out", t: "Someone who **represents themselves**, or **knowingly lets themselves be represented**, as a partner is liable like a partner to anyone who gives the firm **credit on the faith of it**, though they are not really a partner." },
        { h: "Limited partners and the dead", t: "A **limited partner** is liable only up to the **capital contributed**, unless they manage the firm. A partner's **death** ends liability for debts incurred afterwards; the estate stays liable for earlier ones." }
      ],
      visual: {
        kind: "compare", title: "Who is liable for which debts?",
        cols: ["Debts before", "Debts during", "Debts after leaving"],
        rows: [
          { h: "New partner", cells: ["Not liable unless agreed", "Liable", "Not applicable"] },
          { h: "Retiring partner", cells: ["Liable", "Liable", "Liable unless notice is given"] },
          { h: "Limited partner", cells: ["Not liable", "Up to capital contributed", "Not liable"] },
          { h: "Held out as partner", cells: ["Not liable", "Liable to those misled", "Not applicable"] }
        ]
      },
      terms: [
        { t: "Novation", d: "An agreement with a creditor that replaces one debtor with another and releases the first." },
        { t: "Holding out", d: "Representing, or knowingly letting oneself be represented, as a partner, which makes a person liable as one to those who rely on it." },
        { t: "Actual notice", d: "Notice given directly to a particular person, such as a letter to an existing customer." },
        { t: "Public notice", d: "Notice given to the world at large, such as an official announcement." }
      ],
      example: {
        scenario: "Ingrid Moss retires from the firm Moss, Penrose & Vale on 1 March. The firm writes to its regular suppliers and publishes a public notice. In April it buys goods on credit from Calder Paper, a supplier it has used for years, and from Yarrow Ink, a new supplier. The firm cannot pay.",
        steps: [
          "Debts before 1 March: Ingrid stays liable for them as a former partner.",
          "Calder Paper dealt with the firm before, and was given actual notice by letter.",
          "Yarrow Ink is a new supplier; the public notice covers it.",
          "So notice was properly given to both, and Ingrid is not liable for the April debts."
        ],
        answer: "Ingrid is liable only for debts incurred before she retired; correct notice protects her from the April debts."
      },
      traps: [
        { wrong: "A new partner takes on all the firm's existing debts.", right: "A new partner is not liable for earlier debts unless they agree to be." },
        { wrong: "Retiring ends liability for old debts.", right: "Debts incurred while a partner stay with the retiring partner unless the creditor agrees a novation." },
        { wrong: "A public notice is enough for old customers.", right: "Those who dealt with the firm before need actual notice." },
        { wrong: "Only real partners can be liable as partners.", right: "A person held out as a partner can be liable to those who gave credit relying on it." }
      ],
      check: {
        q: "Is a new partner liable for debts the firm ran up before they joined?",
        options: ["Yes, always", "No, unless they agree to take them on", "Only for half of them"],
        answer: 1,
        why: "A new partner answers only for debts incurred while a partner, unless they agree, for example by novation, to take on earlier ones."
      }
    },
    d2e: {
      cap: "Ending a partnership",
      tldr: "A partnership ends by agreement, notice, death, bankruptcy, illegality or court order; its assets then pay creditors before partners.",
      icon: "flag",
      points: [
        { h: "Ending without court", t: "A partnership is **dissolved** when a **fixed term expires**, a **single venture is completed**, a partner gives **notice** (in a partnership at will), or a partner **dies or becomes bankrupt**, unless the agreement says the firm carries on." },
        { h: "Illegality", t: "A partnership is dissolved automatically if its business becomes **illegal** or it becomes unlawful for the partners to carry it on. The partners **cannot agree** to keep it going." },
        { h: "By court order", t: "The court may dissolve the firm where a partner is **permanently unable** to act, **harms the business** or **persistently breaks** the agreement, where the business can only run **at a loss**, or where it is **just and equitable**." },
        { h: "Authority to wind up", t: "After dissolution, each partner's authority **continues only so far as needed to wind up** the firm and finish work already begun. Partners cannot start new business in the firm's name." },
        { h: "Order of payment", t: "The firm's assets are applied in this order: (1) **debts to outside creditors**, (2) **advances** (loans) made by partners beyond their capital, (3) partners' **capital**, (4) any **surplus**, shared in the **profit-sharing ratio**." },
        { h: "Losses", t: "If assets do not cover everything, the **loss**, including a loss of capital, is borne by the partners in the **same shares as profits**, unless they agreed otherwise." },
        { h: "Notice afterwards", t: "Partners should give **notice of the dissolution**, so that outsiders do not go on treating the firm as trading and later hold the partners liable for new debts." }
      ],
      visual: {
        kind: "flow", title: "Order of applying assets on dissolution",
        steps: [
          { h: "1. Outside creditors", t: "Debts and liabilities to people who are not partners" },
          { h: "2. Partners' advances", t: "Loans partners made to the firm beyond capital" },
          { h: "3. Partners' capital", t: "Each partner's capital repaid" },
          { h: "4. Surplus", t: "Shared in the profit-sharing ratio" }
        ]
      },
      terms: [
        { t: "Dissolution", d: "The ending of a partnership, after which its affairs are wound up." },
        { t: "Partner's advance", d: "A loan a partner makes to the firm in addition to the capital they agreed to contribute." },
        { t: "Profit-sharing ratio", d: "The shares in which partners divide profits, and by default bear losses." },
        { t: "Just and equitable", d: "A broad ground on which a court may dissolve a partnership when fairness requires it." }
      ],
      example: {
        scenario: "Thorne & Lisle is dissolved. After selling its assets it holds 90,000. It owes trade suppliers 50,000. Ada Thorne lent the firm 10,000 on top of her capital. Each partner put in 20,000 of capital, and profits are shared equally.",
        steps: [
          "Pay outside creditors first: 90,000 less 50,000 leaves 40,000.",
          "Repay Ada's advance next: 40,000 less 10,000 leaves 30,000.",
          "Capital of 40,000 is due, but only 30,000 is left: a capital loss of 10,000.",
          "The loss is shared like profits, 5,000 each, so each partner receives 15,000 of capital back."
        ],
        answer: "Suppliers are paid in full, Ada gets her loan back, and each partner recovers 15,000 of their 20,000 capital."
      },
      traps: [
        { wrong: "Partners' capital is repaid before outside creditors.", right: "Outside creditors are paid first; capital comes third." },
        { wrong: "A partner's loan ranks with their capital.", right: "Advances are repaid before any capital." },
        { wrong: "Partners can agree to carry on an illegal business.", right: "Illegality dissolves the firm whatever the agreement says." },
        { wrong: "On dissolution all authority ends at once.", right: "Authority continues as far as needed to wind up the firm." },
        { wrong: "Losses are shared in proportion to capital.", right: "By default they are shared like profits." }
      ],
      check: {
        q: "On dissolution, who is paid first from the firm's assets?",
        options: ["The partners' capital", "Outside creditors", "Loans made by partners"],
        answer: 1,
        why: "Debts to outsiders come first, then partners' advances, then capital, then any surplus."
      }
    }
  },
  questions: [
    // d2a: kinds of partnership
    {
      id: "d2a-01", o: "d2a", type: "mc", marks: 1, diff: 1,
      stem: "A partnership is the relationship between persons carrying on a business in common with a view of ________.\nWhich word correctly completes this sentence?",
      options: ["growth", "profit", "trade"],
      answer: 1,
      wrong: { 0: "Growth is not part of the definition; the aim must be profit.", 2: "The business need not be a trade; professions and occupations count too. The aim is profit." },
      why: "Partnership is defined as persons carrying on a business in common with a view of profit. Any business counts, and an aim of profit is needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-02", o: "d2a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is correct about an ordinary partnership?",
      options: ["Each partner is fully liable for the firm's debts", "Only the senior partners are liable for the firm's debts", "Partners are liable only up to the capital they put in"],
      answer: 0,
      wrong: { 1: "Every partner in an ordinary partnership is liable, whatever their seniority.", 2: "Liability limited to capital is possible only for limited partners in a registered limited partnership." },
      why: "In an ordinary (general) partnership each partner has unlimited liability and can be made to pay the firm's debts from their own assets if the firm's assets are not enough.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-03", o: "d2a", type: "mc", marks: 1, diff: 1,
      stem: "A limited partner's liability for the firm's debts is limited to ________.\nWhich words correctly complete this sentence?",
      options: ["the capital they agreed to contribute", "their share of last year's profit", "an equal share of all the debts"],
      answer: 0,
      wrong: { 1: "Liability is measured by capital, not by profit.", 2: "An equal share of all debts would be unlimited liability split between partners, not limited liability." },
      why: "In a limited partnership a limited partner risks only the capital they agreed to put in, as long as they keep out of management.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-04", o: "d2a", type: "mc", marks: 1, diff: 2,
      stem: "What is the least that a limited partnership must have among its partners?",
      options: ["Two limited partners", "One general partner and one limited partner", "One limited partner only"],
      answer: 1,
      wrong: { 0: "A firm of limited partners only would leave no one with unlimited liability, which is not allowed.", 2: "A partnership needs at least two persons, and one must be a general partner." },
      why: "A limited partnership must have at least one general partner with unlimited liability and at least one limited partner.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-05", o: "d2a", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following does NOT apply to a limited partner?",
      options: ["They must not take part in managing the firm", "They may bind the firm in contracts with suppliers", "They may not withdraw their capital while a partner"],
      answer: 1,
      wrong: { 0: "Keeping out of management is the price of a limited partner's limited liability.", 2: "A limited partner must leave the agreed capital in the firm while a partner." },
      why: "In return for limited liability, a limited partner keeps out of management and leaves the agreed capital in the firm. A limited partner is not an agent of the firm; only general partners can bind it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-06", o: "d2a", type: "match", marks: 1, diff: 2,
      stem: "Match each feature to the kind of partnership it describes.",
      rows: [
        "Can be formed with no registration",
        "Must be registered to exist as such",
        "Some partners risk only their capital"
      ],
      cols: ["Ordinary partnership", "Limited partnership"],
      answer: [0, 1, 1],
      why: "An ordinary partnership arises from the facts without formality. A limited partnership must be registered, and its limited partners risk only their capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-07", o: "d2a", type: "mc", marks: 1, diff: 2,
      stem: "Partnership is governed by partnership law, by the partners' agreement and by the law of ________, because each partner acts for the firm.\nWhich word correctly completes this sentence?",
      options: ["trusts", "agency", "insolvency"],
      answer: 1,
      wrong: { 0: "Trust law is not the basis on which a partner acts for the firm.", 2: "Insolvency law matters when a firm fails, but it does not explain why a partner can act for the firm." },
      why: "Each partner is an agent of the firm and of the other partners, so the law of agency governs how partners bind one another.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-08", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about limited partnerships.\n1. A limited partnership must have at least one partner whose liability is unlimited.\n2. A limited partnership can be formed by conduct alone, without registration.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a limited partnership must be registered.", 2: "Only statement 1 is correct; registration is required.", 3: "Statement 1 is correct: there must be at least one general partner." },
      why: "A limited partnership needs at least one general partner with unlimited liability, and it exists as a limited partnership only once registered.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-09", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Senna Ruddock is a limited partner in a registered limited partnership. She begins approving the firm's contracts and directing its staff. The firm later fails. What is the most likely effect of her conduct?",
      options: [
        "None, because her liability was fixed when the firm was registered",
        "She becomes liable for debts incurred while she managed, like a general partner",
        "The limited partnership becomes an ordinary partnership for every partner",
        "She loses her capital but cannot be asked for anything more"
      ],
      answer: 1,
      wrong: { 0: "Limited liability depends on the limited partner keeping out of management.", 2: "Her conduct affects her own liability; it does not turn the firm into an ordinary partnership.", 3: "That is the normal limited position, which she loses by managing." },
      why: "A limited partner who takes part in management is liable for the firm's debts incurred during that time as though a general partner.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-10", o: "d2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about partnerships true or false?",
      rows: [
        "An ordinary partnership needs at least two partners",
        "A limited partner may end the firm by giving notice",
        "The general partners of a limited partnership have unlimited liability",
        "The death of a limited partner does not end a limited partnership"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Partnership needs two or more persons. General partners in a limited partnership are liable without limit. A limited partner cannot dissolve the firm by notice, and their death does not end it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-11", o: "d2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about an ordinary partnership are correct?",
      options: [
        "Every partner may be made to pay the firm's debts from their own assets",
        "It can come into being without any written agreement",
        "Only the partners named on its registration are liable",
        "Partners may choose to limit their liability to their capital",
        "It must have at least one limited partner"
      ],
      answer: [0, 1],
      wrong: { 2: "An ordinary partnership need not be registered, and liability does not depend on registration.", 3: "Limiting liability to capital needs a registered limited partnership.", 4: "Limited partners exist only in a limited partnership." },
      why: "An ordinary partnership arises from the facts without formality, and every partner has unlimited liability for the firm's debts.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-12", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a feature of a limited partner?",
      options: [
        "Liability limited to the capital agreed to be contributed",
        "No right to take part in managing the firm",
        "Power to bind the firm in its usual business",
        "Capital may not be withdrawn while a partner"
      ],
      answer: 2,
      wrong: { 0: "Limited liability is the point of being a limited partner.", 1: "A limited partner must keep out of management.", 3: "The capital contributed must stay in the firm." },
      why: "A limited partner is not an agent of the firm and cannot bind it. That power belongs to the general partners.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-13", o: "d2a", type: "mc", marks: 2, diff: 3,
      stem: "Lorcan Vey contributed 30,000 as a limited partner and kept out of management. He later withdrew 10,000 of it. The firm then failed with large debts. In total, counting both the capital left in the firm and any sum he can be made to pay back, up to what amount is Lorcan liable for the firm's debts?",
      options: ["Nothing, as he is a limited partner", "10,000", "30,000", "Without limit"],
      answer: 2,
      wrong: { 0: "A limited partner is liable up to the capital contributed, not for nothing.", 1: "10,000 is only the part withdrawn; the 20,000 still in the firm is also at risk.", 3: "He did not manage the firm, so his liability stays limited." },
      why: "A limited partner risks the capital contributed. Withdrawing part of it does not reduce that liability: he stays liable up to the 10,000 withdrawn as well as the 20,000 left in, so 30,000 in all.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-14", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Why might an investor choose to become a limited partner rather than an ordinary partner?",
      options: [
        "To avoid any duty to contribute capital to the firm",
        "To take control of the firm's day-to-day management",
        "To gain the power to bind the firm in contracts",
        "To share profits but risk only their capital"
      ],
      answer: 3,
      wrong: { 0: "A limited partner must contribute capital; that capital is what is at risk.", 1: "A limited partner must keep out of management.", 2: "A limited partner cannot bind the firm." },
      why: "A limited partner invests capital and shares profits, but risks only that capital, as long as they keep out of management.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-15", o: "d2a", type: "match", marks: 2, diff: 2,
      stem: "Match each person to the liability they have for the debts of their firm.",
      rows: [
        "A partner in an ordinary partnership",
        "The general partner of a limited partnership",
        "A limited partner who keeps out of management"
      ],
      cols: ["Unlimited", "Limited to capital contributed"],
      answer: [0, 0, 1],
      why: "Partners in an ordinary partnership and general partners in a limited partnership are liable without limit. Only a limited partner who keeps out of management risks no more than their capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-16", o: "d2a", type: "mc", marks: 1, diff: 1,
      stem: "A limited liability partnership is a ________, with a legal personality separate from that of its members.\nWhich words correctly complete this sentence?",
      options: ["sole trader", "body corporate", "general partnership"],
      answer: 1,
      wrong: { 0: "A sole trader is one person in business alone, with no separate personality.", 2: "An ordinary (general) partnership has no legal personality apart from its partners." },
      why: "An LLP is incorporated by registration and is a body corporate: it owns property, makes contracts and owes debts in its own name.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-17", o: "d2a", type: "mc", marks: 1, diff: 1,
      stem: "What is the minimum number of members needed to incorporate a limited liability partnership?",
      options: ["One", "Two", "Seven"],
      answer: 1,
      wrong: { 0: "A single person may form a company, but an LLP needs at least two members.", 2: "Seven is not a requirement for any business form taught here." },
      why: "At least two persons must subscribe to the incorporation document of an LLP, and it must have at least two designated members.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-18", o: "d2a", type: "mc", marks: 1, diff: 1,
      stem: "A limited liability partnership comes into existence by ________ with the Registrar of Companies.\nWhich word(s) correctly complete this sentence?",
      options: ["registration", "a deed between members", "a notice in a newspaper"],
      answer: 0,
      wrong: { 1: "A members' agreement governs the members' relations; it does not create the LLP.", 2: "Advertising the business gives no legal personality." },
      why: "An LLP is formed by delivering an incorporation document to the Registrar and being registered; until then there is no LLP.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-19", o: "d2a", type: "mc", marks: 1, diff: 2,
      stem: "In a limited liability partnership, which members are responsible for filing its accounts and returns with the Registrar?",
      options: ["Every member equally", "Only the limited members", "The designated members"],
      answer: 2,
      wrong: { 0: "The filing duties fall on the designated members, unless every member is designated.", 1: "Limited members belong to a limited partnership, not to an LLP." },
      why: "An LLP must have at least two designated members, who carry duties like a company's officers: signing and filing the accounts and notifying the Registrar of changes.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-20", o: "d2a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a feature of a limited liability partnership?",
      options: ["Separate legal personality", "Registration with the Registrar", "Unlimited liability of members"],
      answer: 2,
      wrong: { 0: "An LLP is a body corporate with its own legal personality.", 1: "An LLP exists only once it is registered." },
      why: "The point of an LLP is that the LLP itself owes its debts, so its members risk only the capital they have contributed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-21", o: "d2a", type: "mc", marks: 1, diff: 2,
      stem: "Felicity Oduya is a member of Brackley Surveyors LLP, which fails owing more than its assets. As a rule, what can Felicity lose?",
      options: ["Her house and savings as well", "Only the capital she put in", "Nothing, not even her capital"],
      answer: 1,
      wrong: { 0: "Personal assets are at risk for partners in an ordinary partnership, not for LLP members.", 2: "Capital contributed belongs to the LLP and goes towards its debts." },
      why: "The LLP, a separate legal person, owes its debts. A member's loss is in general limited to the capital they contributed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-22", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Ravi Menon, a member of Orchard Design LLP, signs a contract for office furniture in the LLP's name, as part of its ordinary business. The supplier knows Ravi is a member. The price has not been paid.\nWho is liable to the supplier?",
      options: [
        "Ravi personally, as the member who signed",
        "The LLP itself, as Ravi acted as its agent",
        "All members jointly, without limit",
        "No one, as LLP contracts need two signatures"
      ],
      answer: 1,
      wrong: { 0: "Ravi contracted for the LLP, a separate person; he is not the buyer.", 2: "Joint unlimited liability belongs to an ordinary partnership, not an LLP.", 3: "No rule requires two members to sign an LLP's ordinary contracts." },
      why: "Every member of an LLP is its agent, so Ravi bound the LLP. As a body corporate, the LLP alone is liable for the price.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-23", o: "d2a", type: "match", marks: 2, diff: 2,
      stem: "Which business form does each statement describe?",
      rows: [
        "A body corporate whose members may all take part in managing it",
        "Every partner is liable without limit, and no registration is needed",
        "Some partners must keep out of management to keep their liability limited",
        "At least two of its members must be designated members"
      ],
      cols: ["Ordinary partnership", "Limited partnership", "LLP"],
      answer: [2, 0, 1, 2],
      why: "Only the LLP is a body corporate with designated members, and all its members may manage. The ordinary partnership needs no registration but leaves every partner fully liable. Limited partners lose protection if they manage.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-24", o: "d2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about limited liability partnerships are correct?",
      options: [
        "An LLP can own property and sue in its own name",
        "Its members are personally liable for its debts without limit",
        "It must file annual accounts with the Registrar",
        "It may be formed with a single member",
        "Only designated members may take part in management"
      ],
      answer: [0, 2],
      wrong: { 1: "The LLP owes its own debts; members risk only their capital.", 3: "At least two members are needed to incorporate an LLP.", 4: "Every member may manage; designated members only carry the filing duties." },
      why: "As a body corporate an LLP owns property and sues in its own name. In return for limited liability it must publish its accounts by filing them with the Registrar.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-25", o: "d2a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements.\n1. If an LLP would otherwise have fewer than two designated members, every member is treated as a designated member.\n2. A limited partner, like an LLP member, may take part in management without losing limited liability.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a limited partner who manages becomes liable like a general partner.", 2: "Statement 2 is wrong, as only LLP members may manage freely.", 3: "Statement 1 is right: the law fills the gap by making every member designated." },
      why: "An LLP always has at least two designated members, if need be all its members. LLP members may manage, but a limited partner who manages loses limited liability while doing so.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-26", o: "d2a", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following true of a limited liability partnership?",
      rows: [
        "It must be registered to exist",
        "The death of a member brings it to an end",
        "Each member is an agent of the LLP",
        "Its name may end in 'Limited' instead of 'LLP'"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "An LLP exists from registration and, as a body corporate, continues whatever happens to its members. Each member is its agent. Its name must end with 'LLP' or 'limited liability partnership'.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-27", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a duty of an LLP's designated members?",
      options: [
        "Signing and filing the annual accounts",
        "Notifying the Registrar of changes in membership",
        "Delivering the annual confirmation statement",
        "Personally guaranteeing the LLP's debts"
      ],
      answer: 3,
      wrong: { 0: "Designated members sign and deliver the LLP's accounts.", 1: "Designated members notify the Registrar of changes such as members joining or leaving.", 2: "Designated members deliver the LLP's confirmation statement each year." },
      why: "Designated members carry the LLP's filing and notice duties, much like a company's officers. Being designated does not make a member liable for the LLP's debts.",
      rev: ['solve', 'fact']
    },

    // d2b: forming a partnership
    {
      id: "d2b-01", o: "d2b", type: "mc", marks: 1, diff: 1,
      stem: "An ordinary partnership can be formed ________.\nWhich words correctly complete this sentence?",
      options: ["only by a signed deed", "only by registration", "without any formality"],
      answer: 2,
      wrong: { 0: "A deed is one way to record the agreement, but it is not required.", 1: "Registration is needed for a limited partnership, not an ordinary one." },
      why: "An ordinary partnership exists whenever persons carry on a business in common with a view of profit, whether they agree in writing, by word of mouth or by conduct.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-02", o: "d2b", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is correct about sharing the profits of a business?",
      options: ["It points to a partnership but is not conclusive", "It is conclusive proof of a partnership", "It has no bearing on whether a partnership exists"],
      answer: 0,
      wrong: { 1: "An employee paid a share of profits is not thereby a partner.", 2: "Profit sharing is strong evidence of a partnership, though not conclusive." },
      why: "Sharing profits points towards a partnership, but the court looks at all the facts (Cox v Hickman). Wages or loan interest paid as a share of profits do not make someone a partner.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-03", o: "d2b", type: "mc", marks: 1, diff: 1,
      stem: "Where the partnership agreement says nothing about profits, the partners share them ________.\nWhich word correctly completes this sentence?",
      options: ["equally", "according to capital", "according to hours worked"],
      answer: 0,
      wrong: { 1: "Capital shares decide profit shares only if the partners agree so.", 2: "Work done does not set profit shares unless agreed." },
      why: "The default rule is that partners share profits equally, whatever capital each put in, and bear losses in the same shares, unless they agree otherwise.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-04", o: "d2b", type: "mc", marks: 1, diff: 2,
      stem: "Without a term in the agreement, a new partner can be admitted only with the consent of ________.\nWhich words correctly complete this sentence?",
      options: ["a majority of partners", "every existing partner", "the senior partner"],
      answer: 1,
      wrong: { 0: "A majority settles ordinary matters, but not admitting a partner.", 2: "No single partner can admit a new partner alone under the default rules." },
      why: "Partnership rests on mutual trust, so the default rule is that no one becomes a partner without every existing partner's consent.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-05", o: "d2b", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT needed for a partnership to exist?",
      options: ["A business carried on in common", "A view of profit", "A profit actually made"],
      answer: 2,
      wrong: { 0: "Partners must carry on a business in common.", 1: "The business must be carried on with a view of profit." },
      why: "A partnership needs a business, carried on in common, with a view of profit. Whether a profit is in fact made does not matter: a loss-making firm can still be a partnership.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-06", o: "d2b", type: "match", marks: 1, diff: 2,
      stem: "Under the default rules, how is each matter decided?",
      rows: [
        "Ordering stationery for the office",
        "Changing the firm's business from catering to car hire",
        "Admitting a new partner"
      ],
      cols: ["Majority of partners", "Every partner's consent"],
      answer: [0, 1, 1],
      why: "Ordinary matters are decided by a majority. A change in the nature of the business and the admission of a new partner need every partner's consent.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-07", o: "d2b", type: "mc", marks: 1, diff: 2,
      stem: "Under the default rules, a partner who works full time in the firm is entitled to ________.\nWhich words correctly complete this sentence?",
      options: ["a salary set by the other partners", "a salary equal to an employee's", "no salary for that work"],
      answer: 2,
      wrong: { 0: "The default rules give no salary; one is paid only if the agreement provides it.", 1: "A partner is not an employee and has no default right to pay." },
      why: "Partners are rewarded through their share of profits. A partner gets a salary only if the agreement provides one.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-08", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A partnership agreement may be made by word of mouth.\n2. Where an agreement is silent, partners share losses in the same proportions as profits.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: losses follow profit shares by default.", 1: "Statement 1 is also correct: no written form is required.", 3: "Both statements state the law correctly." },
      why: "A partnership agreement needs no particular form, and under the default rules partners bear losses in the shares in which they take profits.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-09", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Eskil Barr lends 40,000 to a café run by Marisol Quint. Instead of a fixed rate, Eskil is to be paid interest of 10% of each year's profit. He takes no part in running the café. Which statement is most accurate?",
      options: [
        "Eskil is a partner because he shares in the profits",
        "Eskil is a limited partner because he risks only his loan",
        "Eskil is a partner because he provided the firm's capital",
        "Eskil is not a partner merely because his interest is a share of profit"
      ],
      answer: 3,
      wrong: { 0: "Sharing profits is evidence, not proof; interest on a loan paid from profits does not by itself make a partner.", 1: "A limited partner must be part of a registered limited partnership; Eskil is a lender.", 2: "Lending money is not the same as carrying on the business in common." },
      why: "A lender whose interest varies with profits is not for that reason a partner. Eskil does not carry on the business in common with Marisol.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-10", o: "d2b", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a default rule that applies where the partnership agreement is silent?",
      rows: [
        "Every partner may take part in managing the business",
        "Partners receive interest on the capital they contributed",
        "A majority of partners may expel a partner",
        "Partners share the profits of the firm equally"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 1, 0],
      why: "By default every partner may manage, and profits are shared equally. No interest is paid on capital, and a partner can be expelled only if the agreement allows it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-11", o: "d2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO duties do partners owe one another?",
      options: [
        "To account for any private profit made from the firm's business",
        "To guarantee each other's personal debts",
        "Not to compete with the firm without the other partners' consent",
        "To work the same number of hours as each other",
        "To keep the firm's accounts secret from other partners"
      ],
      answer: [0, 2],
      wrong: { 1: "Partners answer for the firm's debts, not each other's private debts.", 3: "There is no default duty to work equal hours.", 4: "Partners must give each other true accounts and full information." },
      why: "Partners owe each other the utmost good faith, so they must hand over private profits made from firm business and must not run a competing business without consent.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-12", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would a partnership agreement LEAST need to cover?",
      options: [
        "How profits and losses are to be shared",
        "The personal investments each partner holds outside the firm",
        "How a partner may retire from the firm",
        "How decisions about the business are to be taken"
      ],
      answer: 1,
      wrong: { 0: "Profit and loss sharing is a core term, often replacing the equal-shares default.", 2: "Retirement terms decide what happens when a partner leaves.", 3: "Management and voting are core terms of the agreement." },
      why: "A partnership agreement deals with the firm: its capital, profits, management, changes of partners and ending. Partners' private investments are outside it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-13", o: "d2b", type: "mc", marks: 2, diff: 3,
      stem: "Tobiah Grell and Fenna Lusk run a printing firm as partners with no written agreement. Tobiah contributed 60,000 capital and Fenna 20,000. The firm makes a profit of 50,000. How is the profit shared?",
      options: [
        "37,500 to Tobiah and 12,500 to Fenna",
        "25,000 each",
        "All to Tobiah, as the larger contributor",
        "In whatever shares a majority decides"
      ],
      answer: 1,
      wrong: { 0: "That shares profit by capital, which applies only if agreed.", 2: "Contributing more capital gives no default right to all the profit.", 3: "With two partners there is no majority, and profit shares are set by the default rule unless agreed." },
      why: "With no agreement, the default rule shares profits equally whatever each partner contributed, so each takes 25,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-14", o: "d2b", type: "match", marks: 2, diff: 2,
      stem: "Kofi and Lise are thinking of going into business together. Are the following statements true or false?",
      rows: [
        "A partnership can exist although the firm makes a loss",
        "Two people who share the gross takings of a show are always partners",
        "A partner must give the others true accounts of the firm's affairs",
        "Profits are shared according to capital unless agreed otherwise"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A view of profit is enough, so a loss-making firm can be a partnership. Sharing gross returns does not by itself create one. Partners owe full information. Profits are shared equally by default.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-15", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Kasimir Dole, a partner in an estate agency, secretly takes a fee from a buyer for steering a property his way. What is his position towards his partners?",
      options: [
        "He may keep the fee, as it was paid to him personally",
        "He must share the fee with the buyer",
        "He need only tell his partners about it",
        "He must hand the fee over to the firm"
      ],
      answer: 3,
      wrong: { 0: "A partner may not keep a private profit made from the firm's business.", 1: "The buyer has no claim to the fee under partnership law.", 2: "Disclosure after the event is not enough; the profit belongs to the firm." },
      why: "Partners owe each other the utmost good faith. A private profit made from firm business without consent must be accounted for to the firm.",
      rev: ['solve', 'fact']
    },

    // d2c: partners as agents
    {
      id: "d2c-01", o: "d2c", type: "mc", marks: 1, diff: 1,
      stem: "Every partner is an agent of the firm and of the ________ for the purposes of the business.\nWhich words correctly complete this sentence?",
      options: ["firm's creditors", "other partners", "firm's customers"],
      answer: 1,
      wrong: { 0: "Partners deal with creditors on the firm's behalf but are not their agents.", 2: "Customers are third parties, not principals." },
      why: "Each partner acts for the firm and for the other partners, so what a partner does with authority binds them all.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-02", o: "d2c", type: "mc", marks: 1, diff: 1,
      stem: "Rana, a partner, buys stock for her firm within her actual authority. The supplier did not know she was a partner.\nWhich of the following is correct?",
      options: ["The firm is bound by the contract", "The firm is not bound, as the supplier did not know", "The firm is bound only if the other partners ratify it"],
      answer: 0,
      wrong: { 1: "The third party's knowledge matters only where the partner had no actual authority.", 2: "No ratification is needed for an act within actual authority." },
      why: "An act within actual authority always binds the firm. The exception about the third party's knowledge applies only to acts done without actual authority.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-03", o: "d2c", type: "mc", marks: 1, diff: 2,
      stem: "A partner in a ________ partnership usually has implied power to borrow money on the firm's credit.\nWhich word correctly completes this sentence?",
      options: ["trading", "professional", "limited"],
      answer: 0,
      wrong: { 1: "Partners in professional firms, such as accountants, usually have no implied power to borrow.", 2: "The kind of liability does not decide the power to borrow; whether the firm trades does." },
      why: "Borrowing is usual for firms that buy and sell goods, so partners in trading firms have implied power to borrow and give security for the firm.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-04", o: "d2c", type: "mc", marks: 1, diff: 2,
      stem: "In Mercantile Credit v Garrod, why was the firm bound by a partner's sale of a car?",
      options: [
        "The other partner later approved the sale",
        "Selling cars was usual business for a garage",
        "The partnership agreement allowed car sales"
      ],
      answer: 1,
      wrong: { 0: "The other partner did not approve; the firm was bound without consent.", 2: "The agreement in fact forbade car sales, yet the firm was still bound." },
      why: "The sale was an act of the kind usually done by a garage business, and the buyer did not know of any limit, so the partner's usual authority bound the firm.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-05", o: "d2c", type: "mc", marks: 1, diff: 2,
      stem: "A partner acts without actual authority but within the usual business of the firm. Which of the following would NOT stop the firm being bound?",
      options: ["The third party knew the partner had no authority", "The other partners disliked the contract afterwards", "The third party did not know or believe the person was a partner"],
      answer: 1,
      wrong: { 0: "A third party who knew of the lack of authority cannot hold the firm bound.", 2: "Usual authority does not bind the firm where the third party did not know or believe it dealt with a partner." },
      why: "Usual authority binds the firm unless the third party knew of the lack of authority, or did not know or believe they were dealing with a partner. The other partners' later dislike changes nothing.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-06", o: "d2c", type: "match", marks: 1, diff: 2,
      stem: "Match each kind of authority to its source.",
      rows: [
        "Express actual authority",
        "Implied actual authority",
        "Usual authority"
      ],
      cols: ["Stated by the partners", "Needed to do the agreed job", "What is normal for a firm of that kind"],
      answer: [0, 1, 2],
      why: "Express authority is stated; implied authority is what is needed to carry out the authority given; usual authority comes from what partners in such a firm normally do.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-07", o: "d2c", type: "mc", marks: 1, diff: 2,
      stem: "When a partner binds the firm while breaking the partnership agreement, the partner must ________ the other partners for their loss.\nWhich word correctly completes this sentence?",
      options: ["indemnify", "dissolve", "guarantee"],
      answer: 0,
      wrong: { 1: "Breach may be a ground for dissolution but is not a duty owed for the loss.", 2: "A guarantee is a promise to a creditor, not compensation to fellow partners." },
      why: "The firm is liable to the outsider, but inside the firm the partner who broke the agreement must make good the other partners' loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-08", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A firm is liable for a wrong a partner commits in the ordinary course of the firm's business.\n2. A restriction in the partnership agreement binds an outsider who does not know of it.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: an outsider is affected by a restriction only if they know of it.", 2: "Only statement 1 is correct.", 3: "Statement 1 is correct: the firm answers for wrongs done in the ordinary course of its business." },
      why: "The firm is liable for wrongs done in the ordinary course of business. An internal limit on a partner's authority does not bind an outsider who knows nothing of it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-09", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Bellamy & Crewe is a firm of wine merchants. The agreement says only Nell Bellamy may buy stock. Ivo Crewe buys 200 cases of wine from Rennet Vineyards, which does not know of the term. Which statement is correct?",
      options: [
        "The firm is not bound, as Ivo had no authority under the agreement",
        "Only Ivo is bound, as he signed the order",
        "The firm is bound only if Nell approves the order",
        "The firm is bound, because buying wine is usual for wine merchants"
      ],
      answer: 3,
      wrong: { 0: "The limit does not bind Rennet Vineyards, which did not know of it.", 1: "A partner acting within usual authority binds the firm, not just himself.", 2: "No approval is needed; usual authority binds the firm already." },
      why: "Buying stock is usual for a wine merchant. Rennet did not know of the limit and dealt with Ivo as a partner, so his usual authority binds the firm.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-10", o: "d2c", type: "match", marks: 2, diff: 2,
      stem: "Is the firm bound in each case?",
      rows: [
        "A partner in a grocery firm orders fruit within an agreed limit",
        "A partner in a grocery firm buys a yacht for himself in the firm's name",
        "A partner in a grocery firm orders stock above an agreed limit; the supplier knows of the limit",
        "A partner in a grocery firm orders stock above an agreed limit; the supplier does not know of it"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 1, 0],
      why: "Acts within actual authority bind the firm. A yacht for private use is not usual grocery business. Usual authority binds the firm only where the supplier did not know of the limit.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-11", o: "d2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO acts would a partner in a trading partnership usually have implied authority to do?",
      options: [
        "Borrow money for the business on the firm's credit",
        "Admit a new partner to the firm",
        "Buy goods of the kind the firm deals in",
        "Change the nature of the firm's business",
        "Give away the firm's property as a personal gift"
      ],
      answer: [0, 2],
      wrong: { 1: "Admitting a partner needs every partner's consent, not one partner's act.", 3: "Changing the nature of the business needs every partner's consent.", 4: "Giving away firm property is never part of the usual business." },
      why: "In a trading firm, buying stock and borrowing on the firm's credit are usual acts. Changes to the firm itself need every partner's consent.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-12", o: "d2c", type: "mc", marks: 2, diff: 3,
      stem: "Orla Penhale is a partner in a firm of architects. Without asking her partners she borrows 50,000 from a lender in the firm's name. The lender knows the firm is an architects' practice. What is the most likely position?",
      options: [
        "The firm is bound, as every partner has implied power to borrow for the firm",
        "The firm is bound only for half the loan",
        "The firm is bound because the lender believed Orla was a partner",
        "The firm is not bound unless Orla had actual authority to borrow"
      ],
      answer: 3,
      wrong: { 0: "The implied power to borrow belongs to partners in trading firms, not usually to professional ones.", 1: "The firm is either bound or not; liability is not split by halves.", 2: "Believing Orla is a partner is not enough if the act is outside the usual business of such a firm." },
      why: "An architects' practice is a non-trading firm, so borrowing is not within a partner's usual authority. Without actual authority, Orla does not bind the firm.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-13", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT bind a partnership?",
      options: [
        "A contract a partner makes with the express consent of all partners",
        "A usual contract by a partner whose limit is unknown to the other party",
        "A contract outside the firm's kind of business, made without authority",
        "Damage caused by a partner's careless driving on firm business"
      ],
      answer: 2,
      wrong: { 0: "Express actual authority always binds the firm.", 1: "Usual authority binds the firm where the outsider knows nothing of the limit.", 3: "The firm is liable for wrongs a partner commits in the ordinary course of its business." },
      why: "Usual authority covers only acts of the kind the firm usually does. An act outside that business, with no actual authority, binds only the partner who did it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-14", o: "d2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about a partner's authority true or false?",
      rows: [
        "A contract made with authority binds every partner",
        "An outsider must check the partnership agreement before dealing with a partner",
        "A partner who exceeds an internal limit may have to make good the other partners' loss",
        "A partner in an accountancy firm usually has implied power to borrow for it"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Authorised contracts bind the firm and all partners. Outsiders may rely on usual authority without seeing the agreement. A partner who breaks a limit must indemnify the others. Professional firms' partners usually have no implied power to borrow.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-15", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "A firm of builders' merchants is bound by a partner's order of bricks, made against the agreement. Whom can the supplier sue for the price?",
      options: [
        "Only the partner who placed the order",
        "Only the partners who agreed to the order",
        "No one, because the order broke the agreement",
        "The firm, and so any of its partners"
      ],
      answer: 3,
      wrong: { 0: "The order binds the firm, so the supplier is not limited to the ordering partner.", 1: "Partners who did not agree are still liable once the firm is bound.", 2: "The breach matters only between the partners; it does not affect the supplier." },
      why: "Once a partner's act binds the firm, every partner is liable for the debt. The breach of the agreement is settled between the partners by an indemnity.",
      rev: ['solve', 'fact']
    },

    // d2d: liability of partners
    {
      id: "d2d-01", o: "d2d", type: "mc", marks: 1, diff: 1,
      stem: "Asif joins a partnership as a new partner. For which debts of the firm is he liable, unless he agrees otherwise?",
      options: ["All its debts, whenever incurred", "Only debts incurred before he joined", "Only debts incurred after he joined"],
      answer: 2,
      wrong: { 0: "A new partner is not liable for debts from before joining unless they agree.", 1: "It is the other way round: liability follows the time he is a partner." },
      why: "Liability follows the time a person is a partner. A new partner is not liable for earlier debts unless they agree, for example by a novation with the creditor.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-02", o: "d2d", type: "mc", marks: 1, diff: 1,
      stem: "A retiring partner remains liable for debts incurred ________.\nWhich words correctly complete this sentence?",
      options: ["while they were a partner", "only in their final month", "only if they signed for them"],
      answer: 0,
      wrong: { 1: "Liability covers every debt incurred during the partnership, not only the last month.", 2: "Partners are liable for firm debts whoever signed for them." },
      why: "Retiring does not end liability for debts incurred while a partner. Only an agreement with the creditor, such as a novation, can release the retiring partner.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-03", o: "d2d", type: "mc", marks: 1, diff: 2,
      stem: "An agreement with a creditor that releases a retiring partner and puts the continuing firm in their place is a ________.\nWhich word correctly completes this sentence?",
      options: ["guarantee", "novation", "dissolution"],
      answer: 1,
      wrong: { 0: "A guarantee adds a person who will pay; it does not release anyone.", 2: "Dissolution ends the partnership; it does not release a partner from its debts." },
      why: "Novation replaces one debtor with another by agreement with the creditor, so the retiring partner is released and the new firm takes on the debt.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-04", o: "d2d", type: "mc", marks: 1, diff: 2,
      stem: "What notice should a retiring partner give to suppliers who dealt with the firm before the retirement?",
      options: ["Actual notice", "Public notice only", "No notice"],
      answer: 0,
      wrong: { 1: "Public notice protects against new contacts, not those who already dealt with the firm.", 2: "Without notice, existing contacts may hold the retired partner liable for later debts." },
      why: "Those who dealt with the firm before need actual notice, such as a letter, to stop them holding the retired partner liable for debts incurred after retirement.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-05", o: "d2d", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT liable for a firm's debts as if they were a partner?",
      options: ["A person who knowingly lets themselves be described as a partner", "A retired partner who gave no notice to old customers", "A lender whose interest is a share of the firm's profit"],
      answer: 2,
      wrong: { 0: "Holding out makes a person liable to those who rely on it.", 1: "A retired partner who gives no notice may be liable to old customers for later debts." },
      why: "Holding out, and retiring without proper notice, can make a person liable as a partner. A lender paid from profits is not a partner and is not held out as one.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-06", o: "d2d", type: "match", marks: 1, diff: 2,
      stem: "Is each partner liable for a debt the firm incurred in May?",
      rows: [
        "A partner who joined in July",
        "A partner who retired in June",
        "A partner who joined in January"
      ],
      cols: ["Yes", "No"],
      answer: [1, 0, 0],
      why: "Partners are liable for debts incurred while they are partners. The July joiner was not yet a partner in May; the other two were.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-07", o: "d2d", type: "mc", marks: 1, diff: 2,
      stem: "A person who knowingly allows themselves to be represented as a partner is liable to anyone who gives the firm credit on the faith of it. This is called ________.\nWhich words correctly complete this sentence?",
      options: ["holding out", "ratification", "novation"],
      answer: 0,
      wrong: { 1: "Ratification is a principal approving an unauthorised act after it is done.", 2: "Novation replaces one debtor with another by agreement." },
      why: "Holding out applies to someone who is not a partner but represents themselves, or knowingly lets themselves be represented, as one.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-08", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about a partner who retires.\n1. They stay liable for debts the firm incurred while they were a partner.\n2. A public notice protects them from new debts owed to suppliers who already dealt with the firm.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: existing suppliers need actual notice.", 2: "Only statement 1 is correct.", 3: "Statement 1 is correct: old debts stay with the retiring partner." },
      why: "Retiring does not end liability for old debts. Those who already dealt with the firm need actual notice; public notice covers only others.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-09", o: "d2d", type: "mc", marks: 2, diff: 3,
      stem: "Gideon Shaw retired from a firm and the firm gave no notice. A month later a new customer, Pell Hardware, which had never heard of Gideon, sold goods to the firm on credit. The firm cannot pay. Is Gideon liable to Pell Hardware?",
      options: [
        "Yes, because no public notice was given",
        "Yes, because he was a partner within the last year",
        "No, because a retired partner is never liable",
        "No, because Pell Hardware never knew he was a partner"
      ],
      answer: 3,
      wrong: { 0: "Notice protects against people who knew of the partner; Pell never did.", 1: "There is no rule that liability lasts a year after retirement.", 2: "A retired partner can be liable for later debts to those who knew of them and had no notice." },
      why: "A person who never knew the retired partner was a partner did not rely on them, so cannot hold them liable for later debts (Tower Cabinet v Ingram).",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-10", o: "d2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about partners' liability true or false?",
      rows: [
        "A creditor may claim the whole of a firm debt from any one general partner",
        "A limited partner who keeps out of management is liable without limit",
        "A deceased partner's estate is liable for debts the firm incurs after the death",
        "A partner who pays more than their share may recover the excess from the others"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Each general partner can be made to pay a whole debt and then recover the others' shares. A limited partner risks only their capital. Death ends liability for later debts.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-11", o: "d2d", type: "mr", marks: 2, diff: 2,
      stem: "Hester Kane joins an existing firm on 1 April. Which TWO statements are correct?",
      options: [
        "She is liable for debts incurred after 1 April",
        "She is liable for all the firm's debts, old and new",
        "She can be liable for older debts if she agrees with the creditor to take them on",
        "She is liable only up to the capital she brought in",
        "She cannot be liable for any debt until a year has passed"
      ],
      answer: [0, 2],
      wrong: { 1: "A new partner is not liable for debts incurred before joining.", 3: "As a general partner her liability for debts after joining is unlimited.", 4: "Liability starts as soon as she becomes a partner." },
      why: "A new partner is liable without limit for debts incurred while a partner, and for earlier debts only by agreement, such as a novation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-12", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT protect a retiring partner from liability for the firm's future debts?",
      options: [
        "Writing to all suppliers who dealt with the firm before",
        "Publishing a public notice of the retirement",
        "Telling the remaining partners privately that they have left",
        "Making sure their name no longer appears on the firm's notepaper"
      ],
      answer: 2,
      wrong: { 0: "Actual notice protects against those who dealt with the firm before.", 1: "Public notice protects against those who did not deal with the firm before.", 3: "Removing the name helps avoid holding out as a partner." },
      why: "Outsiders are not affected by what the partners say among themselves. Notice must reach existing contacts directly and others publicly.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-13", o: "d2d", type: "mc", marks: 2, diff: 3,
      stem: "Bram Coyle is not a partner in Dunmore Builders, but he lets the firm list him as a partner on its tenders. Siskin Timber gives the firm credit because it sees Bram's name. The firm fails. What is Bram's position towards Siskin Timber?",
      options: [
        "He is not liable, as he was never a real partner",
        "He is liable only for half of the debt",
        "He is liable only if he received a share of profits",
        "He is liable, because he knowingly let himself be held out as a partner"
      ],
      answer: 3,
      wrong: { 0: "Holding out makes a person liable although not a real partner.", 1: "There is no rule halving the liability of a person held out.", 2: "Holding out does not depend on sharing profits." },
      why: "Bram knowingly allowed himself to be represented as a partner, and Siskin gave credit relying on that, so he is liable to Siskin as if he were a partner.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-14", o: "d2d", type: "match", marks: 2, diff: 2,
      stem: "Match each person to the notice that protects them as Una Castell retires.",
      rows: [
        "A supplier the firm has used for years",
        "A business that knew Una was a partner but first deals with the firm after she retires",
        "A business that never heard of Una and deals with the firm later"
      ],
      cols: ["Actual notice needed", "Public notice is enough", "No notice needed"],
      answer: [0, 1, 2],
      why: "Existing contacts need actual notice; new contacts who knew of Una as a partner are covered by public notice; someone who never knew of her cannot rely on her at all.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-15", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "In Tower Cabinet v Ingram, a retired partner was not liable for a debt even though old notepaper bearing his name was used. Why?",
      options: [
        "He had given public notice in a newspaper",
        "The creditor had no knowledge that he had ever been a partner",
        "The debt was too small to be recovered",
        "He had agreed a novation with the creditor"
      ],
      answer: 1,
      wrong: { 0: "No notice had been given; the decision did not depend on one.", 2: "The size of the debt was not the reason.", 3: "There was no novation." },
      why: "The creditor had not known of him as a partner before the retirement, and he had not knowingly allowed the notepaper to be used, so he was not liable.",
      rev: ['solve', 'fact']
    },

    // d2e: ending a partnership
    {
      id: "d2e-01", o: "d2e", type: "mc", marks: 1, diff: 1,
      stem: "On dissolution, the firm's assets are first used to pay ________.\nWhich words correctly complete this sentence?",
      options: ["partners' capital", "outside creditors", "partners' loans"],
      answer: 1,
      wrong: { 0: "Capital is repaid third, after creditors and partners' loans.", 2: "Partners' loans come second, after outside creditors." },
      why: "Debts to people who are not partners rank first, then partners' advances, then capital, and any surplus is shared like profits.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-02", o: "d2e", type: "mc", marks: 1, diff: 1,
      stem: "A partnership's business becomes illegal. Which of the following is correct?",
      options: ["The partners may agree to carry on regardless", "The firm is dissolved only if a partner asks the court", "The partnership is dissolved automatically"],
      answer: 2,
      wrong: { 0: "No agreement can keep a partnership going once its business is unlawful.", 1: "Illegality dissolves the firm without any court order." },
      why: "A partnership is dissolved automatically when its business becomes unlawful. The partners cannot agree otherwise.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-03", o: "d2e", type: "mc", marks: 1, diff: 1,
      stem: "A partnership at will may be dissolved by any partner giving ________.\nWhich word correctly completes this sentence?",
      options: ["notice", "security", "consent"],
      answer: 0,
      wrong: { 1: "Security for a debt has nothing to do with ending the firm.", 2: "Every partner's consent is not needed; one partner's notice is enough." },
      why: "A partnership with no fixed term can be ended by any partner giving notice of their intention to dissolve it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-04", o: "d2e", type: "mc", marks: 1, diff: 2,
      stem: "After dissolution, a partner's authority to bind the firm ________.\nWhich words correctly complete this sentence?",
      options: ["ends at once", "continues so far as needed to wind up", "continues unchanged"],
      answer: 1,
      wrong: { 0: "Some authority must remain so the affairs can be wound up.", 2: "Partners cannot start new business after dissolution." },
      why: "Partners keep authority only to wind up the firm's affairs and finish work already begun.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-05", o: "d2e", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following does NOT dissolve a partnership without a court order, unless the agreement provides otherwise?",
      options: ["The death of a partner", "A partner's persistent breach", "The expiry of an agreed fixed term"],
      answer: 1,
      wrong: { 0: "The death of a partner ends the partnership without the court.", 2: "Expiry of a fixed term ends the partnership without the court." },
      why: "Death, bankruptcy, expiry of a fixed term and completion of a single venture end a partnership without the court. Persistent breach is a ground for asking the court to dissolve it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-06", o: "d2e", type: "match", marks: 1, diff: 2,
      stem: "Does each event dissolve a partnership automatically or only by court order?",
      rows: [
        "The business can only be carried on at a loss",
        "The business becomes illegal",
        "A partner becomes permanently unable to do their part"
      ],
      cols: ["Automatically", "Only by court order"],
      answer: [1, 0, 1],
      why: "Illegality dissolves the firm at once. A business that can only run at a loss and a partner's permanent incapacity are grounds on which a partner may apply to the court.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-07", o: "d2e", type: "mc", marks: 1, diff: 2,
      stem: "Unless agreed otherwise, a loss of capital on dissolution is borne by the partners ________.\nWhich words correctly complete this sentence?",
      options: ["in proportion to their capital", "in their profit-sharing ratio", "by the partner who caused it"],
      answer: 1,
      wrong: { 0: "Losses follow profit shares, not capital, unless the partners agree otherwise.", 2: "There is no default rule that the partner at fault bears the whole loss." },
      why: "By default partners bear losses, including a loss of capital, in the same shares as they take profits.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-08", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the order of applying a dissolved firm's assets.\n1. Partners' loans to the firm are repaid before their capital.\n2. Any surplus is shared in the profit-sharing ratio.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the surplus goes in the profit-sharing ratio.", 1: "Statement 1 is also correct: advances rank before capital.", 3: "Both statements describe the order correctly." },
      why: "After outside creditors, partners' advances are repaid, then capital, and the surplus is divided in the shares in which profits are shared.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-09", o: "d2e", type: "match", marks: 2, diff: 2,
      stem: "Place each payment in the order it is made from a dissolved firm's assets.",
      rows: [
        "Repayment of partners' capital",
        "A loan from a partner beyond their capital",
        "A trade supplier's unpaid invoice",
        "Any surplus left over"
      ],
      cols: ["First", "Second", "Third", "Fourth"],
      answer: [2, 1, 0, 3],
      why: "Outside creditors such as suppliers are paid first, then partners' advances, then capital, and the surplus is shared last.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-10", o: "d2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are grounds on which a partner may ask the court to dissolve a partnership?",
      options: [
        "The death of a partner",
        "Another partner's conduct is harming the business",
        "A fixed term has expired",
        "It is just and equitable to dissolve it",
        "The business has become illegal"
      ],
      answer: [1, 3],
      wrong: { 0: "Death dissolves the firm without the court, subject to the agreement.", 2: "Expiry of a fixed term dissolves the firm without the court.", 4: "Illegality dissolves the firm automatically." },
      why: "The court may dissolve a firm for conduct that harms the business, persistent breach, permanent incapacity, a business run only at a loss, or where it is just and equitable.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-11", o: "d2e", type: "mc", marks: 2, diff: 3,
      stem: "Quill & Ashby is dissolved with 70,000 after selling its assets. It owes outside creditors 40,000. Pia Quill lent the firm 10,000 beyond her capital. Each of its two partners contributed 15,000 capital and profits are shared equally. How much capital does each partner get back?",
      options: ["15,000", "10,000", "20,000", "5,000"],
      answer: 1,
      wrong: { 0: "Full capital needs 30,000, but only 20,000 is left after creditors and Pia's loan.", 2: "That ignores Pia's loan, which is repaid before capital.", 3: "That takes the whole 10,000 loss from each partner instead of sharing it, 5,000 each." },
      why: "70,000 less 40,000 for creditors leaves 30,000; less Pia's 10,000 loan leaves 20,000. Capital due is 30,000, a 10,000 loss shared equally, so each recovers 15,000 less 5,000: 10,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-12", o: "d2e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about dissolution true or false?",
      rows: [
        "A fixed-term partnership ends when the term expires",
        "The bankruptcy of a partner never affects the firm",
        "A partnership formed for one venture ends when it is completed",
        "Partners may start new contracts in the firm's name after dissolution"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Expiry of a fixed term and completion of a single venture end the firm. A partner's bankruptcy dissolves it unless agreed otherwise. After dissolution partners may only wind up, not start new business.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-13", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT dissolve a partnership without a court order?",
      options: [
        "A partner in a partnership at will gives notice to dissolve",
        "The single venture for which the firm was formed is completed",
        "The business can only be carried on at a loss",
        "The firm's business becomes unlawful"
      ],
      answer: 2,
      wrong: { 0: "Notice from a partner ends a partnership at will.", 1: "Completing the single venture ends the firm.", 3: "Illegality dissolves the firm automatically." },
      why: "A business that can only be carried on at a loss is a ground for asking the court to dissolve the firm; it does not end the partnership by itself.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-14", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Romilly Fane and two partners run a firm with no fixed term and no agreement about death. Romilly dies. What is the position?",
      options: [
        "The firm continues and Romilly's estate becomes a partner",
        "The firm continues unless the court orders otherwise",
        "The firm continues only if a majority of creditors agree",
        "The partnership is dissolved by her death"
      ],
      answer: 3,
      wrong: { 0: "An estate does not become a partner by default.", 1: "No court order is needed; death dissolves the firm unless agreed otherwise.", 2: "Creditors have no say in whether the firm continues." },
      why: "Unless the agreement provides that the firm continues, the death of a partner dissolves the partnership. Agreements often do provide for the firm to carry on.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-15", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Why should partners give notice when their firm is dissolved?",
      options: [
        "So that partners' capital is repaid before creditors",
        "So that the firm's assets are frozen until creditors are paid",
        "Because dissolution has no effect until notice is registered",
        "So that outsiders do not go on treating the firm as trading"
      ],
      answer: 3,
      wrong: { 0: "Notice does not change the order of payment; creditors always come first.", 1: "Notice does not freeze assets.", 2: "Dissolution takes effect on the dissolving event, not on registration of notice." },
      why: "Without notice, people who dealt with the firm may go on extending credit and later hold the partners liable as though the firm still traded.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24 (audit against the specimen and examiner's reports)
    {
      id: "d2c-16", o: "d2c", type: "mc", marks: 1, diff: 2,
      stem: "Marrick & Co is a firm of three partners that buys and sells farm machinery. The partnership agreement says that no partner may sell a tractor for less than $40,000 without the others' consent. Nuala, a partner, sells a tractor for $32,000 to Olsen, a farmer who has never seen the agreement and knows Nuala as a partner. Is the firm bound?",
      options: [
        "Yes, as the sale is in the firm's usual business",
        "No, as the agreement forbade the sale",
        "Only if the other partners later approve the sale"
      ],
      answer: 0,
      wrong: { 1: "A limit in the agreement does not bind an outsider who did not know of it.", 2: "No approval is needed where the partner acted in the usual way of the firm's business." },
      why: "A partner binds the firm when acting in the usual way of its business, unless the third party knew the partner lacked authority. Olsen did not know of the limit, so the firm is bound; Nuala must indemnify her partners.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-16", o: "d2d", type: "mc", marks: 2, diff: 3,
      stem: "Priya retired from Quell & Co, a firm of builders' merchants with unlimited liability, on 31 January. The firm placed a public notice of her retirement but told no one directly. In March Rowan, who had supplied the firm for years and knew Priya as a partner, supplied it on credit. In April Sefton, a new supplier who had never heard of Priya, did the same. The firm cannot pay either. Which statement is correct?",
      options: [
        "Priya is liable to both, as only a public notice was given",
        "Priya is liable to neither, as a public notice was given",
        "Priya is liable to Rowan, but not to Sefton",
        "Priya is liable to Sefton, but not to Rowan"
      ],
      answer: 2,
      wrong: { 0: "A person who never knew the retired partner was a partner cannot hold her liable (Tower Cabinet v Ingram).", 1: "Earlier customers need actual notice; a public notice is not enough for Rowan.", 3: "This reverses the rule: the old customer needed actual notice, the new supplier did not." },
      why: "A retiring partner stays liable to those who dealt with the firm before unless they receive actual notice. Rowan had none. Sefton never knew Priya was a partner, so she is not liable to him.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-17", o: "d2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about the liability of partners in an ordinary partnership are correct?",
      options: [
        "A new partner is liable for debts incurred after joining, but not before, unless they agree",
        "A new partner is liable for debts incurred before joining, but not after, unless they agree",
        "A retiring partner stays liable for debts incurred while a partner",
        "A retiring partner stops being liable for debts incurred while a partner once public notice is given"
      ],
      answer: [0, 2],
      wrong: { 1: "This reverses the rule: earlier debts are the ones a new partner is free of.", 3: "Notice protects against later debts; only an agreement with the creditor, such as a novation, ends liability for earlier ones." },
      why: "A new partner is liable only for debts incurred after joining, unless they take on earlier ones. Retiring does not end liability for debts incurred while a partner.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-16", o: "d2e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the end of an ordinary partnership true or false?",
      rows: [
        "A partnership at will may be ended by any partner giving notice",
        "A partnership is dissolved automatically if its business becomes illegal",
        "On dissolution, outside creditors are paid before partners' capital is repaid",
        "After dissolution, a partner's authority continues so far as needed to wind up the firm"
      ],
      cols: ["True","False"],
      answer: [0, 0, 0, 0],
      why: "All four are true: notice ends a partnership at will, illegality dissolves the firm automatically, outside debts come before partners' capital, and authority continues only to wind the firm up.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d2-01", area: "d", o: ["d2b", "d2c", "d2d", "d2e"],
      scenario: "Alder, Brisk & Colley is an ordinary partnership of three partners selling garden machinery. Its written agreement says partners share profits equally and that no partner may make a purchase above 20,000 without the others' consent. In May, Linus Brisk orders 35,000 of mowers from Harrow Engines, which knows nothing of the limit. In June, Delia Colley retires; the firm writes to its regular suppliers but publishes no public notice. In August, Saffron Alder admits her cousin Teodor as a partner without asking Linus. In October the partners agree to dissolve the firm.",
      items: [
        {
          id: "mtq-d2-01-1", type: "mc", marks: 2, diff: 2,
          stem: "Who is liable to Harrow Engines for the price of the mowers?",
          options: [
        "Linus alone, as he broke the limit the partnership agreement set",
        "The firm, but only up to 20,000",
        "No one, as Linus made the contract without his partners' authority",
        "The firm, and so all partners, with Linus indemnifying the others"
      ],
          answer: 3,
          wrong: { 0: "Buying stock is usual for the firm and Harrow did not know of the limit, so the firm is bound.", 1: "An internal limit unknown to the supplier does not cap the firm's liability.", 2: "Usual authority binds the firm where the outsider knows nothing of the limit." },
          why: "Buying mowers is usual business for a garden machinery firm, and Harrow knew nothing of the limit, so Linus bound the firm. He must indemnify his partners for any loss.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-01-2", type: "match", marks: 2, diff: 3,
          stem: "Is Delia liable for each of the following debts?",
          rows: [
            "A debt the firm incurred in April",
            "A debt incurred in July to a regular supplier who received the firm's letter",
            "A debt incurred in July to a new supplier who had known of Delia as a partner",
            "A debt incurred in July to a new supplier who had never heard of Delia"
          ],
          cols: ["Yes", "No"],
          answer: [0, 1, 0, 1],
          why: "Delia stays liable for debts incurred while a partner. The letter was actual notice to regular suppliers. With no public notice, a new supplier who knew of her may hold her liable; one who never heard of her cannot.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-01-3", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements are correct?",
          options: [
            "Teodor's admission needed Linus's consent",
            "Saffron may admit a partner alone because the agreement is silent",
            "After dissolution, the partners may still finish orders already begun",
            "On dissolution, partners' capital is repaid before Harrow Engines",
            "Losses on dissolution are borne in proportion to capital by default"
          ],
          answer: [0, 2],
          wrong: { 1: "When the agreement is silent, admitting a partner needs every partner's consent.", 3: "Outside creditors such as Harrow are paid before any capital.", 4: "By default losses are borne in the profit-sharing ratio, here equally." },
          why: "A new partner may be admitted only with every partner's consent. After dissolution, authority continues as far as needed to wind up, including finishing work begun.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d2-02", area: "d", o: ["d2a"],
      scenario: "Imogen Vance and Kofi Asante registered Vance Asante LLP, an architecture practice, two years ago, naming themselves as its designated members. It now has five members. Its members' agreement says no member may sign a contract over $50,000 without the others' consent. Pieter Dahl, a member, buys a $70,000 drawing system in the LLP's name from Copeland Supplies, which has dealt with Pieter as a member for years and knows nothing of the limit. Lena Moss, another member, contributed $20,000 of capital. The LLP has now gone into insolvent liquidation, still owing Copeland the price.",
      items: [
        {
          id: "mtq-d2-02-1", type: "mc", marks: 2, diff: 2,
          stem: "Was the LLP bound by Pieter's contract with Copeland?",
          options: [
            "No: Pieter broke the members' agreement",
            "Only if Imogen or Kofi, as designated members, approved it",
            "Yes, but Pieter alone must pay Copeland",
            "Yes: as its agent, Pieter bound it"
          ],
          answer: 3,
          wrong: { 0: "An internal limit does not protect the LLP against an outsider who knew nothing of it.", 1: "Designated members hold filing duties; their approval is not needed for a member to bind the LLP.", 2: "The contract is the LLP's, so the LLP, not Pieter, owes the price." },
          why: "Every member is the LLP's agent. The LLP escapes a contract made without authority only if the other party knew of the lack of authority, and Copeland did not.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-02-2", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements true or false?",
          rows: [
            "Copeland may claim the price as a creditor in the LLP's liquidation",
            "Lena can be made to pay Copeland from her own savings",
            "Lena may lose the $20,000 she contributed",
            "Imogen and Kofi are personally liable for the LLP's debts as designated members"
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "The LLP owes the price, so Copeland claims in its liquidation. Members' liability is limited: Lena risks her capital but not her own assets, and being designated adds duties, not liability for debts.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-02-3", type: "mc", marks: 1, diff: 2,
          stem: "Which of the following was NOT needed for Vance Asante LLP to come into existence?",
          options: ["At least two members", "Registration with the Registrar", "A written members' agreement"],
          answer: 2,
          wrong: { 0: "An LLP cannot be incorporated with fewer than two members.", 1: "An LLP exists only once it has been registered." },
          why: "A members' agreement is usual but not required: where there is none, default rules govern the members' relations. Two members and registration are required.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-02-4", type: "mc", marks: 1, diff: 1,
          stem: "Before the liquidation, Lena had wished to leave the LLP. What effect would her leaving have had on it?",
          options: ["It would dissolve the LLP", "The LLP would continue", "It would make the LLP a partnership"],
          answer: 1,
          wrong: { 0: "A member leaving can end an ordinary partnership, but an LLP is a separate legal person.", 2: "A change of members does not change the LLP's legal form." },
          why: "As a body corporate, an LLP has perpetual succession: it continues whatever changes there are among its members, and four members would remain here.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
