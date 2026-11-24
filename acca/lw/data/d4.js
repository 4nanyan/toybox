// ACCA LW part D4: Forming and constituting a company. Original content (see acca/tools/FORMAT.md).
(window.ACCA_LW_DATA = window.ACCA_LW_DATA || {}).d4 = {
  lessons: {
    d4a: {
      cap: "Promoters",
      tldr: "A promoter sets a company up and owes it fiduciary duties: disclose any interest and make no secret profit, or face rescission.",
      icon: "handshake",
      points: [
        { h: "Who a promoter is", t: "A person who **undertakes to form a company** for a project and takes the steps to set it going (Twycross v Grant): finding directors, raising money, buying the business it will run." },
        { h: "Who is not", t: "A professional acting **only in a professional capacity**, such as a solicitor drafting the documents or an accountant valuing assets, is not a promoter merely by doing that work." },
        { h: "Fiduciary duties", t: "The promoter stands in a **position of trust** towards the company being formed. The promoter must not make a **secret profit** and must **disclose any personal interest** in a deal with the company." },
        { h: "Disclosure to whom", t: "Disclosure must go to an **independent board** of directors or to the **members as a whole** (Erlanger v New Sombrero Phosphate). Telling only fellow promoters is not enough (Gluckstein v Barnes)." },
        { h: "A profit is allowed", t: "A promoter may profit, for example by selling property to the company, if the profit is **fully disclosed** and approved. The wrong is the **secret** profit, not the profit." },
        { h: "Remedy: rescission", t: "Where a promoter sold to the company without proper disclosure, the company may **rescind** the contract (Erlanger), returning the property and recovering the price, unless the right to rescind has been lost." },
        { h: "Losing rescission", t: "Rescission is barred if the company **affirms** the contract, **delays** too long, the parties cannot be put back where they were, or an **innocent third party** has acquired rights in the property." },
        { h: "Other remedies", t: "Whether or not it rescinds, the company may make the promoter **account for the secret profit** (Gluckstein v Barnes) or claim **damages** for its loss from the breach of duty." }
      ],
      visual: {
        kind: "flow", title: "A promoter's sale to the company",
        steps: [
          { h: "Promoter owns asset", t: "Bought before the company is formed" },
          { h: "Sells to company", t: "A fiduciary must disclose the interest and profit" },
          { h: "Disclosed properly?", t: "To an independent board or to all the members" },
          { h: "Yes: valid", t: "The promoter keeps a disclosed, approved profit" },
          { h: "No: remedies", t: "Rescission, an account of the secret profit, or damages" }
        ]
      },
      terms: [
        { t: "Promoter", d: "A person who undertakes to form a company for a project and takes the steps needed to set it going." },
        { t: "Secret profit", d: "A gain a fiduciary makes from their position without full disclosure to, and approval by, the person they owe duties to." },
        { t: "Rescission", d: "Setting a contract aside so that each party returns what it received and both are put back where they were." },
        { t: "Account of profits", d: "A remedy that makes a person hand over a profit they wrongly made." }
      ],
      example: {
        scenario: "Nadia Ferrante buys a warehouse for 400,000, then forms Quillmere Ltd with herself and two friends who also stand to profit as its only directors. Quillmere buys the warehouse from her for 650,000. The directors approve; the later shareholders are told nothing.",
        steps: [
          "Nadia set the company up for a project, so she is a promoter and owes it fiduciary duties.",
          "Her 250,000 gain on the sale is a personal interest in a deal with the company.",
          "Disclosure went only to a board that was not independent, which is not proper disclosure (Erlanger; Gluckstein v Barnes).",
          "So the profit is secret. If the company has not affirmed or delayed and no third party has rights in the warehouse, it may rescind.",
          "Instead, or if rescission is barred, it may make Nadia account for the 250,000."
        ],
        answer: "Quillmere can rescind the purchase or recover Nadia's secret profit of 250,000."
      },
      traps: [
        { wrong: "A promoter may never profit from forming a company.", right: "A profit is lawful if it is fully disclosed to an independent board or the members and approved." },
        { wrong: "Telling the other promoters is disclosure enough.", right: "Disclosure must reach an independent board or the members as a whole (Gluckstein v Barnes)." },
        { wrong: "The solicitor who drafts the articles is a promoter.", right: "Acting only in a professional capacity does not make someone a promoter." },
        { wrong: "Rescission is always available.", right: "It is lost by affirmation, delay, impossibility of restoring the parties or third-party rights; an account of profits or damages may remain." }
      ],
      check: {
        q: "To whom should a promoter disclose a profit on a sale to the new company?",
        options: ["An independent board or all the members", "The other promoters only", "The company's bank"],
        answer: 0,
        why: "A promoter's disclosure must go to an independent board or to the members as a whole; fellow promoters with the same interest are not enough."
      }
    },
    d4b: {
      cap: "Pre-company contracts",
      tldr: "A company cannot be bound by a contract made before it existed; the person who made it is personally liable unless agreed otherwise.",
      icon: "warning",
      points: [
        { h: "No company, no party", t: "Before registration the company **does not exist**, so it cannot be a party to a contract made in its name, and it cannot be bound by one." },
        { h: "No ratification", t: "Under the **common-law rule**, after it is formed the company **cannot ratify** a pre-incorporation contract, because an agent can act only for a principal that existed when the contract was made (Kelner v Baxter)." },
        { h: "Who is liable", t: "The person who made the contract for the company, usually the promoter, is **personally liable** on it, unless the contract expressly says otherwise." },
        { h: "Wording does not help", t: "Signing \"for and on behalf of\" the future company does **not** exclude personal liability (Phonogram v Lane). Only a clear agreement to the contrary does." },
        { h: "Novation", t: "Once formed, the company can make a **new contract** with the other party on the same terms (novation). The promoter is then released if the parties agree, and the company becomes bound." },
        { h: "Managing the risk", t: "Keep the contract as a **draft** until the company exists; agree a term **excluding** personal liability; or buy a **ready-made company** so there is a company to contract from day one." }
      ],
      visual: {
        kind: "compare", title: "Before and after the company exists",
        cols: ["Contract made before", "Contract made after"],
        rows: [
          { h: "Company bound?", cells: ["No, and it cannot ratify", "Yes, if made with authority"] },
          { h: "Person who signed", cells: ["Personally liable unless excluded", "Usually not liable, acting as agent"] },
          { h: "Way to bind company", cells: ["Novation: a new contract", "Already bound"] }
        ]
      },
      terms: [
        { t: "Pre-incorporation contract", d: "A contract made in the name of, or for, a company before the company has been registered." },
        { t: "Ratification", d: "A principal's later approval of an act done for it, which makes the act binding as if authorised; impossible for a company that did not exist at the time." },
        { t: "Novation", d: "Replacing a contract with a new one, often with a new party, so that the old obligations end." }
      ],
      example: {
        scenario: "Before Harrowgate Ltd is registered, Tomasz Welling orders printing equipment from Cobalt Presses, signing \"for and on behalf of Harrowgate Ltd\". Harrowgate is registered a month later, uses the equipment, but then refuses to pay.",
        steps: [
          "The contract was made before Harrowgate existed, so Harrowgate is not a party and cannot ratify it (Kelner v Baxter).",
          "Using the equipment does not by itself make Harrowgate a party; only a new contract (novation) would.",
          "Tomasz made the contract for the company; the words \"for and on behalf of\" do not exclude his liability (Phonogram v Lane).",
          "Nothing in the contract expressly excludes his personal liability."
        ],
        answer: "Cobalt Presses can sue Tomasz personally for the price."
      },
      traps: [
        { wrong: "The company can adopt the contract by a board resolution.", right: "A company cannot ratify a contract made before it existed; it needs a new contract (novation)." },
        { wrong: "Signing as agent for the company protects the promoter.", right: "The person is liable unless the contract clearly excludes personal liability." },
        { wrong: "The other party has no one to sue.", right: "It can sue the person who made the contract for the company." }
      ],
      check: {
        q: "A company is formed after a promoter signed a lease in its name. How can the company become bound by the lease?",
        options: ["By making a new contract with the landlord", "By ratifying the lease at a board meeting", "Automatically, on registration"],
        answer: 0,
        why: "A company cannot ratify a contract made before it existed and is not bound automatically; it becomes bound only by novation, a new contract."
      }
    },
    d4c: {
      cap: "Registering a company",
      tldr: "Filing set documents with the registrar creates a company on its certificate date; a public one also needs a trading certificate.",
      icon: "building",
      points: [
        { h: "The documents", t: "An **application for registration** (name, where the registered office is, limited by shares or guarantee, private or public), a **memorandum of association**, and the **articles** unless model articles are used." },
        { h: "The statements", t: "A **statement of capital and initial shareholdings**, a **statement of proposed officers** (first directors and any secretary), a **statement of compliance**, and a statement of the people with **significant control**." },
        { h: "The memorandum", t: "Today a short document: the **subscribers** state they wish to form a company and agree to become **members**, taking at least one share each in a company with share capital." },
        { h: "Certificate of incorporation", t: "When satisfied, the registrar issues it. It is **conclusive evidence** that the requirements were met, and the company exists as a **separate person** from the date shown." },
        { h: "Private company", t: "Needs at least **one director** (a natural person among them); a company secretary is **optional**. It may start trading as soon as it is incorporated." },
        { h: "Public company", t: "Needs at least **two directors** and a **company secretary**. Before it may **do business or borrow** it needs a **trading certificate**." },
        { h: "Trading certificate", t: "Issued once the company's **allotted share capital** reaches the **legal minimum**, with at least a **quarter** of each share's nominal value paid up. Trading without one is an **offence** by the company and its officers." },
        { h: "Ready-made company", t: "A **shelf company** is already registered by a formation agent and bought off the shelf. It is quick and avoids pre-incorporation contracts, but its name, directors and articles usually need changing." }
      ],
      visual: {
        kind: "flow", title: "From documents to doing business",
        steps: [
          { h: "File documents", t: "Application, memorandum, articles and statements" },
          { h: "Registrar checks", t: "Is the name allowed and is everything there?" },
          { h: "Certificate issued", t: "Company exists from the date on it" },
          { h: "Private: trade now", t: "No further step needed" },
          { h: "Public: trading certificate", t: "Minimum capital, a quarter paid up, before trading or borrowing" }
        ]
      },
      terms: [
        { t: "Registrar of companies", d: "The official who keeps the public register of companies and registers new ones." },
        { t: "Memorandum of association", d: "A document in which the subscribers state that they wish to form a company and agree to become members of it." },
        { t: "Certificate of incorporation", d: "The registrar's certificate that a company has been registered; conclusive evidence that the registration requirements were met." },
        { t: "Trading certificate", d: "A certificate a public company needs before it may do business or borrow, showing that its share capital meets the legal minimum." },
        { t: "Shelf company", d: "A company already registered by a formation agent and sold ready-made to a buyer who wants a company at once." }
      ],
      example: {
        scenario: "Velmora plc is registered as a public company on 1 March. On 10 March, before it has applied for a trading certificate, its directors sign a contract to buy machinery and arrange a bank loan.",
        steps: [
          "Velmora exists from 1 March, the date on its certificate of incorporation.",
          "As a public company it must not do business or borrow until it holds a trading certificate.",
          "Signing the purchase contract and arranging the loan are doing business and borrowing.",
          "The company and its officers in default commit an offence. The contracts are not void, but the directors may have to make good the other party's loss if the company does not meet them."
        ],
        answer: "Velmora should have obtained a trading certificate first; acting without one exposes the company and its directors."
      },
      traps: [
        { wrong: "A public company can trade from its incorporation date.", right: "It also needs a trading certificate before it does business or borrows." },
        { wrong: "A private company must appoint a company secretary.", right: "For a private company a secretary is optional; a public one must have one." },
        { wrong: "Errors in registration can later undo the company.", right: "The certificate of incorporation is conclusive evidence that the requirements were met." },
        { wrong: "Every company must write its own articles.", right: "If no articles are registered, the model articles apply." }
      ],
      check: {
        q: "From when does a newly registered company exist?",
        options: ["The date on its certificate of incorporation", "The date its first contract is signed", "The date of its first general meeting"],
        answer: 0,
        why: "The company becomes a separate legal person from the date of incorporation shown on its certificate."
      }
    },
    d4d: {
      cap: "Registers and returns",
      tldr: "A company keeps statutory registers and records open to inspection and files a confirmation statement and its accounts with the registrar.",
      icon: "book",
      points: [
        { h: "Why records matter", t: "Limited liability is a privilege. In return, a company must keep **information about itself public**, so members, creditors and investors can see who owns and runs it." },
        { h: "Register of members", t: "Names and addresses of members, the **shares** each holds and the dates they **became** or **ceased** to be members. Being entered on it is what makes a person a member." },
        { h: "Officers' registers", t: "A **register of directors** (with service address, nationality, occupation), a separate record of directors' **residential addresses** kept private, and details of any **company secretary**." },
        { h: "People with significant control", t: "The **PSC register** names individuals who, directly or indirectly, hold **more than 25%** of shares or votes, can **appoint or remove a majority** of the board, or otherwise have **significant influence or control**." },
        { h: "Other records", t: "**Minutes** of general and board meetings and records of resolutions, and **accounting records** showing the company's transactions and financial position. These are kept for set periods." },
        { h: "Where and who inspects", t: "Registers are kept at the **registered office** or a single notified inspection place. Members may inspect most registers **free**; others may for a **fee**. The residential address record is not open." },
        { h: "Confirmation statement", t: "At least **once every 12 months** the company confirms to the registrar that the information on the public register (officers, capital, PSCs, registered office) is **up to date**, filing any changes." },
        { h: "Accounts and changes", t: "A company files its **annual accounts and reports** and tells the registrar of **changes**, such as a new director or a new registered office. Failing to file is an offence by the company and its officers." }
      ],
      visual: {
        kind: "compare", title: "What a company keeps and what it files",
        cols: ["Kept by the company", "Sent to the registrar"],
        rows: [
          { h: "Ownership", cells: ["Register of members; PSC register", "Statement of capital; PSC details"] },
          { h: "Officers", cells: ["Register of directors; details of any secretary", "Notice of appointments and changes"] },
          { h: "Running", cells: ["Minutes; accounting records", "Special resolutions; annual accounts"] },
          { h: "Each year", cells: ["Registers kept up to date", "Confirmation statement at least every 12 months"] }
        ]
      },
      terms: [
        { t: "Statutory registers", d: "The registers the law requires a company to keep, such as those of members, directors and people with significant control." },
        { t: "Register of members", d: "The company's list of its members, their addresses, their shares and when they joined or left." },
        { t: "Person with significant control", d: "An individual who, directly or indirectly, holds over 25% of a company's shares or votes, can appoint or remove most of its board, or otherwise has significant influence or control over it." },
        { t: "Confirmation statement", d: "A return filed with the registrar at least once every 12 months confirming that the company's information on the public register is up to date." },
        { t: "Registered office", d: "The official address of a company, where documents can be served on it and its registers are normally kept." }
      ],
      example: {
        scenario: "Shares in Penrose Tiling Ltd: Alys Varga holds 40%, Bram Oduya 20% and Esme Rourke 10%. The other 30% stand in the name of Dara Nash, who holds them as nominee for Corin Tate. No one has special rights to appoint directors.",
        steps: [
          "Alys holds more than 25% directly, so she is a PSC.",
          "Bram (20%) and Esme (10%) hold no more than 25% and have no other control, so they are not PSCs.",
          "A nominee's holding is treated as held by the person behind it, so Dara is not a PSC in her own right.",
          "Corin holds 30% indirectly through his nominee, which is more than 25%, so he is a PSC."
        ],
        answer: "Penrose's PSC register names Alys and Corin."
      },
      traps: [
        { wrong: "A confirmation statement is the company's annual accounts.", right: "It confirms the register details are up to date; accounts are filed separately." },
        { wrong: "A 25% holding makes someone a PSC.", right: "The test is more than 25%; exactly 25% is not enough without some other control." },
        { wrong: "Only direct holdings count for the PSC register.", right: "Indirect holdings and control through other companies or arrangements count too." },
        { wrong: "Anyone may see directors' home addresses.", right: "Directors give a service address for the public register; residential addresses are kept private." }
      ],
      check: {
        q: "How often must a company file a confirmation statement?",
        options: ["At least once every 12 months", "Every time a share is sold", "Only when it changes its name"],
        answer: 0,
        why: "A confirmation statement is filed at least once in every 12-month period to confirm the public information is up to date."
      }
    },
    d4e: {
      cap: "Articles as contract",
      tldr: "The articles bind the company and its members, and the members to each other, but only in their capacity as members.",
      icon: "scale",
      points: [
        { h: "What the constitution is", t: "Mainly the **articles of association**, together with **resolutions and agreements** that affect them. The memorandum now only records the subscribers' wish to form the company." },
        { h: "A statutory contract", t: "The constitution binds the company and its members **as if each member had signed** and agreed to observe it. It works as a special kind of contract created by law." },
        { h: "Company and member", t: "Each binds the other: the company can enforce the articles against a member (Hickman v Kent Sheep Breeders: a member had to use the arbitration clause), and a member against the company (Pender v Lushington: right to vote)." },
        { h: "Member and member", t: "Members are bound **to each other** and can enforce the articles directly against one another (Rayfield v Hands: directors, as members, had to buy a leaving member's shares)." },
        { h: "Only as a member", t: "Only rights held **as a member** are enforceable. An outsider role is not: a solicitor named in the articles could not enforce his appointment (Eley v Positive Life), nor a director his role (Beattie v Beattie)." },
        { h: "Not a normal contract", t: "It can be **changed by special resolution** without every member agreeing, binds new members who never negotiated it, and the court will **not rectify** it to fit what members meant (Scott v Frank F Scott)." },
        { h: "Outside contracts", t: "Terms in the articles can be **incorporated** into a separate contract, such as a director's service contract, expressly or by implication. They are then enforceable under that contract, not as articles." }
      ],
      visual: {
        kind: "forces", title: "Who the articles bind",
        centre: { h: "The articles", t: "A statutory contract binding as if signed by each member" },
        around: [
          { h: "Company to member", t: "Company enforces the articles against members" },
          { h: "Member to company", t: "Members enforce membership rights, such as voting" },
          { h: "Member to member", t: "Members enforce the articles against one another" },
          { h: "Outsiders", t: "Not bound: a solicitor or director in another role cannot enforce" }
        ]
      },
      terms: [
        { t: "Articles of association", d: "The company's internal rules, covering such matters as directors' powers, shares and meetings." },
        { t: "Constitution", d: "A company's articles together with resolutions and agreements that affect them." },
        { t: "Statutory contract", d: "The contract created by law between a company and its members, and among the members, on the terms of the constitution." },
        { t: "Outsider rights", d: "Rights given by the articles to someone in a capacity other than member, which cannot be enforced under the articles." }
      ],
      example: {
        scenario: "The articles of Dunmore Ltd say that Ilse Marchetti will be the company's accountant for life, and that every member has one vote per share. Ilse also holds 100 shares. The board replaces her as accountant and refuses to count her votes at a general meeting.",
        steps: [
          "The articles bind the company and its members, but only in matters of membership.",
          "Being the company's accountant is an outsider right, held in a capacity other than member (Eley v Positive Life). She cannot enforce it through the articles.",
          "Voting is a membership right; as a member she can enforce it against the company (Pender v Lushington).",
          "Her role as accountant might be enforceable only if it formed part of a separate contract with her."
        ],
        answer: "Ilse can insist on her votes being counted, but cannot use the articles to keep her job as accountant."
      },
      traps: [
        { wrong: "Anyone named in the articles can enforce them.", right: "Only rights held as a member are enforceable; outsider rights are not (Eley v Positive Life)." },
        { wrong: "The articles bind only the company and each member.", right: "They also bind members to one another (Rayfield v Hands)." },
        { wrong: "Like any contract, the articles can be changed only with everyone's consent.", right: "A special resolution changes them, binding members who voted against." }
      ],
      check: {
        q: "Which right in the articles can a member enforce against the company?",
        options: ["The right to vote at general meetings", "A promise to employ the member as company solicitor", "A promise to pay the member's private debts"],
        answer: 0,
        why: "The articles are enforceable only in matters of membership; voting is a membership right (Pender v Lushington)."
      }
    },
    d4f: {
      cap: "Model articles",
      tldr: "Model articles are ready-made rules on directors, decisions, shares, dividends and meetings that apply unless a company opts out.",
      icon: "layers",
      points: [
        { h: "Default rules", t: "A company limited by shares that registers **no articles** gets the **model articles** in force when it is formed. It may adopt them **in full**, **in part** or **with changes**." },
        { h: "Directors' powers", t: "The directors **manage the business** and may exercise all the company's powers. Members may **direct** them by **special resolution**. Directors may **delegate** to committees or others." },
        { h: "Directors' decisions", t: "Taken **collectively**: by majority at a meeting or by a **unanimous** decision in writing. **Quorum** is usually two; the **chair** has a casting vote. A director with a **conflict** of interest is normally not counted." },
        { h: "Appointing directors", t: "By **ordinary resolution** of the members or by a **decision of the directors**. The articles list when a director's office **ends**, for example on bankruptcy or on resigning." },
        { h: "Shares and distributions", t: "Rules on **issuing**, **transferring** and **share certificates**. **Dividends** are declared by **ordinary resolution** but may not exceed what the directors recommend; directors may pay **interim** dividends." },
        { h: "Members' decisions", t: "How **general meetings** are called and run: **quorum**, the **chair**, voting on a show of hands or a **poll**, **proxies** and amending resolutions." },
        { h: "Administration", t: "How the company sends **notices** and documents, use of a **company seal**, and **indemnity** and **insurance** for directors." },
        { h: "Private and public", t: "There are separate sets. The **public** company set adds rules such as **directors retiring** at annual general meetings and rules on **partly paid** shares, calls and liens." }
      ],
      visual: {
        kind: "compare", title: "What the model articles cover",
        cols: ["Topic", "Main rule"],
        rows: [
          { h: "Directors' powers", cells: ["Management", "Board runs the business; members may direct by special resolution"] },
          { h: "Directors' decisions", cells: ["Board meetings", "Majority vote; quorum two; chair's casting vote"] },
          { h: "Directors", cells: ["Appointment", "By ordinary resolution or by the board"] },
          { h: "Shares", cells: ["Distributions", "Dividend by ordinary resolution, capped at board's figure"] },
          { h: "Members", cells: ["General meetings", "Quorum, poll, proxies"] },
          { h: "Admin", cells: ["Notices, seal", "Indemnity and insurance for directors"] }
        ]
      },
      terms: [
        { t: "Model articles", d: "A standard set of articles provided by law, which applies to a company limited by shares unless it registers articles that exclude or change it." },
        { t: "Quorum", d: "The smallest number of people who must be present for a meeting to make valid decisions." },
        { t: "Casting vote", d: "An extra vote given to the chair to decide a question when the votes are equal." },
        { t: "Interim dividend", d: "A dividend paid by the directors during the year, before the annual accounts are approved." },
        { t: "Proxy", d: "A person appointed by a member to attend, speak and vote at a general meeting in the member's place." }
      ],
      example: {
        scenario: "Orbelin Ltd adopted the model articles unchanged. Its members want a final dividend of 8 per share; the directors recommended 5. Separately, the members want the board to stop a planned expansion.",
        steps: [
          "Under the model articles members declare dividends by ordinary resolution.",
          "A declared dividend may not be more than the directors recommended, so the most the members can declare is 5 per share.",
          "The board manages the business, so the members cannot simply overrule it by ordinary resolution.",
          "Members may direct the directors to act, or not act, by special resolution."
        ],
        answer: "The members can declare at most 5 per share, and can stop the expansion only by special resolution."
      },
      traps: [
        { wrong: "Members can declare any dividend they like.", right: "Under the model articles, the declared dividend cannot exceed the directors' recommendation." },
        { wrong: "Every company must use the model articles unchanged.", right: "A company may adopt them in full, in part, with changes, or write its own." },
        { wrong: "Members run the business day to day.", right: "The directors manage the business; members can direct them only by special resolution." }
      ],
      check: {
        q: "Under the model articles, who manages a company's business?",
        options: ["The directors", "The members in general meeting", "The company secretary"],
        answer: 0,
        why: "The model articles give the directors power to manage the business and exercise the company's powers, subject to members' directions by special resolution."
      }
    },
    d4g: {
      cap: "Changing the articles",
      tldr: "Members change the articles by special resolution, which must be made in good faith for the company's benefit and within the law's limits.",
      icon: "cycle",
      points: [
        { h: "Special resolution", t: "The articles may be changed by **special resolution**, passed by at least **75%** of the votes cast. A copy of the amended articles is sent to the **registrar**." },
        { h: "Bona fide test", t: "A change must be made **in good faith for the benefit of the company as a whole** (Allen v Gold Reefs of West Africa: extending a lien to fully paid shares was valid)." },
        { h: "What 'as a whole' means", t: "The court asks whether the change benefits the **individual hypothetical member** (Greenhalgh v Arderne Cinemas). A change that hits some members can still be valid if made honestly for that purpose." },
        { h: "Expelling members", t: "Compulsory transfer of the shares of members who **compete** with the company was valid (Sidebottom v Kershaw Leese). A power to buy out **any** minority the majority chose was not (Brown v British Abrasive Wheel; Dafen Tinplate)." },
        { h: "Limits set by law", t: "A change cannot conflict with the **law**, cannot make a member **take more shares** or pay more without their **consent**, and must follow the **class rights** procedure to vary class rights." },
        { h: "Entrenched articles", t: "**Entrenchment** makes a provision changeable only by a harder condition, such as unanimity. It can be put in on **formation** or later with the **agreement of all members**. It never stops a court order." },
        { h: "Contracts survive", t: "A valid change does not excuse **breach of an outside contract**: damages may be owed (Southern Foundries v Shirlaw). A company cannot contract away its power to change its articles; **members** may agree how to vote (Russell v Northern Bank)." }
      ],
      visual: {
        kind: "flow", title: "Is a change to the articles valid?",
        steps: [
          { h: "Special resolution", t: "At least 75% of votes cast" },
          { h: "Within the law", t: "No conflict with law; no extra liability without consent" },
          { h: "Class and entrenched rules", t: "Class consent and any entrenchment condition met" },
          { h: "Good faith", t: "Honestly for the benefit of the company as a whole" },
          { h: "Valid change", t: "Damages may still be owed under outside contracts" }
        ]
      },
      terms: [
        { t: "Special resolution", d: "A resolution passed by a majority of at least 75% of the votes of members entitled to vote." },
        { t: "Ordinary resolution", d: "A resolution passed by a simple majority of the votes of members entitled to vote." },
        { t: "Entrenched provision", d: "An article that can be changed or removed only if conditions stricter than a special resolution are met." },
        { t: "Bona fide for the benefit of the company as a whole", d: "The test that a change to the articles must be made honestly in the interests of the members as a body." }
      ],
      example: {
        scenario: "Members holding 80% of Lowmarsh Ltd's shares vote to add an article letting the majority buy, at a fair value, the shares of any member who sets up a competing business. Kiran Ashdown, who holds 20% and runs a rival firm, voted against.",
        steps: [
          "A special resolution needs at least 75% of votes cast; 80% voted for it, so it is passed.",
          "The change imposes no extra liability and conflicts with no law.",
          "Is it in good faith for the company as a whole? Removing a competitor from the membership protects the company (Sidebottom v Kershaw Leese).",
          "The power is limited to competitors, not any minority the majority picks (contrast Brown v British Abrasive Wheel)."
        ],
        answer: "The change is valid and binds Kiran even though he voted against it."
      },
      traps: [
        { wrong: "Any article can be changed by ordinary resolution.", right: "A special resolution (at least 75%) is needed, plus any entrenchment or class consent." },
        { wrong: "A change is invalid if it harms any member.", right: "It is valid if made honestly for the benefit of the company as a whole, even if some members lose." },
        { wrong: "A company can promise never to change its articles.", right: "That promise does not bind the company, though members may agree among themselves how to vote (Russell v Northern Bank)." },
        { wrong: "A valid change cancels contracts that relied on the old articles.", right: "The company may still owe damages for breaching an outside contract (Southern Foundries v Shirlaw)." }
      ],
      check: {
        q: "What resolution is needed to change a company's articles?",
        options: ["A special resolution", "An ordinary resolution", "A board resolution"],
        answer: 0,
        why: "Articles are changed by special resolution of the members, needing at least 75% of the votes cast."
      }
    },
    d4h: {
      cap: "Company names",
      tldr: "A name must show the company type, not copy another or mislead; it can be challenged by objection, passing off or a government direction.",
      icon: "flag",
      points: [
        { h: "Showing the type", t: "A private limited company's name ends with **limited** (or **ltd**); a public company's with **public limited company** (or **plc**). Some charitable and similar companies may be **exempt** from using \"limited\"." },
        { h: "Names not allowed", t: "A name the **same as** one already on the registrar's **index of names**; a name whose use would be a **criminal offence**; and an **offensive** name." },
        { h: "Names needing approval", t: "A name suggesting a link with **government** or a **public authority**, or using a **sensitive word** (such as one implying national status or a regulated profession), needs official **approval** first." },
        { h: "Too like another name", t: "The government can **direct** a company to change a name that is **too like** a name already on the index, or that gives a **misleading** indication of its activities likely to harm the public." },
        { h: "Objecting to a name", t: "A person with **goodwill** in a name may **object** to an official body that a company name is **similar enough to mislead**. A name adopted in **good faith** may stay; one registered to **extract money** must go." },
        { h: "Passing off", t: "A business may sue in **passing off** when another uses a name likely to make the public think the two are **connected**, causing it harm. The court may grant an **injunction** (Ewing v Buttercup Margarine)." },
        { h: "Changing the name", t: "By **special resolution**, or by any other means the **articles** provide, or on a **direction**. The registrar issues a new certificate. The change **does not affect** the company's rights, debts or legal actions." },
        { h: "Displaying the name", t: "The name must appear at the **registered office** and places of business, and on **letters, invoices and websites**, so people know which company they deal with." }
      ],
      visual: {
        kind: "compare", title: "Ways to challenge a company name",
        cols: ["Who acts", "Basis"],
        rows: [
          { h: "Government direction", cells: ["The state", "Too like an indexed name, or misleading"] },
          { h: "Objection", cells: ["Person with goodwill", "Name similar enough to mislead"] },
          { h: "Passing off", cells: ["Business harmed", "Public likely to think them connected"] }
        ]
      },
      terms: [
        { t: "Index of company names", d: "The registrar's public list of the names of registered companies, checked when a new name is chosen." },
        { t: "Name objection", d: "A complaint to an official body, by a person with goodwill in a name, that a company name is similar enough to mislead." },
        { t: "Passing off", d: "A civil wrong in which one business presents its goods or business as connected with another's, damaging that other's goodwill." },
        { t: "Goodwill", d: "The reputation and customer connection that give a business name its value." }
      ],
      example: {
        scenario: "Brightwell Bakeries has traded locally for 20 years. A new company, Brightwel Bakery Ltd, registers nearby. It has not traded and registered the name mainly to make Brightwell Bakeries pay to have it changed.",
        steps: [
          "The name is not exactly the same as one on the index, so the registrar will have accepted it.",
          "Brightwell Bakeries has goodwill in its name, and the new name is similar enough to mislead.",
          "It can object to the name as similar enough to mislead.",
          "The new company did not adopt the name in good faith: it has not traded and registered mainly to extract money from the objector.",
          "Brightwell Bakeries could also consider passing off if the new company starts trading and confuses customers."
        ],
        answer: "The objection is likely to succeed, and Brightwel Bakery Ltd will be ordered to change its name."
      },
      traps: [
        { wrong: "Changing its name creates a new company.", right: "It is the same company; its rights, debts and legal proceedings carry on." },
        { wrong: "Any name not identical to another is safe.", right: "A similar name can be challenged by direction, by objection or in passing off." },
        { wrong: "A name change always needs a court order.", right: "It is usually done by special resolution, or another way the articles allow." },
        { wrong: "A private company may call itself plc.", right: "The ending must match the type: limited or ltd for private, plc for public." }
      ],
      check: {
        q: "Which ending must a private limited company's name normally have?",
        options: ["Limited or ltd", "Public limited company or plc", "No ending is needed"],
        answer: 0,
        why: "A private company limited by shares must end its name with limited or ltd unless it is exempt."
      }
    }
  },
  questions: [
    {
      id: "d4a-01", o: "d4a", type: "mc", marks: 1, diff: 1,
      stem: "A person who undertakes to form a company for a particular project and takes the steps needed to set it going is a ________.\nWhich word correctly completes this sentence?",
      options: ["subscriber", "promoter", "nominee"],
      answer: 1,
      wrong: { 0: "A subscriber signs the memorandum and becomes a first member; that alone does not make them the person setting the company going.", 2: "A nominee holds shares or office for someone else." },
      why: "A promoter is the person who undertakes to form a company with reference to a given project and to set it going (Twycross v Grant).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-02", o: "d4a", type: "mc", marks: 1, diff: 1,
      stem: "A promoter owes the company being formed ________ duties, so must not make a secret profit.\nWhich word correctly completes this sentence?",
      options: ["fiduciary", "statutory audit", "contractual only"],
      answer: 0,
      wrong: { 1: "Audit duties belong to auditors, not promoters.", 2: "The promoter's duties arise from the position of trust, not only from any contract." },
      why: "A promoter stands in a position of trust towards the company being formed, so owes it fiduciary duties: to disclose any interest and to make no secret profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-03", o: "d4a", type: "mc", marks: 1, diff: 1,
      stem: "Ines, a solicitor, drafts the articles of association for a new company, acting only in her professional capacity.\nWhich of the following correctly describes Ines's position?",
      options: ["She is not a promoter: she acts only professionally", "She is a promoter, as anyone who helps to form a company is one", "She is a promoter only if she is paid a fee for the work"],
      answer: 0,
      wrong: { 1: "Helping with formation is not enough; a promoter undertakes to form the company and set it going (Twycross v Grant).", 2: "Her role, not her fee, decides the point; paid professional work does not make her a promoter." },
      why: "A promoter undertakes to form a company and takes the steps to set it going. Professionals such as solicitors who act only in their professional capacity, for example by drafting documents, are not promoters.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-04", o: "d4a", type: "mc", marks: 1, diff: 2,
      stem: "A promoter's disclosure of a profit on selling land to the new company is effective if it is made to ________.\nWhich words correctly complete this sentence?",
      options: ["the other promoters", "the company's first auditor", "an independent board of directors"],
      answer: 2,
      wrong: { 0: "Fellow promoters share the interest, so telling them is not disclosure to the company (Gluckstein v Barnes).", 1: "The auditor does not act for the company in approving the deal." },
      why: "Disclosure must be to an independent board or to the members as a whole, so that the company can decide with full knowledge (Erlanger v New Sombrero Phosphate).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-05", o: "d4a", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a duty a promoter owes the company being formed?",
      options: ["To disclose any personal interest in a deal with the company", "To account for any secret profit made from the formation", "To guarantee the company's first loans"],
      answer: 2,
      wrong: { 0: "Disclosing a personal interest in a deal with the company is one of a promoter's fiduciary duties.", 1: "As a fiduciary, a promoter must not keep a secret profit and must account for one." },
      why: "A promoter is a fiduciary: they must disclose any interest in deals with the company and must not make a secret profit. They have no duty to guarantee the company's borrowing.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-06", o: "d4a", type: "match", marks: 1, diff: 2,
      stem: "Match each case to the point it decided about promoters.",
      rows: ["Twycross v Grant", "Gluckstein v Barnes", "Erlanger v New Sombrero Phosphate"],
      cols: ["Who a promoter is", "Disclosure to fellow promoters is not enough", "A non-independent board could not approve; the sale was rescinded"],
      answer: [0, 1, 2],
      why: "Twycross v Grant defined a promoter. Gluckstein v Barnes held that disclosing a profit only to the other promoters did not help. In Erlanger the board was not independent, so the company rescinded the purchase.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-07", o: "d4a", type: "mc", marks: 1, diff: 2,
      stem: "When a promoter's undisclosed sale to the company can no longer be rescinded, the company may still make the promoter ________.\nWhich words correctly complete this sentence?",
      options: ["pay the company's tax", "account for the secret profit", "buy all its shares"],
      answer: 1,
      wrong: { 0: "No remedy makes a promoter pay the company's tax.", 2: "Courts do not order a promoter to buy the company's shares as a remedy for breach of duty." },
      why: "If rescission is lost, the company can still recover the secret profit from the promoter (Gluckstein v Barnes) or claim damages for its loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-08", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Rufus Talbot buys a mill for 300,000 and forms Kestrel Grain Ltd. The first board is Rufus, his wife and his business partner. The board agrees that Kestrel buys the mill from Rufus for 480,000; the investors who later buy shares are told nothing. What is the legal position?",
      options: [
        "The sale is binding because the board approved it",
        "Rufus may keep the profit because the price was agreed",
        "The sale is void because a promoter cannot sell to the company",
        "Kestrel may rescind the sale or recover the secret profit"
      ],
      answer: 3,
      wrong: { 0: "The board was not independent, so its approval was not proper disclosure.", 1: "An agreed price does not cure a failure to disclose the profit.", 2: "A promoter may sell to the company if the profit is properly disclosed; the deal is voidable, not void." },
      why: "Disclosure to a board made up of the promoter and people close to him is not disclosure to an independent board or the members (Erlanger), so the profit is secret and the company may rescind or make Rufus account.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-09", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best describes when a promoter may lawfully keep a profit from a sale to the company?",
      options: [
        "When an independent board or the members approve it after full disclosure",
        "When the profit is under a tenth of the sale price",
        "When the promoter has also become a director",
        "When the sale is completed before the company is registered"
      ],
      answer: 0,
      wrong: { 1: "There is no size threshold; any undisclosed profit is a secret profit.", 2: "Becoming a director adds duties; it does not authorise the profit.", 3: "A sale to a company before it exists is impossible, as it has no capacity to buy." },
      why: "The wrong a promoter commits is making a secret profit. Once full disclosure is made to an independent board or to the members, and they approve, the promoter may keep the profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-10", o: "d4a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements about a company's right to rescind a contract with its promoter.\n1. The right is lost if an innocent third party has acquired rights in the property sold.\n2. The right is lost if the company, knowing the facts, affirms the contract.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Affirmation with knowledge also bars rescission.", 1: "Third-party rights also bar rescission.", 3: "Both are recognised bars to rescission." },
      why: "Rescission is an equitable remedy. It is barred by affirmation, by undue delay, where the parties cannot be restored to their former positions, and where innocent third parties have acquired rights.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-11", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a remedy available to a company against a promoter who made a secret profit?",
      options: [
        "Rescinding the contract with the promoter",
        "Requiring the promoter to account for the profit",
        "Claiming damages for loss caused by the breach",
        "Striking the promoter off the register of companies"
      ],
      answer: 3,
      wrong: { 0: "Rescission is available unless it has been lost.", 1: "An account of the secret profit is available (Gluckstein v Barnes).", 2: "Damages for breach of fiduciary duty are available." },
      why: "The company's remedies are rescission, an account of the secret profit and damages. The register of companies lists companies, not individuals, so striking off a promoter is not a remedy.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-12", o: "d4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following people are most likely to be promoters of Fenwick Robotics Ltd?",
      options: [
        "Gwen Ollery, who found the investors and chose the first directors",
        "The accountant paid only to value the assets Fenwick will buy",
        "Hamid Saro, who negotiated the purchase of the business Fenwick will run",
        "The bank clerk who opened Fenwick's account",
        "The printer who produced Fenwick's letterheads"
      ],
      answer: [0, 2],
      wrong: { 1: "Valuing assets in a professional capacity does not make the accountant a promoter.", 3: "Opening an account is routine banking work, not setting the company going.", 4: "Supplying stationery is ordinary trade, not forming the company." },
      why: "Promoters are those who take the steps to form the company and get its project going, such as raising money, choosing directors and acquiring the business. Professionals and suppliers doing routine work are not.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-13", o: "d4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about promoters true or false?",
      rows: [
        "A promoter owes fiduciary duties to the company being formed",
        "A promoter may never sell property to the company",
        "Disclosure to all the members can make a promoter's profit lawful",
        "Once the company is registered, a promoter's duties disappear for past deals"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Promoters are fiduciaries. They may sell to the company if they disclose fully to an independent board or to the members. Deals made while promoting remain open to challenge after registration.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-14", o: "d4a", type: "mc", marks: 2, diff: 3,
      stem: "Imelda Crane, a promoter, sold a building to Larchfield Ltd at a secret profit. Larchfield has since sold the building to Pell Investments, which knew nothing of the profit. What can Larchfield now do?",
      options: [
        "Rescind its purchase and recover the building from Pell",
        "Make Imelda account for her secret profit",
        "Nothing, since the building has been resold",
        "Recover the full price it paid from Pell"
      ],
      answer: 1,
      wrong: { 0: "Rescission is barred because an innocent third party has acquired rights in the building.", 2: "Losing rescission does not end every remedy; the profit can still be recovered.", 3: "Pell bought in good faith and is not liable for Imelda's breach." },
      why: "Rescission is lost once an innocent third party acquires the property, but the company can still make the promoter account for the secret profit (Gluckstein v Barnes) or claim damages.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-15", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "What is the main purpose of the rule that a promoter must disclose a personal interest in a deal with the new company?",
      options: [
        "To let the company decide with full knowledge",
        "To make sure the company pays a fair tax on the deal",
        "To stop the promoter from becoming a shareholder",
        "To let the registrar approve the deal before registration"
      ],
      answer: 0,
      wrong: { 1: "Disclosure protects the company and its investors, not the tax authorities.", 2: "Promoters often become shareholders; disclosure does not prevent this.", 3: "The registrar does not approve promoters' deals." },
      why: "A fiduciary must not use the position of trust for personal gain without consent. Disclosure lets an independent board or the members decide, knowing the promoter's interest, whether the deal is in the company's interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-01", o: "d4b", type: "mc", marks: 1, diff: 1,
      stem: "A contract made for a company before it is registered is called a ________ contract.\nWhich word correctly completes this sentence?",
      options: ["pre-incorporation", "post-incorporation", "pre-emption"],
      answer: 0,
      wrong: { 1: "A post-incorporation contract is made after the company exists.", 2: "Pre-emption concerns existing members' right to be offered new shares first." },
      why: "A pre-incorporation contract is one made in the name of, or for, a company that has not yet been registered.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-02", o: "d4b", type: "mc", marks: 1, diff: 1,
      stem: "Under the common-law rule, what is the position of a contract that a promoter made in a company's name before the company was registered?",
      options: ["The company may ratify it once it has been registered", "The company cannot ratify it but may make a new one", "The company is bound by it automatically from registration"],
      answer: 1,
      wrong: { 0: "Ratification needs a principal that existed when the contract was made (Kelner v Baxter).", 2: "Registration does not bind the company to a contract made before it existed." },
      why: "Ratification needs a principal that existed when the contract was made. A company that did not then exist cannot ratify; it can only make a new contract, on the same terms if it wishes.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-03", o: "d4b", type: "mc", marks: 1, diff: 1,
      stem: "Unless the contract says otherwise, a pre-incorporation contract is binding on ________.\nWhich words correctly complete this sentence?",
      options: ["the company once formed", "the person who made it", "the registrar of companies"],
      answer: 1,
      wrong: { 0: "The company did not exist and is not bound.", 2: "The registrar is not a party to the company's contracts." },
      why: "The person who made the contract for the company, usually the promoter, is personally liable on it unless the contract expressly excludes that liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-04", o: "d4b", type: "mc", marks: 1, diff: 2,
      stem: "A company becomes bound by the terms of a pre-incorporation contract by ________.\nWhich word correctly completes this sentence?",
      options: ["ratification", "registration", "novation"],
      answer: 2,
      wrong: { 0: "Ratification is not possible for a company that did not exist (Kelner v Baxter).", 1: "Registration alone does not bind the company to earlier contracts." },
      why: "After it is formed, the company can enter a new contract with the other party on the same terms. This novation binds the company and can release the promoter.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-05", o: "d4b", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following does NOT protect a promoter from personal liability on a contract for a company not yet formed?",
      options: ["Keeping the contract as an unsigned draft until the company exists", "Buying a ready-made company and contracting through it", "Signing \"for and on behalf of\" the future company"],
      answer: 2,
      wrong: { 0: "If no contract is made until the company exists, there is nothing for the promoter to be liable on.", 1: "A ready-made company already exists and makes the contract itself, so no pre-incorporation contract arises." },
      why: "Signing for the future company does not exclude personal liability (Phonogram v Lane). Leaving the contract unsigned until the company exists, or contracting through an existing ready-made company, avoids a pre-incorporation contract.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-06", o: "d4b", type: "match", marks: 1, diff: 2,
      stem: "Match each case to its ruling on contracts made before incorporation.",
      rows: ["Kelner v Baxter", "Phonogram v Lane"],
      cols: ["A company cannot ratify a contract made before it existed", "Signing for the future company does not exclude personal liability"],
      answer: [0, 1],
      why: "In Kelner v Baxter the company could not ratify the earlier contract, so the promoters were liable. In Phonogram v Lane signing for the company to be formed did not protect the person who signed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-07", o: "d4b", type: "mc", marks: 1, diff: 2,
      stem: "Odile Brant signs a contract to rent office space for Merrow Design Ltd, which is registered a week later. The lease does not mention personal liability. Who is liable to pay the rent?",
      options: ["Merrow Design Ltd", "No one", "Odile Brant"],
      answer: 2,
      wrong: { 0: "Merrow did not exist when the lease was made and has made no new contract.", 1: "The landlord has a claim against the person who made the contract." },
      why: "A person who makes a contract for a company not yet formed is personally liable on it, unless the contract expressly excludes that liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-08", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Before Ashby Foods Ltd was registered, Ronan Keel ordered ovens for it, signing \"Ronan Keel, for and on behalf of Ashby Foods Ltd\". After registration the board passed a resolution adopting the order. The company has not paid. Under the common-law rule, who can the supplier sue?",
      options: [
        "Ashby Foods Ltd only, because the board adopted the order",
        "Ronan Keel, because the company could not ratify the order",
        "No one, because the contract was made with a company that did not exist",
        "Ashby Foods Ltd and Ronan Keel jointly, because both signed"
      ],
      answer: 1,
      wrong: { 0: "A board resolution is an attempt to ratify, which a company cannot do for a contract made before it existed.", 2: "The person who made the contract for the company is liable on it.", 3: "Only Ronan made the contract; the company never became a party." },
      why: "A company cannot ratify a pre-incorporation contract (Kelner v Baxter), and signing \"for and on behalf of\" does not exclude personal liability (Phonogram v Lane), so Ronan is liable.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-09", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would most clearly protect a promoter from personal liability on a contract for a company not yet formed?",
      options: [
        "Writing the company's intended name on the contract",
        "Signing as an agent for the future company",
        "An express term excluding personal liability",
        "Telling the supplier orally that the company will pay"
      ],
      answer: 2,
      wrong: { 0: "Naming the company does not make it a party or protect the promoter.", 1: "Signing as agent does not exclude liability (Phonogram v Lane).", 3: "A passing remark is not an agreement to exclude liability." },
      why: "The person who makes the contract is liable on it subject to any agreement to the contrary, so only a clear term excluding personal liability protects the promoter.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-10", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. After it is formed, a company becomes bound by a pre-incorporation contract if it makes a new contract with the other party on the same terms.\n2. After it is formed, a company becomes bound by a pre-incorporation contract simply by accepting goods supplied under it.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Accepting goods alone is not a new contract on the old terms; the earlier contract does not bind the company.", 2: "Statement 2 is wrong: the old contract does not bind the company.", 3: "Statement 1 is right: novation binds the company." },
      why: "A company cannot be bound by, or ratify, a contract made before it existed. It becomes bound only by a new contract (novation) made after incorporation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-11", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Under the common-law rule, why can a company not ratify a contract made on its behalf before it was registered?",
      options: [
        "Because only the members, not the directors, can ratify contracts",
        "Because contracts can be ratified only within a month",
        "Because the registrar must first approve the contract",
        "Because the principal did not exist when the contract was made"
      ],
      answer: 3,
      wrong: { 0: "The problem is not who ratifies but that the company did not exist.", 1: "There is no such time limit; ratification is impossible in any case.", 2: "The registrar does not approve contracts." },
      why: "An agent can act only for a principal that exists and has capacity at the time of the act, so a company cannot ratify a contract made before it was incorporated (Kelner v Baxter).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-12", o: "d4b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about a pre-incorporation contract are correct?",
      options: [
        "The company is bound by it once registered",
        "The person who made it is liable unless it says otherwise",
        "The company may become bound by novation",
        "It is void, so no one is liable on it",
        "The promoter is released once the company is registered"
      ],
      answer: [1, 2],
      wrong: { 0: "Registration does not bind the company to earlier contracts.", 3: "The contract takes effect against the person who made it.", 4: "Registration does not release the promoter; only agreement (such as on novation) does." },
      why: "The contract binds the person who made it, unless excluded, and the company is bound only if it later makes a new contract on the same terms.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-13", o: "d4b", type: "match", marks: 2, diff: 2,
      stem: "Saoirse Lund is forming Thornbury Events Ltd. Which of the following steps would avoid her being personally liable on contracts made before the company exists?",
      rows: [
        "Buying a ready-made company and having it sign the contracts",
        "Signing the contracts as \"director of Thornbury Events Ltd\" before registration",
        "Agreeing a term with each supplier that she is not personally liable",
        "Leaving the contracts unsigned until Thornbury is registered"
      ],
      cols: ["Avoids liability", "Does not avoid liability"],
      answer: [0, 1, 0, 0],
      why: "A ready-made company exists, so it can contract at once. Delaying until registration means no pre-incorporation contract is made. An express exclusion protects her. Signing as director of a company not yet formed leaves her liable.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-14", o: "d4b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is the main disadvantage, for a promoter, of making contracts before the company is registered?",
      options: [
        "The contracts are automatically void",
        "The company will be refused registration",
        "The promoter may be personally liable on them",
        "The other party may cancel them at any time"
      ],
      answer: 2,
      wrong: { 0: "The contracts are not void; they bind the person who made them.", 1: "Making contracts does not affect the company's registration.", 3: "The other party is bound like any contracting party." },
      why: "Because the company cannot be bound or ratify, the person who made the contract for it is personally liable unless the contract excludes that liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-15", o: "d4b", type: "mc", marks: 2, diff: 3,
      stem: "Vikram Hale agrees to buy stock for Pembury Garden Ltd, which is not yet registered. The contract states that Vikram will have no personal liability. Pembury is registered but then refuses to take the stock. What is the supplier's position?",
      options: [
        "It can sue Pembury, because the contract was made for it",
        "It can sue Vikram, because the exclusion term is void",
        "It can sue Pembury and Vikram, who are jointly liable",
        "It has no claim on the contract against Vikram or Pembury"
      ],
      answer: 3,
      wrong: { 0: "Pembury was not a party and has made no new contract.", 1: "A term expressly excluding personal liability is effective.", 2: "Neither is liable: Pembury is not a party and Vikram's liability is excluded." },
      why: "The person making a pre-incorporation contract is liable subject to any agreement to the contrary. Here the contract excludes Vikram's liability and Pembury never became a party, so the supplier bore the risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-01", o: "d4c", type: "mc", marks: 1, diff: 1,
      stem: "A company comes into existence on the date shown on its ________.\nWhich words correctly complete this sentence?",
      options: ["trading certificate", "certificate of incorporation", "first confirmation statement"],
      answer: 1,
      wrong: { 0: "A trading certificate lets a public company that already exists do business and borrow.", 2: "A confirmation statement is filed later, at least once every 12 months." },
      why: "On registration the registrar issues a certificate of incorporation, and the company is a separate legal person from the date shown on it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-02", o: "d4c", type: "mc", marks: 1, diff: 1,
      stem: "In the ________, the subscribers state that they wish to form a company and agree to become its members.\nWhich words correctly complete this sentence?",
      options: ["articles of association", "statement of compliance", "memorandum of association"],
      answer: 2,
      wrong: { 0: "The articles contain the company's internal rules.", 1: "The statement of compliance confirms that the registration requirements have been met." },
      why: "The memorandum of association is now a short document recording the subscribers' wish to form the company and their agreement to become members.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-03", o: "d4c", type: "mc", marks: 1, diff: 1,
      stem: "A private company must have at least ________.\nWhich words correctly complete this sentence?",
      options: ["one director, who is a natural person", "two directors and a company secretary", "two directors, one of them a natural person"],
      answer: 0,
      wrong: { 1: "Two directors and a secretary are what a public company needs, not a private one.", 2: "Two directors is the public company minimum; a private company needs only one." },
      why: "A private company must have at least one director, who is a natural person; a public company must have at least two directors and a company secretary.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-04", o: "d4c", type: "mc", marks: 1, diff: 2,
      stem: "A public company may not do business or borrow until it has received a ________.\nWhich words correctly complete this sentence?",
      options: ["trading certificate", "confirmation statement", "statement of capital"],
      answer: 0,
      wrong: { 1: "A confirmation statement is a return the company files, not a permission it receives.", 2: "The statement of capital is filed by the company on registration; it does not authorise trading." },
      why: "A public company needs a trading certificate, issued when its allotted share capital meets the legal minimum, before it may do business or borrow.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-05", o: "d4c", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT filed with an application to register a company limited by shares?",
      options: ["A statement of capital and initial shareholdings", "The first year's audited accounts", "A statement of proposed officers"],
      answer: 1,
      wrong: { 0: "A statement of capital and initial shareholdings is part of the registration papers.", 2: "A statement of the proposed directors, and any secretary, must be filed." },
      why: "A new company has no accounts yet. The registration papers include the memorandum, the application, a statement of capital and initial shareholdings, a statement of proposed officers, a statement of compliance and, unless model articles are used, the articles.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-06", o: "d4c", type: "match", marks: 1, diff: 2,
      stem: "Match each requirement to the type of company it applies to.",
      rows: ["At least two directors", "A company secretary is optional", "A trading certificate before borrowing"],
      cols: ["Private company", "Public company"],
      answer: [1, 0, 1],
      why: "Public companies need at least two directors, a secretary and a trading certificate before doing business or borrowing. A private company needs only one director and may choose whether to have a secretary.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-07", o: "d4c", type: "mc", marks: 1, diff: 2,
      stem: "Nell Arkwright needs a company to sign a contract tomorrow. What is the quickest way to have one?",
      options: ["Register a new public company", "Buy a ready-made shelf company", "Sign now and ratify later"],
      answer: 1,
      wrong: { 0: "Registering a company takes time, and a public company would also need a trading certificate.", 2: "A company cannot ratify a contract made before it existed." },
      why: "A shelf company has already been registered by a formation agent, so the buyer has a company at once and avoids making a pre-incorporation contract.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-08", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "What is the legal effect of a certificate of incorporation?",
      options: [
        "It shows the company has paid its share capital in full",
        "It allows a public company to borrow",
        "It is conclusive evidence of proper registration",
        "It can be cancelled if the articles are later found defective"
      ],
      answer: 2,
      wrong: { 0: "The certificate says nothing about how much capital has been paid.", 1: "A public company needs a trading certificate before borrowing.", 3: "Being conclusive, the certificate cannot be challenged on the ground of defects in registration." },
      why: "The certificate of incorporation is conclusive evidence that the requirements for registration have been complied with and that the company is duly registered.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-09", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following must the application for registration state?",
      options: [
        "The names of the company's auditors",
        "Whether the company is to be private or public",
        "The company's expected profits for the first year",
        "The names of the company's first customers"
      ],
      answer: 1,
      wrong: { 0: "Auditors are appointed later and are not named in the application.", 2: "No forecast is required for registration.", 3: "Customers are no part of registration." },
      why: "The application states the proposed name, where the registered office is situated, whether liability is limited by shares or by guarantee, and whether the company is to be private or public.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-10", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about registering a company.\n1. If no articles are filed, the model articles apply to a company limited by shares.\n2. A statement of compliance confirms that the registration requirements have been met.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: the statement of compliance does exactly that.", 1: "Statement 1 is also right: the model articles apply by default.", 3: "Both statements are correct." },
      why: "A company limited by shares that files no articles takes the model articles. The statement of compliance confirms to the registrar that the requirements for registration have been met.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-11", o: "d4c", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is NOT needed before a public company receives its trading certificate?",
      options: [
        "Allotted share capital at least equal to the legal minimum",
        "At least a quarter of each share's nominal value paid up",
        "Registration as a public company",
        "Its first annual accounts filed with the registrar"
      ],
      answer: 3,
      wrong: { 0: "The authorised minimum of allotted capital is a condition.", 1: "Each allotted share must be at least one-quarter paid up.", 2: "Only a company registered as public needs, and can get, a trading certificate." },
      why: "The trading certificate is issued when the registrar is satisfied that the public company's allotted share capital is not less than the legal minimum and at least a quarter paid up. No accounts exist yet.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-12", o: "d4c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages of buying a ready-made (shelf) company?",
      options: [
        "The company exists at once, so it can make contracts immediately",
        "Its articles are certain to suit the buyer's business",
        "It avoids the risks of pre-incorporation contracts",
        "It does not need a registered office",
        "Its directors cannot be changed"
      ],
      answer: [0, 2],
      wrong: { 1: "Its articles are general and often need changing.", 3: "Every company needs a registered office.", 4: "The buyer usually replaces the formation agent's directors with its own." },
      why: "A shelf company is already registered, so the buyer has a company at once and does not need to make contracts before it exists. Its name, directors and articles may need changing afterwards.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-13", o: "d4c", type: "match", marks: 2, diff: 2,
      stem: "Under the company law rules in this syllabus, are the following statements about company registration true or false?",
      rows: [
        "A private company may start trading on the date of its certificate of incorporation",
        "A public company must have at least two directors",
        "A company limited by shares must file its own articles to be registered",
        "Each subscriber to the memorandum of a company with share capital takes at least one share"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "A private company may trade once incorporated. A public company needs at least two directors. A company limited by shares that files no articles takes the model articles. Each subscriber agrees to take at least one share.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-14", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Juniper Freight plc was registered as a public company in April. In May, before receiving a trading certificate, its directors borrowed 2 million from a bank. Which statement is correct?",
      options: [
        "The company and its officers have committed an offence",
        "The loan is void and the bank cannot recover it",
        "Nothing is wrong, because the company existed when it borrowed",
        "The company must now re-register as a private company"
      ],
      answer: 0,
      wrong: { 1: "Borrowing without a trading certificate does not make the loan void.", 2: "Existing is not enough; a public company also needs a trading certificate before borrowing.", 3: "No re-registration is required for this breach." },
      why: "A public company must not do business or borrow before it has a trading certificate. Doing so is an offence by the company and its officers in default, though the transaction itself remains valid.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-15", o: "d4c", type: "mc", marks: 2, diff: 1,
      stem: "Who issues the certificate of incorporation?",
      options: [
        "The company's first directors",
        "The subscribers to the memorandum",
        "The company's bank",
        "The registrar of companies"
      ],
      answer: 3,
      wrong: { 0: "Directors are appointed on registration but do not certify it.", 1: "Subscribers sign the memorandum; they do not certify registration.", 2: "A bank has no part in registering a company." },
      why: "Once satisfied that the documents are in order and the name is allowed, the registrar registers the company and issues a certificate of incorporation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-01", o: "d4d", type: "mc", marks: 1, diff: 1,
      stem: "A company must confirm to the registrar that its information on the public register is up to date by filing a ________ at least once every 12 months.\nWhich words correctly complete this sentence?",
      options: ["confirmation statement", "statement of compliance", "solvency statement"],
      answer: 0,
      wrong: { 1: "A statement of compliance is filed once, on registration.", 2: "A solvency statement is made by directors in particular capital transactions." },
      why: "The confirmation statement confirms, at least once in every 12-month period, that the company's details held by the registrar are correct, with any changes filed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-02", o: "d4d", type: "mc", marks: 1, diff: 1,
      stem: "The list of a company's members, their addresses and the shares each holds is the ________.\nWhich words correctly complete this sentence?",
      options: ["register of directors", "register of members", "confirmation statement"],
      answer: 1,
      wrong: { 0: "The register of directors lists the directors, not the members.", 2: "The confirmation statement is a return to the registrar, not the company's own list." },
      why: "The register of members records each member's name and address, the shares held and the dates on which the person became and ceased to be a member.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-03", o: "d4d", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following individuals must be entered on a company's register of people with significant control?",
      options: ["Asha, who holds exactly 25% of the shares and nothing more", "Bram, who holds 15% of the shares and no other rights", "Cleo, who holds 26% of the voting rights"],
      answer: 2,
      wrong: { 0: "The test is more than 25%; exactly 25% with no other rights or influence does not qualify.", 1: "15% with no other rights or influence is below the threshold." },
      why: "A person with significant control holds, directly or indirectly, more than 25% of the shares or votes, can appoint or remove a majority of the board, or otherwise has significant influence or control. Cleo's 26% of the votes is more than 25%.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-04", o: "d4d", type: "mc", marks: 1, diff: 2,
      stem: "A company's statutory registers are normally kept at its ________.\nWhich words correctly complete this sentence?",
      options: ["bank", "auditor's office", "registered office"],
      answer: 2,
      wrong: { 0: "The bank has no duty to keep a company's registers.", 1: "The auditor examines records but does not keep the registers." },
      why: "Registers are kept at the registered office or at a single alternative inspection place notified to the registrar, where members and others may inspect them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-05", o: "d4d", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a record that a company must keep by law?",
      options: ["Minutes of its general meetings", "A register of its directors", "A list of its customers"],
      answer: 2,
      wrong: { 0: "Minutes of general meetings must be kept as statutory records.", 1: "A register of directors is one of the statutory registers." },
      why: "Companies must keep statutory registers, including a register of directors, and records of resolutions and minutes of meetings. Customer lists are a business choice, not a legal requirement.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-06", o: "d4d", type: "match", marks: 1, diff: 2,
      stem: "Match each item to where it belongs.",
      rows: ["Register of members", "Confirmation statement", "Minutes of board meetings"],
      cols: ["Kept by the company", "Filed with the registrar"],
      answer: [0, 1, 0],
      why: "The register of members and the minutes are kept by the company and are open to inspection. The confirmation statement is a return sent to the registrar.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-07", o: "d4d", type: "mc", marks: 1, diff: 2,
      stem: "Directors must give a service address for the public register, and their ________ addresses are kept private.\nWhich word correctly completes this sentence?",
      options: ["residential", "business", "registered"],
      answer: 0,
      wrong: { 1: "A business address can serve as the service address that appears publicly.", 2: "The registered office is the company's address, not the director's." },
      why: "The register of directors shows a service address. Directors' usual residential addresses are recorded separately and are not open to public inspection.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-08", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the main purpose of a company's confirmation statement?",
      options: [
        "To show the company's profit for the year",
        "To confirm its public record is up to date",
        "To declare that the company can pay its debts",
        "To report the directors' pay to the members"
      ],
      answer: 1,
      wrong: { 0: "Profit appears in the annual accounts, filed separately.", 2: "That is a solvency statement, made only for certain capital transactions.", 3: "Directors' pay is disclosed in the accounts and reports, not the confirmation statement." },
      why: "The confirmation statement keeps the public record current: the company confirms its officers, capital, shareholders, PSCs and registered office are correctly recorded, filing any changes.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-09", o: "d4d", type: "mc", marks: 2, diff: 3,
      stem: "Shares in Grisedale Pumps Ltd: Wendell Asher 30%, Faye Linton 25%, Gustav Rim 24% and Holloway Trust Co 21%. The articles give Faye the right to appoint and remove a majority of the board. Who are people with significant control?",
      options: [
        "Wendell only",
        "Wendell and Gustav",
        "Wendell and Faye",
        "Wendell, Faye and Gustav"
      ],
      answer: 2,
      wrong: { 0: "Faye qualifies too: she can appoint and remove a majority of the board.", 1: "Gustav holds less than 25% and has no other control; Faye qualifies through her board rights.", 3: "Gustav holds only 24% and has no other control." },
      why: "Wendell holds more than 25%. Faye's 25% alone is not enough, but the right to appoint or remove a majority of the board is a separate condition. Gustav meets no condition.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-10", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A person becomes a member of a company with share capital when entered on its register of members.\n2. A member of a company may inspect its register of members free of charge.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: members inspect free, others for a fee.", 1: "Statement 1 is also right: entry on the register makes a person a member.", 3: "Both statements are correct." },
      why: "Agreeing to become a member and being entered on the register of members makes a person a member. Members may inspect the register free; others may do so on paying a fee.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-11", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT one of the conditions that makes an individual a person with significant control of a company?",
      options: [
        "Holding, directly or indirectly, more than 25% of the shares",
        "Holding, directly or indirectly, more than 25% of the voting rights",
        "Holding the right to appoint or remove a majority of the board",
        "Being the company's largest customer"
      ],
      answer: 3,
      wrong: { 0: "More than 25% of the shares is a condition.", 1: "More than 25% of the votes is a condition.", 2: "Control of the board's make-up is a condition." },
      why: "The conditions concern ownership and control: shares, votes, board appointment rights, or other significant influence or control. Being a large customer is a trading link, not a right of control.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-12", o: "d4d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following must the register of members record?",
      options: [
        "The number of shares each member holds",
        "Each member's nationality",
        "The date each person became a member",
        "Each member's income",
        "How each member voted at the last meeting"
      ],
      answer: [0, 2],
      wrong: { 1: "Nationality is recorded for directors, not members.", 3: "Members' income is private and not recorded.", 4: "Votes are recorded in the minutes, not the register of members." },
      why: "The register of members shows names and addresses, the shares held by each member and the dates on which each became, and ceased to be, a member.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-13", o: "d4d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about a company's records true or false?",
      rows: [
        "The confirmation statement replaces the annual accounts",
        "Directors' residential addresses are open to public inspection",
        "The register of people with significant control can include people who hold shares indirectly",
        "Failing to file required returns is an offence by the company and its officers"
      ],
      cols: ["True", "False"],
      answer: [1, 1, 0, 0],
      why: "Accounts are filed separately; the confirmation statement only confirms register details. Directors' residential addresses are kept private; a service address is public. Indirect holdings count for the PSC register. Failing to file is an offence.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-14", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Tilda Okafor buys shares in Bellhaven Cider Ltd and wants to confirm who its directors are and who controls it, without asking the company. Where should she look?",
      options: [
        "The company's annual tax return",
        "The company's information on the public register",
        "The company's minutes of board meetings",
        "The company's records of directors' home addresses"
      ],
      answer: 1,
      wrong: { 0: "Tax returns are private between the company and the tax authority.", 2: "Board minutes are not open to the public.", 3: "Residential addresses are kept private." },
      why: "The registrar holds public information about each company, including its officers and people with significant control, kept current by filings and the confirmation statement, so anyone can check it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-15", o: "d4d", type: "mc", marks: 2, diff: 1,
      stem: "Why does the law require a company to keep registers and file returns that the public can see?",
      options: [
        "So that the government can set the company's prices",
        "So that the company can avoid paying tax",
        "So that the directors can be paid more",
        "So that people dealing with it can see who owns and runs it"
      ],
      answer: 3,
      wrong: { 0: "Registers do not involve price controls.", 1: "Public records have nothing to do with avoiding tax.", 2: "Registers are not about directors' pay." },
      why: "Limited liability shifts risk to creditors, so in return the law requires openness: registers and returns let members, creditors and investors see who owns, controls and manages the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-01", o: "d4e", type: "mc", marks: 1, diff: 1,
      stem: "A company's constitution binds the company and its members as if each member had ________ to observe it.\nWhich word correctly completes this sentence?",
      options: ["voted", "agreed", "applied"],
      answer: 1,
      wrong: { 0: "Members are bound whether or not they voted, including those who join later.", 2: "Applying for shares is not the source of the binding effect." },
      why: "The law makes the constitution a contract: it binds the company and its members as though each member had agreed to observe its provisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-02", o: "d4e", type: "mc", marks: 1, diff: 1,
      stem: "The articles are enforceable only in respect of rights held in the capacity of ________.\nWhich word correctly completes this sentence?",
      options: ["director", "employee", "member"],
      answer: 2,
      wrong: { 0: "A director's rights as director are outsider rights (Beattie v Beattie).", 1: "Employment rights come from a separate contract, not the articles." },
      why: "The statutory contract covers membership rights only; rights given to someone in another capacity, such as solicitor or director, cannot be enforced under the articles (Eley v Positive Life).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-03", o: "d4e", type: "mc", marks: 1, diff: 2,
      stem: "Eli is a member of Farrow Ltd. Its articles give each member one vote per share at general meetings. At a general meeting the chair refuses to count Eli's votes.\nWhich of the following is correct?",
      options: ["Eli can enforce his right to vote against the company", "Eli has no claim, as the articles bind only the members to each other", "Eli can enforce the right only under a separate contract with the company"],
      answer: 0,
      wrong: { 1: "The articles also bind the company to each member, so a member can enforce membership rights against it.", 2: "No separate contract is needed; the right to vote is held as a member under the articles themselves." },
      why: "The articles bind the company to each member in matters of membership. The right to vote is a membership right, so a member can enforce it against the company (Pender v Lushington).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-04", o: "d4e", type: "mc", marks: 1, diff: 2,
      stem: "In Eley v Positive Government Security Life Assurance, a solicitor named in the articles as the company's solicitor could not enforce that article because ________.\nWhich words correctly complete this sentence?",
      options: ["he was not a member", "the right was not held as a member", "the articles had not been registered"],
      answer: 1,
      wrong: { 0: "He was in fact a member; the problem was the capacity in which the right was given.", 2: "The articles were registered; that was not the issue." },
      why: "Eley held shares, but the right to act as solicitor was given to him as an outsider, not as a member, so the articles did not let him enforce it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-05", o: "d4e", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT bound by a company's articles of association?",
      options: ["The company's suppliers", "The company", "The company's members"],
      answer: 0,
      wrong: { 1: "The articles are a contract between the company and each member, so the company is bound.", 2: "Members are bound to the company and to each other by the articles." },
      why: "The constitution binds the company and its members, and the members among themselves. Outsiders such as suppliers are not parties to it; they are bound only by their own contracts with the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-06", o: "d4e", type: "match", marks: 1, diff: 2,
      stem: "Can the right described in each row be enforced under the articles themselves?",
      rows: ["A member's right to vote at general meetings", "A promise that a named member will be company accountant", "A promise to an outsider that he will be paid a fee"],
      cols: ["Yes", "No"],
      answer: [0, 1, 1],
      why: "Voting is a membership right (Pender v Lushington). A post as company accountant, even if held by a member, is an outsider right, and an outsider is not a party to the articles at all.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-07", o: "d4e", type: "mc", marks: 1, diff: 2,
      stem: "In Hickman v Kent or Romney Marsh Sheep-Breeders' Association, the company could insist that a member's dispute go to arbitration because ________.\nWhich words correctly complete this sentence?",
      options: ["the articles bind members to the company", "the member had signed a separate contract", "arbitration is required by law"],
      answer: 0,
      wrong: { 1: "The obligation came from the articles, not any separate contract.", 2: "The law does not require arbitration of company disputes." },
      why: "The articles bind each member to the company, so the company could enforce the arbitration clause in them against the member.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-08", o: "d4e", type: "mc", marks: 2, diff: 2,
      stem: "The articles of Sorrel Tea Ltd say that if a member wishes to sell shares, the directors must buy them at fair value. Ottilie Brandt, a member, wants to sell, but the directors, who are also members, refuse to buy. What is the position?",
      options: [
        "Ottilie can enforce the article against the directors as fellow members",
        "Ottilie has no remedy, because only the company can enforce the articles",
        "Ottilie can enforce it only if the directors signed a separate contract",
        "The article is void because it binds directors"
      ],
      answer: 0,
      wrong: { 1: "Members may enforce the articles against each other.", 2: "No separate contract is needed; the articles themselves bind members to each other.", 3: "An article placing an obligation on directors in their capacity as members is valid." },
      why: "In Rayfield v Hands, an article requiring directors to buy a member's shares was treated as binding them as members, and the member enforced it against them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-09", o: "d4e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best explains why a director could not rely on the articles to force the company to deal with him in his role as director (Beattie v E and F Beattie)?",
      options: [
        "Directors are never members of their companies",
        "The articles can be enforced only by the company",
        "His claim concerned a right held as director, not as member",
        "Directors' disputes must always go to court, never arbitration"
      ],
      answer: 2,
      wrong: { 0: "Directors are often members; Beattie was one.", 1: "Members can enforce membership rights against the company and each other.", 3: "The case did not set any rule that directors' disputes must go to court." },
      why: "The articles are enforceable only in matters of membership. A right held as director is an outsider right, so it cannot be enforced under the articles even by a director who is also a member.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-10", o: "d4e", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements about the contract formed by the articles.\n1. It can be altered by special resolution, even against the wishes of some members.\n2. The court may rectify the articles if they do not reflect what the founders intended.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the court will not rectify the articles (Scott v Frank F Scott), and statement 1 is right.", 2: "Statement 2 is wrong: rectification is not available.", 3: "Statement 1 is right: a special resolution binds all members." },
      why: "Unlike an ordinary contract, the articles can be changed by special resolution and bind dissenting members, and the court will not rectify them to match what the founders are said to have meant.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-11", o: "d4e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a feature of the statutory contract formed by a company's constitution?",
      options: [
        "It binds members who join after it was adopted",
        "It can be changed by special resolution",
        "It binds the members to one another",
        "It gives enforceable rights to anyone it names"
      ],
      answer: 3,
      wrong: { 0: "New members are bound, though they never negotiated the terms.", 1: "A special resolution changes it.", 2: "Members are bound to each other (Rayfield v Hands)." },
      why: "Only rights held as a member are enforceable. A person named in the articles in another capacity, such as solicitor, cannot enforce them (Eley v Positive Life).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-12", o: "d4e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following rights in the articles could a member enforce against the company under the articles?",
      options: [
        "The right to vote at a general meeting",
        "The right to be the company's auditor",
        "The right to receive a declared dividend in cash where the articles require it",
        "The right to supply the company with stationery",
        "The right to a seat on the board for life"
      ],
      answer: [0, 2],
      wrong: { 1: "An auditor's appointment is an outsider right.", 3: "Supplying goods is a trading role, not a membership right.", 4: "A board seat is held as director, an outsider capacity." },
      why: "Voting (Pender v Lushington) and payment of a declared dividend in the way the articles require (Wood v Odessa Waterworks) are membership rights. Roles as auditor, supplier or director are outsider rights.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-13", o: "d4e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the constitution true or false?",
      rows: [
        "The company can enforce the articles against a member",
        "An outsider can sue the company under the articles",
        "Terms of the articles can be incorporated into a director's service contract",
        "A member is bound only by the articles that existed when they joined"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The company enforces the articles against members (Hickman). Outsiders are not parties. A separate contract may adopt terms from the articles. Members are bound by the articles as validly changed from time to time.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-14", o: "d4e", type: "mc", marks: 2, diff: 3,
      stem: "Lorcan Pike's service contract with Wexcombe Ltd says his pay will be \"as set out in the articles\". The articles fix directors' pay at 40,000. How can Lorcan enforce that figure?",
      options: [
        "Under the articles, because he is a director",
        "Under the articles, because he is named in them",
        "He cannot enforce it, because pay is an outsider matter",
        "Under his service contract, which has adopted the term"
      ],
      answer: 3,
      wrong: { 0: "Rights as director cannot be enforced under the articles themselves.", 1: "Being named does not make a right enforceable under the articles.", 2: "Outsider rights can be enforced when another contract incorporates them." },
      why: "A term of the articles may be incorporated into a separate contract, such as a director's service contract. It is then enforced under that contract, not as part of the statutory contract.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-15", o: "d4e", type: "mc", marks: 2, diff: 1,
      stem: "Which document today forms the main part of a company's constitution?",
      options: [
        "The articles of association",
        "The certificate of incorporation",
        "The register of members",
        "The confirmation statement"
      ],
      answer: 0,
      wrong: { 1: "The certificate shows the company is registered; it holds no internal rules.", 2: "The register of members lists members; it is a record, not the constitution.", 3: "The confirmation statement is a return to the registrar." },
      why: "The constitution consists mainly of the articles, together with resolutions and agreements that affect them. The memorandum now only records the subscribers' wish to form the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-01", o: "d4f", type: "mc", marks: 1, diff: 1,
      stem: "If a company limited by shares registers no articles, the ________ apply to it.\nWhich words correctly complete this sentence?",
      options: ["model articles", "partnership rules", "articles of its first shareholder"],
      answer: 0,
      wrong: { 1: "Partnership rules apply to partnerships, not companies.", 2: "A shareholder's own company articles have no effect on another company." },
      why: "The model articles in force when the company is formed apply to a company limited by shares so far as it has not registered articles that exclude or change them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-02", o: "d4f", type: "mc", marks: 1, diff: 1,
      stem: "Under the model articles, the ________ are responsible for managing the company's business.\nWhich word correctly completes this sentence?",
      options: ["members", "auditors", "directors"],
      answer: 2,
      wrong: { 0: "Members may direct the directors by special resolution but do not manage the business.", 1: "Auditors report on the accounts and have no management role." },
      why: "The model articles give the directors the power to manage the company's business and to exercise all its powers.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-03", o: "d4f", type: "mc", marks: 1, diff: 2,
      stem: "Under the model articles, which of the following is correct about a final dividend?",
      options: ["Members declare it, up to the amount the directors recommend", "Members may declare any amount, whatever the directors recommend", "Directors declare it and members must then approve it"],
      answer: 0,
      wrong: { 1: "The declared dividend must not exceed the directors' recommendation.", 2: "A final dividend is declared by the members by ordinary resolution, not by the directors." },
      why: "Members declare dividends by ordinary resolution under the model articles, but the dividend may not exceed the amount the directors have recommended.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-04", o: "d4f", type: "mc", marks: 1, diff: 2,
      stem: "Under the model articles, members may direct the directors to take, or not take, a particular action by ________.\nWhich words correctly complete this sentence?",
      options: ["ordinary resolution", "special resolution", "a letter from any member"],
      answer: 1,
      wrong: { 0: "An ordinary resolution is not enough to direct the board.", 2: "A single member cannot direct the board." },
      why: "The members' reserve power in the model articles lets them direct the directors by special resolution, which needs at least 75% of the votes cast.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-05", o: "d4f", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a topic the model articles cover?",
      options: ["Decision-making by the directors", "Proxies at general meetings", "Pricing of the company's goods"],
      answer: 2,
      wrong: { 0: "Directors' powers and decision-making are a main part of the model articles.", 1: "The model articles deal with proxies under decision-making by shareholders." },
      why: "The model articles cover directors' powers and decisions, appointing directors, shares and distributions, decision-making by shareholders (including proxies) and administrative matters. Prices are commercial decisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-06", o: "d4f", type: "match", marks: 1, diff: 2,
      stem: "Under the model articles, who normally makes each decision?",
      rows: ["Paying an interim dividend", "Declaring a final dividend", "Calling a board meeting"],
      cols: ["Directors", "Members"],
      answer: [0, 1, 0],
      why: "Directors may pay interim dividends and any director may call a board meeting. Final dividends are declared by the members by ordinary resolution, capped at the directors' recommendation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-07", o: "d4f", type: "mc", marks: 1, diff: 2,
      stem: "Under the model articles for a private company, a director may be appointed by ordinary resolution of the members or by ________.\nWhich words correctly complete this sentence?",
      options: ["the company's auditor", "the registrar", "a decision of the directors"],
      answer: 2,
      wrong: { 0: "Auditors have no power to appoint directors.", 1: "The registrar records appointments but does not make them." },
      why: "The model articles allow a director to be appointed either by an ordinary resolution of the members or by a decision of the directors.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-08", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "Under the model articles, how are decisions of the directors normally taken?",
      options: [
        "By the chair alone, after consulting the members informally",
        "By a majority at a meeting, or unanimously in writing",
        "By a special resolution of the board",
        "By a majority of the members at a general meeting"
      ],
      answer: 1,
      wrong: { 0: "The chair has a casting vote only on a tie, not sole power.", 2: "Special resolutions are passed by members, not the board.", 3: "General meetings make members' decisions, not directors' decisions." },
      why: "The model articles require directors to decide collectively: by a majority at a meeting or by a unanimous decision in which all eligible directors indicate they share a view.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-09", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "The board of Ravensholt Ltd, which uses the model articles unchanged, has four directors. Two attend a meeting, including the chair; the others are absent. On a proposal, one votes for and one against. What decides the matter?",
      options: [
        "The decision fails, because a quorum needs all four directors",
        "The members must vote on it",
        "The chair's casting vote",
        "The oldest director present"
      ],
      answer: 2,
      wrong: { 0: "The usual quorum is two, so the meeting is quorate.", 1: "A tie on the board is settled within the board, not by members.", 3: "Age gives no vote under the model articles." },
      why: "The model articles set the usual quorum for directors' meetings at two and give the chair a casting vote where the numbers for and against are equal.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-10", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the model articles.\n1. A company may adopt them with changes rather than in full.\n2. The same set applies to private and public companies.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: there are separate sets for private and public companies, and statement 1 is right.", 2: "Statement 2 is wrong: the sets differ.", 3: "Statement 1 is right: a company may adopt the model articles in part or with changes." },
      why: "A company may adopt the model articles in full, in part or with changes. Separate model articles exist for private companies limited by shares and for public companies.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-11", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT dealt with in the model articles?",
      options: [
        "The company's annual sales target",
        "How general meetings are run",
        "When a director's office ends",
        "Indemnity and insurance for directors"
      ],
      answer: 0,
      wrong: { 1: "Decision-making by shareholders, including meetings, is covered.", 2: "The articles list when a person stops being a director.", 3: "Indemnity and insurance appear in the administrative arrangements." },
      why: "The model articles deal with governance: directors, decisions, shares and distributions, members' meetings and administration. Commercial targets are business decisions for the board.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-12", o: "d4f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about the model articles are correct?",
      options: [
        "A director with a conflict of interest is normally not counted in the vote on that matter",
        "Directors may delegate their powers to a committee",
        "Members manage the business day to day",
        "A dividend may be paid only once the auditor approves it",
        "The model articles cannot be changed once adopted"
      ],
      answer: [0, 1],
      wrong: { 2: "The directors manage the business.", 3: "Dividends are declared by members or paid as interim by directors; no auditor approval is needed under the articles.", 4: "Articles can be changed by special resolution." },
      why: "The model articles let directors delegate to committees and generally exclude a director with a conflict of interest from the quorum and vote on that matter.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-13", o: "d4f", type: "match", marks: 2, diff: 2,
      stem: "Under the model articles, are the following statements true or false?",
      rows: [
        "The directors may pay interim dividends",
        "The members declare final dividends by ordinary resolution",
        "Any member may direct the board alone",
        "The public company set has rules on directors retiring at annual general meetings"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Directors may pay interim dividends; members declare final ones by ordinary resolution. Directions to the board need a special resolution of the members. The public company set requires directors to retire at AGMs.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-14", o: "d4f", type: "mc", marks: 2, diff: 3,
      stem: "The members of Hartlepool Kilns Ltd, which uses the model articles, pass an ordinary resolution telling the board to cancel a supply contract. The directors refuse. What is the position?",
      options: [
        "The directors must obey, because members own the company",
        "The directors must obey once the resolution is filed",
        "The directors may refuse, because a special resolution is needed to direct them",
        "The directors may refuse, because members can never direct the board"
      ],
      answer: 2,
      wrong: { 0: "Ownership does not give members the power to manage; the articles give it to the directors.", 1: "Filing an ordinary resolution does not give it force to direct the board.", 3: "Members can direct the board, but only by special resolution." },
      why: "Under the model articles the directors manage the business. The members' reserve power lets them direct the directors only by special resolution, so an ordinary resolution does not bind the board.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-15", o: "d4f", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a reason a small company might adopt the model articles?",
      options: [
        "They make the company's members personally liable for its debts",
        "They remove the need to hold any meetings",
        "They allow the company to trade without registering",
        "They give a tested set of rules without drafting costs"
      ],
      answer: 3,
      wrong: { 0: "The articles do not change limited liability.", 1: "Model articles contain rules on meetings and decisions.", 2: "Every company must be registered, whatever its articles." },
      why: "The model articles are a standard set of rules provided by law, so a company can use them without paying to draft its own and can change them later if needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-01", o: "d4g", type: "mc", marks: 1, diff: 1,
      stem: "A company may change its articles by ________ resolution.\nWhich word correctly completes this sentence?",
      options: ["ordinary", "special", "board"],
      answer: 1,
      wrong: { 0: "A simple majority is not enough to change the articles.", 2: "Directors cannot change the articles; members do." },
      why: "Articles are changed by special resolution of the members, which needs a majority of at least 75% of the votes cast.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-02", o: "d4g", type: "mc", marks: 1, diff: 1,
      stem: "A special resolution needs a majority of at least ________ of the votes cast.\nWhich words correctly complete this sentence?",
      options: ["51%", "two-thirds", "75%"],
      answer: 2,
      wrong: { 0: "A simple majority passes an ordinary resolution.", 1: "Two-thirds is not the threshold for a special resolution." },
      why: "An ordinary resolution needs a simple majority; a special resolution needs at least 75% of the votes of those entitled to vote.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-03", o: "d4g", type: "mc", marks: 1, diff: 2,
      stem: "A company changes its articles by special resolution. The change is made in good faith for the benefit of the company as a whole, but it puts one member at a disadvantage.\nWhich of the following is correct?",
      options: ["The change is invalid because it harms one member", "The change is valid despite that member's loss", "The change is valid only if that member agrees"],
      answer: 1,
      wrong: { 0: "Harm to one member does not make a good-faith change invalid (Allen v Gold Reefs).", 2: "No individual consent is needed; the special resolution binds every member." },
      why: "The test is whether the change is made bona fide for the benefit of the company as a whole (Allen v Gold Reefs), not whether every member gains.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-04", o: "d4g", type: "mc", marks: 1, diff: 2,
      stem: "An article that can be changed only if conditions stricter than a special resolution are met is an ________ provision.\nWhich word correctly completes this sentence?",
      options: ["entrenched", "ordinary", "implied"],
      answer: 0,
      wrong: { 1: "There is no 'ordinary provision' category with this meaning.", 2: "Implied terms are read into contracts; they are not a way of protecting articles." },
      why: "Entrenchment makes a provision changeable only on stricter conditions, such as the consent of every member. It may be included on formation or later with all members' agreement.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-05", o: "d4g", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a limit on a company's power to change its articles?",
      options: ["The directors must approve the change", "The change must comply with the law", "The change must be made in good faith for the company as a whole"],
      answer: 0,
      wrong: { 1: "Articles cannot override the law, so a change must comply with it.", 2: "A change must be made bona fide for the benefit of the company as a whole (Allen v Gold Reefs)." },
      why: "Articles cannot override the law, and a change must be made bona fide for the benefit of the company as a whole. The decision belongs to the members by special resolution, not the board.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-06", o: "d4g", type: "match", marks: 1, diff: 2,
      stem: "Was each change to the articles held valid or invalid?",
      rows: ["Compulsory purchase of shares held by competitors (Sidebottom v Kershaw Leese)", "Compulsory purchase of any minority's shares the majority chose (Brown v British Abrasive Wheel)"],
      cols: ["Valid", "Invalid"],
      answer: [0, 1],
      why: "Removing competing members benefited the company as a whole. A general power to expel any minority served only the majority, so it was not made in good faith for the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-07", o: "d4g", type: "mc", marks: 1, diff: 2,
      stem: "Gideon Marsh holds 10% of Pellow Ltd. The members pass a special resolution changing the articles so that every member must buy 100 more shares. Gideon voted against and has not agreed to the change. Is he bound to buy?",
      options: ["Yes, because the resolution was passed", "Yes, if the change is in good faith", "No, not without his consent"],
      answer: 2,
      wrong: { 0: "Passing the resolution is not enough for this kind of change.", 1: "Good faith does not cure the lack of consent here." },
      why: "A member is not bound by a change to the articles that requires them to take more shares or increases their liability unless they agree to it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-08", o: "d4g", type: "mc", marks: 2, diff: 2,
      stem: "In Allen v Gold Reefs of West Africa, the company changed its articles so that its lien covered fully paid shares, affecting one member who owed it money. Why was the change upheld?",
      options: [
        "Because the affected member had voted in favour of it",
        "Because a lien over shares is always valid in law",
        "Because the directors had recommended it to the members",
        "Because it was bona fide for the company as a whole"
      ],
      answer: 3,
      wrong: { 0: "Whether the affected member voted for it was not the test.", 1: "A lien is valid only if the article creating it is valid; the court still applied the good-faith test.", 2: "Directors' recommendation is not the legal test." },
      why: "The court held that a change to the articles is valid if made bona fide for the benefit of the company as a whole, even if it bears hardest on one member.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-09", o: "d4g", type: "mc", marks: 2, diff: 3,
      stem: "Mabel Dorn's service contract makes her managing director of Calloway Mills Ltd for five years. After two years, the members validly change the articles so that the board can remove any director, and she is removed. What can she claim?",
      options: [
        "Damages for breach of her service contract",
        "Reinstatement, because the change is invalid",
        "Nothing, because the change was valid",
        "A court order cancelling the special resolution"
      ],
      answer: 0,
      wrong: { 1: "The change itself is valid; she cannot undo it.", 2: "A valid change does not excuse a breach of an outside contract.", 3: "The court will not cancel a valid special resolution." },
      why: "A company cannot be prevented from changing its articles, but acting under the new articles in breach of a separate contract makes it liable in damages (Southern Foundries v Shirlaw).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-10", o: "d4g", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements.\n1. A company can bind itself by contract never to change part of its articles.\n2. Members can bind themselves by a separate agreement about how they will vote on a change to the articles.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a company cannot contract away its power to change its articles, and statement 2 is right.", 2: "Statement 1 is wrong.", 3: "Statement 2 is right: such an agreement binds the members who made it (Russell v Northern Bank)." },
      why: "In Russell v Northern Bank Development, a company's promise not to change its capital was unenforceable against it, but the shareholders' agreement among themselves on how to vote was valid between them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-11", o: "d4g", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a requirement or limit that applies when a company changes its articles?",
      options: [
        "The change must be passed by special resolution",
        "The change must be made in good faith for the company as a whole",
        "The change must be approved by every creditor",
        "A copy of the amended articles must go to the registrar"
      ],
      answer: 2,
      wrong: { 0: "A special resolution is required.", 1: "The good-faith test applies (Allen v Gold Reefs).", 3: "The amended articles are sent to the registrar." },
      why: "Changing the articles is a matter for the members by special resolution, made in good faith and filed with the registrar. Creditors have no right to approve it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-12", o: "d4g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about entrenched provisions in the articles are correct?",
      options: [
        "They can be included when the company is formed",
        "They can be added later only with the agreement of all the members",
        "They can be added later by ordinary resolution",
        "They prevent a court from ordering a change to the articles",
        "They make the articles impossible ever to change"
      ],
      answer: [0, 1],
      wrong: { 2: "Adding entrenchment later needs all the members to agree.", 3: "Entrenchment does not stop a court order.", 4: "An entrenched provision can still be changed once its stricter condition is met." },
      why: "Entrenchment may be made on formation, or later with the agreement of every member. It sets stricter conditions for change but does not prevent change by agreement or by court order.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-13", o: "d4g", type: "match", marks: 2, diff: 2,
      stem: "Is each proposed change to the articles of Tamsin Moor Ltd likely to be valid?",
      rows: [
        "Letting the majority buy out, at fair value, any member who sets up a competing business",
        "Letting the majority buy out any member it chooses, so it can own all the shares",
        "Requiring every member to pay an extra sum to the company each year, without their consent",
        "Adding a power for the members to remove a director who has acted against the company's interests"
      ],
      cols: ["Valid", "Invalid"],
      answer: [0, 1, 1, 0],
      why: "Removing competitors benefits the company (Sidebottom); a power to expel any minority does not (Brown v British Abrasive Wheel). Extra liability needs the member's consent. Removing a director who harmed the company can be for its benefit (Shuttleworth v Cox).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-14", o: "d4g", type: "mc", marks: 2, diff: 3,
      stem: "In Greenhalgh v Arderne Cinemas, how did the court decide whether a change to the articles was for the benefit of the company as a whole?",
      options: [
        "By asking whether the directors believed it profitable",
        "By asking whether it benefited the individual hypothetical member",
        "By asking whether creditors would gain",
        "By asking whether the change was unanimous"
      ],
      answer: 1,
      wrong: { 0: "The directors' view of profit was not the test.", 2: "Creditors' interests were not the test for a change to the articles.", 3: "Unanimity is not required; a special resolution is enough." },
      why: "The court treated 'the company as a whole' as the members as a body, asking whether the change was for the benefit of an individual hypothetical member.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-15", o: "d4g", type: "mc", marks: 2, diff: 1,
      stem: "Members holding 70% of the votes cast at a meeting of Elverton Ltd vote to change its articles; 30% vote against. What is the result?",
      options: [
        "The change is passed as an ordinary resolution",
        "The change is passed, because a majority voted for it",
        "The change is passed if the directors agree",
        "The change fails, because a special resolution needs at least 75%"
      ],
      answer: 3,
      wrong: { 0: "An ordinary resolution cannot change the articles.", 1: "A simple majority is not enough to change the articles.", 2: "Directors cannot make up for a missing members' majority." },
      why: "Changing the articles needs a special resolution, passed by at least 75% of the votes cast. With 70%, the resolution fails.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4h-01", o: "d4h", type: "mc", marks: 1, diff: 1,
      stem: "The name of a public limited company must normally end with \"public limited company\" or ________.\nWhich word correctly completes this sentence?",
      options: ["ltd", "plc", "inc"],
      answer: 1,
      wrong: { 0: "Ltd is the ending for a private limited company.", 2: "Inc is not one of the endings the rules require." },
      why: "A public company's name ends with public limited company or plc; a private limited company's ends with limited or ltd.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4h-02", o: "d4h", type: "mc", marks: 1, diff: 1,
      stem: "A company may not be registered with a name that is the ________ as a name already on the registrar's index.\nWhich word correctly completes this sentence?",
      options: ["shorter", "opposite", "same"],
      answer: 2,
      wrong: { 0: "Length is not a test of whether a name is allowed.", 1: "An 'opposite' name is not a recognised restriction." },
      why: "The registrar will not register a name that is the same as one already on the index of company names.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4h-03", o: "d4h", type: "mc", marks: 1, diff: 1,
      stem: "Garnet Ltd changes its name to Garnet Holdings Ltd.\nWhich of the following is correct?",
      options: ["A new company is formed and the old one's debts end", "Contracts made under the old name must be made again", "It is the same company, with the same debts"],
      answer: 2,
      wrong: { 0: "A change of name does not change the company's identity, so its debts continue.", 1: "Contracts made under the old name stay in force; no new contract is needed." },
      why: "After a change of name it is the same company. Its rights and obligations, and any legal proceedings by or against it, continue.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4h-04", o: "d4h", type: "mc", marks: 1, diff: 2,
      stem: "A person with goodwill in a name can object to a company's name if it is ________.\nWhich words correctly complete this sentence?",
      options: ["similar enough to mislead", "longer than the objector's name", "chosen by the company's founder"],
      answer: 0,
      wrong: { 1: "The length of a name is not a ground of objection.", 2: "Who chose the name does not matter; the test is whether it is likely to mislead." },
      why: "The objection protects goodwill: it lies against a company name similar enough to the objector's to mislead, and can lead to an order to change it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4h-05", o: "d4h", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a reason for the registrar to refuse a proposed company name?",
      options: ["It includes a place name", "It is the same as a name already on the index", "It contains an offensive word"],
      answer: 0,
      wrong: { 1: "A name the same as one already on the index cannot be registered.", 2: "An offensive name cannot be registered." },
      why: "Names that are the same as an existing name on the index, or that are offensive, cannot be registered. A place name alone is not a bar, unless it misleads or needs approval.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4h-06", o: "d4h", type: "match", marks: 1, diff: 2,
      stem: "Match each challenge to the person who brings it.",
      rows: ["An objection that a name is similar enough to mislead", "A direction to change a misleading name"],
      cols: ["A person with goodwill in a similar name", "The government"],
      answer: [0, 1],
      why: "An objection is brought by a person with goodwill in a similar name. The government may direct a company to change a name that is too like another or misleading.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4h-07", o: "d4h", type: "mc", marks: 1, diff: 2,
      stem: "A company wishing to include a word suggesting a link with the government in its name needs ________.\nWhich words correctly complete this sentence?",
      options: ["no permission", "court approval", "official approval first"],
      answer: 2,
      wrong: { 0: "Such names are restricted.", 1: "The approval is given by the authorities, not a court." },
      why: "Names suggesting a connection with government or a public authority, and names using sensitive words, need approval before they can be registered.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4h-08", o: "d4h", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the usual way for a company to change its name?",
      options: [
        "A decision of the directors filed with the registrar",
        "A special resolution of the members",
        "An objection by a business with goodwill in the name",
        "A court order"
      ],
      answer: 1,
      wrong: { 0: "The directors cannot change the name unless the articles give them that power.", 2: "An objection can lead to an ordered change; it is not the usual route.", 3: "A court order is not needed for a voluntary change." },
      why: "A company may change its name by special resolution, by any other means its articles provide, or when directed. The registrar then issues a new certificate of incorporation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4h-09", o: "d4h", type: "mc", marks: 2, diff: 3,
      stem: "Halbrook Paints has traded for years. Amos Quint registers Halbrook Paint Supplies Ltd, which has never traded, and offers to sell the company to Halbrook Paints for a large sum. If Halbrook Paints objects that the name is similar enough to mislead, what is the likely outcome?",
      options: [
        "It fails: the names are not identical",
        "It fails: the company registered its name first",
        "It succeeds: registered to extract money",
        "It succeeds only if a crime is shown"
      ],
      answer: 2,
      wrong: { 0: "The test is whether the name is similar enough to mislead, not whether it is identical.", 1: "Registering a name does not defeat an objector who already had goodwill in it.", 3: "No offence need be shown; the objection is a civil procedure." },
      why: "An objector with goodwill in a similar name succeeds against a name not adopted in good faith. A name registered mainly to extract money from the objector, by a company that has not traded, must be changed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4h-10", o: "d4h", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A business can sue in passing off where another uses a name likely to make the public think the two are connected.\n2. Passing off can be brought only by a registered company.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: any business with goodwill can sue, and statement 1 is right.", 2: "Statement 2 is wrong.", 3: "Statement 1 is right (Ewing v Buttercup Margarine)." },
      why: "Passing off protects the goodwill of any business, incorporated or not, against another's name that misleads the public into thinking they are connected (Ewing v Buttercup Margarine).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4h-11", o: "d4h", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a ground on which a company name may be refused or challenged?",
      options: [
        "It is the same as a name already on the index",
        "It is offensive",
        "It suggests a link with the government without approval",
        "It includes the founder's own surname"
      ],
      answer: 3,
      wrong: { 0: "Identical names are refused.", 1: "Offensive names are refused.", 2: "Names suggesting a government link need approval." },
      why: "The restrictions concern identical, offensive, criminal, misleading and sensitive names. Using the founder's own surname is not, by itself, a ground for refusal.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4h-12", o: "d4h", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about the effect of a change of company name are correct?",
      options: [
        "Contracts made under the old name still bind the company",
        "The company must be registered again from the start",
        "Legal proceedings by or against the company continue",
        "The members must buy new shares",
        "Creditors under the old name lose their claims"
      ],
      answer: [0, 2],
      wrong: { 1: "The registrar simply issues a new certificate; the company is not formed again.", 3: "A change of name has no effect on members' shares.", 4: "Creditors keep their claims against the same company." },
      why: "A change of name does not affect any rights or obligations of the company or any legal proceedings. It is the same legal person under a new name.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4h-13", o: "d4h", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about company names true or false?",
      rows: [
        "A private limited company's name normally ends with limited or ltd",
        "A name can be challenged only if it is identical to another",
        "The government may direct a change of a name that misleads the public about the company's activities",
        "The company's name must appear on its letters and website"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "The ending must show the company's type. Names that are similar, not only identical, can be challenged. A misleading name can be changed by direction. The name must be shown on business documents and websites.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4h-14", o: "d4h", type: "mc", marks: 2, diff: 2,
      stem: "Rosalind Ebb's long-established bakery is called Ebb's Crust. A rival opens nearby as Ebbs Crust Ltd, and customers start ordering from it thinking it is hers. Which remedy best suits Rosalind?",
      options: [
        "An injunction for passing off",
        "Rescission of the rival's registration",
        "Asking the registrar to strike off the rival",
        "Nothing, because the rival registered the name first"
      ],
      answer: 0,
      wrong: { 1: "Rescission is a contract remedy and does not apply to a registration.", 2: "The registrar does not strike off a company on a rival's request about a name.", 3: "Rosalind's goodwill came first; registering a name gives no right to mislead." },
      why: "Passing off lets a business with goodwill stop another from using a name that misleads the public into thinking they are connected; the court may grant an injunction (Ewing v Buttercup Margarine).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4h-15", o: "d4h", type: "mc", marks: 2, diff: 3,
      stem: "Fenna Doyle is registering a private company limited by shares to make furniture. No similar name is on the index. Which name can she register without needing any approval first?",
      options: [
        "Penhallow Joinery plc",
        "Penhallow Joinery",
        "Penhallow Joinery Ltd",
        "Penhallow Government Joinery Ltd"
      ],
      answer: 2,
      wrong: { 0: "Plc is the ending for a public company, not a private one.", 1: "A private limited company's name must normally end with limited or ltd.", 3: "A name suggesting a link with the government needs official approval first." },
      why: "A private limited company's name must end with limited or ltd, must not use a public company's ending, and needs approval first if it suggests a link with the government.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-16", o: "d4c", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT delivered to the Registrar of Companies with the application to register a private company?",
      options: [
        "A trading certificate",
        "A statement of compliance",
        "A statement of capital and initial shareholdings"
      ],
      answer: 0,
      wrong: { 1: "The statement of compliance, confirming the Act's requirements are met, goes with the application.", 2: "A company with a share capital delivers a statement of capital and initial shareholdings." },
      why: "A trading certificate is issued by the Registrar, and only to a public company after registration, once it shows it has the authorised minimum share capital. It is never part of the application.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-16", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about the confirmation statement is NOT correct?",
      options: [
        "It must be delivered at least once in every 12 months",
        "It confirms that the information held at Companies House is up to date",
        "It must be delivered within 14 days after the end of its review period",
        "It must be delivered together with the company's annual accounts"
      ],
      answer: 3,
      wrong: { 0: "Each review period is at most 12 months, so a statement is due at least once a year.", 1: "Confirming that the registered information is correct is the statement's purpose.", 2: "The Companies Act 2006 gives 14 days after the review period ends." },
      why: "The confirmation statement and the annual accounts are separate filings with separate deadlines; the statement only confirms, or updates, the information already on the register.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4h-16", o: "d4h", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a ground on which a proposed company name may be refused?",
      options: [
        "It is the same as a name already on the register",
        "Its use would be a criminal offence",
        "It does not describe what the company does",
        "It is offensive"
      ],
      answer: 2,
      wrong: { 0: "A name the same as one already on the index of names may not be registered.", 1: "A name whose use would be an offence may not be registered.", 3: "An offensive name may not be registered." },
      why: "The Companies Act 2006 bars names that are the same as an existing name, whose use would be an offence or that are offensive. Nothing requires a name to describe the business.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24 (audit against the specimen and examiner's reports)
    {
      id: "d4c-17", o: "d4c", type: "mc", marks: 1, diff: 2,
      stem: "Wolfe Robotics plc was registered as a public company on 1 March. Its allotted share capital is £80,000, and each share is a quarter paid up. On 5 March, without applying to the registrar for anything further, its directors want to sign a large contract to buy components. Which statement is correct?",
      options: [
        "It may trade at once, as its capital exceeds the minimum",
        "It may trade only once it has a trading certificate",
        "It may trade at once, as each share is a quarter paid up"
      ],
      answer: 1,
      wrong: { 0: "Meeting the capital minimum is the condition for the certificate, not a replacement for it.", 2: "A quarter paid up is a condition for the certificate; the company still needs the certificate itself." },
      why: "A company registered as public may not do business or borrow until the registrar issues a trading certificate. Trading without one is an offence by the company and its officers.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4h-17", o: "d4h", type: "match", marks: 2, diff: 1,
      stem: "Under the Companies Act 2006, is each of these statements on choosing and changing a company name true or false?",
      rows: [
        "A public company's name must end with 'public limited company' or 'plc'",
        "A company may change its name by special resolution",
        "A change of name does not affect the company's rights or debts",
        "A name the same as one already on the registrar's index cannot be registered"
      ],
      cols: ["True","False"],
      answer: [0, 0, 0, 0],
      why: "All four are true: the plc ending shows a public company; a special resolution changes the name; the company's rights and debts are unchanged; and a name already on the index cannot be used.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d4-01", area: "d", o: ["d4a", "d4b", "d4g"],
      scenario: "Marisol Quenby is forming Frostwick Cycles Ltd to run a bicycle shop. Before Frostwick is registered, she signs a three-year lease of a shop unit, signing \"for and on behalf of Frostwick Cycles Ltd\"; the lease says nothing about her own liability. She also sells Frostwick, through its first board (herself and her brother), a van she bought a month earlier for 12,000, at a price of 20,000. Investors who later buy shares are not told of her gain. Two years on, members holding 78% of the votes pass a resolution to change Frostwick's articles so that the shares of any member who runs a competing cycle business must be sold to the others at fair value. Pieter Holm, a member who owns a rival shop, voted against.",
      items: [
        {
          id: "mtq-d4-01-1", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Marisol's sale of the van true or false?",
          rows: [
            "Marisol is a promoter of Frostwick and owes it fiduciary duties",
            "Approval by the first board was proper disclosure of her profit",
            "Frostwick may make Marisol account for her 8,000 profit",
            "The sale is void because a promoter may never sell to the company"
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "Marisol set the company up, so she is a promoter and a fiduciary. A board of herself and her brother is not independent, so the profit is secret and recoverable. Selling to the company is lawful when properly disclosed; an undisclosed sale is voidable, not void.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Frostwick, now registered, wants to leave the shop unit and refuses to pay rent. Applying the common-law rule, who is liable to the landlord on the lease?",
          options: [
            "Frostwick, because the lease was made in its name",
            "Marisol, as the lease does not exclude her liability",
            "No one, because the lease was made with a company that did not exist",
            "Frostwick, if its board ratifies the lease"
          ],
          answer: 1,
          wrong: { 0: "Frostwick did not exist when the lease was signed and has made no new contract.", 2: "The person who made the contract for the company is liable on it.", 3: "A company cannot ratify a contract made before it existed (Kelner v Baxter)." },
          why: "Frostwick did not exist when the lease was signed. The person who makes a contract for a company not yet formed is personally liable unless the contract excludes it; signing \"for and on behalf of\" does not (Phonogram v Lane).",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-01-3", type: "mr", marks: 2, diff: 3,
          stem: "Which TWO statements about the change to Frostwick's articles are correct?",
          options: [
            "The resolution has enough votes to be a special resolution",
            "The change is invalid because Pieter voted against it",
            "A power limited to removing competitors can be for the benefit of the company as a whole",
            "The change needs the approval of Frostwick's creditors",
            "The change is invalid because it allows shares to be taken compulsorily"
          ],
          answer: [0, 2],
          wrong: { 1: "A special resolution binds members who vote against it.", 3: "Creditors have no say in changes to the articles.", 4: "A compulsory transfer can be valid if made in good faith for the company, as in Sidebottom v Kershaw Leese." },
          why: "78% of the votes is above the 75% a special resolution needs. A power aimed at competing members was upheld in Sidebottom v Kershaw Leese as made in good faith for the benefit of the company as a whole.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d4-02", area: "d", o: ["d4e", "d4g"],
      scenario: "Quarrington Tools Ltd has four members, who are also its directors. Its articles provide:\n1. Fenella Akers, a solicitor who is not a member, is to act as the company's solicitor for life.\n2. A member who wishes to sell shares must first offer them to the other members at a fair value.\n3. Hana Morrow may appoint one director while she holds at least 20% of the shares; this article may be changed only with her written consent.\nIvo Petrak, a member, has agreed to sell his shares to an outsider without first offering them to the others. The board has also replaced Fenella with another firm.",
      items: [
        {
          id: "mtq-d4-02-1", type: "match", marks: 4, diff: 2,
          stem: "Is each of the following statements about Quarrington's articles correct?",
          rows: [
            "Fenella can enforce article 1 against the company",
            "Quarrington can enforce article 2 against Ivo",
            "Article 2 can be changed by a special resolution, passed by at least 75% of the votes cast",
            "Article 2 can be changed by an ordinary resolution if the board recommends it"
          ],
          cols: ["Yes", "No"],
          answer: [1, 0, 0, 1],
          why: "Under s.33 Companies Act 2006 the articles bind the company and its members, as members, only; an outsider such as Fenella cannot enforce them (Eley v Positive Life). The company can enforce them against a member (Hickman v Kent Sheep Breeders). Articles are changed by special resolution, 75% of votes cast (s.21).",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-02-2", type: "mc", marks: 2, diff: 3,
          stem: "The other members want to delete article 3. What is the position?",
          options: [
            "Article 3 is void, because articles may not be entrenched",
            "A unanimous resolution of the board can delete article 3",
            "A special resolution alone can delete article 3",
            "Without Hana's consent, a special resolution will not do"
          ],
          answer: 3,
          wrong: { 0: "Section 22 Companies Act 2006 allows a provision for entrenchment in the articles.", 1: "The directors have no power to change the articles; only the members do.", 2: "An entrenched provision needs more than the special resolution that is otherwise enough." },
          why: "Section 22: articles may say that a provision can be changed only if conditions more restrictive than a special resolution are met, here Hana's consent. It can still be changed by agreement of all the members or by court order.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d4-03", area: "d", o: ["d4b", "d4c", "d4d"],
      scenario: "Lucan Vey is forming Seabright Kayaks Ltd. Before it is registered he signs an order with Tarn Boats for 20 kayaks, signing \"for Seabright Kayaks Ltd, L. Vey\". Nothing in the order deals with his own liability. Seabright is then registered as a private company. Lucan holds 30% of its shares; two investors hold 45% and 25%. When the kayaks are delivered, Seabright's board refuses to accept them.",
      items: [
        {
          id: "mtq-d4-03-1", type: "mc", marks: 2, diff: 2,
          stem: "Who is liable to Tarn Boats on the order for the kayaks?",
          options: [
            "Seabright, because it is named in the order",
            "Lucan personally, as there is no agreement to the contrary",
            "Seabright, if its board ratifies the order",
            "No one, because the company did not exist"
          ],
          answer: 1,
          wrong: { 0: "A company cannot be party to a contract made before it existed.", 2: "A company cannot ratify a contract made before it existed (Kelner v Baxter); it would need a new contract.", 3: "Section 51 replaced the old view that such a contract binds no one." },
          why: "Section 51 Companies Act 2006: a contract that purports to be made by a company before it is formed takes effect as one made with the person acting for it, who is personally liable, subject to any agreement to the contrary.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-03-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following had to be delivered to the Registrar of Companies to register Seabright?",
          options: [
            "A memorandum of association",
            "A trading certificate",
            "A statement of proposed officers",
            "The first confirmation statement",
            "Minutes of the first board meeting"
          ],
          answer: [0, 2],
          wrong: { 1: "A trading certificate is issued by the Registrar, and only to a public company.", 3: "A confirmation statement is filed after registration, at least once every 12 months.", 4: "Board minutes are kept by the company; they are not filed to register it." },
          why: "Under the Companies Act 2006 the application for registration is delivered with a memorandum of association and, among other documents, a statement of the proposed officers, a statement of capital and a statement of compliance.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-03-3", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Seabright's registers and filings true or false?",
          rows: [
            "Lucan is a person with significant control because of his 30% holding",
            "The investor with exactly 25% is a person with significant control by that holding alone",
            "Seabright must deliver a confirmation statement at least once in every 12 months",
            "Seabright's confirmation statement must include its annual accounts"
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "A person with significant control holds, directly or indirectly, more than 25% of the shares or voting rights, so exactly 25% is not enough by itself. A confirmation statement is due at least once in every 12 months; accounts are filed separately.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
