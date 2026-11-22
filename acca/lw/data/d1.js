// ACCA LW part D1: Agency law. Original content (see acca/tools/FORMAT.md).
(window.ACCA_LW_DATA = window.ACCA_LW_DATA || {}).d1 = {
  lessons: {
    d1a: {
      cap: "What an agent does",
      tldr: "An agent acts for a principal, making contracts that bind the principal to third parties; partners and company directors are agents.",
      icon: "people",
      points: [
        { h: "Agency", t: "**Agency** is the relationship in which one person, the **agent**, is authorised to act for another, the **principal**, and can change the principal's legal position with **third parties**, above all by making contracts." },
        { h: "The agent drops out", t: "When an agent acting within its authority makes a contract for a **disclosed** principal, the contract is between the **principal and the third party**. The agent is usually neither bound by it nor able to enforce it." },
        { h: "Partners", t: "Each **partner** is an agent of the **firm** and of the other partners for carrying on the firm's business in the usual way, so one partner's contract can bind them all." },
        { h: "Directors", t: "Directors are agents of the **company**, not of its individual shareholders. The **board** acts for the company as a body, and a **managing director** can bind it in the usual run of business." },
        { h: "Other agents", t: "Estate agents, brokers, auctioneers, **commercial agents** who sell a firm's goods in a territory, and **del credere** agents, who for extra commission promise the principal that the buyers they find will pay." },
        { h: "Agent's duties", t: "Follow lawful **instructions**, use reasonable **care and skill**, act **personally** unless allowed to delegate, avoid **conflicts of interest** and **secret profits**, keep the principal's **confidences** and **account** for money received." },
        { h: "Duties in the cases", t: "An agent who sold his own shares to his principal broke the no-conflict duty (**Armstrong v Jackson**, 1917); one who took a secret commission had to hand it over and could be dismissed (**Boston Deep Sea Fishing v Ansell**, 1888)." },
        { h: "Agent's rights", t: "Agreed **payment** (an agent may also act unpaid), an **indemnity** for expenses properly incurred, and a **lien** over the principal's goods it lawfully holds until it is paid what it is owed." }
      ],
      visual: {
        kind: "compare", title: "Common agents and whom they act for",
        cols: ["Acts for", "Deals with"],
        rows: [
          { h: "Partner", cells: ["The firm and fellow partners", "Customers and suppliers"] },
          { h: "Company director", cells: ["The company, not its shareholders", "Banks, suppliers and customers"] },
          { h: "Estate agent", cells: ["The property owner", "Buyers or tenants"] },
          { h: "Del credere agent", cells: ["A seller, guaranteeing buyers pay", "The buyers it finds"] },
          { h: "Auctioneer", cells: ["The seller of the goods", "Bidders"] }
        ]
      },
      terms: [
        { t: "Agent", d: "A person authorised to act for another, the principal, in dealings with third parties." },
        { t: "Principal", d: "The person on whose behalf an agent acts and who is bound by the agent's authorised acts." },
        { t: "Third party", d: "The person outside the agency with whom the agent deals for the principal." },
        { t: "Del credere agent", d: "An agent who, for extra commission, promises the principal that the buyers it introduces will pay." },
        { t: "Secret profit", d: "A benefit an agent gains from its position without the principal's knowledge and consent, which it must hand over." },
        { t: "Lien", d: "A right to keep another person's goods until a debt owed by that person is paid." }
      ],
      example: {
        scenario: "Una Vickers, managing director of Wexcombe Ltd, signs a contract in the company's name to buy four delivery vans from Yarrow Motors.",
        steps: [
          "Agent: Una, who acts for the company.",
          "Principal: Wexcombe Ltd, on whose behalf she acts.",
          "Third party: Yarrow Motors, which deals with her for the company.",
          "Authority: buying vans for the business is the kind of contract a managing director usually makes.",
          "Result: the contract is between Wexcombe and Yarrow; Una is not personally a party to it."
        ],
        answer: "Wexcombe must pay for the vans and can insist on their delivery; Yarrow cannot sue Una personally on the contract."
      },
      traps: [
        { wrong: "The agent is a party to the contract.", right: "Acting within authority for a disclosed principal, the agent usually drops out." },
        { wrong: "Directors act for each shareholder.", right: "Directors are agents of the company as a separate person." },
        { wrong: "An agent must be paid.", right: "Agency can be unpaid; payment is due only if agreed." },
        { wrong: "An agent may hand the job to anyone.", right: "An agent must act personally unless delegation is allowed." }
      ],
      check: {
        q: "In agency, whose legal position does the agent change by making an authorised contract?",
        options: ["The agent's own only", "The principal's", "The third party's bank"],
        answer: 1,
        why: "An authorised agent creates a contract between the principal and the third party, so it is the principal's legal position that changes."
      }
    },
    d1b: {
      cap: "How agency arises",
      tldr: "Agency arises by agreement (express or implied), by later ratification, by necessity in an emergency, or by estoppel through holding out.",
      icon: "layers",
      points: [
        { h: "Agreement", t: "Most agencies come from **agreement**: **express** (spoken or written, sometimes by deed as a **power of attorney**) or **implied** from the parties' conduct or relationship. No payment is needed." },
        { h: "Ratification", t: "A principal may **adopt** a contract made in its name by someone who had **no authority**. Ratification **relates back**: the contract binds as if authorised from the start (**Bolton Partners v Lambert**, 1889)." },
        { h: "Who can ratify", t: "Only the principal the agent **said it acted for**: an undisclosed principal cannot ratify (**Keighley Maxsted v Durant**, 1901). That principal must have **existed** and had **capacity** when the contract was made." },
        { h: "How to ratify", t: "Ratify the **whole** contract, within a **reasonable time**, by words or conduct, knowing the material facts. A contract the principal could not lawfully have made itself cannot be ratified." },
        { h: "Necessity", t: "Arises in a real **emergency** when a person holds another's goods, **cannot contact** the owner, and acts **in good faith** and reasonably for the owner (**Great Northern Railway v Swaffield**, 1874: feeding a stranded horse)." },
        { h: "Necessity is rare", t: "It fails if the owner could have been reached (**Springer v Great Western Railway**, 1921) or there was no real need to act (**Prager v Blatspiel**, 1924). Easy communication makes it rare today." },
        { h: "Estoppel", t: "If a principal, by words or conduct, **represents** to a third party that someone is its agent and the third party **relies** on it, the principal cannot later deny the agency. This is **apparent** authority." },
        { h: "From the principal", t: "The representation must come from the **principal**. An agent's own claims to authority cannot create an agency by estoppel (**Armagas v Mundogas**, 1986)." }
      ],
      visual: {
        kind: "compare", title: "Four ways an agency arises",
        cols: ["How it arises", "Key condition"],
        rows: [
          { h: "Agreement", cells: ["Express or implied consent", "Both parties agree; no set form"] },
          { h: "Ratification", cells: ["Principal adopts the contract afterwards", "Principal named, existing and capable then"] },
          { h: "Necessity", cells: ["Emergency action with another's goods", "Owner cannot be contacted"] },
          { h: "Estoppel", cells: ["Principal holds a person out as agent", "Third party relies on that"] }
        ]
      },
      terms: [
        { t: "Ratification", d: "A principal's later approval of a contract made in its name without authority, which makes it binding from the start." },
        { t: "Agency of necessity", d: "Agency imposed by law when a person must act in an emergency to protect another's goods and cannot contact the owner." },
        { t: "Agency by estoppel", d: "Agency that arises because a principal led a third party to believe someone was its agent, so it cannot deny it." },
        { t: "Power of attorney", d: "A formal document, usually a deed, by which one person appoints another to act for it." },
        { t: "Holding out", d: "Words or conduct by which a principal presents another person as its agent." }
      ],
      example: {
        scenario: "Nadia, who has no authority, agrees to buy stock from Pentire Wholesale, saying she is buying for Orrell Ltd. The next day Pentire tells Nadia it is withdrawing. Two days later Orrell's board ratifies the purchase.",
        steps: [
          "Named principal: Nadia said she acted for Orrell, so Orrell may ratify.",
          "Existence and capacity: Orrell existed and could make the contract when Nadia agreed it.",
          "Time and scope: Orrell ratified the whole purchase within a reasonable time.",
          "Relation back: ratification takes effect from Nadia's agreement, before Pentire's withdrawal.",
          "Withdrawal: as in Bolton Partners v Lambert, Pentire's withdrawal came too late."
        ],
        answer: "Orrell and Pentire are bound by the contract as if Nadia had been authorised from the start."
      },
      traps: [
        { wrong: "An undisclosed principal can ratify.", right: "Only a principal the agent named or identified can ratify." },
        { wrong: "Necessity arises whenever acting would help.", right: "It needs a real emergency and no way to contact the owner." },
        { wrong: "An agent's own word creates apparent authority.", right: "The representation must come from the principal." },
        { wrong: "A principal can ratify only the parts it likes.", right: "It must ratify the whole contract or none of it." }
      ],
      check: {
        q: "Which way of creating an agency takes place after the contract has been made?",
        options: ["Express agreement", "Estoppel", "Ratification"],
        answer: 2,
        why: "Ratification is the principal's later adoption of a contract already made in its name without authority."
      }
    },
    d1c: {
      cap: "Agent's authority",
      tldr: "Actual authority is given by the principal, expressly or by implication; apparent authority is what the principal leads a third party to believe.",
      icon: "lock",
      points: [
        { h: "Actual authority", t: "The authority the principal **really gives** the agent, by agreement between them. A contract within it binds the principal, and the agent has done nothing wrong." },
        { h: "Express", t: "Given **in words**, spoken or written: for example, 'buy up to 100 tonnes of steel for us at no more than $500 a tonne'." },
        { h: "Implied", t: "What is **reasonably incidental** to express authority, what is **usual** for someone in the agent's position, or what the parties' conduct shows, unless the principal has forbidden it." },
        { h: "Hely-Hutchinson", t: "In **Hely-Hutchinson v Brayhead** (1968) a chairman acted as chief executive with the board's knowledge and agreement. He had **implied actual** authority to sign guarantees for the company." },
        { h: "Apparent authority", t: "The authority the agent **appears** to have because of the principal's **representation** to the third party, by words or conduct, on which the third party **relies**. It binds the principal even without actual authority." },
        { h: "Freeman & Lockyer", t: "In **Freeman & Lockyer v Buckhurst Park Properties** (1964) a director acted as managing director with the board's knowledge, though never appointed. The company was bound to architects he engaged." },
        { h: "Secret limits", t: "A limit the principal puts on usual authority binds the agent. A third party who **does not know** of it may rely on apparent authority; one who **knows** of it cannot." },
        { h: "Exceeding authority", t: "An agent who acts within apparent but outside actual authority still binds the principal, but is **liable to the principal** for going beyond its instructions." }
      ],
      visual: {
        kind: "compare", title: "Kinds of authority",
        cols: ["Comes from", "Binds the principal?"],
        rows: [
          { h: "Express actual", cells: ["The principal's words to the agent", "Yes"] },
          { h: "Implied actual", cells: ["What is incidental, usual or shown by conduct", "Yes"] },
          { h: "Apparent", cells: ["The principal's representation to the third party", "Yes, if the third party relied"] },
          { h: "None", cells: ["Only the agent's own claim", "No, unless the principal ratifies"] }
        ]
      },
      terms: [
        { t: "Actual authority", d: "Authority the principal has in fact given the agent, expressly or by implication." },
        { t: "Express authority", d: "Actual authority given in words, spoken or written." },
        { t: "Implied authority", d: "Actual authority that is incidental to express authority, usual for the agent's position, or shown by the parties' conduct." },
        { t: "Usual authority", d: "The authority that an agent in a particular position or trade would normally have." },
        { t: "Apparent authority", d: "Authority an agent appears to have because the principal's words or conduct led a third party to believe it, also called ostensible authority." }
      ],
      example: {
        scenario: "Sable Ltd appoints Tierney as manager of its shop. Shop managers in the trade usually order stock worth up to $10,000. Sable's board privately tells Tierney not to order more than $2,000 at a time. She orders $6,000 of stock from Ulric Supplies, which knows nothing of the limit.",
        steps: [
          "Express authority: up to $2,000 only, so the $6,000 order is outside it.",
          "Implied authority: the board's express limit cuts back what would be usual, so there is no actual authority.",
          "Representation: by appointing Tierney shop manager, Sable presented her as having a shop manager's usual authority.",
          "Reliance: Ulric did not know of the limit and dealt with her on that basis.",
          "Result: Tierney had apparent authority, so Sable is bound to Ulric."
        ],
        answer: "Sable must take and pay for the $6,000 order, but may claim from Tierney for disobeying her instructions."
      },
      traps: [
        { wrong: "An agent outside actual authority never binds the principal.", right: "Apparent authority can bind the principal to a third party who relied on it." },
        { wrong: "A secret limit binds the third party.", right: "Only a third party who knows of the limit is affected by it." },
        { wrong: "Apparent authority comes from what the agent says.", right: "It comes from the principal's words or conduct." },
        { wrong: "Express authority must be in writing.", right: "It may be given orally." }
      ],
      check: {
        q: "Authority given to an agent by the principal in words is...",
        options: ["express actual authority", "apparent authority", "implied authority"],
        answer: 0,
        why: "Authority given in words, spoken or written, is express actual authority."
      }
    },
    d1d: {
      cap: "Who is liable?",
      tldr: "Within authority the principal is liable and the agent drops out; an agent without authority is liable for breach of warranty of authority.",
      icon: "scale",
      points: [
        { h: "The usual rule", t: "An agent acting within actual or apparent authority for a **disclosed** principal binds the **principal**. The agent is not usually liable on the contract and cannot enforce it." },
        { h: "When the agent is liable", t: "The agent is personally liable if it **contracts in its own name** without saying it is an agent, **agrees** to be liable, **trade custom** makes it so, or it is really acting for **itself**." },
        { h: "Warranty of authority", t: "An agent who claims authority it does not have gives an implied **warranty of authority**. If the principal is not bound, the third party can sue the **agent**, even if it honestly believed it had authority (**Yonge v Toynbee**, 1910)." },
        { h: "No warranty claim", t: "There is no claim on the warranty if the third party **knew** the agent lacked authority, or if the principal **ratifies**, so that the principal is bound instead." },
        { h: "Undisclosed principal", t: "If the agent hides that it acts for anyone, the third party may sue the **agent**. On discovering the principal it may **elect** to sue the principal instead; once it clearly chooses one, it cannot then sue the other." },
        { h: "Principal's right to sue", t: "An undisclosed principal can usually enforce the contract, but not if its terms exclude this or the third party's **choice of whom to deal with** mattered (**Said v Butt**, 1920)." },
        { h: "No ratification", t: "An undisclosed principal **cannot ratify** a contract made without authority (**Keighley Maxsted v Durant**), so in that case the agent alone faces the third party." }
      ],
      visual: {
        kind: "compare", title: "Who answers to the third party",
        cols: ["Principal liable?", "Agent liable?"],
        rows: [
          { h: "Within authority, principal disclosed", cells: ["Yes", "Not usually"] },
          { h: "No authority, not ratified", cells: ["No", "Yes, for breach of warranty"] },
          { h: "No authority, later ratified", cells: ["Yes", "No"] },
          { h: "Undisclosed principal", cells: ["Yes, once discovered and chosen", "Yes, until the third party elects"] }
        ]
      },
      terms: [
        { t: "Disclosed principal", d: "A principal whose existence the third party knows of when contracting, whether or not it is named." },
        { t: "Undisclosed principal", d: "A principal whose existence the third party does not know of, because the agent appears to act for itself." },
        { t: "Warranty of authority", d: "The promise implied by law when an agent acts for a principal that it has the authority it claims." },
        { t: "Election", d: "A third party's clear choice to hold either the agent or the undisclosed principal liable, which ends its right against the other." }
      ],
      example: {
        scenario: "Ravi is authorised by Selkirk Ltd to buy up to 200 tonnes of timber. Telling Thursby Mills he is authorised, he agrees to buy 500 tonnes for Selkirk. Selkirk has said nothing to Thursby about Ravi's authority and refuses the extra 300 tonnes.",
        steps: [
          "Actual authority: only 200 tonnes, so 300 tonnes are outside it.",
          "Apparent authority: Selkirk made no representation to Thursby beyond that, so none covers the extra 300 tonnes.",
          "Ratification: Selkirk refuses, so it is not bound for the extra tonnes.",
          "Warranty: Ravi claimed authority he did not have, so he is in breach of warranty of authority.",
          "Honesty: it makes no difference whether Ravi honestly thought he had authority."
        ],
        answer: "Thursby may sue Ravi personally for the loss it suffers because Selkirk is not bound for the extra 300 tonnes."
      },
      traps: [
        { wrong: "An honest agent cannot be liable.", right: "Breach of warranty of authority does not depend on fault." },
        { wrong: "The third party can recover from agent and principal.", right: "Against an undisclosed principal it must elect one of them." },
        { wrong: "An undisclosed principal can always sue.", right: "Not where the contract excludes it or the third party's choice of partner mattered." },
        { wrong: "Apparent authority makes the agent liable instead.", right: "Apparent authority binds the principal to the third party." }
      ],
      check: {
        q: "An agent makes a contract within authority for a named principal. Who is normally liable to the third party?",
        options: ["The principal", "The agent", "Both together"],
        answer: 0,
        why: "An agent acting within authority for a disclosed principal drops out; the contract is between principal and third party."
      }
    }
  },
  questions: [
    // d1a: the role of an agent
    {
      id: "d1a-01", o: "d1a", type: "mc", marks: 1, diff: 1,
      stem: "The person on whose behalf an agent acts is the ________.\nWhich word(s) correctly complete this sentence?",
      options: ["third party", "principal", "beneficiary"],
      answer: 1,
      wrong: { 0: "The third party is the outsider the agent deals with for the principal.", 2: "A beneficiary is a person to be paid or to benefit, for example under a trust or a transfer; it is not an agency term." },
      why: "In agency the agent acts for the principal, whose legal position with third parties the agent can change.",
      rev: []
    },
    {
      id: "d1a-02", o: "d1a", type: "mc", marks: 1, diff: 2,
      stem: "A ________ agent promises the principal, in return for extra commission, that the buyers it finds will pay.\nWhich word(s) correctly complete this sentence?",
      options: ["del credere", "commercial", "general"],
      answer: 0,
      wrong: { 1: "A commercial agent negotiates sales for a principal but gives no guarantee that buyers will pay.", 2: "A general agent has authority over a range of matters; it gives no guarantee of payment." },
      why: "A del credere agent takes on the risk of the buyer's failure to pay, and is paid extra commission for doing so.",
      rev: []
    },
    {
      id: "d1a-03", o: "d1a", type: "mc", marks: 1, diff: 1,
      stem: "True or false? Company directors act as agents of the company's individual shareholders.",
      options: ["True", "False"],
      answer: 1,
      wrong: { 0: "Directors are agents of the company, which is a person separate from its members." },
      why: "The board and individual directors act for the company itself, not for each shareholder.",
      rev: []
    },
    {
      id: "d1a-04", o: "d1a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following best describes an agent?",
      options: [
        "A person who lends money to another",
        "A person who buys goods to resell for profit on its own account",
        "A person authorised to act for another in dealings with third parties"
      ],
      answer: 2,
      wrong: { 0: "A lender is a creditor, not an agent.", 1: "A trader buying and reselling on its own account acts for itself, not for a principal." },
      why: "An agent is authorised to act on behalf of a principal and can create legal relations between that principal and third parties.",
      rev: []
    },
    {
      id: "d1a-05", o: "d1a", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO are duties an agent owes the principal?",
      options: ["Not to make a secret profit", "To guarantee that every contract makes a profit", "To act with reasonable care and skill"],
      answer: [0, 2],
      wrong: { 1: "An agent must take care, but it does not promise that the principal's contracts will be profitable." },
      why: "An agent owes duties of obedience, care and skill, and the fiduciary duties of loyalty, including not making a secret profit.",
      rev: []
    },
    {
      id: "d1a-06", o: "d1a", type: "match", marks: 1, diff: 1,
      stem: "Match each person to the party for whom it acts as agent.",
      rows: ["The board of a company", "A partner in a firm", "A managing director"],
      cols: ["The firm and the other partners", "The company"],
      answer: [1, 0, 1],
      why: "Partners are agents of the firm and of one another; the board and the managing director are agents of the company.",
      rev: []
    },
    {
      id: "d1a-07", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Dorian, an estate agent, is engaged by Elphick to sell his house. Without telling Elphick, Dorian takes $2,000 from a buyer for persuading Elphick to accept a lower price. Which statement is correct?",
      options: [
        "Dorian may keep the money, as it came from the buyer, not from Elphick",
        "Elphick may recover the $2,000 from Dorian and may dismiss him",
        "Elphick may claim only if he can show he suffered a loss",
        "Dorian has done nothing wrong as long as the sale was completed"
      ],
      answer: 1,
      wrong: { 0: "A secret profit must be handed to the principal, whoever paid it.", 2: "An agent must account for a secret profit whether or not the principal lost anything.", 3: "Taking a secret commission breaks the agent's duty of loyalty, whatever the outcome of the sale." },
      why: "An agent must not make a secret profit from its position. As in Boston Deep Sea Fishing v Ansell, the principal can recover it and dismiss the agent.",
      rev: []
    },
    {
      id: "d1a-08", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Gaskell asks his agent, Fenella, to buy shares for him. Without telling him, Fenella sells him shares that she herself owns, at the market price. When Gaskell finds out, which statement is correct?",
      options: [
        "The contract stands, as the price was fair",
        "Fenella has broken only her duty of confidentiality",
        "Gaskell may set the contract aside, as Fenella put herself in a conflict of interest",
        "Gaskell must prove Fenella acted dishonestly before he has any remedy"
      ],
      answer: 2,
      wrong: { 0: "The duty to avoid conflicts is strict; a fair price does not excuse an undisclosed conflict.", 1: "The breach is of the duty to avoid a conflict of interest, not of confidentiality.", 3: "The no-conflict rule applies without proof of dishonesty." },
      why: "An agent must not let its own interest conflict with its duty. As in Armstrong v Jackson, a principal sold the agent's own property without disclosure may rescind.",
      rev: []
    },
    {
      id: "d1a-09", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about agents.\n1. An agent may usually hand its work to someone else without the principal's consent.\n2. An agent who properly incurs expenses in carrying out the agency is entitled to an indemnity from the principal.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: an agent must act personally unless delegation is allowed.", 2: "Statement 1 is wrong: delegation needs the principal's consent or a recognised need.", 3: "Statement 2 is correct: an agent may recover expenses properly incurred." },
      why: "An agent is chosen for its own skill, so it must act personally. In return it is entitled to be indemnified for expenses properly incurred in the agency.",
      rev: []
    },
    {
      id: "d1a-10", o: "d1a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO statements about agency are correct?",
      options: [
        "Only a company may be a principal",
        "An agent may act without being paid",
        "An agent must always sign contracts in its own name",
        "An agent can bind the principal to contracts with third parties",
        "A partner can never bind the other partners"
      ],
      answer: [1, 3],
      wrong: { 0: "Individuals, partnerships and companies may all appoint agents.", 2: "An agent usually signs for and in the name of the principal.", 4: "A partner acting in the usual way of the firm's business binds the firm and the other partners." },
      why: "Agency can be unpaid, and its central effect is that the agent can create contracts binding the principal.",
      rev: []
    },
    {
      id: "d1a-11", o: "d1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about agency true or false?",
      rows: [
        "A managing director usually has authority to make ordinary business contracts for the company",
        "An agent who contracts within authority for a disclosed principal is usually liable on the contract",
        "An agent may keep the principal's goods it lawfully holds until it is paid what it is owed",
        "A partner is an agent of the firm for carrying on its business in the usual way"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "A managing director has the usual authority of that office, and partners bind the firm in its usual business. An agent within authority for a disclosed principal drops out, and an agent has a lien over goods it lawfully holds.",
      rev: []
    },
    {
      id: "d1a-12", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a right an agent normally has against the principal?",
      options: [
        "Agreed payment for its work",
        "An indemnity for expenses properly incurred",
        "A share of the principal's profit on every contract it makes",
        "A lien over the principal's goods it lawfully holds"
      ],
      answer: 2,
      wrong: { 0: "An agent is entitled to the payment agreed, if any.", 1: "An agent may recover expenses properly incurred in the agency.", 3: "An agent may keep the principal's goods until it is paid what it is owed." },
      why: "An agent's rights are to agreed payment, an indemnity and a lien. It has no general right to share in the principal's profits unless that is what was agreed.",
      rev: []
    },
    {
      id: "d1a-13", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is the best example of an agency relationship?",
      options: [
        "Jolyon sells his own car to a neighbour",
        "Lucan lends $5,000 to a friend",
        "Mirela buys stock from a wholesaler to resell in her own shop",
        "Kerensa is engaged by a firm to find customers and sign them up in its name"
      ],
      answer: 3,
      wrong: { 0: "Jolyon sells on his own behalf; no one else's legal position is affected.", 1: "A loan creates a debt between lender and borrower, not agency.", 2: "Mirela buys and resells for herself, not for a principal." },
      why: "Kerensa is authorised to make contracts in the firm's name with third parties, so she is the firm's agent.",
      rev: []
    },
    {
      id: "d1a-14", o: "d1a", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the kind of agent.",
      rows: [
        "Negotiates sales of a manufacturer's goods in a territory on a continuing basis",
        "Sells goods for their owner to the highest bidder",
        "Arranges insurance or shipping deals between parties for a commission",
        "Finds buyers and guarantees to the principal that they will pay"
      ],
      cols: ["Auctioneer", "Del credere agent", "Commercial agent", "Broker"],
      answer: [2, 0, 3, 1],
      why: "A commercial agent has continuing authority to negotiate sales; an auctioneer sells to bidders; a broker brings parties together for commission; a del credere agent guarantees the buyers' payment.",
      rev: []
    },
    // d1b: how an agency arises
    {
      id: "d1b-01", o: "d1b", type: "mc", marks: 1, diff: 1,
      stem: "When a principal adopts a contract made in its name without authority, it ________ the contract.\nWhich word correctly completes this sentence?",
      options: ["rescinds", "assigns", "ratifies"],
      answer: 2,
      wrong: { 0: "Rescinding sets a contract aside; it does the opposite of adopting it.", 1: "Assigning transfers rights under a contract to someone else." },
      why: "Ratification is the principal's later approval of an unauthorised contract, which then binds it as if authorised from the start.",
      rev: []
    },
    {
      id: "d1b-02", o: "d1b", type: "mc", marks: 1, diff: 1,
      stem: "Agency by ________ arises when a principal's words or conduct lead a third party to believe that someone is its agent.\nWhich word correctly completes this sentence?",
      options: ["estoppel", "necessity", "ratification"],
      answer: 0,
      wrong: { 1: "Agency of necessity arises from an emergency, not from a representation.", 2: "Ratification is the principal's later adoption of a contract." },
      why: "A principal who holds someone out as its agent, and is relied on, is estopped from denying the agency.",
      rev: []
    },
    {
      id: "d1b-03", o: "d1b", type: "mc", marks: 1, diff: 2,
      stem: "True or false? An undisclosed principal can ratify a contract that an agent made without authority.",
      options: ["True", "False"],
      answer: 1,
      wrong: { 0: "In Keighley Maxsted v Durant, a principal the agent had not disclosed was held unable to ratify." },
      why: "Only a principal the agent claimed to act for when contracting may ratify. An agent who appeared to act for itself leaves no principal to ratify.",
      rev: []
    },
    {
      id: "d1b-04", o: "d1b", type: "mc", marks: 1, diff: 2,
      stem: "In which case did a railway company become an agent of necessity by feeding and stabling a horse it could not deliver?",
      options: ["Springer v Great Western Railway", "Great Northern Railway v Swaffield", "Keighley Maxsted v Durant"],
      answer: 1,
      wrong: { 0: "In Springer the railway could have contacted the owner, so there was no agency of necessity.", 2: "Keighley Maxsted v Durant concerns ratification by an undisclosed principal." },
      why: "In Great Northern Railway v Swaffield the railway had to care for the horse when no one collected it, and could recover its costs as an agent of necessity.",
      rev: []
    },
    {
      id: "d1b-05", o: "d1b", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO are needed for an agency of necessity?",
      options: ["The owner of the goods cannot be contacted", "The person acts in good faith for the owner", "The person is paid for acting"],
      answer: [0, 1],
      wrong: { 2: "Payment is not a condition; the question is whether the emergency forced action." },
      why: "Agency of necessity needs a real emergency, goods in the agent's hands, no way of reaching the owner, and action taken in good faith and reasonably for the owner.",
      rev: []
    },
    {
      id: "d1b-06", o: "d1b", type: "match", marks: 1, diff: 1,
      stem: "Match each situation to the way the agency arose.",
      rows: [
        "Quinn's employer writes to appoint him buyer for its shop",
        "Rafferty Ltd tells a supplier that Selby is its agent, and the supplier relies on this",
        "Tobin Ltd adopts a contract made in its name without authority"
      ],
      cols: ["Express agreement", "Ratification", "Estoppel"],
      answer: [0, 2, 1],
      why: "A written appointment is express agreement; holding someone out to a third party who relies on it is estoppel; adopting an unauthorised contract afterwards is ratification.",
      rev: []
    },
    {
      id: "d1b-07", o: "d1b", type: "mc", marks: 2, diff: 3,
      stem: "Without authority, Xavi accepts, in the name of Yelland Ltd, an offer from Zorn Supplies to sell a machine. The next day Zorn tells Yelland it withdraws the offer. A day later Yelland's board ratifies Xavi's acceptance. Which statement is correct?",
      options: [
        "Zorn's withdrawal was effective, as it came before the ratification",
        "The ratification is invalid, as it had to be made on the same day",
        "Yelland may ratify only the price, not the whole contract",
        "Yelland can enforce the contract, as ratification relates back to Xavi's acceptance"
      ],
      answer: 3,
      wrong: { 0: "Ratification relates back to the acceptance, so the offer had already been accepted when Zorn tried to withdraw.", 1: "Ratification must come within a reasonable time; two days is reasonable.", 2: "A principal must ratify the whole contract, not chosen parts." },
      why: "As in Bolton Partners v Lambert, ratification takes effect from the time of the agent's act, so a contract existed before the third party tried to withdraw.",
      rev: []
    },
    {
      id: "d1b-08", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Abernethy Haulage is carrying ripening tomatoes for Bligh when its lorry breaks down. Without trying to telephone Bligh, who could easily have been reached, Abernethy sells the tomatoes locally. Bligh objects. Which statement is correct?",
      options: [
        "There is no agency of necessity, as Bligh could have been contacted",
        "There is an agency of necessity, as the goods were perishable",
        "There is an agency by ratification, as Abernethy acted in good faith",
        "There is an agency by estoppel, as Bligh handed the goods to Abernethy"
      ],
      answer: 0,
      wrong: { 1: "Perishable goods are not enough if the owner could be asked for instructions.", 2: "Ratification needs the principal's adoption of the act; Bligh objects.", 3: "Handing goods to a carrier is not a representation that it may sell them." },
      why: "As in Springer v Great Western Railway, an agency of necessity cannot arise where the owner could have been contacted for instructions.",
      rev: []
    },
    {
      id: "d1b-09", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about ratification.\n1. A principal who ratifies must ratify the whole contract, not only the parts it likes.\n2. Ratification is valid only if it is made in writing.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: ratification may be by words or conduct.", 2: "Statement 2 is wrong: no writing is needed for ratification.", 3: "Statement 1 is correct: a principal cannot pick and choose." },
      why: "A principal must adopt the whole contract or none of it. Ratification may be express or implied from conduct, such as accepting the benefit of the contract.",
      rev: []
    },
    {
      id: "d1b-10", o: "d1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are conditions for a valid ratification?",
      options: [
        "The third party agrees to the ratification",
        "The agent claimed to act for the principal who later ratifies",
        "The agent was paid for making the contract",
        "The principal existed when the contract was made",
        "The contract was made by deed"
      ],
      answer: [1, 3],
      wrong: { 0: "The third party's consent is not needed; the principal decides whether to ratify.", 2: "Payment of the agent has nothing to do with ratification.", 4: "No special form is needed for the contract or for ratification." },
      why: "Only a principal the agent named or identified may ratify, and that principal must have existed, with capacity, when the contract was made.",
      rev: []
    },
    {
      id: "d1b-11", o: "d1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about how agency arises true or false?",
      rows: [
        "An express agency may be created orally",
        "An agency may be implied from the conduct of the parties",
        "Agency of necessity arises whenever acting would benefit the owner of the goods",
        "Apparent authority can arise from the agent's own statements alone"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Agency by agreement needs no particular form and may be implied. Necessity needs a real emergency and no way of contacting the owner, and apparent authority needs a representation by the principal.",
      rev: []
    },
    {
      id: "d1b-12", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a requirement for agency by estoppel?",
      options: [
        "A representation by the principal",
        "Reliance on the representation by the third party",
        "A written contract of agency between principal and agent",
        "The third party not knowing that the person lacked authority"
      ],
      answer: 2,
      wrong: { 0: "The representation must come from the principal.", 1: "The third party must have relied on the representation.", 3: "A third party who knows the truth cannot rely on the appearance of authority." },
      why: "Agency by estoppel arises precisely where there is no real agreement between principal and agent: what matters is the principal's representation and the third party's reliance.",
      rev: []
    },
    {
      id: "d1b-13", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Elvira stores furniture for Fitch, who is abroad and cannot be reached. The furniture is in no danger, but Elvira sells it because she wants the storage space. Is there an agency of necessity?",
      options: [
        "Yes, as Fitch could not be reached",
        "Yes, as Elvira held Fitch's goods",
        "No, as there was no real emergency affecting the goods",
        "No, as agency of necessity needs the owner's written consent"
      ],
      answer: 2,
      wrong: { 0: "Being unable to reach the owner is not enough without a real need to act.", 1: "Holding the goods is one condition, but there must also be an emergency.", 3: "Agency of necessity is imposed by law in an emergency; the owner's consent is not part of it." },
      why: "As in Prager v Blatspiel, an agency of necessity needs a real emergency that forces action to protect the owner's goods; acting for one's own convenience is not enough.",
      rev: []
    },
    {
      id: "d1b-14", o: "d1b", type: "mc", marks: 2, diff: 3,
      stem: "Jasper, a junior manager of Kenning Ltd, tells Lomax Shipping that he has authority to sign a large charter for Kenning. Kenning has said and done nothing to suggest this. Can Lomax rely on an agency by estoppel?",
      options: [
        "Yes, as Lomax believed Jasper",
        "No, as the representation came only from Jasper, not from Kenning",
        "Yes, as estoppel needs only reliance by the third party",
        "Yes, as any employee's statement binds the employer"
      ],
      answer: 1,
      wrong: { 0: "The third party's belief is not enough unless the principal caused it.", 2: "Estoppel also needs a representation by the principal.", 3: "An employee's own claim does not bind the employer beyond the authority the employer gave or appeared to give." },
      why: "As in Armagas v Mundogas, apparent authority must rest on a representation by the principal; an agent cannot create it by its own claims.",
      rev: []
    },
    {
      id: "d1b-15", o: "d1b", type: "match", marks: 2, diff: 2,
      stem: "Match each situation to the way the agency arose.",
      rows: [
        "Miles signs a power of attorney appointing Nell to manage his affairs",
        "A ship's master, unable to reach the cargo owners, sells perishable cargo at a port to save its value",
        "Oakham Ltd's chairman tells a supplier that Pryor is its buyer, though the board has refused to appoint him, and the supplier relies on this",
        "Quayle approves a lease that Rook signed in Quayle's name without authority"
      ],
      cols: ["Agreement", "Ratification", "Necessity", "Estoppel"],
      answer: [0, 2, 3, 1],
      why: "A power of attorney is express agreement; the master acts from necessity; Oakham, having held Pryor out, is estopped; Quayle's later approval is ratification.",
      rev: []
    },
