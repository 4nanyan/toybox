// ACCA LW part D3: Corporations and legal personality. Original content (see acca/tools/FORMAT.md).
(window.ACCA_LW_DATA = window.ACCA_LW_DATA || {}).d3 = {
  lessons: {
    d3a: {
      cap: "Three business forms",
      tldr: "A sole trader and partners own and answer for their business; a company is a separate person owned by members and run by directors.",
      icon: "building",
      points: [
        { h: "Sole trader", t: "One person **owns and runs** the business, keeps all the profit and has **unlimited liability**. No formality is needed to start, and the business is **not a separate legal person**: in law it is simply the owner." },
        { h: "Partnership", t: "Two or more persons own and run the business together. In an ordinary partnership **every partner has unlimited liability**. It can be formed **without formality**, and its terms come from the partners' agreement." },
        { h: "Company", t: "A company is a **separate legal person**, distinct from its **members** (who own it through shares) and its **directors** (who manage it). The same people may be both, but the roles differ." },
        { h: "Liability", t: "A company is liable for its own debts. Its members usually have **limited liability**: they risk only what they paid or still owe for their shares, not their **personal assets**." },
        { h: "Formalities", t: "A company exists only once **registered**. It must then keep registers, file **accounts and returns** that the public can see, and follow company law on meetings and decisions. This costs time and money." },
        { h: "Continuity", t: "A company has **perpetual succession**: it carries on whatever happens to its members, who can **transfer their shares**. A sole trader's business ends with the owner, and a partnership may be dissolved by a change of partners." },
        { h: "Choosing a form", t: "A sole trader or partnership is **simple, private and cheap**; a company gives **limited liability, continuity** and easier ways to raise capital, at the price of **formality and publicity**." }
      ],
      visual: {
        kind: "compare", title: "Sole trader, partnership and company",
        cols: ["Sole trader", "Partnership", "Company"],
        rows: [
          { h: "Owned by", cells: ["One person", "Two or more partners", "Its members (shareholders)"] },
          { h: "Managed by", cells: ["The owner", "The partners", "The directors"] },
          { h: "Owner's liability", cells: ["Unlimited", "Unlimited (general partners)", "Usually limited"] },
          { h: "Formation", cells: ["No formality", "No formality", "Registration"] },
          { h: "Separate legal person", cells: ["No", "Not as a rule", "Yes"] },
          { h: "Public accounts", cells: ["No", "No", "Yes, filed publicly"] }
        ]
      },
      terms: [
        { t: "Sole trader", d: "A person who owns and runs a business alone and is personally liable for all its debts." },
        { t: "Member", d: "A person who owns shares in a company, also called a shareholder." },
        { t: "Director", d: "A person who manages a company's business on its behalf." },
        { t: "Perpetual succession", d: "A company's continued existence whatever changes happen among its members." }
      ],
      example: {
        scenario: "Tamsin Okafor runs a catering business alone. She wants to bring in her friend Dario Velez, protect her house from business debts and keep the business going if either of them leaves.",
        steps: [
          "As a sole trader she has unlimited liability, so her house is at risk.",
          "A partnership with Dario would still leave both with unlimited liability.",
          "A partnership could also be dissolved when a partner leaves.",
          "A registered company is a separate person: its debts are its own, and the members' liability is limited.",
          "The company continues when a member leaves, as shares can be transferred."
        ],
        answer: "A company meets all three aims, at the cost of registration, public filing and the rules of company law."
      },
      traps: [
        { wrong: "A sole trader's business is a separate person.", right: "In law the business is simply the owner, who is liable for everything." },
        { wrong: "Members and directors are always different people.", right: "In small companies they are often the same people, acting in two different roles." },
        { wrong: "A company's members are liable for its debts.", right: "The company owes its own debts; members usually risk only their share capital." },
        { wrong: "Forming a company needs no formality.", right: "A company exists only once it is registered, and must then file information publicly." }
      ],
      check: {
        q: "Which business form is a legal person separate from its owners?",
        options: ["A sole trader", "A registered company", "An ordinary partnership of two"],
        answer: 1,
        why: "A registered company has its own legal personality, separate from its members. A sole trader's business is the owner in law."
      }
    },
    d3b: {
      cap: "Limited liability",
      tldr: "Members risk only what is unpaid on their shares; the company owes its debts in full, and creditors protect themselves in other ways.",
      icon: "shield",
      points: [
        { h: "Whose liability is limited", t: "Limited liability limits the **members'** liability, **not the company's**. The company must pay its debts in full from all its assets; if it cannot, it may be wound up." },
        { h: "Company limited by shares", t: "A member's liability is limited to the amount **unpaid on their shares**. Once shares are **fully paid**, the member owes nothing more, however large the company's debts." },
        { h: "Company limited by guarantee", t: "Members promise to pay an agreed amount **if the company is wound up**. Such companies, often charities and clubs, usually have **no share capital**." },
        { h: "Unlimited companies", t: "An **unlimited company** is still a separate person, but its members can be made to contribute without limit when it is wound up. It is rare." },
        { h: "The risk moves to creditors", t: "Because members are protected, **creditors bear the risk** of the company failing. They can claim only against the **company's assets**, not the members' own property." },
        { h: "How creditors protect themselves", t: "Creditors may take **security** over company assets (a charge), demand a **personal guarantee** from directors or members, check the **public accounts** before giving credit, and rely on rules that stop capital being **returned to members**." },
        { h: "Its limits", t: "Limited liability protects members **as members**. A member or director who gives a **personal guarantee**, or who commits **fraud**, can still be personally liable." }
      ],
      visual: {
        kind: "compare", title: "What members risk",
        cols: ["Member's liability", "When it is paid"],
        rows: [
          { h: "Limited by shares", cells: ["Amount unpaid on shares", "When the company calls for it"] },
          { h: "Limited by guarantee", cells: ["The amount guaranteed", "Only on winding up"] },
          { h: "Unlimited company", cells: ["Without limit", "On winding up"] }
        ]
      },
      terms: [
        { t: "Limited liability", d: "The rule that a member's liability for a company's debts is limited to an amount fixed in advance." },
        { t: "Fully paid share", d: "A share for which the whole price has been paid to the company." },
        { t: "Company limited by guarantee", d: "A company whose members promise to pay a set amount towards its debts if it is wound up." },
        { t: "Personal guarantee", d: "A person's own promise to pay a company's debt if the company does not." },
        { t: "Charge", d: "A creditor's security over a company's assets for a debt." }
      ],
      example: {
        scenario: "Marlowe Pumps Ltd is wound up owing 400,000 and has assets of only 100,000. Kit Ferrand holds 5,000 shares of 1 each, on which he has paid 60 cents a share. He also gave the bank a personal guarantee of the company's 50,000 overdraft.",
        steps: [
          "The company owes all 400,000, but its members' liability is limited.",
          "Unpaid on Kit's shares: 40 cents on 5,000 shares, which is 2,000.",
          "So as a member, Kit can be made to pay 2,000 more and no more.",
          "Separately, his personal guarantee makes him liable to the bank for the overdraft.",
          "Other unpaid creditors cannot claim against Kit's own assets."
        ],
        answer: "Kit risks 2,000 as a member plus the guaranteed overdraft; the rest of the shortfall falls on the creditors."
      },
      traps: [
        { wrong: "A limited company has limited liability for its debts.", right: "The company is liable without limit; it is the members' liability that is limited." },
        { wrong: "Members can never lose more than they have already paid.", right: "They can be called on for any amount still unpaid on their shares." },
        { wrong: "Guarantee company members pay their guarantee each year.", right: "The guarantee is payable only if the company is wound up." },
        { wrong: "Limited liability protects directors from every claim.", right: "Personal guarantees and personal wrongs such as fraud can still make them liable." }
      ],
      check: {
        q: "A member holds fully paid shares in a company that fails owing large debts. What more must the member pay?",
        options: ["Nothing", "An equal share of the debts", "Twice the share price"],
        answer: 0,
        why: "A member's liability is limited to the amount unpaid on their shares, so with fully paid shares nothing more is owed."
      }
    },
    d3c: {
      cap: "Kinds of company",
      tldr: "Corporations are sole or aggregate and are created by charter, statute or registration; a public company may offer shares to the public.",
      icon: "layers",
      points: [
        { h: "Sole and aggregate", t: "A **corporation sole** is an office held by **one person at a time**, which continues as a legal person when the holder changes. A **corporation aggregate** has **many members** at once, as a company does." },
        { h: "How corporations are created", t: "**Chartered** corporations by a charter from the state (some old universities and professional bodies); **statutory** corporations by a law made for them; **registered** companies by registration under companies legislation, the most common." },
        { h: "By liability", t: "Registered companies may be **limited by shares**, **limited by guarantee** or **unlimited**. Most trading companies are limited by shares." },
        { h: "Public company", t: "A **public company** may **offer its shares to the public**. It is always **limited**, may have a **single member**, needs two directors and a **minimum share capital** with each share at least a **quarter paid up**, and faces stricter rules." },
        { h: "Private company", t: "A **private company** may **not offer its shares to the public**. It suits family and owner-managed businesses, and has **fewer formalities**." },
        { h: "Listed is not the same", t: "A **listed** company is a public company whose shares are traded on a **stock exchange**. Every listed company is public, but **many public companies are not listed**." },
        { h: "Holding and subsidiary", t: "A company is a **subsidiary** of another, its **holding company**, when that other **controls** it, for example by holding most of its **voting rights** or being able to appoint most of its **board**. Each remains a separate person." },
        { h: "Names show the type", t: "Company names usually show the kind of company, so that outsiders know whether liability is limited and whether the company is public or private." }
      ],
      visual: {
        kind: "compare", title: "Public and private companies",
        cols: ["Public company", "Private company"],
        rows: [
          { h: "Offer shares to public", cells: ["Allowed", "Not allowed"] },
          { h: "Minimum share capital", cells: ["Yes, set by law", "None as a rule"] },
          { h: "Stock exchange listing", cells: ["Possible, not required", "Not possible"] },
          { h: "Rules and formalities", cells: ["Stricter", "Fewer"] },
          { h: "Typical owners", cells: ["Many outside investors", "Family or owner-managers"] }
        ]
      },
      terms: [
        { t: "Corporation sole", d: "A legal person made up of one office held by one person at a time." },
        { t: "Corporation aggregate", d: "A legal person made up of many members at once, such as a company." },
        { t: "Public company", d: "A company that may offer its shares to the public and must meet a minimum share capital." },
        { t: "Private company", d: "A company that may not offer its shares to the public." },
        { t: "Listed company", d: "A public company whose shares are traded on a stock exchange." },
        { t: "Subsidiary", d: "A company controlled by another company, its holding company." }
      ],
      example: {
        scenario: "Harbinger Robotics Ltd, a private company owned by its three founders, needs £30 million to build a factory. A bank suggests selling shares to the public and later joining a stock exchange.",
        steps: [
          "As a private company, Harbinger may not offer its shares to the public.",
          "It must first re-register as a public company, which needs the minimum share capital.",
          "As a public company it may then offer shares to the public.",
          "Listing on a stock exchange is a further, separate step; it is not required to be public."
        ],
        answer: "Harbinger must become a public company before offering shares to the public; listing is optional and comes after."
      },
      traps: [
        { wrong: "Every public company is listed.", right: "Listing is optional; many public companies are not traded on any exchange." },
        { wrong: "A public company needs at least two members.", right: "Any company, public or private, may have a single member; a public company needs two directors." },
        { wrong: "A private company may sell shares to the public if it advertises.", right: "Offering shares to the public is the mark of a public company." },
        { wrong: "A corporation sole is a company with one shareholder.", right: "It is an office held by one person at a time, not a company." },
        { wrong: "A subsidiary is part of its holding company in law.", right: "Each company in a group is a separate legal person." }
      ],
      check: {
        q: "Which kind of company may offer its shares to the public?",
        options: ["A private company", "A public company", "Any company limited by guarantee"],
        answer: 1,
        why: "Only a public company may offer shares to the public; a private company may not."
      }
    },
    d3d: {
      cap: "Separate personality",
      tldr: "A company is a legal person in its own right, distinct from its members even if one person owns it; the veil of incorporation hides them.",
      icon: "lock",
      points: [
        { h: "A person in law", t: "Once registered, a company is a **legal person** separate from its members. It can **own property**, **make contracts**, **sue and be sued**, and is liable for **its own debts**." },
        { h: "Salomon v Salomon", t: "Mr Salomon sold his business to a company in which he held nearly all the shares and took **secured debentures**. When it failed, he was paid first as a **secured creditor**: the company was a **different person** from him." },
        { h: "One owner is enough", t: "Salomon shows that a company is separate **even if one person** controls it and holds almost all its shares. Using a company to gain limited liability is **lawful**." },
        { h: "Lee v Lee's Air Farming", t: "Mr Lee held almost all the shares and was the governing director, yet was also the company's **employee** as its pilot. When he died at work, his widow could claim as an **employee's dependant**." },
        { h: "Macaura v Northern Assurance", t: "The sole shareholder of a timber company insured the timber in **his own name**. After a fire he could not claim: the timber belonged to the **company**, so he had **no insurable interest**." },
        { h: "The veil of incorporation", t: "Separate personality puts a **veil** between the company and its members: outsiders deal with the company, and its acts, assets and debts are **its own**, not the members'." },
        { h: "Perpetual succession", t: "Because the company is its own person, it continues when members **die, sell or change**. Only a formal process, such as winding up, ends it." }
      ],
      visual: {
        kind: "flow", title: "Behind the veil",
        steps: [
          { h: "Members", t: "Own shares; liability usually limited" },
          { h: "Veil of incorporation", t: "Separates the members from the company" },
          { h: "The company", t: "Owns property, contracts, sues and is sued" },
          { h: "Outsiders", t: "Deal with and claim against the company itself" }
        ]
      },
      terms: [
        { t: "Separate legal personality", d: "The rule that a registered company is a legal person distinct from its members." },
        { t: "Veil of incorporation", d: "The separation between a company and its members that stops outsiders reaching the members behind it." },
        { t: "Debenture", d: "A document that records a loan to a company, often secured on its assets." },
        { t: "Insurable interest", d: "A financial interest in property that is needed to insure it." }
      ],
      example: {
        scenario: "Niamh Corrigan owns all the shares in Corrigan Lettings Ltd and is its only director. The company buys a flat. A customer of the company is injured there and sues Niamh personally, and her personal creditor tries to seize the flat.",
        steps: [
          "The company is a separate person, so the flat belongs to the company, not to Niamh.",
          "Niamh's personal creditor cannot take the flat for her personal debt.",
          "The injured customer's claim lies against the company, the occupier and owner.",
          "Niamh is not liable merely because she owns and runs the company (Salomon)."
        ],
        answer: "Both claims are aimed at the wrong person: the company owns the flat and answers for what happens there."
      },
      traps: [
        { wrong: "A one-person company is really just its owner.", right: "Salomon decided that it is still a separate person." },
        { wrong: "Shareholders own the company's assets.", right: "They own shares; the company owns its assets (Macaura)." },
        { wrong: "A controlling shareholder cannot be the company's employee.", right: "Lee v Lee's Air Farming shows they can." },
        { wrong: "A company ends when its founder dies.", right: "Perpetual succession keeps it going until it is formally wound up." }
      ],
      check: {
        q: "Who owns the property a company buys?",
        options: ["The company", "Its shareholders in proportion to their shares", "Its directors"],
        answer: 0,
        why: "A company is a separate legal person and owns its own property; members own shares, not the company's assets."
      }
    },
    d3e: {
      cap: "Lifting the veil",
      tldr: "Statute or the courts may look behind a company at its members, above all when a company is used to evade an existing legal duty.",
      icon: "search",
      points: [
        { h: "The rule and the exceptions", t: "Separate personality is the **rule** and is rarely set aside. Sometimes, though, **statute** or the **courts** lift the veil and treat the people behind a company as responsible." },
        { h: "By statute", t: "Company and insolvency laws may make people **personally liable**, for example those who knowingly carry on a company's business **to defraud its creditors** (fraudulent trading)." },
        { h: "Evading an existing duty", t: "Courts lift the veil where a company is a **sham or façade** used to **evade an existing legal obligation**. In **Gilford Motor v Horne** a former director used a company to break his promise not to approach old customers." },
        { h: "Jones v Lipman", t: "Mr Lipman agreed to sell land, then transferred it to a company he controlled to avoid completing. The court ordered **both him and the company** to complete the sale." },
        { h: "Prest v Petrodel", t: "The court said the veil may be pierced **only** where a person deliberately **evades an existing obligation** by putting a company under their control in the way, and only as a **last resort**." },
        { h: "Enemy character", t: "In wartime the courts may look at who **controls** a company: in **Daimler v Continental Tyre** a company run by enemy nationals was treated as an enemy and could not sue." },
        { h: "Groups of companies", t: "**DHN v Tower Hamlets** once treated a group as one unit, but **Adams v Cape Industries** confirmed that each company in a group is **separate**, and arranging a group to limit future liability is **lawful**." }
      ],
      visual: {
        kind: "compare", title: "When the veil is lifted",
        cols: ["Who lifts it", "Example"],
        rows: [
          { h: "Fraudulent trading", cells: ["Statute", "Trading to cheat creditors"] },
          { h: "Evading a duty", cells: ["Courts", "Gilford Motor v Horne; Jones v Lipman"] },
          { h: "Enemy character", cells: ["Courts", "Daimler v Continental Tyre"] },
          { h: "Group structure", cells: ["Rarely: veil kept", "Adams v Cape Industries"] }
        ]
      },
      terms: [
        { t: "Lifting the veil", d: "Looking behind a company's separate personality to the people who control it." },
        { t: "Sham company", d: "A company used as a façade to hide the true actor or to evade a legal duty." },
        { t: "Fraudulent trading", d: "Carrying on a company's business with intent to defraud its creditors, which can make those involved personally liable." },
        { t: "Evasion principle", d: "The rule that the veil may be pierced where a company is used to evade an existing legal obligation." }
      ],
      example: {
        scenario: "Basil Murrow sells his bakery to Penwith Bakes and promises not to open a bakery within five miles for three years. A month later he forms Murrow Breads Ltd, owned by him and his son, which opens a bakery next door.",
        steps: [
          "Rule: Murrow Breads is a separate person, which never made the promise.",
          "But Basil was under an existing obligation not to compete.",
          "He formed the company to evade it: a façade, as in Gilford Motor v Horne.",
          "The court can lift the veil and grant an injunction against Basil and the company."
        ],
        answer: "Penwith Bakes can stop the new bakery: a company formed to dodge an existing promise does not shield its controller."
      },
      traps: [
        { wrong: "The veil is lifted whenever fairness seems to need it.", right: "Courts pierce it only in narrow cases, chiefly evasion of an existing obligation." },
        { wrong: "Group companies are always treated as one.", right: "Adams v Cape Industries confirmed that each company in a group is separate." },
        { wrong: "Forming a company to limit future liability is a sham.", right: "That is a lawful use of incorporation; evading an existing duty is not." },
        { wrong: "Only the courts can lift the veil.", right: "Statute does too, for example for fraudulent trading." }
      ],
      check: {
        q: "In Gilford Motor v Horne, why did the court look behind the company?",
        options: ["It was a small company", "It was used to evade an existing promise", "It had made losses"],
        answer: 1,
        why: "Mr Horne used the company as a façade to break his promise not to approach his old employer's customers, so the court lifted the veil."
      }
    }
  },
  questions: [
    // d3a: business forms
    {
      id: "d3a-01", o: "d3a", type: "mc", marks: 1, diff: 1,
      stem: "A sole trader has ________ liability for the debts of the business.\nWhich word correctly completes this sentence?",
      options: ["limited", "unlimited", "shared"],
      answer: 1,
      wrong: { 0: "Limited liability needs a company or a limited partner; a sole trader has neither.", 2: "There is no one to share with: the sole trader alone owes the debts." },
      why: "A sole trader's business is not a separate person, so the owner is personally liable for all its debts.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-02", o: "d3a", type: "mc", marks: 1, diff: 1,
      stem: "What is the legal status of a company once it is registered?",
      options: ["It is a legal person separate from its members", "It is the members acting together under a shared name", "It is a partnership of its members with limited liability"],
      answer: 0,
      wrong: { 1: "The company acts as itself, not as its members under another name.", 2: "A company is not a partnership; it has its own legal personality." },
      why: "On registration a company becomes a legal person able to own property, make contracts and be sued in its own name, distinct from its members.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-03", o: "d3a", type: "mc", marks: 1, diff: 1,
      stem: "A company is owned by its ________ and managed by its directors.\nWhich word correctly completes this sentence?",
      options: ["creditors", "employees", "members"],
      answer: 2,
      wrong: { 0: "Creditors are owed money by the company but do not own it.", 1: "Employees work for the company but do not own it as such." },
      why: "Members (shareholders) own a company through their shares; the directors run it on the company's behalf.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-04", o: "d3a", type: "mc", marks: 1, diff: 2,
      stem: "Which business form comes into existence only once it is registered?",
      options: ["A sole trader", "An ordinary partnership", "A company"],
      answer: 2,
      wrong: { 0: "A sole trader needs no formality to start.", 1: "An ordinary partnership arises from the facts without registration." },
      why: "A company exists only when it is registered under companies legislation. Sole traders and ordinary partnerships need no formality.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-05", o: "d3a", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a drawback of trading through a company rather than as a sole trader?",
      options: ["Its accounts must be filed where the public can see them", "It must follow the formalities of company law", "Its members have unlimited liability for its debts"],
      answer: 2,
      wrong: { 0: "Publicity of filed accounts is a drawback of incorporation.", 1: "The formalities of company law are a cost of incorporation." },
      why: "A company gains limited liability and continuity, but at the cost of publicity, such as filed accounts, and the formalities of company law. Members usually have limited liability, which is an advantage.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-06", o: "d3a", type: "match", marks: 1, diff: 2,
      stem: "Match each feature to the business form it describes.",
      rows: [
        "Carries on whatever happens to its owners",
        "Owner keeps all the profit and answers for all the debts"
      ],
      cols: ["Sole trader", "Company"],
      answer: [1, 0],
      why: "A company has perpetual succession. A sole trader takes every profit but is personally liable for every debt.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-07", o: "d3a", type: "mc", marks: 1, diff: 2,
      stem: "A company's continued existence whatever changes happen among its members is called ________.\nWhich words correctly complete this sentence?",
      options: ["perpetual succession", "limited liability", "the veil of incorporation"],
      answer: 0,
      wrong: { 1: "Limited liability concerns what members risk, not how long the company lasts.", 2: "The veil separates members from the company; it is not the term for continuity." },
      why: "Perpetual succession means a company carries on when members die or sell their shares, until it is formally ended.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-08", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. In a small company the members and the directors may be the same people.\n2. A sole trader must file accounts where the public can see them.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: public filing of accounts is a duty of companies.", 2: "Only statement 1 is correct.", 3: "Statement 1 is correct: owner-managers are often both members and directors." },
      why: "Members and directors hold different roles, but in small companies one person often holds both. Public filing of accounts is a burden of companies, not sole traders.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-09", o: "d3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about business forms true or false?",
      rows: [
        "A sole trader's business ends with the owner",
        "Partners in an ordinary partnership have limited liability",
        "Shares in a company can be transferred without ending the company",
        "A company needs no formality to be formed"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A sole trader's business is the owner in law. Ordinary partners are liable without limit. A company's shares may be transferred and the company carries on, but it exists only once registered.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-10", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Yusuf Adeyemi and Clara Bisset plan to open a design studio. Their main aims are to keep their homes safe from business debts and to let either of them sell out without ending the business. Which form best meets these aims?",
      options: [
        "Each trades as a sole trader",
        "An ordinary partnership",
        "A private limited company",
        "An ordinary partnership with a written agreement"
      ],
      answer: 2,
      wrong: { 0: "A sole trader has unlimited liability and the business ends with the owner.", 1: "Partners have unlimited liability, and a partner leaving can dissolve the firm.", 3: "A written agreement does not limit the partners' liability to outsiders." },
      why: "A company gives its members limited liability and continues when shares change hands, which meets both aims.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-11", o: "d3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements are true of a sole trader?",
      options: [
        "The owner takes all the profits of the business",
        "The business must be registered before trading",
        "The owner can be made to pay business debts from personal assets",
        "The business continues after the owner's death",
        "The business is managed by directors"
      ],
      answer: [0, 2],
      wrong: { 1: "A sole trader can start without registration as a business form.", 3: "The business is the owner in law and does not have perpetual succession.", 4: "Directors manage companies; a sole trader runs the business personally." },
      why: "A sole trader keeps every profit and carries every debt personally, because the business is not a separate person.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-12", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an advantage of a company over an ordinary partnership?",
      options: [
        "Members usually have limited liability",
        "The business continues when an owner leaves",
        "Its financial affairs can be kept private",
        "Ownership can be passed on by transferring shares"
      ],
      answer: 2,
      wrong: { 0: "Limited liability is a key advantage of a company.", 1: "Perpetual succession is an advantage of a company.", 3: "Transferable shares are an advantage of a company." },
      why: "A company must file accounts publicly, so it loses the privacy that a partnership enjoys. The other options are true advantages of a company.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-13", o: "d3a", type: "match", marks: 2, diff: 2,
      stem: "Match each statement to the business form it describes.",
      rows: [
        "Run by its directors on behalf of its members",
        "Two or more owners who each have unlimited liability",
        "One owner who alone carries the business risk"
      ],
      cols: ["Sole trader", "Ordinary partnership", "Company"],
      answer: [2, 1, 0],
      why: "Directors manage a company for its members; ordinary partners share the business and each is liable without limit; a sole trader alone carries the risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-14", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Petra Lindqvist is the only shareholder and director of Lindqvist Tiles Ltd. A supplier is owed 20,000 by the company. Against whom can the supplier normally enforce the debt?",
      options: [
        "Petra personally, because she owns all the shares",
        "Petra personally, because she is the only director",
        "Petra and the company jointly",
        "The company only"
      ],
      answer: 3,
      wrong: { 0: "Owning all the shares does not make a member liable for the company's debts.", 1: "Being a director does not make Petra liable for the company's contracts.", 2: "The debt is the company's alone, unless Petra gave a personal guarantee." },
      why: "The company is a separate person and owes its own debts. Without a personal guarantee or some ground to lift the veil, the supplier can claim only against the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-15", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Which comparison of a partnership and a company is correct?",
      options: [
        "A partnership must be registered; a company need not be",
        "A partner may bind the firm; a member as such may not",
        "Partners have limited liability; members do not",
        "A partnership has perpetual succession; a company does not"
      ],
      answer: 1,
      wrong: { 0: "It is the other way round: a company must be registered.", 2: "It is the other way round: members usually have limited liability.", 3: "It is the other way round: a company has perpetual succession." },
      why: "Each partner is an agent of the firm. A member is not an agent of the company merely by owning shares; the company acts through its directors.",
      rev: ['solve', 'fact']
    },

    // d3b: limited liability
    {
      id: "d3b-01", o: "d3b", type: "mc", marks: 1, diff: 1,
      stem: "In a company limited by shares, a member's liability is limited to the amount ________ on their shares.\nWhich word correctly completes this sentence?",
      options: ["paid", "unpaid", "earned"],
      answer: 1,
      wrong: { 0: "What is already paid is already at risk; the further liability is for what is still unpaid.", 2: "Earnings such as dividends do not set the limit." },
      why: "A member can be made to pay only what is still owed on their shares. Once shares are fully paid, nothing more can be asked.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-02", o: "d3b", type: "mc", marks: 1, diff: 1,
      stem: "A limited company has debts larger than its share capital. To what extent is the company itself liable for those debts?",
      options: ["Only up to the amount of its share capital", "In full, from all its assets", "Only up to the amount unpaid on its shares"],
      answer: 1,
      wrong: { 0: "Limited liability limits the members' liability, not the company's.", 2: "The amount unpaid on shares limits what members must contribute, not what the company owes." },
      why: "The company must pay its debts from all its assets. It is the members' liability that is limited.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-03", o: "d3b", type: "mc", marks: 1, diff: 1,
      stem: "In a company limited by guarantee, members pay the amount guaranteed ________.\nWhich words correctly complete this sentence?",
      options: ["each year", "when they join", "if the company is wound up"],
      answer: 2,
      wrong: { 0: "The guarantee is not a yearly charge.", 1: "Joining does not trigger the guarantee; it is payable only on winding up." },
      why: "Members of a guarantee company promise to contribute a set amount towards its debts only if it is wound up.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-04", o: "d3b", type: "mc", marks: 1, diff: 2,
      stem: "Who mainly bears the risk that a limited company cannot pay its debts?",
      options: ["Its members", "Its creditors", "Its directors"],
      answer: 1,
      wrong: { 0: "Members risk only their share capital, so most of the risk falls elsewhere.", 2: "Directors are not as a rule liable for the company's debts." },
      why: "Because members' liability is limited, creditors can claim only against the company's assets and lose out if they are not enough.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-05", o: "d3b", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following does NOT help a lender protect itself when lending to a limited company?",
      options: ["Taking a charge over the company's assets", "Relying on the members' limited liability", "Taking a personal guarantee from a director"],
      answer: 1,
      wrong: { 0: "Security over assets gives the lender priority over unsecured creditors.", 2: "A personal guarantee gives the lender a claim against someone other than the company." },
      why: "Limited liability protects members, not creditors; it reduces what the lender can recover. Security over assets and a personal guarantee both protect the lender.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-06", o: "d3b", type: "match", marks: 1, diff: 2,
      stem: "Match each kind of company to the liability of its members.",
      rows: [
        "Company limited by shares",
        "Company limited by guarantee",
        "Unlimited company"
      ],
      cols: ["Amount unpaid on shares", "Amount promised on winding up", "No limit"],
      answer: [0, 1, 2],
      why: "Share companies limit liability to unpaid share capital; guarantee companies to the promised amount; unlimited companies set no limit.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-07", o: "d3b", type: "mc", marks: 1, diff: 2,
      stem: "A member whose shares are fully paid must contribute ________ when the company fails.\nWhich word correctly completes this sentence?",
      options: ["nothing more", "a share of the debts", "their dividends back"],
      answer: 0,
      wrong: { 1: "Members are not liable for the company's debts beyond what is unpaid on their shares.", 2: "Lawfully paid dividends do not have to be repaid because the company later fails." },
      why: "With fully paid shares the member's limited liability is used up: no further sum can be asked.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-08", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about limited liability.\n1. It protects the personal assets of the company's members.\n2. It prevents a director who has given a personal guarantee from being sued on it.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a personal guarantee is the director's own promise.", 2: "Only statement 1 is correct.", 3: "Statement 1 is correct: members' own assets are protected." },
      why: "Limited liability shields members' personal assets from the company's debts. A personal guarantee is a separate promise the guarantor must honour.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-09", o: "d3b", type: "mc", marks: 2, diff: 3,
      stem: "Ines Varga holds 10,000 shares of 1 each in Varga Optics Ltd, on which she has paid 75 cents a share. The company is wound up owing far more than its assets. How much more can Ines be made to pay?",
      options: ["Nothing", "2,500", "7,500", "10,000"],
      answer: 1,
      wrong: { 0: "Her shares are partly paid, so the unpaid part can still be called.", 2: "7,500 is what she has already paid, not what is unpaid.", 3: "10,000 is the full share price, of which most is already paid." },
      why: "25 cents a share is unpaid on 10,000 shares: 2,500. That is the limit of her liability as a member.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-10", o: "d3b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about limited liability true or false?",
      rows: [
        "A company limited by guarantee often has no share capital",
        "Members of a limited company are liable for its debts in full",
        "An unlimited company is a separate legal person",
        "Creditors can check a company's public accounts before giving credit"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Guarantee companies usually have no share capital. Members' liability is limited, not full. An unlimited company is still a separate person. Companies file accounts that creditors can inspect.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-11", o: "d3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about limited liability are correct?",
      options: [
        "It limits the liability of members, not of the company",
        "It means creditors may claim against members' homes",
        "Rules stopping capital being returned to members help protect creditors",
        "It makes directors liable for the company's debts",
        "It applies only to public companies"
      ],
      answer: [0, 2],
      wrong: { 1: "Limited liability keeps creditors away from members' own assets.", 3: "Directors are not liable for company debts merely by being directors.", 4: "Private companies limited by shares or guarantee also have it." },
      why: "Limited liability caps what members can be asked to pay; the company owes its debts in full. Because creditors depend on company assets, the law restricts returning capital to members.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-12", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a way for a supplier to reduce its risk when dealing with a limited company?",
      options: [
        "Asking a director for a personal guarantee",
        "Taking security over the company's assets",
        "Checking the company's filed accounts first",
        "Claiming the debt from any member it chooses"
      ],
      answer: 3,
      wrong: { 0: "A personal guarantee gives a claim against the guarantor.", 1: "Security gives priority over the assets charged.", 2: "Filed accounts help the supplier judge the company's strength." },
      why: "Members of a limited company are not liable for its debts beyond their unpaid share capital, so a creditor cannot simply claim from a member.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-13", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Arlo Fenwick is a member of Brightwater Rowing Club Ltd, a company limited by guarantee, and promised 50 under its constitution. The club is wound up owing 30,000 with few assets. What is Arlo's liability?",
      options: [
        "Nothing, as the club has no share capital",
        "His share of the 30,000, split among all members",
        "Up to 50",
        "An equal share with the directors"
      ],
      answer: 2,
      wrong: { 0: "Members of a guarantee company owe the amount they guaranteed on winding up.", 1: "His liability is capped at the amount he guaranteed.", 3: "Directors and members are not liable in equal shares for the debts." },
      why: "In a company limited by guarantee each member's liability is the amount they promised to pay on winding up: here up to 50.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-14", o: "d3b", type: "match", marks: 2, diff: 2,
      stem: "Is each person liable for a debt that Halyard Freight Ltd cannot pay?",
      rows: [
        "A member with fully paid shares",
        "A director who personally guaranteed that debt",
        "A member with partly paid shares, for the unpaid amount",
        "An employee of the company"
      ],
      cols: ["Yes", "No"],
      answer: [1, 0, 0, 1],
      why: "Fully paid members owe nothing more, and employees are not liable for company debts. A guarantor is bound by the guarantee, and a member must pay what is unpaid on partly paid shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-15", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Why does limited liability matter to investors in large companies?",
      options: [
        "It guarantees them a return on their shares",
        "It caps their loss at what they paid or still owe",
        "It gives them the right to manage the company",
        "It lets them claim the company's assets personally"
      ],
      answer: 1,
      wrong: { 0: "Limited liability caps loss; it does not promise any return.", 2: "Management belongs to the directors; limited liability gives no right to manage.", 3: "The company's assets belong to the company, not the members." },
      why: "Investors can buy shares knowing their risk is capped at the price of the shares, which makes it easier for companies to raise capital from many people.",
      rev: ['solve', 'fact']
    },

    // d3c: kinds of company
    {
      id: "d3c-01", o: "d3c", type: "mc", marks: 1, diff: 1,
      stem: "Only a ________ company may offer its shares to the public.\nWhich word correctly completes this sentence?",
      options: ["private", "public", "guarantee"],
      answer: 1,
      wrong: { 0: "A private company may not offer its shares to the public.", 2: "Guarantee companies usually have no shares to offer." },
      why: "The right to offer shares to the public marks out a public company from a private one.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-02", o: "d3c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following statements about public and listed companies is NOT correct?",
      options: ["A listed company must be a public company", "Every public company must be listed on a stock exchange", "A public company may choose to have no listing on any exchange"],
      answer: 1,
      wrong: { 0: "Only a public company may offer its shares to the public, so a listed company must be public.", 2: "Listing is a choice; many public companies have no listing." },
      why: "A listed company must be public, but being public does not require a listing.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-03", o: "d3c", type: "mc", marks: 1, diff: 2,
      stem: "An office held by one person at a time, which continues as a legal person when the holder changes, is a ________.\nWhich words correctly complete this sentence?",
      options: ["corporation aggregate", "corporation sole", "sole trader"],
      answer: 1,
      wrong: { 0: "A corporation aggregate has many members at once.", 2: "A sole trader is a person in business alone, not a corporation." },
      why: "A corporation sole is a single office with legal personality that passes from one holder to the next.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-04", o: "d3c", type: "mc", marks: 1, diff: 1,
      stem: "The most common way of creating a corporation today is ________.\nWhich words correctly complete this sentence?",
      options: ["by a charter from the state", "by a law made for it", "by registration under companies legislation"],
      answer: 2,
      wrong: { 0: "Charters are kept for a few bodies, such as old universities and professional bodies.", 1: "Statutory corporations are created only for special public purposes." },
      why: "Most corporations are companies formed simply by registering under companies legislation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-05", o: "d3c", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a feature of every public company?",
      options: ["It may offer its shares to the public", "It must meet a minimum share capital set by law", "It is listed on a stock exchange"],
      answer: 2,
      wrong: { 0: "A public company may raise capital from the public.", 1: "A public company must have the minimum share capital the law sets." },
      why: "A public company may raise capital from the public and must have the minimum share capital the law sets. It may, but need not, be listed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-06", o: "d3c", type: "match", marks: 1, diff: 2,
      stem: "Match each corporation to how it is created.",
      rows: [
        "A professional body created by a grant from the head of state",
        "A public body created by a law passed for it",
        "A trading company formed by filing documents with the registrar"
      ],
      cols: ["Chartered", "Statutory", "Registered"],
      answer: [0, 1, 2],
      why: "Chartered corporations come from a charter, statutory ones from a law made for them, and registered companies from registration under companies legislation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-07", o: "d3c", type: "mc", marks: 1, diff: 2,
      stem: "A company that is controlled by another company, for example because that other company holds most of its voting rights, is its ________.\nWhich word correctly completes this sentence?",
      options: ["associate", "subsidiary", "branch"],
      answer: 1,
      wrong: { 0: "An associate is one in which another company has influence but not control.", 2: "A branch is part of the same company, not a separate company." },
      why: "Control, such as holding most of the voting rights or being able to appoint most of the board, makes a company a subsidiary of its holding company.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-08", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A private company may offer its shares to the public if its members agree.\n2. A company in a group is a separate legal person from its holding company.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a private company may not offer its shares to the public.", 2: "Only statement 2 is correct.", 3: "Statement 2 is correct: each group company is separate." },
      why: "Offering shares to the public needs a public company, whatever the members want. Every company in a group keeps its own legal personality.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-09", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Selwyn Rhee and his two sisters own Rhee Glass Ltd, a private company. They want to raise 20 million by selling shares to the public. What must they do first?",
      options: [
        "Obtain a listing on a stock exchange",
        "Convert the company into a company limited by guarantee",
        "Pass a resolution allowing the private company to offer shares",
        "Re-register the company as a public company"
      ],
      answer: 3,
      wrong: { 0: "A listing is available only to public companies, so it cannot come first.", 1: "A guarantee company usually has no shares to sell.", 2: "No resolution lets a private company offer shares to the public." },
      why: "Only a public company may offer shares to the public, so Rhee Glass must first re-register as public and meet the minimum share capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-10", o: "d3c", type: "match", marks: 2, diff: 2,
      stem: "Is each statement true of a private company?",
      rows: [
        "It may sell shares to the general public",
        "It may be owned by members of one family",
        "Its shares may be traded on a stock exchange",
        "It usually has fewer formalities than a public company"
      ],
      cols: ["Yes", "No"],
      answer: [1, 0, 1, 0],
      why: "A private company may not offer shares to the public and so cannot be listed. It suits family and owner-managed firms and carries fewer formalities.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-11", o: "d3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are corporations aggregate?",
      options: [
        "A registered company with many shareholders",
        "A single public office that passes from holder to holder",
        "A professional body created by charter with thousands of members",
        "A sole trader with many employees",
        "An ordinary partnership of twenty partners"
      ],
      answer: [0, 2],
      wrong: { 1: "An office held by one person at a time is a corporation sole.", 3: "A sole trader is not a corporation, however many staff it has.", 4: "An ordinary partnership is not a corporation." },
      why: "A corporation aggregate is a legal person made up of many members at once, such as a registered company or a chartered body.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-12", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a correct statement about public companies?",
      options: [
        "They may raise capital by offering shares to the public",
        "They must have at least the minimum share capital set by law",
        "They usually face stricter rules than private companies",
        "They must have their shares traded on a stock exchange"
      ],
      answer: 3,
      wrong: { 0: "Offering shares to the public is the defining feature of a public company.", 1: "Public companies must meet a legal minimum share capital.", 2: "Public companies are usually subject to stricter rules." },
      why: "Listing on a stock exchange is optional. A public company may stay unlisted and still offer shares to the public.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-13", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Odile Marchetti sets up a company to run a local animal charity. She wants no shareholders, but members who promise a small sum if it is ever wound up. Which kind of company suits her?",
      options: [
        "A company limited by guarantee",
        "A public company limited by shares",
        "An unlimited company",
        "A private company limited by shares"
      ],
      answer: 0,
      wrong: { 1: "A public share company would have shareholders and a minimum share capital.", 2: "Members of an unlimited company risk unlimited contributions.", 3: "A share company has shareholders, which Odile does not want." },
      why: "A company limited by guarantee usually has no share capital; its members promise a set amount if it is wound up, which suits charities and clubs.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-14", o: "d3c", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the kind of company it fits best.",
      rows: [
        "Shares traded daily on a stock exchange",
        "Shares held by two founders, never offered to outsiders",
        "Members promise a set sum on winding up and hold no shares"
      ],
      cols: ["Listed public company", "Private company limited by shares", "Company limited by guarantee"],
      answer: [0, 1, 2],
      why: "Exchange trading needs a listed public company; a founder-owned firm with no public offer fits a private share company; a promise on winding up without shares marks a guarantee company.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-15", o: "d3c", type: "mc", marks: 2, diff: 3,
      stem: "Corvid Holdings plc holds 70% of the voting shares in Kestrel Parts Ltd. Kestrel cannot pay a supplier. Which statement is correct?",
      options: [
        "Corvid must pay, as Kestrel is part of its business",
        "Kestrel is Corvid's subsidiary, but Kestrel alone owes the debt",
        "Kestrel is not a subsidiary, as Corvid holds less than all its shares",
        "The supplier may claim from Corvid's own shareholders"
      ],
      answer: 1,
      wrong: { 0: "A subsidiary is a separate legal person; its holding company is not liable for its debts as a rule.", 2: "Control through most of the voting rights is enough to make Kestrel a subsidiary.", 3: "Corvid's shareholders are two steps removed and have limited liability." },
      why: "Holding most of the votes makes Corvid the holding company, but each company in a group is a separate person, so Kestrel's debts are its own.",
      rev: ['solve', 'fact']
    },

    // d3d: separate legal personality
    {
      id: "d3d-01", o: "d3d", type: "mc", marks: 1, diff: 1,
      stem: "The separation between a company and its members is often called the ________.\nWhich words correctly complete this sentence?",
      options: ["veil of incorporation", "memorandum of association", "doctrine of privity"],
      answer: 0,
      wrong: { 1: "The memorandum is a document used to form a company, not the name for the separation.", 2: "Privity is a contract rule about who can enforce a contract." },
      why: "Separate personality puts a veil between the company and its members, so outsiders deal with the company itself.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-02", o: "d3d", type: "mc", marks: 1, diff: 1,
      stem: "What did the court hold in Salomon v Salomon?",
      options: ["A company controlled by one person acts as that person's agent", "A member holding nearly all the shares is liable for its debts", "A one-person company is still a separate legal person"],
      answer: 2,
      wrong: { 0: "The court rejected the argument that the company was Mr Salomon's agent.", 1: "Mr Salomon was not liable for the company's debts; his liability as a member was limited." },
      why: "Mr Salomon held almost all the shares, yet the company was a different person, so he could be its secured creditor.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-03", o: "d3d", type: "mc", marks: 1, diff: 2,
      stem: "Which case decided that a controlling shareholder could also be the company's employee?",
      options: ["Macaura v Northern Assurance", "Lee v Lee's Air Farming", "Gilford Motor v Horne"],
      answer: 1,
      wrong: { 0: "Macaura is about a shareholder's lack of insurable interest in company property.", 2: "Gilford Motor is about lifting the veil to stop evasion of a promise." },
      why: "Mr Lee owned nearly all the shares and was governing director, yet he was also the company's employee as its pilot.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-04", o: "d3d", type: "mc", marks: 1, diff: 2,
      stem: "In Macaura v Northern Assurance, why could the sole shareholder not claim for the burnt timber?",
      options: [
        "The fire was started deliberately",
        "The timber belonged to the company, not to him",
        "The company had not paid the premium"
      ],
      answer: 1,
      wrong: { 0: "The case did not turn on how the fire started.", 2: "Mr Macaura insured the timber himself; the company's payments were not the issue." },
      why: "The company owned the timber, so the shareholder had no insurable interest in it, even though he owned all the shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-05", o: "d3d", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following does NOT follow from a company's separate legal personality?",
      options: ["The members own the company's assets", "The company can own property in its own name", "The company can sue and be sued in its own name"],
      answer: 0,
      wrong: { 1: "As a legal person the company holds its own property.", 2: "As a legal person the company takes part in legal action in its own name." },
      why: "As a legal person the company holds its own property and sues and is sued in its own name. Members own shares; the company owns its assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-06", o: "d3d", type: "match", marks: 1, diff: 2,
      stem: "Match each case to the point it decided.",
      rows: [
        "Salomon v Salomon",
        "Macaura v Northern Assurance",
        "Lee v Lee's Air Farming"
      ],
      cols: ["A one-person company is separate", "Members do not own company property", "A controller can be an employee"],
      answer: [0, 1, 2],
      why: "Salomon set the rule of separate personality, Macaura showed members have no interest in company assets, and Lee showed a controller can be employed by the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-07", o: "d3d", type: "mc", marks: 1, diff: 2,
      stem: "In Salomon v Salomon, Mr Salomon was repaid before the unsecured creditors because he held ________.\nWhich words correctly complete this sentence?",
      options: ["most of the shares", "secured debentures", "the office of director"],
      answer: 1,
      wrong: { 0: "Shareholders are repaid after creditors, so his shares did not give priority.", 2: "Being a director gives no priority in a winding up." },
      why: "Mr Salomon was a secured creditor of the company through his debentures, and the company was a separate person from him, so the security was valid.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-08", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A company's existence is not affected by the death of one of its members.\n2. A member is an agent of the company merely because of owning shares in it.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: owning shares does not make a member the company's agent.", 2: "Only statement 1 is correct.", 3: "Statement 1 is correct: perpetual succession keeps the company going." },
      why: "Perpetual succession means members may die or change without ending the company. Members are not its agents just by holding shares; it acts through its directors and other agents.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-09", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "Rowan Achebe owns all the shares in Achebe Haulage Ltd. Rowan's personal creditor tries to seize one of the company's lorries to pay Rowan's private debt. What is the legal position?",
      options: [
        "The creditor may take the lorry, as Rowan owns the company",
        "The creditor may take the lorry if Rowan is also a director",
        "The creditor may take the lorry, but only up to the value of Rowan's shares",
        "The creditor may not take it, as the lorry belongs to the company"
      ],
      answer: 3,
      wrong: { 0: "Owning all the shares does not make Rowan the owner of the company's lorries.", 1: "Being a director does not give Rowan ownership of company property.", 2: "Rowan's shares are her own property, but the lorry is not." },
      why: "The company is a separate person and owns the lorry. Rowan's creditor may pursue Rowan's own property, such as her shares, but not the company's assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-10", o: "d3d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about separate legal personality true or false?",
      rows: [
        "A company can make contracts with its own members",
        "A company's debts are the debts of its members",
        "A company can be sued in its own name",
        "Using a company to obtain limited liability is a sham"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A company can contract with its members, as Salomon and Lee show, and can be sued. Its debts are its own, and choosing incorporation to limit liability is lawful (Salomon).",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-11", o: "d3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements reflect the decision in Salomon v Salomon?",
      options: [
        "A company is separate from its members even if one holds nearly all the shares",
        "A member can never also be a creditor of the company",
        "A properly formed company is not the agent of its controlling member",
        "Members are liable for company debts when the company fails",
        "Small companies are not legal persons"
      ],
      answer: [0, 2],
      wrong: { 1: "Mr Salomon was both a member and a secured creditor.", 3: "Members' liability was limited; the creditors bore the loss.", 4: "Salomon applied separate personality to a small, closely held company." },
      why: "The House of Lords held that the company was a distinct person, not Mr Salomon's agent or trustee, even though he held almost all the shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-12", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT follow from separate legal personality?",
      options: [
        "A company carries on after its members change",
        "A company's property is held in its own name",
        "A shareholder may insure company property in their own name",
        "A company may employ one of its shareholders"
      ],
      answer: 2,
      wrong: { 0: "Perpetual succession follows from separate personality.", 1: "The company owns its own property.", 3: "Lee v Lee's Air Farming shows a company may employ a shareholder." },
      why: "Because company property belongs to the company, a shareholder has no insurable interest in it (Macaura), so the shareholder's own policy would not pay out.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-13", o: "d3d", type: "mc", marks: 2, diff: 3,
      stem: "While Tobias Renn held 98% of the shares in Renn Surveys Ltd and was its sole director, the company gave him a written contract of employment as its chief surveyor, on a salary. He later sells all his shares to Quarry Group, which ends his work without the notice his contract requires, saying a person who controlled the company could never have been its employee. Tobias claims pay in lieu of notice. Which statement is correct?",
      options: [
        "The claim fails, because Tobias could not employ himself",
        "The claim fails, because a director cannot also be an employee",
        "The claim can succeed, as the company was a separate person",
        "The claim succeeds only for 2% of the sum, the shares he did not own"
      ],
      answer: 2,
      wrong: { 0: "Tobias did not employ himself; the company, a separate person, employed him.", 1: "A director can also hold a contract of employment with the company.", 3: "His rights under the contract do not depend on how many shares he held." },
      why: "Because a company is a separate person, it can make a contract of employment with the person who controls it, as Lee v Lee's Air Farming shows. Tobias was the company's employee and can enforce his notice term.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-14", o: "d3d", type: "match", marks: 2, diff: 2,
      stem: "Juniper Mills Ltd is owned by three members. Whose is each of the following?",
      rows: [
        "The factory bought by Juniper Mills Ltd",
        "The shares in Juniper Mills Ltd",
        "The debt owed to the company's bank"
      ],
      cols: ["The company's", "The members'"],
      answer: [0, 1, 0],
      why: "The company owns its property and owes its debts. The members own their shares, which are their property, not the company's.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-15", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "What does the phrase 'veil of incorporation' describe?",
      options: [
        "The secrecy of a company's accounts from the public",
        "The rule that directors' decisions cannot be questioned",
        "The privacy of a company's list of members",
        "The line between a company and the members behind it"
      ],
      answer: 3,
      wrong: { 0: "Company accounts are filed publicly; the veil is not about secrecy of accounts.", 1: "The veil concerns members' separation from the company, not directors' decisions.", 2: "The veil is not about keeping the members' names private." },
      why: "Separate personality draws a veil between the company and its members: the company's acts, assets and debts are its own, and outsiders deal with it.",
      rev: ['solve', 'fact']
    },

    // d3e: lifting the veil
    {
      id: "d3e-01", o: "d3e", type: "mc", marks: 1, diff: 1,
      stem: "When will the courts lift the veil of incorporation?",
      options: ["Only in narrow cases, such as evading an existing obligation", "Whenever it seems fair and just to the court to do so", "Whenever one person holds nearly all of the company's shares"],
      answer: 0,
      wrong: { 1: "Fairness alone is not enough; separate personality is the rule.", 2: "Salomon shows that one-person control does not lift the veil." },
      why: "Separate personality is the rule. The courts look behind it only in limited situations, chiefly evasion of an existing legal obligation, as Prest v Petrodel made clear.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3e-02", o: "d3e", type: "mc", marks: 1, diff: 1,
      stem: "In Gilford Motor v Horne, the company was a ________ used to evade an existing promise.\nWhich word correctly completes this sentence?",
      options: ["subsidiary", "façade", "partnership"],
      answer: 1,
      wrong: { 0: "The company was not a group subsidiary; it was set up to hide Mr Horne's own competing business.", 2: "It was a company, not a partnership." },
      why: "Mr Horne set up the company to break his promise not to approach his old employer's customers, so the court treated it as a façade.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3e-03", o: "d3e", type: "mc", marks: 1, diff: 2,
      stem: "In Jones v Lipman, what did the court order?",
      options: [
        "Damages against the company only",
        "That Mr Lipman and his company complete the sale of the land",
        "That the company be wound up"
      ],
      answer: 1,
      wrong: { 0: "The court went further and ordered the sale to be completed.", 2: "The court did not wind the company up; it made it complete the sale." },
      why: "Mr Lipman moved the land to his company to escape his contract. The court ordered both him and the company to complete the sale.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3e-04", o: "d3e", type: "mc", marks: 1, diff: 2,
      stem: "Under Prest v Petrodel, the veil may be pierced where a person deliberately ________ an existing legal obligation by using a company under their control.\nWhich word correctly completes this sentence?",
      options: ["evades", "discloses", "fulfils"],
      answer: 0,
      wrong: { 1: "Disclosing an obligation is no reason to pierce the veil.", 2: "Fulfilling an obligation gives no reason to look behind the company." },
      why: "The Supreme Court limited piercing to evasion: interposing a company to evade an existing obligation, and only as a last resort.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3e-05", o: "d3e", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following cases is NOT an example of the courts looking behind a company?",
      options: ["Gilford Motor v Horne", "Salomon v Salomon", "Daimler v Continental Tyre"],
      answer: 1,
      wrong: { 0: "Gilford Motor lifted the veil to stop evasion of a promise not to compete.", 2: "Daimler looked at who controlled the company to find enemy character." },
      why: "Salomon upheld separate personality. Gilford Motor lifted the veil to stop evasion of a promise, and Daimler looked at who controlled a company to find enemy character.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3e-06", o: "d3e", type: "match", marks: 1, diff: 2,
      stem: "Was the veil lifted in each case?",
      rows: [
        "Jones v Lipman",
        "Adams v Cape Industries",
        "Daimler v Continental Tyre"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0],
      why: "Jones v Lipman and Daimler looked behind the company. Adams v Cape refused to treat a group as one, keeping each company separate.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3e-07", o: "d3e", type: "mc", marks: 1, diff: 2,
      stem: "Carrying on a company's business with intent to defraud its creditors, which can make those knowingly involved personally liable, is called ________.\nWhich words correctly complete this sentence?",
      options: ["fraudulent trading", "insider dealing", "misfeasance"],
      answer: 0,
      wrong: { 1: "Insider dealing is trading in securities on inside information.", 2: "Misfeasance is a breach of duty by an officer, not the name for trading to cheat creditors." },
      why: "Fraudulent trading is a statutory case where people behind a company can be made to contribute to its assets personally.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3e-08", o: "d3e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Statute may make people personally liable for a company's debts in some cases.\n2. Adams v Cape Industries held that a group of companies is always treated as a single person.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: Adams v Cape kept each group company separate.", 2: "Only statement 1 is correct.", 3: "Statement 1 is correct: fraudulent trading is an example." },
      why: "Statute lifts the veil in cases such as fraudulent trading. Adams v Cape Industries confirmed that companies in a group remain separate persons.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3e-09", o: "d3e", type: "mc", marks: 2, diff: 2,
      stem: "Imogen Tarrant agrees to sell her cottage to Desmond Kaye. Before completion she transfers it to Tarrant Homes Ltd, which she owns, and says the company will not sell. What is Desmond's most likely remedy?",
      options: [
        "None, as the company never contracted with him",
        "Damages from the company only",
        "An order that Imogen and the company complete the sale",
        "A share in Tarrant Homes Ltd equal to the cottage's value"
      ],
      answer: 2,
      wrong: { 0: "The company is a façade used to evade Imogen's existing contract.", 1: "The court can go further and order the sale to be completed.", 3: "There is no remedy of a share in the company." },
      why: "As in Jones v Lipman, a company used to escape an existing contract does not protect its controller: the court can order both to complete.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3e-10", o: "d3e", type: "match", marks: 2, diff: 2,
      stem: "Would the court lift the veil in each case?",
      rows: [
        "A seller moves land to her own company to avoid a sale she agreed",
        "A group puts a risky activity in a new subsidiary to limit future claims",
        "A former director forms a company to break a promise not to compete",
        "A creditor of a failed company wants the members to pay because it is unfair"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Evading an existing duty, as in Jones v Lipman and Gilford Motor, lets the court look behind the company. Arranging a group for future risk is lawful (Adams v Cape), and unfairness alone is not enough.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3e-11", o: "d3e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about lifting the veil are correct?",
      options: [
        "It is the exception, and separate personality is the rule",
        "The courts lift it whenever a company cannot pay its debts",
        "In wartime the courts may look at who controls a company",
        "It is lifted in every case where a company has one shareholder",
        "Only the courts, never statute, can lift it"
      ],
      answer: [0, 2],
      wrong: { 1: "Insolvency alone is no ground; creditors bear that risk.", 3: "Salomon shows a one-person company is still separate.", 4: "Statute lifts it too, for example for fraudulent trading." },
      why: "The veil is set aside only in narrow cases. One is enemy character in wartime, where the courts look at the company's controllers (Daimler v Continental Tyre).",
      rev: ['solve', 'fact']
    },
    {
      id: "d3e-12", o: "d3e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a ground on which the veil of incorporation has been lifted?",
      options: [
        "A company used to evade an existing contractual promise",
        "A company used to avoid completing an agreed sale of land",
        "Directors knowingly carrying on business to defraud creditors",
        "A company formed to limit its owner's risk for future debts"
      ],
      answer: 3,
      wrong: { 0: "Gilford Motor v Horne lifted the veil for this.", 1: "Jones v Lipman lifted the veil for this.", 2: "Fraudulent trading is a statutory ground." },
      why: "Forming a company to limit liability for future debts is the lawful purpose of incorporation recognised in Salomon, not a reason to lift the veil.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3e-13", o: "d3e", type: "mc", marks: 2, diff: 3,
      stem: "Hamza Okoro sold his gym business and promised the buyer not to run a gym in the same town for two years. Six months later his wife and a friend form Fitform Ltd, which Hamza in fact runs, and it opens a gym in the town. What can the buyer most likely do?",
      options: [
        "Nothing, as Fitform Ltd made no promise",
        "Sue Hamza for damages but not stop Fitform Ltd",
        "Have Fitform Ltd wound up for breach of contract",
        "Obtain an order against Hamza and Fitform Ltd to stop the gym"
      ],
      answer: 3,
      wrong: { 0: "The company is a façade for Hamza's own breach, so its separate personality does not protect him.", 1: "As in Gilford Motor, the order can reach the company too.", 2: "The usual remedy is an injunction, not winding up." },
      why: "As in Gilford Motor v Horne, a company formed to evade an existing promise is a façade, and the court can grant an injunction against both the controller and the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3e-14", o: "d3e", type: "match", marks: 2, diff: 2,
      stem: "Match each case to the point it is known for.",
      rows: [
        "Daimler v Continental Tyre",
        "Adams v Cape Industries",
        "Prest v Petrodel",
        "Gilford Motor v Horne"
      ],
      cols: ["Enemy character", "Group companies kept separate", "Limits piercing to evasion", "Company used to break a promise"],
      answer: [0, 1, 2, 3],
      why: "Daimler looked at enemy control; Adams v Cape refused to treat a group as one; Prest v Petrodel confined piercing to evasion of existing obligations; Gilford Motor stopped a company used to break a covenant.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3e-15", o: "d3e", type: "mc", marks: 2, diff: 3,
      stem: "Larkspur Mining plc puts its overseas mining work into a new subsidiary so that any future injury claims are made against the subsidiary alone. Years later, injured workers sue the holding company, relying only on lifting the veil to make it answer for the subsidiary's liabilities; they do not claim that the holding company itself owed them any duty. Which statement best reflects the law?",
      options: [
        "The veil will be lifted, because the group acts as one economic unit",
        "The veil will be lifted, because the structure was chosen to limit liability",
        "The workers may claim from Larkspur's shareholders",
        "The veil will not be lifted, as limiting future liability is lawful"
      ],
      answer: 3,
      wrong: { 0: "Adams v Cape rejected treating a group as a single economic unit in this way.", 1: "Using a structure to limit future liability is lawful; it is evasion of existing duties that is not.", 2: "Shareholders have limited liability and are further removed still." },
      why: "Adams v Cape Industries held that each company in a group is separate and that structuring a group to limit future liability is not a reason to pierce the veil.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-16", o: "d3c", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a requirement for a public company?",
      options: [
        "Allotted share capital of at least £50,000",
        "At least two directors",
        "At least two members"
      ],
      answer: 2,
      wrong: { 0: "A public company needs allotted shares of at least the authorised minimum, £50,000, before it may trade.", 1: "A public company must have at least two directors; a private company needs only one." },
      why: "Under the Companies Act 2006 any company, public or private, may be formed and run with a single member. The £50,000 authorised minimum and the second director are extra requirements for a public company.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3d-16", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a consequence of a company's separate legal personality?",
      options: [
        "The company owns its property in its own name",
        "The company can sue and be sued in its own name",
        "The company continues to exist when its members die",
        "The members own the company's assets in proportion to their shares"
      ],
      answer: 3,
      wrong: { 0: "Because the company is a person, its assets belong to it, not to its members.", 1: "Being a legal person, the company is the proper party to its own legal actions.", 2: "Perpetual succession: a change of members does not affect the company's existence." },
      why: "A member owns shares, not a share of the company's assets: the assets belong to the company itself (Macaura v Northern Assurance). Owning property, suing and perpetual succession all follow from separate personality.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3e-16", o: "d3e", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is NOT a case in which the law may look behind the veil of incorporation?",
      options: [
        "A director is made to contribute for wrongful trading under s.214 Insolvency Act 1986",
        "A sole shareholder runs the company as its paid managing director",
        "A company is formed to evade a legal duty its owner already owes",
        "A disqualified director takes part in managing a company"
      ],
      answer: 1,
      wrong: { 0: "Section 214 makes directors personally contribute to the company's assets, a statutory lifting of the veil.", 2: "The courts lift the veil where a company is a facade to evade an existing obligation (Gilford Motor v Horne).", 3: "A disqualified person who manages a company is personally liable for its debts under the Company Directors Disqualification Act 1986 s.15." },
      why: "Owning all the shares and also working for the company is lawful and keeps the veil intact: Salomon v Salomon, and Lee v Lee's Air Farming, where the sole owner was still the company's employee.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24 (audit against the specimen and examiner's reports)
    {
      id: "d3b-16", o: "d3b", type: "match", marks: 2, diff: 2,
      stem: "A member of a limited company asks about her position. Is each statement true or false?",
      rows: [
        "Limited liability means that the company's own liability for its debts is limited",
        "A member whose shares are fully paid must still contribute up to their nominal value in a winding up",
        "A member of a company limited by shares must pay the company's debts if its assets run out",
        "Limited liability protects the company's creditors from loss"
      ],
      cols: ["True","False"],
      answer: [1, 1, 1, 1],
      why: "All four are false. The company pays its debts in full; it is the members' liability that is limited, to any amount unpaid on their shares. Creditors therefore bear the risk of the company failing.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-17", o: "d3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about public companies are correct?",
      options: [
        "A public company may be formed by a single subscriber",
        "A public company may be registered as an unlimited company",
        "A public company must have its shares traded on a stock exchange",
        "Each allotted share of a public company must be at least a quarter paid up"
      ],
      answer: [0, 3],
      wrong: { 1: "A public company is always a company limited by shares.", 2: "Listing is optional: many public companies are not traded on any exchange." },
      why: "Any company, public or private, may have a single member. A public company is always limited, need not be listed, and each share it allots must be paid up to at least a quarter of its nominal value.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-18", o: "d3c", type: "mc", marks: 1, diff: 2,
      stem: "Tobias Wren owns every share in Wren Holdings plc, a public company whose shares are not traded on any stock exchange. A rival tells him that the company is breaking the law, because a public company must have at least two members and must be listed. Is the rival right?",
      options: [
        "Partly, as a public company needs two members but need not be listed",
        "No, as a public company may have one member and need not be listed",
        "Partly, as a public company may have one member but must be listed"
      ],
      answer: 1,
      wrong: { 0: "A public company may have a single member; it is two directors, not two members, that it needs.", 2: "Listing is optional for a public company." },
      why: "Under the Companies Act 2006 any company may have one member, and a public company's shares need not be traded on a stock exchange.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-19", o: "d3c", type: "mc", marks: 2, diff: 3,
      stem: "Ulla Brandt and Viktor Sane will form a company to run a chain of gyms and later offer its shares to the public, though they want no stock-exchange listing. Ulla is to hold all the shares, allotted at £60,000 nominal value and fully paid. Viktor is to be the only officer, as sole director. What change to the plan is needed if they register a public company?",
      options: [
        "The company must have a second member",
        "The company must apply for a stock-exchange listing",
        "The company must have a second director and a company secretary",
        "The company must have a second member as well as a company secretary"
      ],
      answer: 2,
      wrong: { 0: "A public company may have a single member.", 1: "A public company may offer shares to the public without being listed.", 3: "The secretary is needed, but a second member is not." },
      why: "A public company needs at least two directors and a company secretary. One member is enough, listing is optional, and £60,000 fully paid meets the minimum share capital.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d3-01", area: "d", o: ["d3b", "d3d", "d3e"],
      scenario: "Wilhelmina Foy owns 95% of the shares in Foy Kitchens Ltd, a private company, and is its managing director. Her shares are fully paid. She also lent the company 40,000, secured by a charge on its assets. Last year she sold a second kitchen business to Ashgrove Interiors and promised not to trade in kitchens in the same city for three years. Last month Foy Kitchens Ltd opened a showroom in that city. Foy Kitchens Ltd has now gone into liquidation owing its unsecured suppliers 300,000.",
      items: [
        {
          id: "mtq-d3-01-1", type: "mc", marks: 2, diff: 2,
          stem: "What is Wilhelmina's liability, as a member, towards the unsecured suppliers?",
          options: [
            "Nothing more, as her shares are fully paid",
            "95% of the 300,000, in line with her shareholding",
            "The full 300,000, as she controls the company",
            "Up to the 40,000 she lent the company"
          ],
          answer: 0,
          wrong: { 1: "Members are not liable for company debts in proportion to their shares.", 2: "Control does not make a member liable for company debts (Salomon).", 3: "Her loan makes her a creditor of the company, not liable to its creditors." },
          why: "Limited liability caps a member's liability at the amount unpaid on their shares. Her shares are fully paid, so as a member she owes nothing more.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d3-01-2", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Wilhelmina's secured loan correct?",
          rows: [
            "She can be a secured creditor of a company she controls",
            "Her charge is void because she is the main shareholder",
            "She may be repaid from the charged assets before the unsecured suppliers",
            "Her loan is treated as share capital because she is a member"
          ],
          cols: ["Yes", "No"],
          answer: [0, 1, 0, 1],
          why: "As in Salomon v Salomon, the company is a separate person, so a controlling member can lend to it on security and be repaid ahead of unsecured creditors. A loan is not share capital.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d3-01-3", type: "mc", marks: 2, diff: 3,
          stem: "Ashgrove Interiors wants to stop the new showroom. Which statement is correct?",
          options: [
            "It cannot, because the company made no promise",
            "It can, because a company owned by a person who made a promise is always bound by it",
            "It may get an order against both if the company is used to evade her promise",
            "It can only claim as an unsecured creditor in the liquidation"
          ],
          answer: 2,
          wrong: { 0: "A company used as a façade to evade its controller's existing promise does not shield her (Gilford Motor v Horne).", 1: "The veil is not lifted always; it is lifted where the company is used to evade an existing obligation.", 3: "Ashgrove's aim is to stop the trading, and it is not owed a debt by the company." },
          why: "Wilhelmina was under an existing obligation not to trade. If the company is used to evade it, the court may lift the veil and grant an injunction against both, as in Gilford Motor v Horne.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d3-02", area: "d", o: ["d3b", "d3d", "d3e"],
      scenario: "Tobias Renwick ran a catering business as a sole trader. He then formed Renwick Catering Ltd and sold the business to it. He holds 99 of its 100 shares, all fully paid, and his partner Esme holds the other one. Tobias is the sole director. He insured the company's delivery van against fire in his own name, and the van was later destroyed by fire. Two years after it was formed, the company goes into insolvent liquidation owing its suppliers $80,000. The liquidator finds that Tobias kept trading for six months after he knew there was no reasonable prospect of the company avoiding insolvent liquidation, and took no steps to cut the creditors' losses.",
      items: [
        {
          id: "mtq-d3-02-1", type: "mc", marks: 2, diff: 2,
          stem: "Can Tobias recover the value of the van under his fire policy?",
          options: [
            "Yes, because he holds 99% of the company's shares",
            "Yes, because he is the company's sole director",
            "No, because the van belongs to the company, not to him",
            "No, because a van used in business cannot be insured"
          ],
          answer: 2,
          wrong: { 0: "A shareholder, even of 99%, has no interest in the company's assets, only in its shares.", 1: "Being a director gives no property in the company's assets.", 3: "The company itself could insure its van; the problem is who took out the policy." },
          why: "The van is the company's property, so Tobias has no insurable interest in it, whatever his shareholding (Macaura v Northern Assurance). The company was not a party to his policy.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d3-02-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements about the $80,000 owed to the suppliers are correct?",
          options: [
            "As members, Tobias and Esme owe nothing more, as their shares are fully paid",
            "The company itself is liable for the whole $80,000",
            "Tobias and Esme share the debt in the ratio 99 to 1",
            "Tobias is liable as a member because he holds more than 90% of the shares",
            "The suppliers may sue Tobias as a member because the company is in effect his business"
          ],
          answer: [0, 1],
          wrong: { 2: "Members of a limited company are not liable for its debts in any proportion once their shares are paid.", 3: "No shareholding, however large, makes a member liable for the company's debts.", 4: "A one-person company is still a separate person (Salomon v Salomon)." },
          why: "The company is a separate legal person and owes its own debts. Limited liability means a member's liability ends with any amount unpaid on the shares, here nothing (Salomon v Salomon).",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d3-02-3", type: "mc", marks: 2, diff: 3,
          stem: "What is the effect of the liquidator's finding about Tobias's trading?",
          options: [
            "Tobias is liable only if he intended to defraud the creditors",
            "Only a creditor, not the liquidator, may take action against Tobias",
            "Esme must also contribute, as a member of the company",
            "The court may order Tobias to contribute to the company's assets"
          ],
          answer: 3,
          wrong: { 0: "Intent to defraud is needed for fraudulent trading under s.213, the neighbouring rule; s.214 needs none.", 1: "An action for wrongful trading is brought by the liquidator (or an administrator).", 2: "Section 214 applies to directors, not to members as such, and Esme was not a director." },
          why: "Wrongful trading, s.214 Insolvency Act 1986: a director who knew or ought to have concluded that insolvent liquidation could not reasonably be avoided, and did not take every step to minimise creditors' losses, may be ordered on the liquidator's application to contribute to the company's assets.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d3-03", area: "d", o: ["d3a", "d3c", "d3d"],
      scenario: "Hollis, Imre and Juno run a bakery as an ordinary partnership, owning its ovens and van between them. They plan to incorporate the business. Hollis wants a private limited company. Imre and Juno would prefer a public limited company, so that they can later raise money by offering shares to the public. They ask how the business forms they are considering differ.",
      items: [
        {
          id: "mtq-d3-03-1", type: "match", marks: 4, diff: 2,
          stem: "Match each statement to the one business form it describes.",
          rows: [
            "It must have at least two directors",
            "It may not offer its shares to the public",
            "Its owners are personally liable, jointly with each other, for all its debts",
            "It needs allotted share capital of at least £50,000 before it may trade"
          ],
          cols: ["Ordinary partnership", "Private limited company", "Public limited company"],
          answer: [2, 1, 0, 2],
          why: "A public company needs two directors and a trading certificate showing allotted share capital of at least the £50,000 authorised minimum. A private company may not offer its shares to the public. Partners in an ordinary partnership are jointly liable without limit for the firm's debts.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d3-03-2", type: "mc", marks: 1, diff: 1,
          stem: "If they form a private company, how many members must it have at the least?",
          options: ["One", "Two", "Three"],
          answer: 0,
          wrong: { 1: "Two is the minimum number of directors of a public company, not of members.", 2: "The minimum number of members does not depend on how many founders there are." },
          why: "Under the Companies Act 2006 a private company, and also a public one, may be formed with a single member.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d3-03-3", type: "mc", marks: 1, diff: 2,
          stem: "Once the business has been sold to the new company, who owns the ovens and the van?",
          options: [
            "The three founders jointly",
            "The members in proportion to their shares",
            "The company"
          ],
          answer: 2,
          wrong: { 0: "Joint ownership ended when the partners sold the assets to the company.", 1: "Members own shares in the company, not its assets." },
          why: "A company is a legal person separate from its members and owns its own property; the founders now own shares (Macaura v Northern Assurance).",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
