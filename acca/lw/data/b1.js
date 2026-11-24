// ACCA LW part B1: The CISG and ICC Incoterms. Original content (see acca/tools/FORMAT.md).
(window.ACCA_LW_DATA = window.ACCA_LW_DATA || {}).b1 = {
  lessons: {
    b1a: {
      cap: "Does the CISG apply?",
      tldr: "The CISG governs sales of goods between parties with places of business in different states, minus listed sales and matters.",
      icon: "globe",
      points: [
        { h: "What the CISG is", t: "The **UN Convention on Contracts for the International Sale of Goods** (Vienna, 1980) gives one set of rules on forming sales contracts and on sellers' and buyers' rights and duties. More than 90 states are parties." },
        { h: "The basic test", t: "It applies to contracts for the **sale of goods** between parties whose **places of business are in different states**, where those states are **Contracting States**, or where private international law leads to the law of a Contracting State." },
        { h: "What does not count", t: "The parties' **nationality** is ignored, and so is whether they are traders or private persons. Different places of business are ignored if they did not appear from the contract, the dealings or information disclosed **before or at** its conclusion." },
        { h: "Several places of business", t: "Where a party has several, the relevant one is that with the **closest relationship** to the contract and its performance. A party with none is judged by its **habitual residence**." },
        { h: "Sales left out", t: "Goods bought for **personal, family or household use** (unless the seller neither knew nor ought to have known); sales by **auction**; on **execution** or by authority of law; **shares, securities, negotiable instruments or money**; **ships, vessels, hovercraft, aircraft**; **electricity**." },
        { h: "Goods to be made", t: "A contract for goods to be **manufactured** is a sale, unless the buyer supplies a **substantial part of the materials**. Contracts mainly for **labour or other services** are outside the Convention." },
        { h: "Matters left out", t: "The CISG governs only **formation** and the parties' **rights and obligations**. It leaves out the **validity** of the contract or of usages, the effect on **property** (ownership) in the goods, and liability for **death or personal injury** the goods cause." }
      ],
      visual: {
        kind: "flow", title: "Does the CISG apply?",
        steps: [
          { h: "Sale of goods?", t: "Not mainly services, and not goods made from a substantial part of materials the buyer supplies" },
          { h: "Different states?", t: "Places of business in different states, known when the contract is made" },
          { h: "Contracting State link?", t: "Both states are Contracting States, or the conflict rules lead to one" },
          { h: "Excluded sale?", t: "Not consumer goods, auction, execution, securities, money, ships, aircraft, electricity" },
          { h: "Excluded matter?", t: "Not validity, ownership, or death and personal injury" }
        ]
      },
      terms: [
        { t: "CISG", d: "The UN Convention on Contracts for the International Sale of Goods (Vienna, 1980), which sets uniform rules for international sales of goods." },
        { t: "Contracting State", d: "A state that has become a party to the CISG." },
        { t: "Place of business", d: "A permanent base from which a party carries on its business; under the CISG, the relevant one is the place closest to the contract and its performance." },
        { t: "Private international law", d: "The rules a court uses to decide which country's law governs a case with links to more than one country." }
      ],
      example: {
        scenario: "Tamsin Holloway's firm sells industrial ovens from its only place of business in Contracting State A to a bakery chain in Contracting State B. The contract says nothing about the CISG. One oven later injures a bakery worker.",
        steps: [
          "Sale of goods: ovens are goods, and the deal is not mainly for services.",
          "Different states: places of business in A and B, known to both from the start.",
          "Contracting States: both A and B are parties, so the CISG applies to the sale.",
          "Excluded sale? No: the ovens were bought for business, not personal use.",
          "Excluded matter: the worker's injury claim is outside the CISG and goes to the applicable national law."
        ],
        answer: "The CISG governs the contract's formation and the parties' duties, but not liability for the worker's injury."
      },
      traps: [
        { wrong: "Nationality decides whether the CISG applies.", right: "Places of business decide; nationality is ignored." },
        { wrong: "The CISG covers every international sale.", right: "Consumer, auction and execution sales, securities, money, ships, aircraft and electricity are left out." },
        { wrong: "The CISG decides when ownership passes.", right: "It leaves the effect on property in the goods to national law." },
        { wrong: "Any made-to-order goods fall outside.", right: "They are a sale unless the buyer supplies a substantial part of the materials." }
      ],
      check: {
        q: "Which of these sales is outside the CISG?",
        options: ["Steel bars sold between two firms", "Shares sold between two investors", "Rice sold to a wholesaler"],
        answer: 1,
        why: "Sales of shares, securities, negotiable instruments and money are expressly excluded."
      }
    },
    b1b: {
      cap: "General rules",
      tldr: "The CISG is read with its international character and good faith in mind; parties may exclude it, usages bind, and no form is needed.",
      icon: "book",
      points: [
        { h: "Reading the Convention", t: "Regard is had to its **international character**, the need to promote **uniformity** in its application and the observance of **good faith** in international trade. Courts should not read it through their own national law." },
        { h: "Filling gaps", t: "A matter the CISG **governs** but does not expressly settle is decided by the **general principles** it is based on; only failing those, by the law that private international law points to." },
        { h: "Reading what parties say", t: "Statements and conduct are read by the party's **intent** where the other **knew or could not have been unaware** of it; otherwise as a **reasonable person** of the same kind would understand them." },
        { h: "All the circumstances", t: "In reading statements and conduct, account is taken of all relevant circumstances: the **negotiations**, **practices** between the parties, **usages** and the parties' **later conduct**." },
        { h: "Freedom of contract", t: "The parties may **exclude** the Convention, or **derogate from or vary** the effect of any of its provisions, except the rule on form declarations (Article 12)." },
        { h: "Usages and practices", t: "Parties are bound by **usages they agreed** to and **practices** they set up between themselves, and impliedly by usages they knew or ought to have known that are **widely known and regularly observed** in their trade." },
        { h: "Freedom of form", t: "A contract need **not be in writing** or meet any other form requirement; it may be **proved by any means**, including witnesses. It may also be changed or ended by **mere agreement**." },
        { h: "Writing declarations", t: "A state may declare that writing is needed where a party has its place of business there (**Article 96**), and parties cannot vary that. For the CISG, writing includes **telegram and telex**." }
      ],
      visual: {
        kind: "compare", title: "The general rules at a glance",
        cols: ["Rule", "Effect"],
        rows: [
          { h: "Interpretation", cells: ["International character, uniformity, good faith", "No reading through one country's law"] },
          { h: "Gaps", cells: ["General principles first", "Then the applicable national law"] },
          { h: "Parties' freedom", cells: ["Exclude it or vary its provisions", "Except Article 12 on form"] },
          { h: "Usages", cells: ["Agreed usages and own practices bind", "Widely known trade usages bind impliedly"] },
          { h: "Form", cells: ["No writing needed; any proof", "Unless an Article 96 declaration applies"] }
        ]
      },
      terms: [
        { t: "Good faith", d: "Honest and fair dealing; under the CISG, one of the aims kept in view when the Convention is interpreted." },
        { t: "Usage", d: "A practice regularly followed in a particular trade, which may bind the parties to a contract." },
        { t: "Practice between the parties", d: "A way of dealing that two parties have set up between themselves through their earlier contracts." },
        { t: "Freedom of form", d: "The CISG rule that a sales contract need not be made or evidenced in writing and may be proved by any means." },
        { t: "Derogate", d: "To depart from a rule; under the CISG, parties may depart from or vary most of its provisions." }
      ],
      example: {
        scenario: "Niamh Okonjo's company and a buyer in another Contracting State agree a sale by telephone. For years the buyer has paid 60 days after delivery, and Niamh's company has always accepted this. The contract says nothing about payment time.",
        steps: [
          "Form: a contract agreed by telephone is valid; no writing is needed (unless an Article 96 declaration applies).",
          "Proof: the terms may be proved by any means, including witnesses to the call.",
          "Practice: 60-day payment is a practice the parties set up between themselves.",
          "Effect: established practices bind the parties."
        ],
        answer: "The oral contract stands, and the buyer may pay 60 days after delivery, as their practice provides."
      },
      traps: [
        { wrong: "A CISG contract must be in writing.", right: "No form is required, unless an Article 96 declaration applies." },
        { wrong: "Gaps are filled by the court's own law first.", right: "The CISG's general principles come first." },
        { wrong: "The CISG is mandatory once it applies.", right: "Parties may exclude it or vary most of its provisions." },
        { wrong: "Only written usages bind.", right: "Widely known and regularly observed trade usages can bind without being agreed." }
      ],
      check: {
        q: "Two firms within the CISG make their contract orally. No declaration on form applies. Is the contract valid as to form?",
        options: ["No, it must be written", "Yes, no form is required", "Only if notarised"],
        answer: 1,
        why: "Under the CISG a sales contract need not be in writing and may be proved by any means, including witnesses."
      }
    },
    b1c: {
      cap: "Offers",
      tldr: "A CISG offer is a definite proposal to specific persons, effective on arrival; it may be withdrawn, revoked or rejected by set rules.",
      icon: "arrows",
      points: [
        { h: "What makes an offer", t: "A proposal to **one or more specific persons** that is **sufficiently definite** and shows the offeror's **intention to be bound** if it is accepted." },
        { h: "Sufficiently definite", t: "It indicates the **goods** and expressly or impliedly **fixes, or provides a way to determine, the quantity and the price**." },
        { h: "Proposals to the public", t: "A proposal not addressed to specific persons, such as a catalogue or advert to the public, is in general only an **invitation to make offers**, unless its maker clearly indicates otherwise." },
        { h: "Effective on arrival", t: "An offer takes effect when it **reaches** the offeree: told to them orally, or delivered to them, their place of business or mailing address (failing these, their habitual residence)." },
        { h: "Withdrawal", t: "Any offer, **even an irrevocable one**, may be **withdrawn** if the withdrawal reaches the offeree **before or at the same time** as the offer." },
        { h: "Revocation", t: "Until a contract is made, an offer may be **revoked** if the revocation reaches the offeree **before it has dispatched an acceptance**." },
        { h: "Irrevocable offers", t: "An offer **cannot be revoked** if it indicates it is irrevocable, for example by stating a fixed time for acceptance, or if the offeree **reasonably relied** on it as irrevocable and **acted in reliance** on it." },
        { h: "How an offer ends", t: "When a **rejection reaches** the offeror (even for an irrevocable offer), on effective **revocation**, or on **lapse**: the fixed time, or a reasonable time, passes; an oral offer must generally be accepted at once." }
      ],
      visual: {
        kind: "flow", title: "The life of a CISG offer",
        steps: [
          { h: "Sent", t: "Not yet effective: it can be withdrawn if the withdrawal arrives first or together" },
          { h: "Reaches offeree", t: "The offer takes effect" },
          { h: "Open", t: "Revocable until an acceptance is dispatched, unless irrevocable" },
          { h: "Ends", t: "Rejection reaches offeror, revocation, or the time for acceptance passes" }
        ]
      },
      terms: [
        { t: "Offer", d: "Under the CISG, a sufficiently definite proposal to specific persons showing the offeror's intention to be bound on acceptance." },
        { t: "Invitation to make offers", d: "A proposal, such as a catalogue sent to the public, that invites others to make offers rather than being an offer itself." },
        { t: "Withdrawal", d: "Stopping an offer before it takes effect, by a notice that reaches the offeree before or with the offer." },
        { t: "Revocation", d: "Cancelling an offer that has taken effect, by a notice that reaches the offeree before it dispatches an acceptance." },
        { t: "Irrevocable offer", d: "An offer that cannot be revoked because it says so or because the offeree reasonably relied on it as irrevocable." }
      ],
      example: {
        scenario: "On 1 May, Quentin Ashby's firm posts an offer to sell 300 tonnes of zinc at a stated price to a buyer abroad. On 3 May it learns the zinc price is rising and wants out. The letter reaches the buyer on 6 May. The offer does not say it is irrevocable.",
        steps: [
          "Offer? Specific buyer, the goods, quantity and price, and an intention to be bound: yes.",
          "Not yet effective until it reaches the buyer on 6 May.",
          "Before 6 May: a withdrawal by email or phone that reaches the buyer first stops the offer.",
          "After 6 May: a revocation works only if it reaches the buyer before the buyer dispatches an acceptance.",
          "Once the buyer dispatches an acceptance, revocation is too late."
        ],
        answer: "Quentin's firm should withdraw at once by a fast means, so the withdrawal reaches the buyer before the letter does."
      },
      traps: [
        { wrong: "Withdrawal and revocation are the same.", right: "Withdrawal stops an offer before it takes effect; revocation cancels one already effective." },
        { wrong: "An irrevocable offer can never be stopped.", right: "It can still be withdrawn if the withdrawal arrives before or with it." },
        { wrong: "A catalogue to the public is an offer.", right: "In general it is only an invitation to make offers." },
        { wrong: "Revocation must arrive before the offeror receives acceptance.", right: "It must reach the offeree before the offeree dispatches an acceptance." }
      ],
      check: {
        q: "Under the CISG, when does an offer take effect?",
        options: ["When it is sent", "When it reaches the offeree", "When the offeree reads it"],
        answer: 1,
        why: "An offer becomes effective when it reaches the offeree, whether or not the offeree has read it yet."
      }
    },
    b1d: {
      cap: "Acceptance",
      tldr: "A CISG acceptance takes effect when assent reaches the offeror; silence is not acceptance; material changes make a counter-offer.",
      icon: "handshake",
      points: [
        { h: "What counts", t: "A **statement** by the offeree, or other **conduct**, indicating **assent** to the offer. **Silence or inactivity** does not in itself amount to acceptance." },
        { h: "When it takes effect", t: "When the indication of assent **reaches the offeror**: the CISG has no rule that acceptance takes effect on posting. It must arrive within the **time fixed** or, if none, a **reasonable time**." },
        { h: "Acceptance by an act", t: "If the offer, the parties' **practices** or a **usage** allow the offeree to accept by an act, such as **dispatching the goods** or **paying the price**, without notice, acceptance takes effect **when the act is performed**, within the time allowed." },
        { h: "Contract concluded", t: "The contract is made at the moment the **acceptance becomes effective**." },
        { h: "Replies that change terms", t: "A reply that purports to accept but adds to, limits or otherwise modifies the offer is a **rejection** and a **counter-offer**." },
        { h: "Immaterial changes", t: "If the new terms **do not materially alter** the offer, the reply is an acceptance unless the offeror **objects without undue delay**. If it does not object, the contract is on the offer's terms **with the modifications**." },
        { h: "Material changes", t: "Terms on **price**, **payment**, **quality and quantity**, **place and time of delivery**, **extent of liability** or **settlement of disputes** are treated as material alterations." },
        { h: "Late and withdrawn acceptances", t: "A late acceptance works if the offeror **promptly says so**. A delayed letter that would normally have come in time works unless the offeror **promptly** treats the offer as lapsed. A withdrawal arriving first or together **withdraws** an acceptance." }
      ],
      visual: {
        kind: "compare", title: "What a reply does",
        cols: ["Reply", "Effect"],
        rows: [
          { h: "Accepts the offer as it stands", cells: ["Acceptance", "Contract when assent reaches offeror"] },
          { h: "Adds immaterial terms", cells: ["Acceptance, unless offeror objects promptly", "Contract includes the new terms"] },
          { h: "Changes price, delivery, liability", cells: ["Rejection and counter-offer", "No contract yet; offer ends"] },
          { h: "Says nothing", cells: ["Silence alone is not acceptance", "No contract"] }
        ]
      },
      terms: [
        { t: "Acceptance", d: "A statement or conduct of the offeree indicating assent to an offer." },
        { t: "Counter-offer", d: "A reply that purports to accept but materially changes the offer; it rejects the offer and is a new offer." },
        { t: "Material alteration", d: "A change to a key term, such as price, payment, quality, quantity, delivery, liability or dispute settlement." },
        { t: "Late acceptance", d: "An acceptance that reaches the offeror after the time for acceptance has passed." }
      ],
      example: {
        scenario: "Ravensworth Paper offers to sell 50 tonnes of pulp, delivered to the buyer's port in June. The buyer, Odile Fontaine's company, replies: 'We accept, and please mark the crates with our order number.' Ravensworth says nothing.",
        steps: [
          "Is the new term material? Marking crates with an order number does not touch price, payment, quality, quantity, delivery, liability or disputes.",
          "So the reply is an acceptance unless Ravensworth objects without undue delay.",
          "Ravensworth says nothing, so the reply stands as an acceptance.",
          "Terms: the offer's terms with the order-number marking added."
        ],
        answer: "A contract is made on Ravensworth's terms plus the marking. Had the reply changed the delivery month, it would have been a counter-offer."
      },
      traps: [
        { wrong: "Acceptance takes effect when posted.", right: "Under the CISG it takes effect when it reaches the offeror." },
        { wrong: "Silence can be acceptance if the offer says so.", right: "An offeror cannot impose this: silence or inactivity does not in itself amount to acceptance." },
        { wrong: "Any change to the offer makes a counter-offer.", right: "Immaterial changes give an acceptance unless the offeror objects promptly." },
        { wrong: "A late acceptance is always void.", right: "It works if the offeror promptly treats it as effective." }
      ],
      check: {
        q: "A buyer replies 'We accept, but at 10% below your price.' What is this under the CISG?",
        options: ["An acceptance", "A counter-offer", "A withdrawal"],
        answer: 1,
        why: "A change to the price is a material alteration, so the reply rejects the offer and makes a counter-offer."
      }
    },
    b1e: {
      cap: "ICC Incoterms",
      tldr: "Incoterms are ICC trade terms that, once chosen, set who arranges and pays for carriage, insurance and customs, and when risk passes.",
      icon: "arrows",
      points: [
        { h: "What they are", t: "Standard three-letter trade terms published by the **International Chamber of Commerce**; the current edition is **Incoterms 2020**, with **11 rules**. They apply only if the parties **incorporate** them, e.g. 'FOB named port, Incoterms 2020'." },
        { h: "What they cover", t: "Who arranges and pays for **carriage** and **insurance**, who handles **export and import clearance**, where delivery happens and **when risk** passes. Not covered: **ownership**, the **price** and payment, **remedies for breach** and the governing law." },
        { h: "Any mode of transport", t: "**EXW, FCA, CPT, CIP, DAP, DPU, DDP**. The other four (**FAS, FOB, CFR, CIF**) are for **sea and inland waterway** transport only." },
        { h: "EXW: least for the seller", t: "The seller puts the goods at the buyer's disposal at its premises or another named place, **not loaded** and **not cleared for export**. Risk passes then; the buyer pays loading, export clearance and everything after." },
        { h: "F rules: buyer carries", t: "The **buyer** contracts and pays for **main carriage**; the seller clears for export. Risk passes: **FCA** on handover to the buyer's carrier (the seller loads at its own premises), **FAS** alongside the ship, **FOB** on board." },
        { h: "C rules: two points", t: "The seller pays **carriage to the destination**; risk passes at shipment: **on board** (CFR, CIF) or on handover to the **first carrier** (CPT, CIP). Only **CIF** (minimum cover) and **CIP** (wider cover) add insurance, at **110%** of the price." },
        { h: "D rules: risk to the end", t: "Seller's risk and cost to the destination. **DAP**: ready for unloading; the buyer unloads unless the seller's carriage contract covers it. **DPU**: **unloaded** by the seller, uniquely. **DDP**: as DAP, but **cleared for import, duties paid**." },
        { h: "Customs", t: "The **seller** clears for **export** under every rule except **EXW**; the **buyer** clears for **import** and pays the duties under every rule except **DDP**. No rule obliges the buyer to insure." }
      ],
      visual: {
        kind: "compare", title: "The 11 rules: risk, carriage, clearance",
        cols: ["Risk passes", "Main carriage paid by", "Seller clears"],
        rows: [
          { h: "EXW", cells: ["At buyer's disposal, seller's premises", "Buyer", "Nothing"] },
          { h: "FCA", cells: ["Handed to the buyer's carrier", "Buyer", "Export"] },
          { h: "FAS, FOB", cells: ["Alongside ship (FAS), on board (FOB)", "Buyer", "Export"] },
          { h: "CFR, CIF", cells: ["On board at port of shipment", "Seller; CIF also insures", "Export"] },
          { h: "CPT, CIP", cells: ["Handed to the first carrier", "Seller; CIP also insures", "Export"] },
          { h: "DAP, DPU", cells: ["At destination; DPU once unloaded", "Seller", "Export"] },
          { h: "DDP", cells: ["At destination, ready for unloading", "Seller", "Export and import"] }
        ]
      },
      terms: [
        { t: "Incoterms", d: "Standard trade terms published by the ICC that set out sellers' and buyers' duties on delivery, costs, risk and customs." },
        { t: "Risk", d: "The burden of accidental loss of or damage to the goods; the party bearing it must still pay, or cannot claim, if the goods are lost." },
        { t: "Export clearance", d: "The customs formalities, licences and charges needed for goods to leave the seller's country." },
        { t: "Import clearance", d: "The customs formalities, duties and taxes needed for goods to enter the buyer's country." },
        { t: "Carrier", d: "The party that contracts to transport the goods by road, rail, sea, air or inland waterway." }
      ],
      example: {
        scenario: "Juniper Ceramics sells tiles 'CIF named destination port, Incoterms 2020'. The tiles are loaded on board at the port of shipment, then damaged in a storm at sea.",
        steps: [
          "Delivery: under CIF the seller delivers when the goods are on board at the port of shipment.",
          "Risk: passes to the buyer at that moment, before the storm.",
          "Costs: Juniper paid freight to the destination port and minimum insurance cover.",
          "Result: the buyer bears the loss and must still pay, but can claim on the insurance Juniper bought for it."
        ],
        answer: "The buyer bears the storm damage; the C rules split the point where risk passes from the point to which the seller pays."
      },
      traps: [
        { wrong: "Incoterms decide when ownership passes.", right: "They deal with risk, costs and duties; ownership is left to the contract and the law." },
        { wrong: "Under CIF, risk stays with the seller until arrival.", right: "Risk passes on board at the port of shipment; the seller just pays freight and insurance." },
        { wrong: "FOB can be used for air freight.", right: "FOB, FAS, CFR and CIF are for sea and inland waterway only." },
        { wrong: "Incoterms apply automatically to export sales.", right: "They apply only if the contract incorporates them." },
        { wrong: "Under DAP or DDP the seller unloads.", right: "Only DPU makes the seller unload; under DAP and DDP the buyer unloads, unless the seller's contract of carriage covers it." },
        { wrong: "Under CPT risk passes at the destination.", right: "It passes on handover to the first carrier, though the seller pays carriage to the destination." },
        { wrong: "Under EXW the seller clears for export.", right: "EXW is the one rule where the buyer clears for export." }
      ],
      check: {
        q: "Which Incoterms rule places the greatest obligations on the seller?",
        options: ["EXW", "FOB", "DDP"],
        answer: 2,
        why: "Under DDP the seller delivers at the named destination, cleared for import with duties paid."
      }
    }
  },
  questions: [
    // b1a: when the CISG applies
    {
      id: "b1a-01", o: "b1a", type: "mc", marks: 1, diff: 1,
      stem: "The CISG applies to contracts for the sale of goods between parties whose ________ are in different states.\nWhich words correctly complete this sentence?",
      options: ["places of business", "nationalities", "directors' home addresses"],
      answer: 0,
      wrong: { 1: "Nationality is expressly ignored in deciding whether the CISG applies.", 2: "Where directors live is irrelevant; the test is the parties' places of business." },
      why: "The CISG's basic test is that the parties' places of business are in different states, with a link to a Contracting State.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-02", o: "b1a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following sales is governed by the CISG, assuming its other conditions are met?",
      options: ["A sale of shares in a listed company", "A sale of looms to a textile mill", "A sale of foreign currency"],
      answer: 1,
      wrong: { 0: "Sales of stocks, shares and investment securities are expressly excluded.", 2: "Sales of money are expressly excluded." },
      why: "Looms are goods sold between businesses, an ordinary CISG sale. Shares are not goods for the CISG's purposes: it excludes sales of securities, negotiable instruments and money.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-03", o: "b1a", type: "mc", marks: 1, diff: 1,
      stem: "A seller with its only place of business in Contracting State A sells machine parts to a buyer whose only place of business is in Contracting State B. Does the CISG apply?",
      options: [
        "Yes, as both states are Contracting States",
        "No, unless both firms share one nationality",
        "No, because only states can be parties to it"
      ],
      answer: 0,
      wrong: { 1: "Nationality is ignored.", 2: "States join the Convention, but it governs contracts between private parties." },
      why: "Places of business in different Contracting States bring a sale of goods within the CISG.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-04", o: "b1a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following sales is excluded from the CISG?",
      options: ["A sale of an aircraft", "A sale of machine parts to a factory", "A sale of steel to a shipbuilder"],
      answer: 0,
      wrong: { 1: "A business sale of machine parts is an ordinary sale of goods within the CISG.", 2: "Steel bought to build a ship is ordinary goods; only the sale of a ship or vessel itself is excluded." },
      why: "Sales of ships, vessels, hovercraft or aircraft are among the sales the CISG lists as excluded, alongside sales by auction and of electricity.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-05", o: "b1a", type: "match", marks: 1, diff: 2,
      stem: "Does the CISG govern each of the following matters?",
      rows: [
        "How the contract is formed",
        "Whether the contract is valid",
        "When ownership of the goods passes"
      ],
      cols: ["Governed", "Left out"],
      answer: [0, 1, 1],
      why: "The CISG governs formation and the parties' rights and obligations. Validity and the effect on property in the goods are left to the applicable national law.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-06", o: "b1a", type: "mc", marks: 1, diff: 2,
      stem: "The CISG does not apply to the seller's liability for ________ caused by the goods to any person.\nWhich words correctly complete this sentence?",
      options: ["late delivery of the goods", "a shortfall in quantity", "death or personal injury"],
      answer: 2,
      wrong: { 0: "Late delivery is a breach of the seller's obligations, which the CISG governs.", 1: "Delivering the wrong quantity is non-conformity, which the CISG governs." },
      why: "Liability for death or personal injury is left to national law; the CISG deals with the parties' contractual rights and duties.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-07", o: "b1a", type: "mc", marks: 1, diff: 2,
      stem: "Kovacs Ltd orders 500 custom valves from a maker in another Contracting State and supplies most of the metal needed to make them. Is this a sale under the CISG?",
      options: [
        "Yes: every made-to-order deal is a sale",
        "No: the buyer gives most materials",
        "Yes: if the price is high enough"
      ],
      answer: 1,
      wrong: { 0: "Made-to-order goods are a sale only if the buyer does not supply a substantial part of the materials.", 2: "The price is irrelevant to this test." },
      why: "A contract for goods to be manufactured is not a sale under the CISG if the party ordering them supplies a substantial part of the materials.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-08", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Liesel Brandt buys a camera for family holidays from a dealer whose place of business is in another Contracting State. She told the dealer what the camera was for.\nDoes the CISG apply to the sale?",
      options: [
        "Yes: both states are Contracting States",
        "No: cameras are not goods",
        "Yes: unless the price is small",
        "No: a known personal-use purchase"
      ],
      answer: 3,
      wrong: { 0: "The basic test is met, but a listed exclusion takes the sale out.", 1: "A camera is plainly goods.", 2: "The CISG sets no minimum or maximum price." },
      why: "Goods bought for personal, family or household use are excluded unless the seller neither knew nor ought to have known of that use; here the dealer knew.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-09", o: "b1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the CISG's scope true or false?",
      rows: [
        "The parties' nationality is relevant to whether the CISG applies",
        "The CISG can apply where private international law leads to the law of a Contracting State",
        "A sale of electricity is excluded",
        "The CISG governs whether a contract is void for mistake"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Nationality is ignored, and validity (such as mistake) is left to national law. The CISG can apply through private international law, and electricity is an excluded sale.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-10", o: "b1a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements.\n1. Different places of business are disregarded if they do not appear from the contract, the parties' dealings or information disclosed before or at its conclusion.\n2. Two companies of the same nationality can be within the CISG if their places of business are in different Contracting States.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: nationality is ignored.", 1: "Statement 1 is also right: the international link must be apparent.", 3: "Both statements are right." },
      why: "A party must know the deal is international when it is made, and nationality plays no part: only places of business count.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-11", o: "b1a", type: "mr", marks: 2, diff: 2,
      stem: "Each sale is between firms with places of business in different Contracting States. Which TWO are excluded from the CISG?",
      options: [
        "A sale of a cargo ship",
        "A sale of wheat between two grain traders",
        "A sale of bonds and other investment securities",
        "A sale of computer servers to a bank",
        "A sale of bulk fertiliser to a farm business"
      ],
      answer: [0, 2],
      wrong: { 1: "Wheat sold between traders is an ordinary sale of goods.", 3: "Servers bought by a bank for its business are goods within the CISG.", 4: "Fertiliser bought for a business is within the CISG." },
      why: "Ships and vessels, and stocks, shares and investment securities, are on the CISG's list of excluded sales.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-12", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following sales is NOT excluded from the CISG?",
      options: [
        "A sale of a hovercraft",
        "A sale of raw cotton to a mill",
        "A sale of currency (money)",
        "A sale ordered by law on execution"
      ],
      answer: 1,
      wrong: { 0: "Ships, vessels, hovercraft and aircraft are excluded.", 2: "Money is excluded.", 3: "Sales on execution or otherwise by authority of law are excluded." },
      why: "Raw cotton sold to a mill is an ordinary commercial sale of goods, so the CISG can apply.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-13", o: "b1a", type: "mc", marks: 2, diff: 3,
      stem: "Rasmussen AG has its head office in State A and a branch in State B. The branch in State B negotiated a sale to a buyer whose only place of business is in State B, and will perform it. Both states are Contracting States.\nDoes the CISG apply?",
      options: [
        "No: the relevant place is in the buyer's state",
        "Yes: the head office is in another state",
        "Yes: any foreign office is enough",
        "No: firms with two offices are excluded"
      ],
      answer: 0,
      wrong: { 1: "The head office is not decisive; the closest place of business is.", 2: "A foreign office counts only if it is the place closest to the contract.", 3: "Firms with several places of business are covered; a rule picks the relevant one." },
      why: "Where a party has several places of business, the relevant one has the closest relationship to the contract and its performance. Here that is State B, so both parties are in one state.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-14", o: "b1a", type: "match", marks: 2, diff: 3,
      stem: "The parties' places of business are in different Contracting States. Can the CISG apply to each contract?",
      rows: [
        "A sale of factory machines, with installation by the seller a small part of the deal",
        "A contract mainly for the supply of labour, with a few parts",
        "A sale of steel bars between two firms"
      ],
      cols: ["The CISG can apply", "The CISG does not apply"],
      answer: [0, 1, 0],
      why: "The CISG does not apply where the main part of the supplier's obligations is labour or other services. A sale with a minor service element, and a plain sale of goods, are within it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-15", o: "b1a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is correct about the CISG's scope?",
      options: ["It applies only where both parties are incorporated companies", "It applies to all purchases made by private persons", "It does not ask whether the parties are companies or traders"],
      answer: 2,
      wrong: { 0: "The civil or commercial character of the parties is not taken into account.", 1: "Goods bought for personal, family or household use are excluded." },
      why: "The CISG ignores the civil or commercial character of the parties; it looks at their places of business and the kind of sale. Only consumer purchases are excluded, by their purpose.",
      rev: ['solve', 'fact']
    },
    // b1b: general rules
    {
      id: "b1b-01", o: "b1b", type: "mc", marks: 1, diff: 1,
      stem: "In interpreting the CISG, regard is had to its international character, the need for uniformity and the observance of ________ in international trade.\nWhich words correctly complete this sentence?",
      options: ["national custom", "good faith", "strict liability"],
      answer: 1,
      wrong: { 0: "The aim is uniform, international reading, not national custom.", 2: "Strict liability is not one of the interpretation aims." },
      why: "The CISG is to be read with regard to its international character, uniformity in its application and good faith in international trade.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-02", o: "b1b", type: "mc", marks: 1, diff: 1,
      stem: "Under the CISG, which of the following is correct about the form of a contract of sale?",
      options: ["It must be made or evidenced in writing", "It need not be in writing or any set form", "It must be signed by both parties before delivery"],
      answer: 1,
      wrong: { 0: "Freedom of form: no writing is needed unless a state's Article 96 declaration applies.", 2: "No signature or other formality is required." },
      why: "Freedom of form: a contract need not be made or evidenced in writing and may be proved by any means, including witnesses, unless an Article 96 declaration applies.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-03", o: "b1b", type: "mc", marks: 1, diff: 2,
      stem: "A question about a matter the CISG governs is not expressly settled in it. How is it decided first?",
      options: [
        "By the Convention's general principles",
        "By the national law of the court hearing it",
        "By whichever rule the seller prefers"
      ],
      answer: 0,
      wrong: { 1: "National law is used only if no general principle settles the question, and then the law chosen by private international law.", 2: "Neither party chooses the gap-filling rule." },
      why: "Gaps in matters the CISG governs are filled by its general principles; only failing those does the applicable national law step in.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-04", o: "b1b", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following does NOT bind the parties to a CISG contract?",
      options: ["A usage they have agreed to", "A practice they have established between themselves", "A local custom the seller could not know of"],
      answer: 2,
      wrong: { 0: "Parties are bound by any usage they have agreed to.", 1: "Practices the parties have established between themselves bind them." },
      why: "Parties are bound by agreed usages and their own practices. An unagreed usage binds only if they knew or ought to have known of it and it is widely known and regularly observed in their trade.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-05", o: "b1b", type: "match", marks: 1, diff: 3,
      stem: "How is each statement interpreted under the CISG?",
      rows: [
        "A statement whose special meaning the other party knew",
        "A statement whose intended meaning the other party could not have known"
      ],
      cols: ["By the maker's intent", "As a reasonable person would understand it"],
      answer: [0, 1],
      why: "Intent governs where the other party knew or could not have been unaware of it; otherwise the understanding of a reasonable person of the same kind in the same circumstances applies.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-06", o: "b1b", type: "mc", marks: 1, diff: 1,
      stem: "Under the CISG, the parties may ________ the application of the Convention to their contract.\nWhich word correctly completes this sentence?",
      options: ["exclude", "extend", "register"],
      answer: 0,
      wrong: { 1: "Parties cannot extend the CISG's scope by this rule; it lets them exclude or vary it.", 2: "No registration is needed or provided for." },
      why: "Freedom of contract: the parties may exclude the CISG or derogate from or vary most of its provisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-07", o: "b1b", type: "mc", marks: 1, diff: 2,
      stem: "Which usage binds the parties to a CISG contract even though they never expressly agreed to it?",
      options: [
        "Any usage of the seller's own country",
        "A widely known usage they ought to know",
        "A practice only the buyer has followed"
      ],
      answer: 1,
      wrong: { 0: "A national usage binds only if it meets the test: known or ought to be known, and widely observed in the trade.", 2: "One party's habit is not a practice established between them." },
      why: "Parties are taken to have agreed to usages they knew or ought to have known that are widely known and regularly observed in international trade of that type.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-08", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Jansen BV and Okoro Ltd have traded under the CISG for years. Jansen has always accepted Okoro's deliveries up to five days late without complaint. Their new contract says nothing on this.\nWhich statement best describes the position?",
      options: [
        "The practice binds only Jansen",
        "The practice binds only if written in the contract",
        "The practice is ignored, as the CISG's rules prevail",
        "The practice binds both parties"
      ],
      answer: 3,
      wrong: { 0: "A practice established between the parties binds both of them.", 1: "No writing is needed for a practice to bind.", 2: "Established practices bind the parties and so shape their obligations." },
      why: "Parties are bound by any practices they have established between themselves.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-09", o: "b1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the CISG true or false?",
      rows: [
        "In general, a contract under the CISG may be made orally",
        "The CISG must be read by the meaning its words have in the court's own country",
        "Where a party could not know the maker's intent, a statement is read as a reasonable person would understand it",
        "A gap in a matter the CISG governs is filled first by the national law of the court"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "No form is required, and the reasonable-person test applies where intent was not known. The CISG is read internationally, and its general principles fill gaps before national law.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-10", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. In interpreting a party's conduct, account may be taken of the negotiations and the parties' later conduct.\n2. The CISG gives no effect to practices the parties have set up between themselves.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: established practices bind the parties.", 2: "Statement 2 is wrong.", 3: "Statement 1 is right: all relevant circumstances count." },
      why: "All relevant circumstances are considered, including negotiations, practices, usages and later conduct, and practices between the parties bind them.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-11", o: "b1b", type: "mr", marks: 2, diff: 2,
      stem: "No declaration on form applies. Which TWO of the following statements about form under the CISG are correct?",
      options: [
        "A contract may be proved by any means, including witnesses",
        "Every contract must be signed by both parties",
        "For the CISG, writing includes telegram and telex",
        "A contract is void unless notarised",
        "Only written offers can take effect"
      ],
      answer: [0, 2],
      wrong: { 1: "No signature is required.", 3: "No notarisation or other formality is required.", 4: "Offers may be made orally." },
      why: "The CISG frees contracts from form requirements, allows proof by any means and defines writing to include telegram and telex.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-12", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT one of the matters the CISG says are to be regarded in interpreting it?",
      options: [
        "Its international character",
        "Uniformity in its application",
        "Protecting the weaker party",
        "Good faith in international trade"
      ],
      answer: 2,
      wrong: { 0: "International character is named.", 1: "The need to promote uniformity is named.", 3: "Good faith in international trade is named." },
      why: "The CISG's interpretation rule names its international character, uniformity in application and good faith; it says nothing about protecting a weaker party.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-13", o: "b1b", type: "mc", marks: 2, diff: 1,
      stem: "Adebayo Ltd and Ferreira SA have places of business in different Contracting States. Their sales contract states: 'The UN Convention on Contracts for the International Sale of Goods shall not apply to this contract.'\nWhat is the effect of this clause?",
      options: [
        "The CISG does not apply to their contract",
        "The clause is void, as the CISG is mandatory",
        "The CISG still applies to formation only",
        "A court must approve the exclusion first"
      ],
      answer: 0,
      wrong: { 1: "The CISG is not mandatory: parties may exclude it.", 2: "This clause excludes the whole Convention, not just part of it.", 3: "No court approval is needed." },
      why: "The parties may exclude the application of the CISG; their contract is then governed by the applicable national law.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-14", o: "b1b", type: "match", marks: 2, diff: 3,
      stem: "Under the CISG, may the parties agree to depart from each of the following?",
      rows: [
        "The time allowed to give notice of defects",
        "The rule that offers may be revoked",
        "A form requirement that applies because of a state's Article 96 declaration"
      ],
      cols: ["Parties may vary", "Parties may not vary"],
      answer: [0, 0, 1],
      why: "Parties may vary any provision except Article 12, which keeps a state's Article 96 writing requirement in force whatever the parties agree.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-15", o: "b1b", type: "mc", marks: 1, diff: 2,
      stem: "Under the CISG, a contract may be modified or terminated by ________.\nWhich words correctly complete this sentence?",
      options: ["the parties' agreement alone", "an agreement made in writing only", "an order of a court only"],
      answer: 0,
      wrong: { 1: "Freedom of form covers changes too; writing is needed only where the contract itself requires changes in writing.", 2: "The parties may change or end their contract themselves, without a court." },
      why: "Freedom of form extends to changes: mere agreement is enough to modify or terminate a contract, though a written clause requiring changes in writing must generally be respected.",
      rev: ['solve', 'fact']
    },
    // b1c: offers
    {
      id: "b1c-01", o: "b1c", type: "mc", marks: 1, diff: 1,
      stem: "Under the CISG, an offer becomes effective when it ________ the offeree.\nWhich word(s) correctly complete this sentence?",
      options: ["is sent to", "reaches", "is read by"],
      answer: 1,
      wrong: { 0: "Sending is not enough: until it arrives it can still be withdrawn.", 2: "The offeree need not read it; delivery to them or their place of business is enough." },
      why: "An offer takes effect when it reaches the offeree, which includes delivery to its place of business or mailing address.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-02", o: "b1c", type: "mc", marks: 1, diff: 1,
      stem: "Under the CISG, how is a proposal made to the public at large, such as an advertisement in a trade journal, generally treated?",
      options: ["As an offer to anyone who replies", "As an offer open for a reasonable time", "As an invitation to make offers"],
      answer: 2,
      wrong: { 0: "A proposal not addressed to specific persons is not an offer unless its maker clearly says so.", 1: "A general proposal is not an offer at all, so no period of being open arises." },
      why: "An offer must be addressed to one or more specific persons; general proposals are only invitations to make offers, unless the maker clearly indicates otherwise.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-03", o: "b1c", type: "mc", marks: 1, diff: 2,
      stem: "A CISG proposal is sufficiently definite if it indicates the goods and fixes, or provides a way to determine, the ________.\nWhich words correctly complete this sentence?",
      options: ["quantity and price", "delivery date and place", "method of payment"],
      answer: 0,
      wrong: { 1: "Delivery terms can be filled in by the CISG's own rules; they are not required.", 2: "Payment method is not part of the definiteness test." },
      why: "An offer is sufficiently definite if it indicates the goods and expressly or impliedly fixes or makes provision for determining the quantity and the price.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-04", o: "b1c", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following does NOT make a CISG offer irrevocable?",
      options: ["The offer states that it is irrevocable", "The offer was sent by registered post", "The offeree reasonably relied on it as irrevocable and acted on it"],
      answer: 1,
      wrong: { 0: "An offer that indicates it is irrevocable cannot be revoked.", 2: "Reasonable reliance on an offer as irrevocable, and acting on it, makes it irrevocable." },
      why: "An offer cannot be revoked if it indicates that it is irrevocable, or if the offeree reasonably relied on it as irrevocable and acted in reliance. The means of sending it does not matter.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-05", o: "b1c", type: "match", marks: 1, diff: 2,
      stem: "Match each description to the correct term.",
      rows: [
        "Stopping an offer before it reaches the offeree",
        "Cancelling an offer after it has reached the offeree"
      ],
      cols: ["Withdrawal", "Revocation"],
      answer: [0, 1],
      why: "Withdrawal stops an offer before it takes effect; revocation cancels an effective offer, and only until the offeree dispatches an acceptance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-06", o: "b1c", type: "mc", marks: 1, diff: 2,
      stem: "A revocable CISG offer may be revoked if the revocation reaches the offeree before it has ________ an acceptance.\nWhich word correctly completes this sentence?",
      options: ["drafted", "considered", "dispatched"],
      answer: 2,
      wrong: { 0: "Drafting an acceptance does not stop a revocation that arrives first.", 1: "Considering the offer does not protect the offeree." },
      why: "Once the offeree has dispatched an acceptance, the offer can no longer be revoked, even though the acceptance takes effect only on arrival.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-07", o: "b1c", type: "mc", marks: 1, diff: 1,
      stem: "When does an offeree's rejection end an offer under the CISG?",
      options: ["When the offeree decides", "When the rejection is sent", "When it reaches the offeror"],
      answer: 2,
      wrong: { 0: "A private decision has no effect until communicated.", 1: "A rejection takes effect on arrival, not on dispatch." },
      why: "An offer, even an irrevocable one, is terminated when a rejection reaches the offeror.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-08", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "On Monday, Marisol Duarte posts a written offer to a buyer abroad. On Tuesday she emails the buyer to withdraw it; the email arrives the same day. The letter arrives on Thursday.\nWhat is the position under the CISG?",
      options: [
        "Withdrawn: the email arrived first",
        "Open: only revocation is possible",
        "Still open until the buyer replies",
        "Void: email cannot cancel a letter"
      ],
      answer: 0,
      wrong: { 1: "Before an offer arrives, it can be withdrawn; revocation concerns offers already effective.", 2: "The offer never took effect, so there is nothing for the buyer to reply to.", 3: "Any means of communication may be used to withdraw an offer." },
      why: "An offer may be withdrawn if the withdrawal reaches the offeree before or at the same time as the offer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-09", o: "b1c", type: "match", marks: 2, diff: 3,
      stem: "Are the following statements about CISG offers true or false?",
      rows: [
        "An offer that says it is irrevocable can still be withdrawn if the withdrawal reaches the offeree before the offer",
        "A revocation is effective if it reaches the offeree after the offeree has dispatched an acceptance",
        "An irrevocable offer ends when the offeree's rejection reaches the offeror",
        "A proposal to a specific person is an offer even if it shows no intention to be bound"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Withdrawal works even for irrevocable offers, and a rejection ends any offer. Revocation is too late once an acceptance is dispatched, and an offer needs an intention to be bound.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-10", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the CISG.\n1. A proposal is an offer, even without any intention to be bound, if it is sufficiently definite.\n2. A catalogue sent to thousands of shops is an offer unless it says otherwise.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is wrong: an offer must show an intention to be bound.", 1: "Statement 2 is wrong: the rule is the other way round.", 2: "Both statements are wrong." },
      why: "An offer needs definiteness and an intention to be bound. A proposal to the public is only an invitation, unless its maker clearly indicates otherwise.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-11", o: "b1c", type: "mr", marks: 2, diff: 3,
      stem: "An offeror fixes a period for acceptance. Which TWO of the following statements about when that period starts are correct under the CISG?",
      options: [
        "A period set in a letter runs from its date, or the envelope's if undated",
        "A period set by telephone runs from when the offer reaches the offeree",
        "A period set in a letter runs from when the offeree opens it",
        "A period set by telephone runs from when the offeror dials",
        "A period set in a letter runs from its arrival at the offeree's office"
      ],
      answer: [0, 1],
      wrong: { 2: "For a letter the period runs from the date shown on it (or the envelope), not from opening.", 3: "For instant means the period runs from arrival, not from dialling.", 4: "For a letter the start is the date shown on it, not its arrival." },
      why: "For a letter the period runs from the date shown on it or, failing that, on the envelope; for telephone and other instant means, from when the offer reaches the offeree.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-12", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT end an offer under the CISG?",
      options: [
        "A rejection reaching the offeror",
        "A timely revocation of a revocable offer",
        "The time fixed for acceptance running out",
        "A day of silence in a week-long offer"
      ],
      answer: 3,
      wrong: { 0: "A rejection ends the offer when it reaches the offeror.", 1: "An effective revocation ends the offer.", 2: "The offer lapses when the fixed time passes." },
      why: "Silence during the acceptance period has no effect: the offer stays open until it lapses, is rejected or is effectively revoked.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-13", o: "b1c", type: "mc", marks: 2, diff: 3,
      stem: "Tarvin Metals offers to supply steel to Hollis Engineering at a stated price, knowing Hollis needs a firm price for a bid it must submit within two weeks. Hollis reasonably treats the offer as firm and uses the price in its bid. Five days later, before Hollis accepts, Tarvin revokes.\nIs the revocation effective?",
      options: [
        "Yes: Hollis had not yet accepted",
        "No: Hollis reasonably relied and acted on it",
        "Yes: any offer may be revoked before acceptance",
        "No: every CISG offer is irrevocable"
      ],
      answer: 1,
      wrong: { 0: "Revocation before acceptance is normally possible, but not for an offer the offeree reasonably relied on.", 2: "Irrevocable offers are the exception to this rule.", 3: "Most CISG offers can be revoked until an acceptance is dispatched." },
      why: "An offer cannot be revoked if it was reasonable for the offeree to rely on it as irrevocable and the offeree acted in reliance on it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-14", o: "b1c", type: "match", marks: 2, diff: 2,
      stem: "Under the CISG, has the offer reached the offeree in each case?",
      rows: [
        "It is spoken to the offeree in a telephone call",
        "It is delivered to the offeree's place of business while the manager is away",
        "It is posted but lost before delivery"
      ],
      cols: ["Has reached", "Has not reached"],
      answer: [0, 0, 1],
      why: "A communication reaches the offeree when made orally to it or delivered to it, its place of business or mailing address. A lost letter never reaches it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-15", o: "b1c", type: "mc", marks: 1, diff: 2,
      stem: "Under the CISG, when must an oral offer be accepted, unless the circumstances indicate otherwise?",
      options: ["Immediately", "Within a reasonable time", "Within seven days"],
      answer: 0,
      wrong: { 1: "A reasonable time applies where an offer is not oral and fixes no time.", 2: "The CISG sets no fixed number of days for accepting an oral offer." },
      why: "The CISG provides that an oral offer must be accepted immediately unless the circumstances show that more time was intended.",
      rev: ['solve', 'fact']
    },
    // b1d: acceptance
    {
      id: "b1d-01", o: "b1d", type: "mc", marks: 1, diff: 1,
      stem: "Under the CISG, ________ or inactivity does not in itself amount to acceptance.\nWhich word correctly completes this sentence?",
      options: ["conduct", "silence", "performance"],
      answer: 1,
      wrong: { 0: "Conduct indicating assent can be an acceptance.", 2: "Performing an act such as dispatching the goods can be an acceptance where allowed." },
      why: "Acceptance needs a statement or conduct indicating assent; silence or inactivity is not enough in itself.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-02", o: "b1d", type: "mc", marks: 1, diff: 1,
      stem: "Under the CISG, when does an acceptance sent by post take effect?",
      options: ["When it is posted", "When the offeror has read and noted it", "When it reaches the offeror"],
      answer: 2,
      wrong: { 0: "The CISG has no posting rule: acceptance takes effect on reaching the offeror.", 1: "Reaching the offeror is enough; the offeror need not have read it." },
      why: "A CISG acceptance becomes effective when the indication of assent reaches the offeror, within the time fixed or a reasonable time.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-03", o: "b1d", type: "mc", marks: 1, diff: 1,
      stem: "Under the CISG, when is a contract concluded?",
      options: ["When the offer is first made", "When acceptance takes effect", "When the goods are delivered"],
      answer: 1,
      wrong: { 0: "An offer alone makes no contract.", 2: "Delivery is performance of a contract already made." },
      why: "A contract is concluded at the moment an acceptance of an offer becomes effective.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-04", o: "b1d", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT an acceptance under the CISG?",
      options: ["A statement indicating assent", "Conduct indicating assent", "Silence alone"],
      answer: 2,
      wrong: { 0: "A statement by the offeree indicating assent is an acceptance.", 1: "Conduct indicating assent, such as dispatching goods, can be an acceptance." },
      why: "A statement made by, or other conduct of, the offeree indicating assent is an acceptance. Silence or inactivity does not in itself amount to acceptance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-05", o: "b1d", type: "match", marks: 1, diff: 1,
      stem: "Is each reply an acceptance or a counter-offer under the CISG?",
      rows: [
        "A reply accepting but changing the delivery date",
        "A reply accepting the offer's exact terms"
      ],
      cols: ["Acceptance", "Counter-offer"],
      answer: [1, 0],
      why: "Time of delivery is a material term, so changing it makes the reply a rejection and counter-offer. A reply on the exact terms is an acceptance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-06", o: "b1d", type: "mc", marks: 1, diff: 2,
      stem: "A late acceptance is still effective as an acceptance if the offeror ________ tells the offeree that it treats it as effective.\nWhich words correctly complete this sentence?",
      options: ["within one year", "in a notarised letter", "without delay"],
      answer: 2,
      wrong: { 0: "The offeror must act without delay, not within a long period.", 1: "No formality is needed; an oral message or a notice is enough." },
      why: "A late acceptance works if the offeror without delay informs the offeree orally, or dispatches a notice, that it treats it as effective.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-07", o: "b1d", type: "mc", marks: 1, diff: 3,
      stem: "An offer allows the buyer to accept by paying the price, without giving notice. When does the acceptance take effect under the CISG?",
      options: ["When the payment is made", "When the offeror learns of it", "When the goods arrive"],
      answer: 0,
      wrong: { 1: "Where acceptance by an act without notice is allowed, the offeror need not learn of it first.", 2: "Arrival of the goods is later performance." },
      why: "Where the offer, practices or usage let the offeree accept by an act without notice, acceptance takes effect when the act is performed, within the time allowed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-08", o: "b1d", type: "mc", marks: 2, diff: 2,
      stem: "Selin Aydin's firm offers to sell 2,000 bags of rice for collection from its port warehouse. The buyer replies: 'We accept, but you must deliver to our inland factory instead.'\nWhat is the effect of the reply under the CISG?",
      options: [
        "A contract on the seller's terms",
        "A counter-offer, which ends the offer",
        "A contract on the buyer's terms",
        "An acceptance the seller must reject in writing"
      ],
      answer: 1,
      wrong: { 0: "The reply does not accept the offer as it stands.", 2: "A counter-offer needs its own acceptance before any contract exists.", 3: "Only immaterial changes become part of a contract unless rejected; this change is material." },
      why: "The place of delivery is a material term, so the reply is a rejection and a counter-offer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-09", o: "b1d", type: "match", marks: 2, diff: 3,
      stem: "Are the following statements about CISG acceptances true or false?",
      rows: [
        "An acceptance may be withdrawn if the withdrawal reaches the offeror before or when the acceptance would take effect",
        "If the offeror does not object to immaterial new terms, the contract is on the offer's terms alone",
        "A reply with immaterial new terms is an acceptance unless the offeror objects without undue delay",
        "A new term on how disputes will be settled is treated as immaterial"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Acceptances can be withdrawn like offers, and immaterial changes give an acceptance unless promptly objected to. The contract then includes the changes, and dispute-settlement terms are material.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-10", o: "b1d", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements about the CISG.\n1. If a letter with a late acceptance shows it would have arrived in time had transmission been normal, it is effective unless the offeror promptly says the offer has lapsed.\n2. Silence or inactivity alone does not amount to acceptance.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right.", 1: "Statement 1 is also right: a delayed letter can still be effective.", 3: "Both statements are right." },
      why: "A letter delayed in transit works as an acceptance unless the offeror promptly treats the offer as lapsed, and silence alone is not acceptance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-11", o: "b1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about CISG acceptances are correct?",
      options: [
        "It takes effect once the offeree posts it",
        "It takes effect when assent reaches the offeror",
        "It takes effect when the offeree decides",
        "Silence alone is not an acceptance",
        "It needs the offeror's confirming reply"
      ],
      answer: [1, 3],
      wrong: { 0: "The CISG has no posting rule.", 2: "An uncommunicated decision has no effect.", 4: "No confirmation is needed; the contract is made when acceptance takes effect." },
      why: "Acceptance takes effect when the indication of assent reaches the offeror, and silence or inactivity alone is not acceptance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-12", o: "b1d", type: "mc", marks: 2, diff: 2,
      stem: "A buyer replies to a CISG offer, purporting to accept. Which of the following changes is NOT treated as materially altering the offer?",
      options: [
        "A change to the quantity",
        "A change to the time of delivery",
        "A change to how disputes are settled",
        "Asking for an order number on the invoice"
      ],
      answer: 3,
      wrong: { 0: "Quantity is listed as material.", 1: "Time of delivery is listed as material.", 2: "Settlement of disputes is listed as material." },
      why: "The CISG treats terms on price, payment, quality, quantity, delivery, liability and disputes as material. An order number on an invoice touches none of these.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-13", o: "b1d", type: "mc", marks: 2, diff: 2,
      stem: "Oyelaran Ltd's offer said acceptance must reach it by 1 June. The buyer's acceptance, posted late, arrives on 4 June. That day Oyelaran telephones the buyer to say it treats the acceptance as effective.\nWhat is the position under the CISG?",
      options: [
        "A contract is formed",
        "A contract only if the buyer confirms in writing",
        "No contract: the acceptance was late",
        "A new offer that the buyer must accept"
      ],
      answer: 0,
      wrong: { 1: "No written confirmation is required.", 2: "A late acceptance can still work if the offeror promptly treats it as effective.", 3: "The late acceptance itself becomes effective; no new offer is needed." },
      why: "A late acceptance is effective if the offeror without delay informs the offeree orally, or by notice, that it treats it as effective.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-14", o: "b1d", type: "match", marks: 2, diff: 3,
      stem: "When does each acceptance take effect under the CISG?",
      rows: [
        "An acceptance sent by email",
        "Dispatching the goods, where the offer allows acceptance by that act without notice",
        "An acceptance sent by letter"
      ],
      cols: ["When it reaches the offeror", "When the act is performed"],
      answer: [0, 1, 0],
      why: "Communicated acceptances take effect when they reach the offeror. Where acceptance by an act without notice is allowed, it takes effect when the act is performed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-15", o: "b1d", type: "mc", marks: 1, diff: 1,
      stem: "Pia's firm receives an offer from a CISG seller. Pia decides to accept but tells no one and does nothing.\nWhich of the following is correct?",
      options: ["No contract is formed: no assent reached the seller", "A contract was formed when Pia decided to accept", "A contract is formed once the time for acceptance ends"],
      answer: 0,
      wrong: { 1: "A private decision is not an indication of assent and never reaches the offeror.", 2: "Silence or inactivity does not in itself amount to acceptance." },
      why: "Acceptance needs an indication of assent, by statement or conduct, that reaches the offeror, so an uncommunicated decision forms no contract.",
      rev: ['solve', 'fact']
    },
    // b1e: ICC Incoterms
    {
      id: "b1e-01", o: "b1e", type: "mc", marks: 1, diff: 1,
      stem: "Incoterms are standard trade terms published by ________.\nWhich word(s) correctly complete this sentence?",
      options: ["UNCITRAL", "the ICC", "the WTO"],
      answer: 1,
      wrong: { 0: "UNCITRAL drafted the CISG and the arbitration Model Law, not Incoterms.", 2: "The WTO deals with trade rules between governments." },
      why: "The International Chamber of Commerce publishes the Incoterms rules; the current edition is Incoterms 2020.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-02", o: "b1e", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following do Incoterms NOT deal with?",
      options: ["When risk in the goods passes", "When ownership of the goods passes", "Who pays the costs of carrying the goods"],
      answer: 1,
      wrong: { 0: "Fixing when risk passes is a core function of every Incoterms rule.", 2: "Incoterms allocate costs such as carriage between seller and buyer." },
      why: "Incoterms deal with delivery, costs, risk and duties such as customs clearance. Transfer of ownership is left to the contract and the applicable law.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-03", o: "b1e", type: "mc", marks: 1, diff: 1,
      stem: "Which Incoterms rule places the least obligation on the seller?",
      options: ["DDP", "CIF", "EXW"],
      answer: 2,
      wrong: { 0: "DDP is the opposite: the seller delivers at the destination, cleared for import.", 1: "Under CIF the seller pays freight and insurance to the destination port." },
      why: "Under EXW the seller just makes the goods available at its premises or another named place, not loaded and not cleared for export.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-04", o: "b1e", type: "mc", marks: 1, diff: 1,
      stem: "Under which Incoterms rule must the seller take out insurance for the buyer?",
      options: ["CIP", "FOB", "FCA"],
      answer: 0,
      wrong: { 1: "Under FOB the seller has no duty to insure; the buyer arranges carriage and any insurance.", 2: "Under FCA the seller hands the goods to the buyer's carrier and has no duty to insure." },
      why: "CIF and CIP are the only rules that oblige the seller to insure; CIP requires the higher level of cover.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-05", o: "b1e", type: "match", marks: 1, diff: 2,
      stem: "For which mode of transport may each Incoterms rule be used?",
      rows: ["FOB", "DAP", "CPT"],
      cols: ["Sea and inland waterway only", "Any mode of transport"],
      answer: [0, 1, 1],
      why: "FAS, FOB, CFR and CIF are for sea and inland waterway; the other seven rules, including DAP and CPT, suit any mode.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-06", o: "b1e", type: "mc", marks: 1, diff: 1,
      stem: "Under FOB, risk passes to the buyer when the goods are ________ at the named port of shipment.\nWhich words correctly complete this sentence?",
      options: ["on board the vessel", "handed to the first carrier", "placed alongside the ship"],
      answer: 0,
      wrong: { 1: "Handover to the first carrier is the delivery point under CPT and CIP.", 2: "Alongside the ship is the delivery point under FAS." },
      why: "Free On Board: the seller delivers, and risk passes, when the goods are on board the vessel the buyer nominated.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-07", o: "b1e", type: "mc", marks: 1, diff: 2,
      stem: "Under which Incoterms rule must the seller unload the goods at the named place of destination?",
      options: ["DAP", "DDP", "DPU"],
      answer: 2,
      wrong: { 0: "Under DAP the goods are delivered ready for unloading; the buyer unloads.", 1: "Under DDP the goods are delivered ready for unloading, though cleared for import." },
      why: "DPU, Delivered at Place Unloaded, is the only Incoterms rule that requires the seller to unload at the destination.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-08", o: "b1e", type: "mc", marks: 2, diff: 2,
      stem: "Halvorsen Foods sells canned fish 'CIF named destination port, Incoterms 2020'. After the cans are loaded on board at the port of shipment, they are damaged by seawater during the voyage.\nWho bears the risk of the damage?",
      options: [
        "The seller: it paid the freight",
        "The seller: it took out the cover",
        "Shared equally by both parties",
        "The buyer: risk passed on loading"
      ],
      answer: 3,
      wrong: { 0: "Paying freight to the destination does not keep the risk with the seller.", 1: "The seller insures for the buyer's benefit; it does not bear the risk.", 2: "Incoterms do not split risk; it passes at a single point." },
      why: "Under CIF the seller delivers, and risk passes, when the goods are on board at shipment. The buyer bears the loss but can claim on the insurance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-09", o: "b1e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about Incoterms true or false?",
      rows: [
        "Under EXW, the seller must load the goods onto the buyer's vehicle",
        "Incoterms apply to a contract only if the parties incorporate them",
        "Incoterms set the price the buyer must pay",
        "Under DDP, the seller clears the goods for import"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Incoterms apply only by agreement, and under DDP the seller handles import clearance. Under EXW the seller does not load, and Incoterms never fix the price.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-10", o: "b1e", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements.\n1. Under the C rules, the seller pays for carriage to the destination, but risk passes at shipment or on handover to the first carrier.\n2. Under the D rules, risk passes when the goods are delivered at the named destination.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right.", 1: "Statement 1 is also right: the C rules split cost and risk.", 3: "Both statements are right." },
      why: "C rules have two critical points: risk passes at shipment, cost runs to destination. Under D rules the seller bears risk until delivery at the destination.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-11", o: "b1e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following do Incoterms leave to the rest of the contract or to the applicable law?",
      options: [
        "When ownership of the goods passes",
        "Who pays for main carriage",
        "When risk passes to the buyer",
        "Remedies for breach of contract",
        "Who handles export clearance"
      ],
      answer: [0, 3],
      wrong: { 1: "Incoterms allocate carriage costs.", 2: "Incoterms fix when risk passes.", 4: "Incoterms say who clears goods for export." },
      why: "Incoterms deal with delivery, costs, risk and duties such as customs. Transfer of ownership and remedies for breach are outside them.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-12", o: "b1e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT one of the Incoterms 2020 rules?",
      options: ["FCA", "DPU", "DAT", "CIP"],
      answer: 2,
      wrong: { 0: "FCA (Free Carrier) is an Incoterms 2020 rule.", 1: "DPU (Delivered at Place Unloaded) is an Incoterms 2020 rule.", 3: "CIP (Carriage and Insurance Paid To) is an Incoterms 2020 rule." },
      why: "DAT (Delivered at Terminal) appeared in Incoterms 2010; Incoterms 2020 replaced it with DPU, which allows any place of unloading.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-13", o: "b1e", type: "mc", marks: 2, diff: 3,
      stem: "Brennan Tools sells drills 'FCA Brennan's factory, Incoterms 2020'. The buyer's nominated carrier collects the goods from the factory.\nWhich statement is correct?",
      options: [
        "The buyer loads the goods and clears them for export",
        "Brennan loads the goods and clears them for export",
        "Brennan pays main carriage to the buyer's country",
        "Brennan must insure the goods in transit"
      ],
      answer: 1,
      wrong: { 0: "Where delivery is at the seller's premises under FCA, the seller loads and clears for export.", 2: "Under FCA the buyer arranges and pays main carriage.", 3: "FCA imposes no duty on the seller to insure." },
      why: "Under FCA at the seller's premises, delivery is made when the goods are loaded on the buyer's carrier's vehicle; the seller also clears them for export.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-14", o: "b1e", type: "match", marks: 2, diff: 2,
      stem: "Under each Incoterms rule, who clears the goods for import?",
      rows: ["EXW", "FOB", "DAP", "DDP"],
      cols: ["The seller", "The buyer"],
      answer: [1, 1, 1, 0],
      why: "The buyer clears for import under every rule except DDP, where the seller delivers cleared for import with duties paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-15", o: "b1e", type: "mc", marks: 1, diff: 2,
      stem: "Under Incoterms 2020, which of the following is correct about the minimum insurance the seller must buy?",
      options: ["CIF and CIP require the same minimum cover", "CIF requires wider cover than CIP", "CIP requires wider cover than CIF"],
      answer: 2,
      wrong: { 0: "Incoterms 2020 raised the minimum cover for CIP, while CIF kept the lower minimum.", 1: "It is the other way round: CIP needs the wider cover." },
      why: "Under Incoterms 2020, CIP requires wide cover (Institute Cargo Clauses (A)), while CIF requires only the minimum (Clauses (C)), unless the parties agree otherwise.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-16", o: "b1e", type: "mc", marks: 1, diff: 1,
      stem: "Under EXW, the ________ is responsible for clearing the goods for export.\nWhich word correctly completes this sentence?",
      options: ["seller", "carrier", "buyer"],
      answer: 2,
      wrong: { 0: "The seller clears for export under every rule except EXW, the one exception.", 1: "The carrier only transports the goods; customs duties fall on a party to the sale." },
      why: "EXW puts the least on the seller: the goods are made available unloaded and not cleared, so the buyer handles export clearance, with the seller's help if asked.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-17", o: "b1e", type: "mc", marks: 1, diff: 1,
      stem: "A seller on FAS terms has delivered once the goods sit ________ the ship the buyer named at the port of shipment.\nWhich word(s) correctly complete this sentence?",
      options: ["on board", "unloaded from", "alongside"],
      answer: 2,
      wrong: { 0: "On board is the delivery point under FOB, the neighbouring F rule.", 1: "Unloading at the end of the voyage is a destination point, as under DPU." },
      why: "FAS means Free Alongside Ship: the seller delivers, and risk passes, when the goods are alongside the buyer's vessel at the port of shipment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-18", o: "b1e", type: "mc", marks: 1, diff: 2,
      stem: "Moravec Glass sells vases 'DAP buyer's warehouse, Incoterms 2020'. Nothing else in the contract deals with customs. Who must pay the import duties?",
      options: ["Moravec Glass", "The buyer", "The carrier"],
      answer: 1,
      wrong: { 0: "The seller pays import duties only under DDP, not DAP.", 2: "The carrier is not a party to the sale and has no duty to pay duties." },
      why: "Under DAP the seller bears risk and cost to the named place, but the buyer clears the goods for import and pays the duties.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-19", o: "b1e", type: "mc", marks: 1, diff: 2,
      stem: "Under CPT, risk passes to the buyer when the goods are handed to ________.\nWhich words correctly complete this sentence?",
      options: ["the first carrier", "the last carrier", "the buyer at the destination"],
      answer: 0,
      wrong: { 1: "Risk does not wait for the last leg of a journey with several carriers.", 2: "Risk at the destination is the D rules' pattern; CPT is a C rule." },
      why: "Under CPT the seller pays carriage to the named destination, but risk passes on handover to the first carrier: the C rules' two critical points.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-20", o: "b1e", type: "mc", marks: 1, diff: 1,
      stem: "Under which Incoterms rule must the seller pay freight to the destination port but does NOT have to insure the goods?",
      options: ["CIF", "FOB", "CFR"],
      answer: 2,
      wrong: { 0: "CIF adds insurance to CFR: the seller must insure.", 1: "Under FOB the buyer, not the seller, pays freight." },
      why: "CFR (Cost and Freight): the seller pays carriage to the port of destination, with risk passing on board at shipment, and has no duty to insure.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-21", o: "b1e", type: "mc", marks: 1, diff: 3,
      stem: "Under CIF, Incoterms 2020, the seller's insurance must cover at least ________ of the price in the contract.\nWhich figure correctly completes this sentence?",
      options: ["100%", "110%", "120%"],
      answer: 1,
      wrong: { 0: "Cover for the price alone is below the minimum, which adds 10%.", 2: "The minimum is the price plus 10%, not 20%; more cover is possible only if agreed." },
      why: "Under CIF (and CIP) the minimum insurance is the contract price plus 10%, that is 110%, in the currency of the contract.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-22", o: "b1e", type: "mc", marks: 1, diff: 2,
      stem: "Under which Incoterms rule does risk pass at the named destination, with the goods ready for unloading but not cleared for import?",
      options: ["DAP", "CPT", "DDP"],
      answer: 0,
      wrong: { 1: "Under CPT risk passes on handover to the first carrier, not at the destination.", 2: "Under DDP the goods are also cleared for import with duties paid." },
      why: "DAP (Delivered at Place): delivery and risk pass at the named destination, on the arriving vehicle ready for unloading; the buyer clears for import.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-23", o: "b1e", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following Incoterms rules does NOT require the seller to contract for the main carriage?",
      options: ["CPT", "DAP", "FCA"],
      answer: 2,
      wrong: { 0: "CPT is a C rule: the seller contracts and pays for carriage to the destination.", 1: "DAP is a D rule: the seller carries the goods to the named destination." },
      why: "Under the F rules (FCA, FAS, FOB) the buyer contracts for main carriage; under the C and D rules the seller does.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-24", o: "b1e", type: "mc", marks: 1, diff: 1,
      stem: "Pellworth Ltd agrees to buy goods 'FOB named port of shipment, Incoterms 2020'. Who must contract for carriage from that port?",
      options: ["Pellworth, as buyer", "The seller", "The port authority"],
      answer: 0,
      wrong: { 1: "Contracting for carriage is the seller's duty under the C and D rules, not FOB.", 2: "The port authority is not a party to the sale contract." },
      why: "FOB is an F rule: the buyer nominates the vessel and contracts and pays for carriage; the seller delivers on board and clears for export.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-25", o: "b1e", type: "mc", marks: 1, diff: 2,
      stem: "Under FCA at a named place other than the seller's premises, the seller delivers when the goods, on its own vehicle and ready for unloading, are placed at the disposal of ________.\nWhich words correctly complete this sentence?",
      options: ["the buyer's carrier", "the buyer's bank", "customs at the border"],
      answer: 0,
      wrong: { 1: "Banks deal with payment, not delivery of the goods.", 2: "FCA delivery is to the carrier, and the seller clears for export before that." },
      why: "Under FCA away from the seller's premises, delivery is complete when the goods, ready for unloading on the seller's vehicle, are at the disposal of the buyer's carrier.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-26", o: "b1e", type: "mc", marks: 1, diff: 2,
      stem: "Goods sold 'CFR named destination port, Incoterms 2020' are lost at sea after loading. Who bears the risk of the loss?",
      options: ["The seller", "The buyer", "The carrier"],
      answer: 1,
      wrong: { 0: "Paying freight to the destination port does not keep the risk with the seller.", 2: "Any claim against the carrier is separate; between seller and buyer the risk is the buyer's." },
      why: "Under CFR the seller delivers, and risk passes, when the goods are on board at the port of shipment, so loss at sea falls on the buyer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-27", o: "b1e", type: "mc", marks: 1, diff: 1,
      stem: "Which of these Incoterms rules may NOT be used for goods sent by air?",
      options: ["CFR", "CIP", "DAP"],
      answer: 0,
      wrong: { 1: "CIP suits any mode of transport, including air.", 2: "DAP suits any mode of transport, including air." },
      why: "CFR is one of the four sea and inland waterway rules (FAS, FOB, CFR, CIF); the other seven suit any mode.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-28", o: "b1e", type: "mc", marks: 2, diff: 2,
      stem: "Ingrid Solberg's company sells a press 'DPU buyer's factory, Incoterms 2020'. On arrival at the factory, the crane the seller hired drops the press while unloading it.\nWho bears the risk of the damage?",
      options: [
        "The buyer: risk passed on arrival at the factory",
        "The buyer: risk passed when the press was shipped",
        "The seller: risk passes only once unloaded",
        "The seller, but only for its own negligence"
      ],
      answer: 2,
      wrong: { 0: "Arrival ready for unloading is the DAP point; DPU goes one step further.", 1: "Risk at shipment is the C rules' pattern, not a D rule's.", 3: "Risk does not depend on fault: the seller bears accidental loss until delivery." },
      why: "Under DPU the seller delivers, and risk passes, only when the goods are unloaded and placed at the buyer's disposal at the named destination.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-29", o: "b1e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the D rules true or false?",
      rows: [
        "Under DAP, the seller bears the risk until the goods reach the named destination",
        "Under DPU, the buyer unloads the goods at the destination",
        "Under DDP, the seller pays the import duties",
        "Under DAP, the seller clears the goods for import"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Under all D rules risk stays with the seller until delivery at the destination. DPU is the rule where the seller unloads, and only DDP puts import clearance and duties on the seller.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-30", o: "b1e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about Incoterms 2020.\n1. Under FOB, the buyer must clear the goods for export.\n2. Under FAS, risk passes when the goods are placed alongside the ship.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: under FOB the seller clears for export; only EXW leaves it to the buyer.", 2: "Statement 1 is wrong, as the seller clears for export under FOB.", 3: "Statement 2 is right: FAS delivery is alongside the ship." },
      why: "The seller clears for export under every rule except EXW, so statement 1 is wrong. Under FAS the seller delivers, and risk passes, alongside the buyer's vessel.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-31", o: "b1e", type: "mr", marks: 2, diff: 2,
      stem: "Under which TWO Incoterms rules does risk pass when the goods are on board at the port of shipment, while the seller pays freight to the destination port?",
      options: ["CFR", "FOB", "CIF", "CPT", "DAP"],
      answer: [0, 2],
      wrong: { 1: "Under FOB risk passes on board, but the buyer pays the freight.", 3: "Under CPT risk passes on handover to the first carrier, not on board a vessel.", 4: "Under DAP risk passes at the destination." },
      why: "CFR and CIF are the sea C rules: the seller pays freight to the destination port, yet risk passes when the goods are on board at shipment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-32", o: "b1e", type: "match", marks: 2, diff: 3,
      stem: "Under each contract, where does risk pass to the buyer?",
      rows: ["FAS named port of shipment", "CPT named destination", "DPU named destination", "EXW seller's warehouse"],
      cols: ["At the seller's warehouse", "Alongside the ship", "On handover to the first carrier", "Unloaded at the destination"],
      answer: [1, 2, 3, 0],
      why: "FAS delivers alongside the ship; CPT on handover to the first carrier; DPU once unloaded at the destination; EXW when the goods are at the buyer's disposal at the seller's premises.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-33", o: "b1e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a duty of the seller under CIP, Incoterms 2020?",
      options: [
        "Contracting for carriage to the named destination",
        "Insuring the goods with wide (ICC A) cover",
        "Clearing the goods for export",
        "Clearing the goods for import"
      ],
      answer: 3,
      wrong: { 0: "CIP is a C rule: the seller contracts for carriage to the destination.", 1: "CIP requires the seller to insure, at the higher level set in 2020.", 2: "The seller clears for export under every rule except EXW." },
      why: "Import clearance falls on the buyer under every rule except DDP. Under CIP the seller pays carriage and insurance and clears for export.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-34", o: "b1e", type: "mc", marks: 2, diff: 3,
      stem: "Darius Petrov's firm buys parts 'EXW seller's factory, Incoterms 2020'. When its truck arrives, the parts have not been cleared for export, and Darius says the seller should have done this.\nWho must carry out export clearance?",
      options: [
        "The seller, as under every Incoterms rule",
        "The seller, because the goods leave its country",
        "Darius's firm, though the seller must assist",
        "Darius's firm's carrier, at the seller's cost"
      ],
      answer: 2,
      wrong: { 0: "EXW is the one exception to the seller's export clearance duty.", 1: "Where the goods leave from does not decide it; the chosen rule does.", 3: "The carrier has no clearance duty under the sale, and the cost is not the seller's." },
      why: "Under EXW the buyer carries out export clearance at its own risk and cost; the seller must help, at the buyer's request, with information and documents.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-35", o: "b1e", type: "mr", marks: 2, diff: 2,
      stem: "Under which TWO Incoterms rules does the buyer contract and pay for the main carriage?",
      options: ["FCA", "CPT", "FOB", "DAP", "CIF"],
      answer: [0, 2],
      wrong: { 1: "CPT is a C rule: the seller pays carriage to the destination.", 3: "DAP is a D rule: the seller carries the goods to the destination.", 4: "CIF is a C rule: the seller pays freight and insurance." },
      why: "Under the F rules (FCA, FAS, FOB) the buyer arranges main carriage; under the C and D rules the seller does.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-36", o: "b1e", type: "mc", marks: 2, diff: 3,
      stem: "Ottoline Weaving sells rugs 'CPT buyer's warehouse, Incoterms 2020'. A road haulier Ottoline hired collects the rugs and takes them to a port, where they are shipped. The rugs are lost at sea.\nWho bears the loss?",
      options: [
        "Ottoline, who paid carriage to the buyer's warehouse",
        "The buyer, but only from loading on the ship",
        "Ottoline, as CPT is for sea transport only",
        "The buyer: risk passed on handover to the haulier"
      ],
      answer: 3,
      wrong: { 0: "Paying carriage to the destination does not keep the risk with the seller under a C rule.", 1: "Loading on board is the CFR and CIF point; CPT uses the first carrier.", 2: "CPT suits any mode of transport, including a road and sea journey." },
      why: "Under CPT, unless agreed otherwise, risk passes when the goods are handed to the first carrier, here the road haulier, so the loss at sea is the buyer's.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-37", o: "b1e", type: "match", marks: 2, diff: 3,
      stem: "Goods are sold 'DDP buyer's premises, Incoterms 2020'. The contract of sale adds nothing on costs, and the seller's contract of carriage ends with the goods on the arriving truck, not unloaded. Does the seller bear each of the following?",
      rows: ["Import duties and taxes", "Unloading at the buyer's premises", "Risk during the main carriage", "Export clearance"],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 0],
      why: "DDP puts the most on the seller: risk and carriage to the destination, export and import clearance and the duties. The goods are delivered ready for unloading, and the seller's carriage contract does not cover unloading, so the buyer unloads.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-38", o: "b1e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about the C rules (CFR, CIF, CPT, CIP) is NOT correct?",
      options: [
        "The seller must insure under every C rule",
        "The seller contracts for carriage to the destination",
        "Risk passes before the goods reach the destination",
        "The seller clears the goods for export"
      ],
      answer: 0,
      wrong: { 1: "This is true: under every C rule the seller pays carriage to the destination.", 2: "This is true: risk passes at shipment or on handover to the first carrier.", 3: "This is true: the seller clears for export under every rule except EXW." },
      why: "Only CIF and CIP oblige the seller to insure; CFR and CPT do not. All four C rules split the cost point (destination) from the risk point (shipment).",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-39", o: "b1e", type: "mc", marks: 2, diff: 3,
      stem: "Under FCA, Incoterms 2020, the parties may agree that the buyer will instruct its carrier to issue ________ to the seller once the goods are loaded.\nWhich words correctly complete this sentence?",
      options: ["a marine insurance certificate", "an export licence", "a certificate of origin", "an on-board bill of lading"],
      answer: 3,
      wrong: { 0: "FCA puts no insurance duty on either party.", 1: "Export licences come from the authorities, not the carrier; under FCA the seller obtains it.", 2: "A certificate of origin comes from the seller's side, not the buyer's carrier." },
      why: "Incoterms 2020 added this FCA option so a seller paid by letter of credit can obtain the on-board bill of lading the bank requires.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-40", o: "b1e", type: "match", marks: 2, diff: 2,
      stem: "Match each description to its Incoterms rule.",
      rows: [
        "The seller delivers alongside the ship; the buyer pays for loading",
        "The seller pays freight and minimum insurance to the destination port",
        "The seller hands the goods to the carrier it contracted with and pays carriage, without insuring"
      ],
      cols: ["FAS", "CIF", "CPT", "FOB"],
      answer: [0, 1, 2],
      why: "FAS delivers alongside the ship, so loading is the buyer's. CIF adds minimum insurance to freight. CPT is the any-mode C rule without insurance. FOB would need delivery on board.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24 (audit against the specimen and examiner's reports)
    {
      id: "b1a-16", o: "b1a", type: "mr", marks: 2, diff: 2,
      stem: "Each sale is between businesses in different Contracting States. Which TWO of the following sales fall outside the CISG?",
      options: [
        "A sale of shares in a company",
        "A sale of machine parts to a manufacturer",
        "A sale of an aircraft to an airline",
        "A sale of goods the seller will make from its own materials"
      ],
      answer: [0, 2],
      wrong: { 1: "Machine parts sold between businesses are goods within the Convention.", 3: "Goods to be manufactured are a sale unless the buyer supplies a substantial part of the materials." },
      why: "Article 2 excludes sales of shares, securities, negotiable instruments and money, and sales of ships, vessels, hovercraft and aircraft.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-16", o: "b1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about offers under the CISG true or false?",
      rows: [
        "An offer takes effect when the offeror sends it",
        "An irrevocable offer can never be withdrawn",
        "A rejection does not end an offer that is irrevocable",
        "An advertisement to the public is always an offer"
      ],
      cols: ["True","False"],
      answer: [1, 1, 1, 1],
      why: "All four are false. An offer takes effect when it reaches the offeree; even an irrevocable offer may be withdrawn by a withdrawal that arrives first or with it; a rejection ends any offer; and a public advertisement is generally only an invitation to make offers.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b1-01", area: "b", o: ["b1a", "b1c", "b1d"],
      scenario: "Zephyr Textiles has its only place of business in State P, and Lumiere Garments has its only place of business in State Q. Both are Contracting States to the CISG, and neither firm has tried to exclude it. On 3 March Zephyr emails Lumiere an offer to sell 8,000 metres of cotton cloth at a stated price per metre, adding: 'This offer is irrevocable until 17 March.' On 6 March, after a rise in cotton prices, Zephyr emails Lumiere to revoke the offer. On 10 March Lumiere replies: 'We accept, provided you deliver to our factory rather than make the cloth available at your warehouse.' Zephyr has said nothing since.",
      items: [
        {
          id: "mtq-b1-01-1", type: "mc", marks: 2, diff: 1,
          stem: "Does the CISG apply to this sale?",
          options: [
            "No: the parties did not expressly choose it",
            "No: sales of cloth are excluded",
            "Yes: places of business in different Contracting States",
            "Yes: but only to formation, not obligations"
          ],
          answer: 2,
          wrong: { 0: "The CISG applies unless excluded; no express choice is needed.", 1: "Cloth is an ordinary sale of goods, not an excluded sale.", 3: "The CISG governs both formation and the parties' rights and obligations." },
          why: "A sale of goods between parties with places of business in different Contracting States is within the CISG unless they exclude it.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-01-2", type: "match", marks: 2, diff: 3,
          stem: "Are the following statements true or false?",
          rows: [
            "Zephyr's revocation of 6 March was effective",
            "Zephyr could have withdrawn the offer if the withdrawal had reached Lumiere before or with the offer",
            "Lumiere's reply of 10 March is an acceptance",
            "Lumiere's reply ended Zephyr's original offer"
          ],
          cols: ["True", "False"],
          answer: [1, 0, 1, 0],
          why: "The offer said it was irrevocable, so it could not be revoked, though it could have been withdrawn before arrival. Changing the place of delivery is material, so the reply is a rejection and counter-offer, which ends even an irrevocable offer.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the effect of Zephyr's silence since Lumiere's reply?",
          options: [
            "A contract on Lumiere's terms",
            "No contract: silence alone is not acceptance",
            "A contract on Zephyr's original terms",
            "A contract on Lumiere's terms after 30 days"
          ],
          answer: 1,
          wrong: { 0: "A counter-offer needs acceptance, and silence alone is not acceptance.", 2: "The original offer ended when the counter-offer reached Zephyr.", 3: "The CISG sets no period after which silence turns into acceptance." },
          why: "Lumiere's reply is a counter-offer. Zephyr's silence or inactivity does not in itself amount to acceptance, so no contract exists yet.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-b1-02", area: "b", o: ["b1e"],
      scenario: "Kestrel Ceramics, based in State R, makes four sales of tableware this month. Each contract names its Incoterms 2020 rule and place, and nothing else in the contracts changes the rules.\n1. FOB Port Annick, to Lindqvist Stores, which has nominated the ship.\n2. CIP Moreau's warehouse, to Moreau Hotels. A road haulier hired by Kestrel takes the goods to the port, from where a shipping line carries them by sea.\n3. DPU Tamar's depot, to Tamar Retail.\n4. EXW Kestrel's works, to Ostrova Trading, which will send its own truck.",
      items: [
        {
          id: "mtq-b1-02-1", type: "match", marks: 4, diff: 2,
          stem: "Who must do each of the following?",
          rows: [
            "Clear consignment 1 for export",
            "Insure consignment 2 during carriage",
            "Clear consignment 3 for import",
            "Load consignment 4 onto Ostrova's truck"
          ],
          cols: ["Kestrel, the seller", "The buyer"],
          answer: [0, 0, 1, 1],
          why: "The seller clears for export under FOB, and CIP obliges it to insure. Under DPU the buyer clears for import. Under EXW the goods are made available unloaded, so Ostrova loads them.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-02-2", type: "mc", marks: 2, diff: 3,
          stem: "Consignment 2 is damaged in a storm at sea. Which statement is correct?",
          options: [
            "Kestrel bears the loss, as the goods had not reached the warehouse",
            "Moreau bears the loss but may claim on the insurance Kestrel bought",
            "The shipping line bears the loss as the carrier at the time",
            "Kestrel bears the loss, as it chose the shipping line"
          ],
          answer: 1,
          wrong: { 0: "Under CIP risk does not wait for arrival: the seller pays to the destination, but risk passes earlier.", 2: "Any claim against the carrier is separate; between the parties the risk is Moreau's.", 3: "Choosing the carrier is part of the seller's carriage duty; it does not keep the risk." },
          why: "Under CIP risk passed when Kestrel handed the goods to the first carrier, the road haulier. Moreau bears the loss but can claim on the cover Kestrel took out for it.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
