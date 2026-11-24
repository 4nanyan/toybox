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
        { h: "Duties in the cases", t: "An agent who sold his own shares to his principal broke the no-conflict duty (**Armstrong v Jackson**, 1917); one who took a secret commission had to account for it and was dismissed (**Boston Deep Sea Fishing v Ansell**, 1888)." },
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
        { h: "Who can ratify", t: "Only the principal the agent **said it acted for**: under the common-law rule, an undisclosed principal cannot ratify (**Keighley Maxsted v Durant**, 1901). That principal must have **existed** and had **capacity** when the contract was made." },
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
      tldr: "Actual authority is given by the principal, in words or by implication; apparent authority is what the principal leads others to believe.",
      icon: "lock",
      points: [
        { h: "Actual authority", t: "The authority the principal **really gives** the agent, by agreement between them. A contract within it binds the principal, and the agent has done nothing wrong." },
        { h: "Express", t: "Given **in words**, spoken or written: for example, 'buy up to 100 tonnes of steel for us at no more than $500 a tonne'." },
        { h: "Implied", t: "What is **reasonably incidental** to express authority, what is **usual** for someone in the agent's position, or what the parties' conduct shows, unless the principal has forbidden it." },
        { h: "Hely-Hutchinson", t: "In **Hely-Hutchinson v Brayhead** (1968) a chairman acted as chief executive with the board's knowledge and agreement. He had **implied actual** authority to sign guarantees for the company." },
        { h: "Apparent authority", t: "The authority the agent **appears** to have because of the principal's **representation** to the third party, by words or conduct, on which the third party **relies**. It binds the principal even without actual authority." },
        { h: "Freeman & Lockyer", t: "In **Freeman & Lockyer v Buckhurst Park Properties** (1964) a director acted as managing director with the board's knowledge, though never appointed. The company was bound to architects he engaged." },
        { h: "Secret limits", t: "A limit on usual authority binds the agent, who is **liable to the principal** for exceeding it. A third party who **does not know** of it may rely on apparent authority; one who **knows** of it cannot." },
        { h: "Revoked, not told", t: "**Revoking** authority ends actual authority at once. A third party the principal held the agent out to may still rely on **apparent authority** until it is **told**, so the principal must notify those who dealt with the agent." }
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
        { wrong: "Revoking an agent's authority frees the principal from every later contract.", right: "Third parties the agent was held out to, and who were not told, may rely on apparent authority until they are told." },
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
        { h: "Undisclosed principal", t: "Under the common-law rule, if the agent hides that it acts for anyone, the third party may sue the **agent**, or on discovering the principal **elect** to sue it; once it clearly chooses, it cannot sue the other." },
        { h: "Principal's right to sue", t: "An undisclosed principal can usually enforce the contract, but not if its terms exclude this or the third party's **choice of whom to deal with** mattered (**Said v Butt**, 1920)." },
        { h: "No ratification", t: "Under the common-law rule an undisclosed principal **cannot ratify** an unauthorised contract (**Keighley Maxsted v Durant**), so the agent alone faces the third party." }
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
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-02", o: "d1a", type: "mc", marks: 1, diff: 2,
      stem: "A ________ agent promises the principal, in return for extra commission, that the buyers it finds will pay.\nWhich word(s) correctly complete this sentence?",
      options: ["del credere", "commercial", "independent"],
      answer: 0,
      wrong: { 1: "A commercial agent negotiates sales for a principal but gives no guarantee that buyers will pay.", 2: "An independent agent works for itself rather than as an employee; that alone gives no guarantee of payment." },
      why: "A del credere agent takes on the risk of the buyer's failure to pay, and is paid extra commission for doing so.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-03", o: "d1a", type: "mc", marks: 1, diff: 1,
      stem: "For whom do the directors of a company act as agents?",
      options: ["The company itself", "Each of the company's shareholders", "The company's largest creditor"],
      answer: 0,
      wrong: { 1: "Directors act for the company, a person separate from its members, not for individual shareholders.", 2: "Creditors deal with the company; the directors are not their agents." },
      why: "The board and individual directors act for the company itself, which is a person separate from its members.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-04", o: "d1a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following best describes an agent?",
      options: [
        "A person who lends money to another",
        "A person who buys goods to resell for profit on its own account",
        "A person authorised to deal with third parties for another"
      ],
      answer: 2,
      wrong: { 0: "A lender is a creditor, not an agent.", 1: "A trader buying and reselling on its own account acts for itself, not for a principal." },
      why: "An agent is authorised to act on behalf of a principal and can create legal relations between that principal and third parties.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-05", o: "d1a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a duty an agent owes the principal?",
      options: ["Not to make a secret profit", "To act with reasonable care and skill", "To guarantee each deal is profitable"],
      answer: 2,
      wrong: { 0: "An agent owes fiduciary duties of loyalty, including not making a secret profit.", 1: "An agent must act with reasonable care and skill." },
      why: "An agent owes duties of obedience, care and skill, and the fiduciary duties of loyalty, including not making a secret profit. It must take care, but does not promise that the principal's contracts will be profitable.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-06", o: "d1a", type: "match", marks: 1, diff: 1,
      stem: "Match each person to the party for whom it acts as agent.",
      rows: ["The board of a company", "A partner in a firm", "A managing director"],
      cols: ["The firm and the other partners", "The company"],
      answer: [1, 0, 1],
      why: "Partners are agents of the firm and of one another; the board and the managing director are agents of the company.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-08", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Gaskell asks his agent, Fenella, to buy shares for him. Without telling him, Fenella sells him shares that she herself owns, at the market price. When Gaskell finds out, which statement is correct?",
      options: [
        "The contract stands, as the price was fair",
        "Fenella has broken only her duty of confidentiality",
        "Gaskell may set the contract aside, as Fenella put herself in a conflict of interest",
        "Gaskell must first prove that Fenella acted dishonestly before he has any remedy against her"
      ],
      answer: 2,
      wrong: { 0: "The duty to avoid conflicts is strict; a fair price does not excuse an undisclosed conflict.", 1: "The breach is of the duty to avoid a conflict of interest, not of confidentiality.", 3: "The no-conflict rule applies without proof of dishonesty." },
      why: "An agent must not let its own interest conflict with its duty. As in Armstrong v Jackson, a principal sold the agent's own property without disclosure may rescind.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-09", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about agents.\n1. An agent may usually hand its work to someone else without the principal's consent.\n2. An agent who properly incurs expenses in carrying out the agency is entitled to an indemnity from the principal.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: an agent must act personally unless delegation is allowed.", 2: "Statement 1 is wrong: delegation needs the principal's consent or a recognised need.", 3: "Statement 2 is correct: an agent may recover expenses properly incurred." },
      why: "An agent is chosen for its own skill, so it must act personally. In return it is entitled to be indemnified for expenses properly incurred in the agency.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-12", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a right an agent normally has against the principal?",
      options: [
        "Agreed payment for its work",
        "An indemnity for expenses it properly incurred in carrying out the agency",
        "A share of the principal's profit on every contract it makes",
        "A lien over the principal's goods it lawfully holds"
      ],
      answer: 2,
      wrong: { 0: "An agent is entitled to the payment agreed, if any.", 1: "An agent may recover expenses properly incurred in the agency.", 3: "An agent may keep the principal's goods until it is paid what it is owed." },
      why: "An agent's rights are to agreed payment, an indemnity and a lien. It has no general right to share in the principal's profits unless that is what was agreed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-13", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is the best example of an agency relationship?",
      options: [
        "Jolyon sells his own car to a neighbour",
        "Lucan lends $5,000 to a friend",
        "Mirela buys stock from a wholesaler and resells it at a profit in her own shop",
        "Kerensa is engaged by a firm to find customers and sign them up in its name"
      ],
      answer: 3,
      wrong: { 0: "Jolyon sells on his own behalf; no one else's legal position is affected.", 1: "A loan creates a debt between lender and borrower, not agency.", 2: "Mirela buys and resells for herself, not for a principal." },
      why: "Kerensa is authorised to make contracts in the firm's name with third parties, so she is the firm's agent.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    // d1b: how an agency arises
    {
      id: "d1b-01", o: "d1b", type: "mc", marks: 1, diff: 1,
      stem: "When a principal adopts a contract made in its name without authority, it ________ the contract.\nWhich word correctly completes this sentence?",
      options: ["rescinds", "assigns", "ratifies"],
      answer: 2,
      wrong: { 0: "Rescinding sets a contract aside; it does the opposite of adopting it.", 1: "Assigning transfers rights under a contract to someone else." },
      why: "Ratification is the principal's later approval of an unauthorised contract, which then binds it as if authorised from the start.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-02", o: "d1b", type: "mc", marks: 1, diff: 1,
      stem: "Agency by ________ arises when a principal's words or conduct lead a third party to believe that someone is its agent.\nWhich word correctly completes this sentence?",
      options: ["estoppel", "necessity", "ratification"],
      answer: 0,
      wrong: { 1: "Agency of necessity arises from an emergency, not from a representation.", 2: "Ratification is the principal's later adoption of a contract." },
      why: "A principal who holds someone out as its agent, and is relied on, is estopped from denying the agency.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-03", o: "d1b", type: "mc", marks: 1, diff: 2,
      stem: "Under the common-law rule, which principal can ratify a contract that an agent made without authority?",
      options: ["Any principal who later learns of it", "Only a principal the agent claimed to act for", "Only a principal with a written agency agreement"],
      answer: 1,
      wrong: { 0: "In Keighley Maxsted v Durant, a principal the agent had not disclosed was held unable to ratify.", 2: "Ratification needs no written agency agreement; it can even be inferred from conduct." },
      why: "Only a principal the agent claimed to act for when contracting may ratify. An agent who appeared to act for itself leaves no principal to ratify.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-04", o: "d1b", type: "mc", marks: 1, diff: 2,
      stem: "In which case did a railway company become an agent of necessity by feeding and stabling a horse it could not deliver?",
      options: ["Springer v Great Western Railway", "Great Northern Railway v Swaffield", "Freeman & Lockyer v Buckhurst Park Properties"],
      answer: 1,
      wrong: { 0: "In Springer the railway could have contacted the owner, so there was no agency of necessity.", 2: "Freeman & Lockyer v Buckhurst Park Properties concerns a director's apparent authority." },
      why: "In Great Northern Railway v Swaffield the railway had to care for the horse when no one collected it, and could recover its costs as an agent of necessity.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-05", o: "d1b", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT needed for an agency of necessity?",
      options: ["The owner of the goods cannot be contacted", "The person is paid for acting", "The person acts in good faith for the owner"],
      answer: 1,
      wrong: { 0: "Being unable to reach the owner is one of the requirements.", 2: "Acting in good faith, for the owner's benefit, is one of the requirements." },
      why: "Agency of necessity needs a real emergency, goods in the agent's hands, no way of reaching the owner, and action taken in good faith and reasonably for the owner. Payment is not a condition.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-07", o: "d1b", type: "mc", marks: 2, diff: 3,
      stem: "Without authority, Xavi accepts, in the name of Yelland Ltd, an offer from Zorn Supplies to sell a machine. The next day Zorn tells Yelland it withdraws the offer. A day later Yelland's board ratifies Xavi's acceptance. Which statement is correct?",
      options: [
        "Zorn's withdrawal was effective, as it reached Yelland before the board's ratification",
        "The ratification is invalid, as it had to be made on the same day",
        "Yelland may ratify only the price, not the whole contract",
        "Yelland can enforce the contract, as ratification relates back to Xavi's acceptance"
      ],
      answer: 3,
      wrong: { 0: "Ratification relates back to the acceptance, so the offer had already been accepted when Zorn tried to withdraw.", 1: "Ratification must come within a reasonable time; two days is reasonable.", 2: "A principal must ratify the whole contract, not chosen parts." },
      why: "As in Bolton Partners v Lambert, ratification takes effect from the time of the agent's act, so a contract existed before the third party tried to withdraw.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-09", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about ratification.\n1. A principal who ratifies must ratify the whole contract, not only the parts it likes.\n2. Ratification is valid only if it is made in writing.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: ratification may be by words or conduct.", 2: "Statement 2 is wrong: no writing is needed for ratification.", 3: "Statement 1 is correct: a principal cannot pick and choose." },
      why: "A principal must adopt the whole contract or none of it. Ratification may be express or implied from conduct, such as accepting the benefit of the contract.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-14", o: "d1b", type: "mc", marks: 2, diff: 3,
      stem: "Jasper, a junior manager of Kenning Ltd, tells Lomax Shipping that he has authority to sign a large charter for Kenning. Kenning has said and done nothing to suggest this. Can Lomax rely on an agency by estoppel?",
      options: [
        "Yes, as Lomax believed Jasper",
        "No, as Kenning made no representation",
        "Yes, as estoppel needs only reliance by the third party",
        "Yes, as any employee's statement binds the employer"
      ],
      answer: 1,
      wrong: { 0: "The third party's belief is not enough unless the principal caused it.", 2: "Estoppel also needs a representation by the principal.", 3: "An employee's own claim does not bind the employer beyond the authority the employer gave or appeared to give." },
      why: "As in Armagas v Mundogas, apparent authority must rest on a representation by the principal; an agent cannot create it by its own claims.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-15", o: "d1b", type: "match", marks: 2, diff: 2,
      stem: "Which way of creating an agency does each of these situations show?",
      rows: [
        "Miles signs a power of attorney appointing Nell to manage his affairs",
        "A ship's master, unable to reach the cargo owners, sells perishable cargo at a port to save its value",
        "Oakham Ltd's board tells a supplier that Pryor is its buyer, though it has privately decided not to appoint him, and the supplier relies on this",
        "Quayle approves a lease that Rook signed in Quayle's name without authority"
      ],
      cols: ["Agreement", "Ratification", "Necessity", "Estoppel"],
      answer: [0, 2, 3, 1],
      why: "A power of attorney is express agreement; the master acts from necessity; Oakham, having held Pryor out, is estopped; Quayle's later approval is ratification.",
      rev: ['solve', 'fact']
    },
    // d1c: actual and apparent authority
    {
      id: "d1c-01", o: "d1c", type: "mc", marks: 1, diff: 1,
      stem: "Authority an agent appears to have because of the principal's conduct towards a third party is ________ authority.\nWhich word(s) correctly complete this sentence?",
      options: ["express", "apparent", "implied actual"],
      answer: 1,
      wrong: { 0: "Express authority is given by the principal to the agent in words.", 2: "Implied actual authority is really given, by implication, between principal and agent." },
      why: "Apparent (or ostensible) authority rests on what the principal led the third party to believe.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-02", o: "d1c", type: "mc", marks: 1, diff: 1,
      stem: "Authority that is reasonably incidental to an agent's express instructions is ________ authority.\nWhich word correctly completes this sentence?",
      options: ["implied", "apparent", "ratified"],
      answer: 0,
      wrong: { 1: "Apparent authority comes from the principal's representation to a third party.", 2: "Ratification is the principal's later adoption of an unauthorised act." },
      why: "Implied actual authority covers what is reasonably needed to carry out the express authority, and what is usual for the agent's position.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-03", o: "d1c", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT correct about apparent authority?",
      options: ["It can arise from the principal's representation", "It protects a third party who knows of a limit", "It can bind the principal beyond actual authority"],
      answer: 1,
      wrong: { 0: "This is correct: apparent authority rests on the principal's representation to the third party.", 2: "This is correct: that is its purpose, binding the principal though the agent exceeded its actual authority." },
      why: "A third party who knows the principal has limited the agent's authority cannot say it relied on an appearance of wider authority, so apparent authority does not protect it beyond that limit.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-04", o: "d1c", type: "mc", marks: 1, diff: 2,
      stem: "In which case was a company bound, through apparent authority, by a director who acted as managing director with the board's knowledge though he was never appointed?",
      options: ["Hely-Hutchinson v Brayhead", "Great Northern Railway v Swaffield", "Freeman & Lockyer v Buckhurst Park"],
      answer: 2,
      wrong: { 0: "Hely-Hutchinson v Brayhead was decided on implied actual authority.", 1: "Great Northern Railway v Swaffield concerns agency of necessity." },
      why: "In Freeman & Lockyer the board let the director act as managing director, which represented that he had that office's authority, so the company was bound to the architects.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-05", o: "d1c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a kind of actual authority?",
      options: ["Apparent", "Express", "Implied"],
      answer: 0,
      wrong: { 1: "Authority given in words is express actual authority.", 2: "Authority implied from the circumstances is implied actual authority." },
      why: "Actual authority is either given in words (express) or implied from the circumstances. Apparent authority is the appearance of authority to a third party, not authority actually given.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-06", o: "d1c", type: "match", marks: 1, diff: 1,
      stem: "Valentina, a buyer, is told by email to buy office chairs, and she also arranges their delivery. Match each act to the authority behind it.",
      rows: ["Arranging delivery of the chairs", "Buying the chairs"],
      cols: ["Express authority", "Implied authority"],
      answer: [1, 0],
      why: "Buying the chairs is what she was told to do in words. Arranging delivery is reasonably incidental to that, so it is implied.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-07", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Wilmot Ltd appoints Xena as regional sales manager. Such managers usually agree discounts of up to 15%, but Wilmot's board privately limits Xena to 5%. She agrees a 12% discount with Yeats Retail, which knows nothing of the limit. Which statement is correct?",
      options: [
        "Wilmot is not bound, as Xena exceeded her actual authority",
        "Wilmot is bound only to a 5% discount",
        "Wilmot is bound, as Xena had express authority to give 12%",
        "Wilmot is bound, through Xena's apparent authority"
      ],
      answer: 3,
      wrong: { 0: "Lack of actual authority does not matter where apparent authority binds the principal.", 1: "The contract binds on the terms agreed; it is not rewritten at the secret limit.", 2: "Xena's express authority stopped at 5%." },
      why: "By appointing Xena to a post with usual authority up to 15%, Wilmot represented that she had it. Yeats, unaware of the secret limit, may rely on that apparent authority.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-08", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Ashby Motors' price list, which customers are given, says that sales staff may not agree trade-in values above $3,000. Bryn, a salesman, agrees a $4,500 trade-in with Carys, who has read the list. Is Ashby bound by the $4,500 trade-in?",
      options: [
        "No, as Carys knew of the limit",
        "Yes, as sales staff usually agree trade-ins",
        "Yes, as Bryn is Ashby's employee",
        "Yes, as long as Bryn acted in good faith"
      ],
      answer: 0,
      wrong: { 1: "Usual authority cannot help a third party who knows it has been cut down.", 2: "Being an employee gives no authority beyond what the employer gave or appeared to give.", 3: "The agent's good faith does not create authority the principal withheld." },
      why: "Bryn had no actual authority beyond $3,000, and Carys cannot rely on apparent authority because she knew of the limit.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-09", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about authority.\n1. Implied actual authority may arise where the board knows of and accepts a director acting as chief executive.\n2. Apparent authority needs a representation made by the principal.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the representation must come from the principal.", 1: "Statement 1 is also correct, as Hely-Hutchinson v Brayhead shows.", 3: "Both statements are correct." },
      why: "In Hely-Hutchinson v Brayhead the board's acceptance of the chairman's role gave him implied actual authority. Apparent authority rests on the principal's own words or conduct.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-10", o: "d1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about apparent authority are correct?",
      options: [
        "It arises from a private agreement between principal and agent",
        "It can bind the principal even where the agent has no actual authority",
        "It cannot arise where the agent is a company director",
        "It depends on what the principal led the third party to believe",
        "It makes the agent personally liable to the third party on the contract"
      ],
      answer: [1, 3],
      wrong: { 0: "A private agreement creates actual authority; apparent authority rests on what the third party is shown.", 2: "Apparent authority often arises for directors, as in Freeman & Lockyer.", 4: "Apparent authority binds the principal to the third party, not the agent." },
      why: "Apparent authority binds the principal to a third party who relied on the principal's representation, even if the agent lacked actual authority.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-11", o: "d1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about an agent's authority true or false?",
      rows: [
        "An agent who acts outside actual but within apparent authority may be liable to the principal",
        "Usual authority is what an agent in that position would normally have",
        "A principal's private limit on an agent's authority binds a third party who does not know of it",
        "Express authority must always be given in writing"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Exceeding actual authority is a breach owed to the principal, and usual authority depends on the position. A secret limit does not bind an unaware third party, and express authority may be oral.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-12", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT give an agent actual authority?",
      options: [
        "Written instructions from the principal",
        "Spoken instructions from the principal",
        "The principal's acceptance, over time, of the agent acting in a role",
        "A statement by the agent to the third party that it has authority"
      ],
      answer: 3,
      wrong: { 0: "Written instructions give express actual authority.", 1: "Spoken instructions also give express actual authority.", 2: "Accepting the agent's conduct over time may give implied actual authority." },
      why: "Actual authority is given by the principal. An agent's own statement to a third party gives neither actual nor apparent authority.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-13", o: "d1c", type: "mc", marks: 2, diff: 3,
      stem: "Dafydd, chairman of Elgar Ltd, has for two years run the company as if he were its chief executive, with the board's knowledge and approval, though he was never formally appointed. He signs a guarantee for Elgar. The board now says he had no authority. Which statement is correct?",
      options: [
        "Dafydd had express authority, as he is chairman",
        "Dafydd had implied actual authority, from the board's acceptance of his role",
        "Dafydd had no authority at all, as he was never formally appointed to the role",
        "Dafydd had authority only as an agent of necessity"
      ],
      answer: 1,
      wrong: { 0: "The office of chairman alone gives no express authority to sign guarantees.", 2: "Formal appointment is not needed where the board's conduct gives implied authority.", 3: "There was no emergency, so agency of necessity has nothing to do with it." },
      why: "As in Hely-Hutchinson v Brayhead, a board that knowingly lets a director act as chief executive gives him, by implication, the actual authority of that role.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-14", o: "d1c", type: "mc", marks: 2, diff: 1,
      stem: "Jonas, a branch manager of Kittow Bank, is told to buy stationery for the branch. Which of the following is within his implied authority?",
      options: [
        "Buying a new building for the branch",
        "Arranging delivery of the stationery to the branch",
        "Selling shares the bank owns",
        "Appointing a new member of the bank's board of directors"
      ],
      answer: 1,
      wrong: { 0: "Buying a building goes far beyond buying stationery.", 2: "Selling the bank's investments has nothing to do with buying stationery.", 3: "Appointing directors is for the company, not a branch manager." },
      why: "Implied authority covers what is reasonably incidental to the express task; arranging delivery is part of buying the stationery.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-15", o: "d1c", type: "match", marks: 2, diff: 3,
      stem: "Match each situation to the authority the person acting has.",
      rows: [
        "Nevin Ltd's board tells a bank that Osric may sign for the company, after privately removing his power to do so",
        "Leonie is told in an email to sign a lease for her firm",
        "Pippa signs a contract for Quill Ltd, which has never dealt with her or held her out in any way",
        "Mallory, a shop manager, orders cleaning supplies, as shop managers normally do"
      ],
      cols: ["Express actual", "Implied actual", "Apparent only", "No authority"],
      answer: [2, 0, 3, 1],
      why: "Nevin's statement to the bank, after removing Osric's power, gives only apparent authority. Leonie's email gives express authority. Pippa has none. Mallory acts within the usual, implied authority of her post.",
      rev: ['solve', 'fact']
    },
    // d1d: liability of principal and agent
    {
      id: "d1d-01", o: "d1d", type: "mc", marks: 1, diff: 1,
      stem: "An agent who claims authority it does not have may be sued by the third party for breach of ________ of authority.\nWhich word correctly completes this sentence?",
      options: ["condition", "warranty", "ratification"],
      answer: 1,
      wrong: { 0: "The term used is warranty: an implied promise that the agent has the authority it claims.", 2: "Ratification by the principal would remove the claim, not create it." },
      why: "By acting as agent, a person impliedly promises that it has authority. If it does not and the principal is not bound, it is liable for breach of warranty of authority.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-02", o: "d1d", type: "mc", marks: 1, diff: 2,
      stem: "When a third party discovers that the agent it contracted with was acting for an undisclosed principal, whom may it sue?",
      options: ["Only the agent", "Only the principal, once it has been discovered", "The agent or the principal, at its election"],
      answer: 2,
      wrong: { 0: "Once the principal is discovered, the third party may choose to sue the principal.", 1: "The third party contracted with the agent and may still hold the agent liable." },
      why: "The third party may elect to sue the agent or the undisclosed principal, but once it clearly chooses one it cannot later sue the other.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-03", o: "d1d", type: "mc", marks: 1, diff: 2,
      stem: "An agent honestly but wrongly believed it had authority. Which of the following is correct about its liability for breach of warranty of authority?",
      options: ["It is liable, because liability is strict", "It is not liable, because it acted honestly", "It is liable only if the principal was negligent"],
      answer: 0,
      wrong: { 1: "Honesty is no defence: in Yonge v Toynbee a solicitor who did not know his authority had ended was liable.", 2: "The principal's conduct does not matter; the agent's liability does not depend on anyone's fault." },
      why: "Breach of warranty of authority does not depend on fault, so an honest belief in authority is no defence.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-04", o: "d1d", type: "mc", marks: 1, diff: 2,
      stem: "Which case shows that an agent may be liable for breach of warranty of authority even when acting honestly?",
      options: ["Said v Butt", "Yonge v Toynbee", "Great Northern Railway v Swaffield"],
      answer: 1,
      wrong: { 0: "Said v Butt concerns when an undisclosed principal may enforce a contract.", 2: "Great Northern Railway v Swaffield concerns agency of necessity." },
      why: "In Yonge v Toynbee a solicitor went on acting after his client lost capacity, not knowing it, and was liable to the other side for breach of warranty of authority.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-05", o: "d1d", type: "mc", marks: 1, diff: 2,
      stem: "In which of the following cases is an agent NOT personally liable on a contract made for a principal?",
      options: ["It signs in its own name without saying it is an agent", "It agrees with the third party to be personally liable", "It acts within authority for a named principal"],
      answer: 2,
      wrong: { 0: "An agent who appears to contract for itself is personally liable.", 1: "An agent who expressly takes on liability is bound by that promise." },
      why: "An agent is liable where it appears to contract for itself or expressly takes on liability; otherwise, acting within authority for a named principal, the agent drops out and the principal alone is bound.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-06", o: "d1d", type: "match", marks: 1, diff: 1,
      stem: "Match each situation to who is liable to the third party.",
      rows: [
        "An agent with no authority whose contract the principal will not ratify",
        "An agent acting within authority for a named principal"
      ],
      cols: ["The principal", "The agent"],
      answer: [1, 0],
      why: "Within authority for a named principal, the principal is bound. Without authority and without ratification, the agent answers for breach of warranty of authority.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-07", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Wynn agrees to buy a boat from Xander for Yewdale Ltd, believing in good faith that Yewdale's directors had authorised it. In fact no one had, and Yewdale refuses to ratify. Yewdale had done nothing to suggest Wynn had authority. Which statement is correct?",
      options: [
        "Xander may sue Yewdale, as Wynn acted in good faith",
        "Xander has no claim, as Wynn was honest",
        "Xander may sue Wynn for breach of warranty of authority",
        "Xander may sue Yewdale's directors for the price of the boat"
      ],
      answer: 2,
      wrong: { 0: "Yewdale gave no authority, actual or apparent, and did not ratify, so it is not bound.", 1: "Honesty is no defence to breach of warranty of authority.", 3: "The directors made no contract with Xander and gave no warranty." },
      why: "Wynn claimed an authority he did not have, and the principal is not bound, so he is liable to Xander for breach of warranty of authority, whatever his honest belief.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-08", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Zelda buys machinery from Ansel in her own name, never mentioning that she is buying for Beaumont Ltd. Ansel is not paid and later discovers Beaumont's part. Under the common-law rule, which statement is correct?",
      options: [
        "Ansel may sue only Zelda, as it never knew of Beaumont",
        "Ansel may sue only Beaumont, as the real buyer",
        "Ansel may sue both and recover the price from each",
        "Ansel may sue either, but must elect between them"
      ],
      answer: 3,
      wrong: { 0: "On discovering an undisclosed principal, the third party may choose to sue it.", 1: "Ansel contracted with Zelda and may still hold her liable.", 2: "Ansel can recover the price only once; it must elect between them." },
      why: "With an undisclosed principal, the third party may sue the agent or, once it discovers it, the principal, but must elect between them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-09", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about undisclosed principals under the common-law rule.\n1. An undisclosed principal can generally enforce a contract that its agent made for it within authority.\n2. An undisclosed principal can ratify a contract that its agent made without authority.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: an undisclosed principal cannot ratify.", 2: "Statement 2 is wrong, as Keighley Maxsted v Durant shows.", 3: "Statement 1 is correct: an undisclosed principal can usually intervene." },
      why: "An undisclosed principal can usually enforce an authorised contract, unless its terms or the third party's choice of whom to deal with exclude it, but cannot ratify an unauthorised one.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-10", o: "d1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO prevent a third party from suing an agent for breach of warranty of authority?",
      options: [
        "The agent honestly believed it had authority",
        "The third party knew the agent had no authority",
        "The agent was not paid for acting",
        "The principal ratified the contract",
        "The contract was made orally"
      ],
      answer: [1, 3],
      wrong: { 0: "Honest belief is no defence: liability is strict.", 2: "An unpaid agent gives the same warranty.", 4: "The form of the contract does not affect the warranty." },
      why: "A third party who knew the truth was not misled, and ratification binds the principal, so in either case there is no claim against the agent on the warranty.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-11", o: "d1d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the liability of principal and agent true or false?",
      rows: [
        "An agent who acts within authority for a disclosed principal usually cannot be sued on the contract",
        "Trade custom may make an agent personally liable on a contract",
        "Where the principal is bound through apparent authority, the third party must sue the agent instead",
        "A third party may recover the price from both the agent and the undisclosed principal"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Within authority for a disclosed principal the agent drops out, though custom may make it liable. Apparent authority binds the principal, and against an undisclosed principal the third party must elect, recovering only once.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-12", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT usually make an agent personally liable to the third party?",
      options: [
        "Signing in its own name without mentioning the principal",
        "Acting within authority for a named principal",
        "Agreeing to be personally liable",
        "Acting without authority, where the principal does not ratify"
      ],
      answer: 1,
      wrong: { 0: "An agent who appears to contract for itself is liable.", 2: "An agent may take on personal liability by agreement.", 3: "Lack of authority without ratification exposes the agent to a claim for breach of warranty." },
      why: "The normal result of an authorised contract for a named principal is that the principal is bound and the agent drops out.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-13", o: "d1d", type: "mc", marks: 2, diff: 3,
      stem: "The Dalton Theatre has banned Cressida, a critic, and would never sell her a ticket. She asks a friend to buy a first-night ticket in the friend's own name for her. The theatre refuses her entry. Under the common-law rule, which statement is correct?",
      options: [
        "Cressida can enforce the contract, as an undisclosed principal always can",
        "Cressida cannot enforce it, as the theatre would never deal with her",
        "The friend is liable for breach of warranty of authority",
        "The theatre must admit Cressida but may charge her more"
      ],
      answer: 1,
      wrong: { 0: "An undisclosed principal cannot intervene where the third party's choice of whom to deal with mattered.", 2: "The friend had Cressida's authority and claimed none to the theatre.", 3: "There is no rule allowing entry at a higher price." },
      why: "As in Said v Butt, an undisclosed principal cannot enforce a contract where the third party would not have contracted with that person, and the agent knew it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-14", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Ewart had apparent but not actual authority when he bought paint for Farrant Ltd from Gilmour Supplies, which relied on Farrant's conduct. Which statement is correct?",
      options: [
        "Ewart alone is liable to Gilmour",
        "Neither is liable, as Ewart lacked actual authority",
        "Farrant is liable to Gilmour; Ewart may owe Farrant for his breach",
        "Gilmour must sue Ewart first, and Farrant only if Ewart cannot pay"
      ],
      answer: 2,
      wrong: { 0: "Apparent authority binds the principal to the third party.", 1: "Apparent authority is enough to bind Farrant to Gilmour.", 3: "Gilmour's contract is with Farrant; there is no rule that it must pursue Ewart first." },
      why: "Apparent authority binds the principal to a third party who relied on it. Between themselves, the agent who exceeded his actual authority may have to compensate the principal.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-15", o: "d1d", type: "match", marks: 2, diff: 2,
      stem: "In each of these cases, against whom does the third party have a claim on the contract?",
      rows: [
        "Jessop signs a contract for Kemble Ltd with no authority, and Kemble refuses to ratify",
        "Lorna buys goods in her own name for Mandeville Ltd, whose part the seller later discovers",
        "Hoyle acts within authority for a named principal, Irwin Ltd"
      ],
      cols: ["Principal only", "Agent only", "Agent or principal, at the third party's election"],
      answer: [1, 2, 0],
      why: "Without authority or ratification only the agent is liable. With an undisclosed principal the third party may elect. Within authority for a named principal only the principal is bound.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24 (audit against the specimen and examiner's reports)
    {
      id: "d1b-16", o: "d1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about how an agency arises true or false?",
      rows: [
        "A principal may ratify a contract made for it before it existed",
        "Agency of necessity arises whenever it is convenient for the agent to act",
        "Only a written agreement can create an agency",
        "A principal may ratify the parts of a contract it likes and reject the rest"
      ],
      cols: ["True","False"],
      answer: [1, 1, 1, 1],
      why: "All four are false. The principal must have existed when the contract was made; necessity needs a real emergency; agency may be agreed orally or implied from conduct; and ratification is of the whole contract.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-16", o: "d1c", type: "mc", marks: 1, diff: 2,
      stem: "For five years Alvar was the buyer for Brigstock Ltd and regularly ordered timber on its account from Corran Timber, which Brigstock always paid. Brigstock dismissed Alvar on 1 May but did not tell Corran. On 10 May Alvar ordered timber from Corran in Brigstock's name and sold it for himself. Is Brigstock bound to pay Corran?",
      options: [
        "Yes, through Alvar's apparent authority",
        "No, as Alvar's actual authority ended on 1 May",
        "No, unless Brigstock ratifies the 10 May order"
      ],
      answer: 0,
      wrong: { 1: "The end of actual authority does not affect a third party that was never told of it.", 2: "Ratification is not needed where apparent authority already binds the principal." },
      why: "Brigstock had held Alvar out to Corran as its buyer. Until Corran is told that his authority has ended, it may rely on his apparent authority, so Brigstock is bound and may claim from Alvar.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-17", o: "d1c", type: "mc", marks: 2, diff: 3,
      stem: "Dunmore Ltd gave Elspeth written authority to sell its surplus machinery and introduced her to two dealers, Fenwick and Gaskell, as its agent. On 3 June Dunmore revoked her authority. It told Fenwick of the revocation on 4 June but never told Gaskell. On 8 June Elspeth agreed sales of machinery in Dunmore's name with both dealers. Which statement is correct?",
      options: [
        "Dunmore is bound to neither, as Elspeth's authority ended on 3 June",
        "Dunmore is bound to both, as Elspeth had written authority",
        "Dunmore is bound to Fenwick, but not to Gaskell",
        "Dunmore is bound to Gaskell, but not to Fenwick"
      ],
      answer: 3,
      wrong: { 0: "Revocation ends actual authority, but apparent authority continues towards a third party that was not told.", 1: "The written authority was revoked on 3 June, and Fenwick knew it.", 2: "This reverses the rule: the dealer that was told cannot rely on apparent authority." },
      why: "Revoking authority ends it between principal and agent at once. A third party to whom the principal held out the agent may rely on apparent authority until told of the revocation: Gaskell was not told, Fenwick was.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-18", o: "d1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following situations can give an agent apparent authority?",
      options: [
        "A principal ends its agent's authority but does not tell third parties it introduced to the agent",
        "A person tells third parties that it acts for a principal that has never heard of it",
        "A principal lets its agent act in a role that normally carries a certain authority",
        "A principal limits its agent's authority, and the third party has been told of the limit"
      ],
      answer: [0, 2],
      wrong: { 1: "Apparent authority needs a representation by the principal; an agent's own claim is not enough.", 3: "A third party that knows of the limit cannot rely on an appearance of wider authority." },
      why: "Apparent authority rests on the principal's own representation to the third party: keeping silent after revoking the authority of an agent it held out, or letting the agent act in a role with a usual authority.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d1-01", area: "d", o: ["d1c", "d1d"],
      scenario: "Nolan Prints Ltd employs Olwen as its purchasing manager. Purchasing managers in the trade normally order paper worth up to $20,000 at a time, but Nolan's board has told Olwen privately not to order more than $5,000 without approval. Olwen orders $12,000 of paper from Parrish Paper, which knows nothing of the limit. She also signs a contract in Nolan's name to buy a used printing press for $300,000 from Quarles Engineering, telling Quarles she is authorised; buying machinery of that size is far beyond anything a purchasing manager would normally do, and Nolan has never suggested she could. Nolan refuses to take the press. Separately, Ruairi, another employee, buys ink from Stannard Inks in his own name, though in fact he is buying it for Nolan with its authority.",
      items: [
        {
          id: "mtq-d1-01-1", type: "mc", marks: 2, diff: 2,
          stem: "Is Nolan bound to Parrish Paper for the $12,000 order?",
          options: [
            "No, as the board limited Olwen's actual authority to $5,000",
            "Yes, through Olwen's apparent authority",
            "Yes, but only for the first $5,000 of the paper she ordered",
            "No, unless Nolan's board later ratifies the whole order"
          ],
          answer: 1,
          wrong: { 0: "Lack of actual authority does not matter where apparent authority binds Nolan.", 2: "The contract binds on its own terms; it is not cut down to the secret limit.", 3: "Ratification is not needed where Olwen had apparent authority." },
          why: "By appointing Olwen purchasing manager, Nolan presented her as having that post's usual authority, up to $20,000. Parrish did not know of the private limit, so Nolan is bound.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d1-01-2", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about the printing press true or false?",
          rows: [
            "Nolan is bound to buy the press",
            "Quarles may sue Olwen for breach of warranty of authority",
            "Olwen escapes liability if she honestly believed she was authorised",
            "If Nolan's board ratified the contract, Nolan would be bound by it"
          ],
          cols: ["True", "False"],
          answer: [1, 0, 1, 0],
          why: "Olwen had neither actual nor apparent authority for the press, so Nolan is not bound unless it ratifies, which it could do as the named principal. Olwen is liable on the warranty, and honesty is no defence.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d1-01-3", type: "mr", marks: 2, diff: 2,
          stem: "Under the common-law rule, which TWO statements about the ink contract are correct?",
          options: [
            "Stannard may sue Ruairi on the contract",
            "Nolan can never enforce the ink contract",
            "Stannard may recover the price from both Ruairi and Nolan",
            "On discovering Nolan, Stannard may choose to sue Nolan instead",
            "Ruairi acted as an agent of necessity"
          ],
          answer: [0, 3],
          wrong: { 1: "An undisclosed principal can usually enforce an authorised contract.", 2: "Stannard must elect between them and can recover the price only once.", 4: "There was no emergency; Ruairi acted with Nolan's actual authority." },
          why: "Nolan is an undisclosed principal. Stannard may sue Ruairi, who contracted in his own name, or, once it discovers Nolan, elect to sue Nolan instead.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d1-02", area: "d", o: ["d1c", "d1d"],
      scenario: "Since 2021 Ingrid has been the buyer for Hollis Wines Ltd. As buyer she has ordered wine on Hollis's account from two suppliers, Jessop Vintners and Kerrow Estates, and Hollis has paid every invoice. Buyers in the wine trade normally order up to $30,000 at a time. In March, Hollis's board decided that Ingrid could not order more than $10,000 at a time without its approval, and told Kerrow of the new limit by letter, but not Jessop. In April Ingrid ordered $20,000 of wine from Jessop without approval. In June Hollis dismissed Ingrid and wrote to tell Kerrow, but again not Jessop. In July Ingrid, claiming she was still Hollis's buyer, ordered $8,000 of wine from Jessop and $8,000 from Kerrow in Hollis's name, and kept the wine herself. Kerrow's sales manager had read Hollis's June letter but took the order without checking.",
      items: [
        {
          id: "mtq-d1-02-1", type: "mc", marks: 2, diff: 2,
          stem: "Is Hollis bound by the April order for $20,000 of wine from Jessop?",
          options: [
            "No, as Ingrid exceeded the $10,000 limit set by the board",
            "Yes, but only for the first $10,000 of the order",
            "No, unless Hollis later ratifies the whole order",
            "Yes, as Jessop did not know of the limit"
          ],
          answer: 3,
          wrong: { 0: "Lack of actual authority does not matter where apparent authority binds Hollis.", 1: "The contract binds on its own terms; it is not cut down to the secret limit.", 2: "Ratification is not needed where Ingrid had apparent authority." },
          why: "Hollis presented Ingrid to Jessop as its buyer, with the usual authority of up to $30,000. Jessop did not know of the board's limit, so Hollis is bound, though Ingrid broke her instructions.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d1-02-2", type: "mc", marks: 2, diff: 3,
          stem: "Is Hollis bound by Ingrid's July orders?",
          options: [
            "It is bound to both, as each supplier had dealt with Ingrid before",
            "It is bound to Kerrow, but not to Jessop",
            "It is bound to Jessop, but not to Kerrow",
            "It is bound to neither, as Ingrid had been dismissed"
          ],
          answer: 2,
          wrong: { 0: "Kerrow had been told of the dismissal, so it could no longer rely on Ingrid's apparent authority.", 1: "This reverses the rule: the supplier that was told is the one that cannot rely on apparent authority.", 3: "Dismissal ends actual authority, but not apparent authority towards a supplier that was never told." },
          why: "Hollis had held Ingrid out to both suppliers. Jessop was never told of her dismissal, so it may rely on her apparent authority; Kerrow was told, so it cannot.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d1-02-3", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements true or false?",
          rows: [
            "Kerrow may sue Ingrid for breach of warranty of authority over the July order",
            "Jessop must sue Ingrid, not Hollis, over the July order",
            "Ingrid's dismissal ended her actual authority from that day",
            "A letter to Jessop sent after the July order would free Hollis from that order"
          ],
          cols: ["True","False"],
          answer: [1, 1, 0, 1],
          why: "Kerrow knew of the dismissal, so it was not misled and has no claim on the warranty of authority. Hollis is bound to Jessop, and notice given after the contract does not undo it; dismissal ended Ingrid's actual authority at once.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
