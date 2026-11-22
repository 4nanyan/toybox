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
