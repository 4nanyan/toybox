// ACCA LW part A3: Alternative dispute resolution. Original content (see acca/tools/FORMAT.md).
(window.ACCA_LW_DATA = window.ACCA_LW_DATA || {}).a3 = {
  lessons: {
    a3a: {
      cap: "Ways to settle",
      tldr: "Disputes go to court or to alternatives: negotiation, mediation and conciliation leave the result to the parties; arbitration decides.",
      icon: "handshake",
      points: [
        { h: "Litigation", t: "A claim is taken to a **state court**. A **judge** hears both sides in public and gives a **judgment** that binds the parties and can be enforced by the state. The loser may be able to **appeal**." },
        { h: "Alternative dispute resolution", t: "**ADR** is any way of settling a dispute outside the court process. The main forms are **negotiation**, **mediation**, **conciliation** and **arbitration**." },
        { h: "Negotiation", t: "The parties, or their representatives, talk **directly** to reach a settlement. There is **no third party**. Any settlement binds only if the parties make it a binding agreement." },
        { h: "Mediation", t: "A neutral **mediator** helps the parties talk and find their own settlement. The mediator **does not decide** the dispute; the parties keep control of the result." },
        { h: "Conciliation", t: "In the usual distinction, a **conciliator** is **more active** than a mediator and may **propose terms of settlement**, which the parties may accept or reject. Usage varies between systems." },
        { h: "Arbitration", t: "The parties **agree** to refer the dispute to one or more **arbitrators** they choose or arrange to have appointed. The arbitrators hear the case, usually in private, and make an **award** that **binds** the parties." },
        { h: "Who decides", t: "In negotiation, mediation and conciliation the **parties** decide whether to settle. In litigation and arbitration a **third party** decides, and the decision binds them." }
      ],
      visual: {
        kind: "compare", title: "Ways of settling a dispute",
        cols: ["Third party", "Who decides", "Binding?"],
        rows: [
          { h: "Litigation", cells: ["A judge in a state court", "The judge", "Yes: an enforceable judgment"] },
          { h: "Arbitration", cells: ["Arbitrators the parties arrange", "The arbitrators", "Yes: an award"] },
          { h: "Conciliation", cells: ["A conciliator who may propose terms", "The parties", "Only if they agree terms"] },
          { h: "Mediation", cells: ["A mediator who helps them talk", "The parties", "Only if they agree terms"] },
          { h: "Negotiation", cells: ["None", "The parties", "Only if they agree terms"] }
        ]
      },
      terms: [
        { t: "Litigation", d: "Settling a dispute by bringing a claim in a state court, which gives a binding judgment." },
        { t: "Alternative dispute resolution (ADR)", d: "Any method of settling a dispute outside the court process, such as negotiation, mediation, conciliation or arbitration." },
        { t: "Mediation", d: "A process in which a neutral third party helps the parties reach their own settlement, without deciding the dispute." },
        { t: "Conciliation", d: "A process in which a neutral third party takes an active part and may propose terms of settlement, which the parties may accept or reject." },
        { t: "Arbitration", d: "A process in which the parties agree to refer a dispute to one or more arbitrators, whose decision (the award) binds them." },
        { t: "Award", d: "The decision of an arbitral tribunal on the dispute referred to it." }
      ],
      example: {
        scenario: "Corlett Bakeries says a flour supplier delivered damp flour. It tries four routes in turn.",
        steps: [
          "Its buyer phones the supplier's sales manager and they try to agree a refund themselves: negotiation.",
          "They then meet with a neutral outsider who helps them talk but suggests nothing: mediation.",
          "Next, an outsider studies the facts and proposes a 40% refund, which either side may reject: conciliation.",
          "Finally, they refer the dispute to an arbitrator they chose, who makes an award they must obey: arbitration."
        ],
        answer: "Only the last route takes the decision out of the parties' hands; a court claim would do the same, but in public."
      },
      traps: [
        { wrong: "A mediator decides who is right.", right: "A mediator only helps the parties reach their own settlement." },
        { wrong: "Mediation and conciliation are identical.", right: "In the distinction usually drawn, a conciliator plays a more active part and may propose terms of settlement." },
        { wrong: "Arbitration is a kind of court hearing.", right: "It is a private process outside the state courts, based on the parties' agreement." },
        { wrong: "Any ADR outcome binds the parties.", right: "Only an arbitral award binds by itself; other methods bind only once the parties agree terms." }
      ],
      check: {
        q: "Two firms ask a neutral outsider to help them talk, but they keep the final say. Which method is this?",
        options: ["Arbitration", "Mediation", "Litigation"],
        answer: 1,
        why: "A mediator helps the parties reach their own settlement and does not decide the dispute."
      }
    },
    a3b: {
      cap: "Court or ADR?",
      tldr: "Courts give enforceable, public, appealable rulings; ADR is often private, quicker, cheaper and kinder to relationships, but has limits.",
      icon: "scale",
      points: [
        { h: "Court: strengths", t: "A judgment **binds** and the state can **enforce** it. Courts can **compel** witnesses and documents and bind parties who refuse to cooperate. Decisions may set **precedent**, and a party may be able to **appeal**." },
        { h: "Court: drawbacks", t: "Cases can be **slow** and **costly**, hearings are usually **public**, the procedure is **formal**, and an adversarial trial can **damage relationships**. The judge may not know the technical side of the trade." },
        { h: "ADR: strengths", t: "Usually **private** and confidential, often **quicker** and **cheaper**, **flexible** in procedure, and less hostile, which helps keep a **business relationship**. Settlements can include terms a court could not order." },
        { h: "Mediation and conciliation: limits", t: "The outcome is **not binding** unless the parties agree terms. A party can walk away, so a failed attempt can **add** time and cost. A much stronger party may push the weaker into a poor deal." },
        { h: "Arbitration: strengths", t: "The parties can pick an arbitrator with **expertise** in the trade, and the award **binds**. Under the **New York Convention** awards are usually **easier to enforce abroad** than court judgments." },
        { h: "Arbitration: limits", t: "The parties pay the arbitrators' **fees** and the venue, so it is **not always cheaper**. There is very **limited review** by courts, no precedent, and arbitrators cannot bind third parties who never agreed to arbitrate." },
        { h: "Choosing a method", t: "Ask: does the party need a **binding** result, **privacy**, **expertise**, **speed**, a **continuing relationship**, a **precedent**, or the court's power to **compel**? The answers point to the method." }
      ],
      visual: {
        kind: "compare", title: "Court, arbitration and mediation",
        cols: ["Court", "Arbitration", "Mediation"],
        rows: [
          { h: "Binding result", cells: ["Yes", "Yes", "Only if terms are agreed"] },
          { h: "Privacy", cells: ["Usually public", "Usually private", "Private"] },
          { h: "Decision-maker", cells: ["A judge the state assigns", "An expert the parties choose", "No one: the parties settle"] },
          { h: "Review", cells: ["Appeal often possible", "Very limited court review", "Not needed: nothing is imposed"] },
          { h: "Relationship", cells: ["Often harmed", "Less harmed", "Most likely kept"] }
        ]
      },
      terms: [
        { t: "Precedent", d: "A court decision that later courts follow in similar cases, so that the law develops through judgments." },
        { t: "Enforcement", d: "Using the power of the state to make a party comply with a judgment or award." },
        { t: "New York Convention", d: "The 1958 UN convention under which member states recognise and enforce arbitral awards made in other member states." }
      ],
      example: {
        scenario: "Palmira Wines wants to settle a quality dispute with a long-standing bottle supplier. It wants privacy and to keep the supplier, and both sides are willing to talk.",
        steps: [
          "Binding result needed at once? Not essential: both sides want to settle.",
          "Privacy: court hearings are usually public, so court is less attractive.",
          "Relationship: an adversarial trial or hearing may harm it; mediation keeps it most.",
          "Fallback: if mediation fails, arbitration gives a private, binding award."
        ],
        answer: "Mediation is the best first step, with arbitration as a private, binding fallback."
      },
      traps: [
        { wrong: "ADR is always cheaper than court.", right: "Arbitration fees can be high, and a failed mediation adds cost." },
        { wrong: "An arbitrator can be appealed like a judge.", right: "Courts review awards only on narrow grounds, not for errors of fact or law." },
        { wrong: "ADR creates precedent.", right: "Only court judgments create precedent; ADR outcomes stay private." },
        { wrong: "Arbitration binds anyone involved.", right: "It binds only those who agreed to arbitrate." }
      ],
      check: {
        q: "Which is an advantage of a court case over mediation?",
        options: ["The hearing is private", "The judgment can be enforced by the state", "The parties choose the judge"],
        answer: 1,
        why: "A court judgment binds and the state can enforce it; a mediated outcome binds only if the parties agree terms."
      }
    },
    a3c: {
      cap: "Trade courts and ICC",
      tldr: "Trade disputes go to national courts or arbitration bodies; the ICC Court in Paris administers ICC arbitrations but does not decide them.",
      icon: "globe",
      points: [
        { h: "Where trade disputes go", t: "A private trade dispute goes to a **national court**, some of which have specialist commercial divisions, or to **international arbitration**. Disputes between **governments** about trade rules go to the **World Trade Organization's** dispute settlement system." },
        { h: "Institutional or ad hoc", t: "**Institutional** arbitration runs under the rules and supervision of a body such as the ICC. In **ad hoc** arbitration the parties run it themselves, often adopting ready-made rules such as the **UNCITRAL Arbitration Rules**." },
        { h: "Arbitration bodies", t: "Well-known bodies include the **ICC International Court of Arbitration**, the **London Court of International Arbitration**, the **Singapore International Arbitration Centre** and the **Hong Kong International Arbitration Centre**." },
        { h: "The ICC Court", t: "Set up in **1923** by the International Chamber of Commerce and based in **Paris**, with members from many countries. Parties anywhere may agree to use it, whatever their nationality or seat." },
        { h: "What it does", t: "The ICC Court **administers** arbitrations under the ICC Rules: it **confirms or appoints** arbitrators, decides **challenges** to them, fixes **fees and costs**, and **scrutinises draft awards**." },
        { h: "What it does not do", t: "It **does not decide** disputes itself. The **arbitral tribunal** hears the evidence and makes the award. The Court is not a court of any state." },
        { h: "Scrutiny of awards", t: "No ICC award may be signed until the Court has **approved its form**. The Court may also draw the tribunal's attention to points of substance, without limiting its freedom to decide." },
        { h: "UNCITRAL", t: "The **UN Commission on International Trade Law** drafts model laws and rules, such as the Model Law on International Commercial Arbitration. It does **not administer** arbitrations." }
      ],
      visual: {
        kind: "flow", title: "An ICC arbitration",
        steps: [
          { h: "Request", t: "A party files a request for arbitration under the ICC Rules" },
          { h: "Tribunal formed", t: "The ICC Court confirms or appoints the arbitrators" },
          { h: "Proceedings", t: "The tribunal hears the case; the Court rules on any challenges" },
          { h: "Scrutiny", t: "The Court approves the draft award as to form" },
          { h: "Award", t: "The tribunal signs the award, which binds the parties" }
        ]
      },
      terms: [
        { t: "Institutional arbitration", d: "Arbitration run under the rules and supervision of an arbitration body, such as the ICC." },
        { t: "Ad hoc arbitration", d: "Arbitration that the parties run themselves, without an institution, often under ready-made rules." },
        { t: "ICC International Court of Arbitration", d: "The body set up by the International Chamber of Commerce in Paris to administer arbitrations under the ICC Rules." },
        { t: "Scrutiny", d: "The ICC Court's review of a draft award, which it must approve as to form before the award is signed." },
        { t: "UNCITRAL", d: "The UN Commission on International Trade Law, which drafts model laws and rules on international trade." }
      ],
      example: {
        scenario: "Marchetti Shipping and a buyer abroad have an ICC arbitration clause. The buyer refuses to name an arbitrator, then objects to the one Marchetti named.",
        steps: [
          "The clause makes this institutional arbitration under the ICC Rules.",
          "The buyer's refusal does not stall the case: the ICC Court can appoint an arbitrator.",
          "The buyer's objection is a challenge, which the ICC Court decides.",
          "The tribunal then hears the case; the Court scrutinises the draft award before it is signed."
        ],
        answer: "The ICC Court keeps the arbitration moving and checks the award, but the tribunal decides the dispute."
      },
      traps: [
        { wrong: "The ICC Court decides the dispute.", right: "It administers the arbitration; the tribunal decides." },
        { wrong: "The ICC Court is a French state court.", right: "It is part of a private international organisation, not a court of any state." },
        { wrong: "Traders take their disputes to the WTO.", right: "WTO dispute settlement is for disputes between member governments." },
        { wrong: "UNCITRAL runs arbitrations.", right: "It drafts model laws and rules; institutions or the parties run the arbitrations." }
      ],
      check: {
        q: "What does the ICC International Court of Arbitration mainly do?",
        options: ["It administers ICC arbitrations", "It decides disputes between states", "It drafts national arbitration laws"],
        answer: 0,
        why: "The ICC Court supervises arbitrations under the ICC Rules; the tribunals it confirms or appoints decide the disputes."
      }
    },
    a3d: {
      cap: "UNCITRAL Model Law",
      tldr: "The Model Law governs international commercial arbitrations seated where it is adopted, and keeps courts out unless it allows them in.",
      icon: "law",
      points: [
        { h: "A model, not a treaty", t: "UNCITRAL adopted the Model Law in **1985** and amended it in **2006**. States **adopt it into their own law**, with or without changes. It is read with regard to its **international origin**, uniformity and good faith." },
        { h: "Scope", t: "It applies to **international commercial arbitration** where the **place of arbitration** is in the adopting state. A few articles, such as court referral and interim measures, apply wherever the seat is." },
        { h: "When it is international", t: "Parties' **places of business** in **different states** at the time of the agreement; or the **seat**, the place of **substantial performance** or of closest connection is outside their state; or they **expressly agree** more than one country is involved." },
        { h: "When it is commercial", t: "**Commercial** is read **widely**: any trading relationship, contractual or not, such as supply, distribution, agency, construction, banking, insurance, licensing or carriage of goods." },
        { h: "The arbitration agreement", t: "An agreement to refer **all or certain disputes**, arisen or future, from a **defined legal relationship**, contractual or not. It may be a **clause** in a contract or a **separate agreement**." },
        { h: "Form", t: "**Option I** of the 2006 text keeps a writing requirement, read widely: a readable **email**, a **reference** to terms containing a clause, or an agreement claimed and not denied in the **defence** all count. **Option II** sets no form requirement." },
        { h: "Separability", t: "The arbitration clause is treated as an **agreement independent** of the rest of the contract, so a finding that the contract is void does **not automatically** void the clause." },
        { h: "Courts stay out", t: "**No court may intervene** beyond what the Model Law provides. A court hearing a matter under an arbitration agreement must, on a timely request, **refer the parties to arbitration**, unless the agreement is void, inoperative or incapable of being performed." }
      ],
      visual: {
        kind: "flow", title: "When a court case meets an arbitration clause",
        steps: [
          { h: "Claim in court", t: "One party sues although the contract has an arbitration agreement" },
          { h: "Timely request", t: "The other asks for arbitration, at latest with its first statement on the substance" },
          { h: "Court checks", t: "Is the agreement null and void, inoperative or incapable of being performed?" },
          { h: "Referral", t: "If not, the court must refer the parties to arbitration" }
        ]
      },
      terms: [
        { t: "Model Law", d: "The UNCITRAL Model Law on International Commercial Arbitration: a text states can adopt as their own arbitration law." },
        { t: "Arbitration agreement", d: "An agreement to refer to arbitration all or certain disputes arising from a defined legal relationship, contractual or not." },
        { t: "Place of arbitration", d: "The legal home (seat) of an arbitration, which decides whose arbitration law applies and which courts may assist or supervise." },
        { t: "Separability", d: "The rule that an arbitration clause is treated as an agreement independent of the other terms of the contract." },
        { t: "Interim measure", d: "A temporary order, such as one to preserve goods or evidence, made before the dispute is finally decided." }
      ],
      example: {
        scenario: "Vantor Electronics, based in one country, and a distributor based in another sign a distribution deal with an arbitration clause. The distributor sues Vantor in court. With its first statement in the case, Vantor asks for arbitration. The seat's law adopts the Model Law.",
        steps: [
          "International? Places of business in different states when the agreement was made: yes.",
          "Commercial? Distribution is a trading relationship: yes.",
          "Valid agreement? A clause in the contract, in writing: yes.",
          "Timely request? Made no later than Vantor's first statement on the substance: yes.",
          "Exception? Nothing suggests the clause is null and void, inoperative or incapable of being performed."
        ],
        answer: "The court must refer the parties to arbitration; the arbitration may start or continue meanwhile."
      },
      traps: [
        { wrong: "The Model Law is a treaty that binds every state.", right: "It is a model that a state chooses to adopt into its own law." },
        { wrong: "Nationality makes an arbitration international.", right: "The test looks at places of business, the seat, the place of performance or the parties' express agreement." },
        { wrong: "A void contract means a void arbitration clause.", right: "Separability: the clause is treated as an independent agreement." },
        { wrong: "A court may step in whenever a party asks.", right: "Courts may intervene only where the Model Law provides." }
      ],
      check: {
        q: "Under the Model Law, which of these is an arbitration agreement?",
        options: ["A price list sent to all customers", "A clause in a supply contract referring disputes to arbitration", "A letter threatening court action"],
        answer: 1,
        why: "An arbitration agreement may be a clause in the main contract that refers disputes to arbitration."
      }
    },
    a3e: {
      cap: "The tribunal at work",
      tldr: "Parties shape the tribunal and procedure; the Model Law fills gaps, sets challenge steps and lets the tribunal rule on its jurisdiction.",
      icon: "people",
      points: [
        { h: "Number and appointment", t: "The parties may agree the **number** of arbitrators; failing that, there are **three**. Failing an agreed procedure, **each party appoints one** and those two appoint the **third**." },
        { h: "When appointment fails", t: "If a party fails to appoint within **30 days** of a request, the two cannot agree the third, or the parties cannot agree a **sole** arbitrator, the seat's **court or authority** appoints. No appeal." },
        { h: "Disclosure", t: "A person approached as arbitrator must **disclose** anything likely to give **justifiable doubts** as to their **impartiality or independence**, and keeps that duty **throughout** the arbitration. Nationality is no bar unless the parties agree." },
        { h: "Grounds for challenge", t: "Only **justifiable doubts** as to impartiality or independence, or lack of the **qualifications** the parties agreed. A party may challenge its **own appointee** only for reasons it learnt of **after** appointing." },
        { h: "Challenge procedure", t: "Failing an agreed procedure: written reasons to the tribunal within **15 days** of learning the facts. If the tribunal rejects it, the party may ask the **court** within **30 days**; no appeal. Meanwhile the tribunal may **continue**." },
        { h: "Ruling on jurisdiction", t: "The tribunal may **rule on its own jurisdiction**, including the agreement's existence or validity. A plea of no jurisdiction comes no later than the **statement of defence**; having appointed an arbitrator does not bar it." },
        { h: "Court check on jurisdiction", t: "If the tribunal rules, as a preliminary question, that it has jurisdiction, a party may ask the **court** within **30 days** to decide; no appeal. The tribunal may continue meanwhile." },
        { h: "Running the proceedings", t: "Parties are treated **equally**, each with a **full opportunity** to present its case. Failing agreement, the **tribunal** sets the procedure, the place and the language, judges the **evidence**, and decides on hearings." }
      ],
      visual: {
        kind: "flow", title: "Forming a three-member tribunal (no agreed procedure)",
        steps: [
          { h: "Claimant appoints", t: "The claimant names its arbitrator and asks the other side to name one" },
          { h: "Respondent appoints", t: "Within 30 days of the request, or the court appoints on request" },
          { h: "Third arbitrator", t: "The two appointees choose the presiding arbitrator within 30 days" },
          { h: "Fallback", t: "If they cannot agree, the court or authority appoints; no appeal" }
        ]
      },
      terms: [
        { t: "Arbitral tribunal", d: "The sole arbitrator or panel of arbitrators that hears and decides a dispute." },
        { t: "Impartiality", d: "Freedom from bias towards either party or either side of the dispute." },
        { t: "Independence", d: "Freedom from any relationship with a party that could influence an arbitrator." },
        { t: "Challenge", d: "A party's objection that an arbitrator should not continue, on the grounds the Model Law allows." },
        { t: "Competence-competence", d: "The power of an arbitral tribunal to rule on its own jurisdiction, including the validity of the arbitration agreement." }
      ],
      example: {
        scenario: "Ostrowski Freight starts an arbitration against a customer under a clause that sets no number of arbitrators or procedure. The seat's law adopts the Model Law. Ostrowski names its arbitrator and asks the customer to name one; 35 days pass in silence.",
        steps: [
          "Number: not agreed, so three arbitrators.",
          "Appointment: each party names one; the customer has missed the 30-day period.",
          "Remedy: Ostrowski asks the court or authority of the seat to appoint the customer's arbitrator.",
          "Third arbitrator: the two appointees then choose the presiding arbitrator.",
          "If the customer later says there is no valid agreement, it must plead this no later than its statement of defence."
        ],
        answer: "The court appoints the missing arbitrator, the tribunal is completed and the case goes on; the court's appointment cannot be appealed."
      },
      traps: [
        { wrong: "The default is a sole arbitrator.", right: "Under the Model Law the default is three." },
        { wrong: "A party can never challenge its own appointee.", right: "It can, for reasons it learnt of only after appointing." },
        { wrong: "A challenge freezes the arbitration.", right: "The tribunal, including the challenged arbitrator, may continue while the court decides." },
        { wrong: "Jurisdiction questions must go to a court first.", right: "The tribunal may rule on its own jurisdiction; the court reviews later." },
        { wrong: "A respondent's silence admits the claim.", right: "If no defence comes, the tribunal goes on without treating it as an admission." }
      ],
      check: {
        q: "Under the Model Law, how many arbitrators are there if the parties have not agreed a number?",
        options: ["One", "Two", "Three"],
        answer: 2,
        why: "Failing agreement on the number, the Model Law provides for three arbitrators."
      }
    },
    a3f: {
      cap: "Awards and challenges",
      tldr: "An award is written, reasoned and binding; courts may set it aside or refuse enforcement only on narrow grounds, never for a wrong decision.",
      icon: "flag",
      points: [
        { h: "Law applied", t: "The tribunal applies the **law the parties chose**, or else the law its chosen conflict rules point to. It decides on what is **fair** only if **expressly authorised**, and always follows the **contract**, taking account of **trade usages**." },
        { h: "Decision and settlement", t: "A tribunal of several decides by **majority**, unless agreed otherwise. If the parties **settle**, the tribunal ends the case and, if asked, may record an **award on agreed terms**, with the effect of any award." },
        { h: "Form of the award", t: "In **writing**, **signed** by the arbitrators (a majority's signatures suffice if the missing one is explained), with **reasons** unless the parties agreed none or it records a settlement, its **date** and **place**, and a copy to each party." },
        { h: "After the award", t: "Within **30 days** a party may ask for **correction** of errors in figures or typing, an **interpretation** (if the parties agree), or an **additional award** on a claim presented but left out." },
        { h: "Setting aside", t: "An application to the court of the seat is the **only recourse** against an award, made within **three months** of receiving it. The court does **not** review the merits: a mistake of fact or law is no ground." },
        { h: "Grounds a party must prove", t: "A party lacked **capacity** or the agreement is **invalid**; a party had no **proper notice** or could not **present its case**; the award goes **beyond the submission**; the **tribunal or procedure** did not follow the agreement or the Model Law." },
        { h: "Grounds the court finds itself", t: "The subject-matter **cannot be arbitrated** under the state's law, or the award **conflicts with its public policy**. If only part is affected and separable, only that part is set aside." },
        { h: "Recognition and enforcement", t: "An award **binds** wherever it was made and is enforced on written application to a court. Refusal grounds mirror setting aside, plus an award **not yet binding** or **set aside or suspended** where made, as in the **New York Convention**." }
      ],
      visual: {
        kind: "flow", title: "From award to enforcement",
        steps: [
          { h: "Award made", t: "Written, signed, reasoned, dated, with the place, and sent to each party" },
          { h: "30 days", t: "Correction, interpretation or an additional award" },
          { h: "Three months", t: "Application to set aside, on narrow grounds only" },
          { h: "Enforcement", t: "Recognised as binding; refused only on the listed grounds" }
        ]
      },
      terms: [
        { t: "Award on agreed terms", d: "An award recording a settlement the parties reached during the arbitration, with the same effect as any other award." },
        { t: "Setting aside", d: "A court's cancellation of an award, on an application made in the country of the seat, on limited grounds." },
        { t: "Recognition and enforcement", d: "A court's acceptance that an award binds, and its use of state power to make the losing party comply." },
        { t: "Public policy", d: "The most basic principles of a state's legal order, which a court will not allow an award to breach." },
        { t: "Amiable compositeur", d: "An arbitrator authorised by the parties to decide on what is fair and just rather than by strict rules of law." }
      ],
      example: {
        scenario: "A tribunal seated in a Model Law state makes an award against Rutherglen Tiles. Two months later Rutherglen applies to set it aside, saying the arbitrators misread the contract and that it was never told of the final hearing, so it could not attend.",
        steps: [
          "Time: within three months of receiving the award, so the application is in time.",
          "Misreading the contract: a possible error on the merits, which is no ground.",
          "No notice of the hearing: a ground Rutherglen must prove (unable to present its case).",
          "If proved, the court may set the award aside; it may instead suspend the case so the tribunal can cure the defect."
        ],
        answer: "Only the lack of notice can succeed; the court will not rehear the dispute or correct the arbitrators' reasoning."
      },
      traps: [
        { wrong: "A court may set aside an award that is wrong in law.", right: "The grounds are about the agreement, fairness of process, scope, the tribunal and public policy, not mistakes." },
        { wrong: "An award binds only where it was made.", right: "It is recognised as binding irrespective of the country where it was made." },
        { wrong: "Every award must give reasons.", right: "Not if the parties agreed no reasons are needed or it records a settlement." },
        { wrong: "Setting aside can be sought at any time.", right: "The application must be made within three months of receiving the award." }
      ],
      check: {
        q: "How long does a party have to apply to set aside an award under the Model Law?",
        options: ["Thirty days", "Three months", "One year"],
        answer: 1,
        why: "An application to set aside must be made within three months of the date the applicant received the award."
      }
    }
  },
  questions: [
    // a3a: ways of settling disputes
    {
      id: "a3a-01", o: "a3a", type: "mc", marks: 1, diff: 1,
      stem: "In ________, a neutral third party helps the parties reach their own settlement but does not decide the dispute.\nWhich word correctly completes this sentence?",
      options: ["mediation", "arbitration", "litigation"],
      answer: 0,
      wrong: { 1: "An arbitrator decides the dispute and makes a binding award.", 2: "In litigation a judge decides the dispute." },
      why: "A mediator facilitates talks so that the parties can settle on terms they choose; the mediator imposes nothing.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-02", o: "a3a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following describes negotiation as a way of settling a dispute?",
      options: ["A neutral third party decides the dispute", "The parties settle it between themselves", "A neutral helps the parties find terms"],
      answer: 1,
      wrong: { 0: "That describes arbitration or litigation; negotiation involves no third party.", 2: "A neutral who helps the parties find terms is a mediator or conciliator; negotiation has no third party." },
      why: "Negotiation is direct discussion between the parties, or their representatives. No outsider takes part, let alone decides.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-03", o: "a3a", type: "mc", marks: 1, diff: 1,
      stem: "Which method ends with a binding decision made by a person the parties agreed should decide their dispute?",
      options: ["Mediation", "Conciliation", "Arbitration"],
      answer: 2,
      wrong: { 0: "A mediator only helps the parties settle and decides nothing.", 1: "A conciliator may propose terms, but the parties are free to reject them." },
      why: "In arbitration the parties agree to refer the dispute to an arbitrator, whose award binds them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-04", o: "a3a", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following methods does NOT leave the final outcome to the agreement of the parties?",
      options: ["Negotiation", "Conciliation", "Arbitration"],
      answer: 2,
      wrong: { 0: "In negotiation nothing is settled until the parties agree terms.", 1: "A conciliator may propose terms, but the parties are free to reject them." },
      why: "An arbitrator decides the dispute and the award binds the parties whether or not they accept it. In negotiation and conciliation nothing binds the parties until they agree terms.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-05", o: "a3a", type: "match", marks: 1, diff: 1,
      stem: "Match each description to the method of settling a dispute.",
      rows: [
        "The parties talk directly to settle, with no outsider",
        "A judge hears the case and gives a judgment",
        "An outsider proposes terms for the parties to consider"
      ],
      cols: ["Litigation", "Negotiation", "Conciliation"],
      answer: [1, 0, 2],
      why: "Negotiation has no third party; litigation is decided by a judge in court; a conciliator takes an active role and may propose terms of settlement.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-06", o: "a3a", type: "mc", marks: 1, diff: 2,
      stem: "In the distinction usually drawn, a conciliator takes a ________ role than a mediator, and may propose terms of settlement.\nWhich words correctly complete this sentence?",
      options: ["more limited", "more active", "more binding"],
      answer: 1,
      wrong: { 0: "A mediator's role is the more limited one: helping the parties talk.", 2: "Neither decides anything that binds the parties; proposals can be rejected." },
      why: "In the distinction usually drawn, conciliation is like mediation, but the conciliator plays a more active part and may suggest how the dispute could be settled.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-07", o: "a3a", type: "mc", marks: 1, diff: 2,
      stem: "As a general rule, a settlement reached in mediation binds the parties ________.\nWhich words correctly complete this sentence?",
      options: ["once the mediator announces it", "only once a court has approved it", "if they agree to be bound by it"],
      answer: 2,
      wrong: { 0: "A mediator announces no decision; the settlement is the parties' own.", 1: "As a rule no court approval is needed for it to bind: an agreed settlement binds as a contract. Some systems offer a court step to make it easier to enforce." },
      why: "Mediation produces no decision. As a general rule the parties are bound once they agree settlement terms, usually in a signed settlement agreement; how such a settlement can be enforced differs between countries.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-08", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Okafor Ltd and Brindle Supplies cannot agree whether a conveyor belt was installed properly. They appoint a retired engineer, who hears both sides and gives a decision they had agreed in advance to treat as final and binding.\nWhich method of dispute resolution have they used?",
      options: ["Mediation", "Conciliation", "Arbitration", "Negotiation"],
      answer: 2,
      wrong: { 0: "A mediator would not decide; here the engineer gives a binding decision.", 1: "A conciliator's proposals can be rejected; here the decision is final.", 3: "Negotiation has no third party at all." },
      why: "The parties agreed to refer the dispute to a person of their choice whose decision binds them: that is arbitration.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-09", o: "a3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about litigation true or false?",
      rows: [
        "A court judgment can be enforced by the state against a party who will not comply",
        "Court hearings are usually held in private",
        "The losing party may be able to appeal to a higher court",
        "The parties choose the judge who hears their case"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Judgments are backed by the state's power of enforcement and may often be appealed. Hearings are normally public, and the state, not the parties, assigns the judge.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-10", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A mediator may impose a settlement if the parties cannot agree.\n2. Arbitration is a way of settling disputes outside the state courts.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "A mediator never imposes a settlement; if the parties cannot agree, mediation simply fails.", 2: "Statement 1 is wrong: mediators decide nothing.", 3: "Statement 2 is right: arbitration is a private process outside the court system." },
      why: "Arbitration is a form of ADR based on the parties' agreement, outside the state courts. A mediator only helps the parties talk.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-11", o: "a3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements describe arbitration?",
      options: [
        "It rests on an agreement between the parties to arbitrate",
        "The arbitrator's award binds the parties",
        "The arbitrator only helps the parties to talk",
        "It always takes place in a state court",
        "The award is published as a court judgment would be"
      ],
      answer: [0, 1],
      wrong: { 2: "That describes a mediator; an arbitrator decides the dispute.", 3: "Arbitration is a private process outside the state courts.", 4: "Arbitration is usually private and its awards are not published as judgments are." },
      why: "Arbitration starts from the parties' agreement to refer disputes to arbitrators, who then make an award that binds the parties.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-12", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a feature of negotiation?",
      options: [
        "A third party gives a binding decision",
        "It can be used at any stage of a dispute",
        "The parties control the outcome",
        "It can be conducted through representatives"
      ],
      answer: 0,
      wrong: { 1: "This is a feature: parties can negotiate before or during other proceedings.", 2: "This is a feature: nothing is settled unless the parties agree.", 3: "This is a feature: lawyers or managers often negotiate for the parties." },
      why: "Negotiation has no third party, so no one gives a binding decision; the parties settle, or fail to settle, by themselves.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-13", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Amara Osei runs a printing firm in dispute with a paper supplier. A neutral outsider meets both sides, studies the facts and then puts forward written terms she thinks fair. Either side may accept or reject them.\nWhich method is being used?",
      options: ["Arbitration", "Litigation", "Negotiation", "Conciliation"],
      answer: 3,
      wrong: { 0: "An arbitrator's award would bind; here the terms may be rejected.", 1: "No court is involved and nothing is imposed.", 2: "Negotiation has no outsider." },
      why: "A conciliator takes an active part and may propose terms of settlement, but the parties remain free to accept or reject them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-14", o: "a3a", type: "match", marks: 2, diff: 1,
      stem: "For each method, who decides the outcome of the dispute?",
      rows: ["Litigation", "Arbitration", "Mediation"],
      cols: ["The parties themselves", "A third party"],
      answer: [1, 1, 0],
      why: "A judge decides in litigation and an arbitrator in arbitration. In mediation the mediator only helps; the parties decide whether and how to settle.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-15", o: "a3a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is a form of alternative dispute resolution?",
      options: ["A trial before a judge", "Mediation", "An appeal to a higher court"],
      answer: 1,
      wrong: { 0: "A trial is litigation, the court process ADR is an alternative to.", 2: "An appeal is part of the court process." },
      why: "ADR means methods outside the court process: negotiation, mediation, conciliation and arbitration.",
      rev: ['solve', 'fact']
    },
    // a3b: court against the alternatives
    {
      id: "a3b-01", o: "a3b", type: "mc", marks: 1, diff: 1,
      stem: "A key advantage of arbitration and mediation over a court hearing is ________, because the proceedings are not open to the public.\nWhich word correctly completes this sentence?",
      options: ["precedent", "privacy", "appeal"],
      answer: 1,
      wrong: { 0: "Precedent comes from court judgments, and ADR creates none.", 2: "Rights of appeal are an advantage of court, not of ADR." },
      why: "ADR is usually private and confidential, so business secrets and reputations stay out of public view.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-02", o: "a3b", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is a disadvantage of mediation?",
      options: ["If it fails, it adds to the total time and cost", "The mediator may impose a decision on the parties", "The hearing must be held in public"],
      answer: 0,
      wrong: { 1: "A mediator has no power to decide; the parties settle only if they agree.", 2: "Mediation is held in private; privacy is one of its advantages." },
      why: "Mediation binds no one unless terms are agreed, so a failed attempt is an extra step, with its own time and cost, before court or arbitration.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-03", o: "a3b", type: "mc", marks: 1, diff: 1,
      stem: "Why might two firms that trade with each other regularly choose mediation rather than court?",
      options: ["It sets a precedent for later disputes", "It guarantees that one party wins", "It helps them keep their business relationship"],
      answer: 2,
      wrong: { 0: "Mediation creates no precedent.", 1: "Mediation guarantees no result at all; the parties may fail to settle." },
      why: "Mediation is less adversarial than a trial, so the parties are more likely to stay on good terms and keep trading.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-04", o: "a3b", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT an advantage of going to court rather than using mediation?",
      options: ["The judgment can be enforced by the state", "The hearing is held in private", "The court can order witnesses to attend"],
      answer: 1,
      wrong: { 0: "This is an advantage: a court judgment is backed by the state's enforcement powers.", 2: "This is an advantage: a court can compel witnesses and documents; a mediator cannot." },
      why: "Court hearings are usually public; privacy is an advantage of mediation. Courts have the state's coercive powers: they can compel witnesses and documents, and their judgments are enforceable.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-05", o: "a3b", type: "match", marks: 1, diff: 2,
      stem: "Is each feature an advantage of arbitration or of litigation?",
      rows: [
        "The parties can pick a decision-maker with technical expertise",
        "The decision can create precedent for later cases",
        "A higher court can correct an error of law in the decision"
      ],
      cols: ["Arbitration", "Litigation"],
      answer: [0, 1, 1],
      why: "Parties choose their arbitrators, so they can pick experts. Only court judgments create precedent, and appeals for errors of law are a feature of the courts; awards face very limited review.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-06", o: "a3b", type: "mc", marks: 1, diff: 2,
      stem: "One drawback of arbitration compared with court is that the parties must pay the arbitrators' ________, while judges are paid by the state.\nWhich word correctly completes this sentence?",
      options: ["fees", "damages", "appeals"],
      answer: 0,
      wrong: { 1: "Damages are compensation a losing party may have to pay, in court or arbitration alike.", 2: "Appeals are not paid to anyone, and awards are rarely open to appeal." },
      why: "Parties pay arbitrators' fees and venue costs, so arbitration is not always cheaper than going to court.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-07", o: "a3b", type: "mc", marks: 1, diff: 2,
      stem: "What is a drawback of negotiation where one party is much stronger than the other?",
      options: ["The weaker party may accept an unfair outcome", "The outcome is decided by a judge", "The talks must be held in public"],
      answer: 0,
      wrong: { 1: "No judge or other third party takes part in negotiation.", 2: "Negotiation is private." },
      why: "With no neutral third party, a stronger party can press the weaker one into a settlement that does not reflect the merits.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-08", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Veldt Mining is in dispute with a drill supplier over a technical fault. Veldt wants a final, enforceable decision, kept confidential, and made by someone who understands mining equipment.\nWhich method best meets all of Veldt's aims?",
      options: ["Litigation", "Mediation", "Negotiation", "Arbitration"],
      answer: 3,
      wrong: { 0: "Court gives an enforceable decision, but usually in public and by a judge the parties do not choose.", 1: "Mediation is confidential but gives no decision.", 2: "Negotiation is confidential but gives no decision." },
      why: "Arbitration gives a binding, enforceable award, is usually private, and lets the parties choose an expert arbitrator.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-09", o: "a3b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about mediation true or false?",
      rows: [
        "It is usually quicker and cheaper than a full trial",
        "It always produces a binding outcome",
        "It allows settlement terms that a court could not order",
        "A mediator can compel a party to produce documents"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Mediation is usually faster and cheaper and lets parties agree creative terms. It binds only if they agree, and a mediator has no power to compel anything.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-10", o: "a3b", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements.\n1. An arbitral award is usually easier to enforce abroad than a court judgment, because of the New York Convention.\n2. An arbitral award binds a third party who never agreed to arbitrate.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: arbitration binds only those who agreed to it.", 2: "Statement 2 is wrong: third parties are not bound.", 3: "Statement 1 is right: the New York Convention gives awards wide cross-border enforcement." },
      why: "Most trading states are party to the New York Convention, which makes awards enforceable across borders. Arbitration rests on agreement, so it cannot bind outsiders.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-11", o: "a3b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are drawbacks of litigation?",
      options: [
        "Hearings and judgments are usually public",
        "Cases can take a long time and cost a lot",
        "Judgments cannot be enforced",
        "No appeal is ever possible",
        "The parties choose the procedure"
      ],
      answer: [0, 1],
      wrong: { 2: "Court judgments are enforceable by the state: that is an advantage.", 3: "Appeals are often possible: that is an advantage.", 4: "Court procedure is set by the court's rules, and in any case this would not be a drawback." },
      why: "Publicity, delay and cost are the classic drawbacks of court, and the reasons businesses turn to ADR.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-12", o: "a3b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following reasons is LEAST likely to lead a business to choose court rather than ADR?",
      options: [
        "It wants a ruling that sets a precedent",
        "It needs an order binding a party who refuses to cooperate",
        "It wants the dispute kept out of the public eye",
        "It wants a right of appeal on points of law"
      ],
      answer: 2,
      wrong: { 0: "Only courts set precedent, so this points to court.", 1: "Courts have coercive powers over unwilling parties, so this points to court.", 3: "Appeals on law are a court feature, so this points to court." },
      why: "Court hearings and judgments are usually public. A business wanting privacy would choose ADR, not court.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-13", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Henrike Paulsen, a sole trader, says a customer has underpaid a small invoice. She wants to keep the customer, and both are willing to talk.\nWhat is the most suitable first step?",
      options: [
        "Arbitration before a panel of three",
        "A full trial in the commercial court",
        "An application to set aside an award",
        "Negotiation between the two of them"
      ],
      answer: 3,
      wrong: { 0: "A three-member panel is costly and formal for a small, friendly dispute.", 1: "A trial is slow, costly and adversarial, and may lose her the customer.", 2: "There is no award to set aside." },
      why: "For a small dispute where both sides will talk and the relationship matters, direct negotiation is quickest, cheapest and least hostile.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-14", o: "a3b", type: "match", marks: 2, diff: 2,
      stem: "Match each business's aim to the method that best meets it.",
      rows: [
        "An expert decision that binds and stays confidential",
        "Keeping a supplier relationship, with the parties in control of the result",
        "A public ruling that clarifies the law for the whole trade"
      ],
      cols: ["Litigation", "Arbitration", "Mediation"],
      answer: [1, 2, 0],
      why: "Arbitration gives a private, binding award from a chosen expert; mediation leaves control with the parties and protects relationships; only a court judgment is public and can set precedent.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-15", o: "a3b", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is correct about the cost of arbitration compared with going to court?",
      options: ["It always costs less than going to court", "It always costs more than going to court", "It is often cheaper, but not always"],
      answer: 2,
      wrong: { 0: "The parties pay the arbitrators and the venue, so a complex arbitration can cost as much as court, or more.", 1: "A simple arbitration, without the court's formal procedure, is often cheaper than litigation." },
      why: "Arbitration is often cheaper, but not always: unlike judges, arbitrators and the venue must be paid for by the parties.",
      rev: ['solve', 'fact']
    },
    // a3c: international trade courts and arbitration bodies
    {
      id: "a3c-01", o: "a3c", type: "mc", marks: 1, diff: 1,
      stem: "The ICC International Court of Arbitration ________ arbitrations under the ICC Rules but does not itself decide the disputes.\nWhich word correctly completes this sentence?",
      options: ["administers", "hears", "enforces"],
      answer: 0,
      wrong: { 1: "The arbitral tribunal hears the case, not the ICC Court.", 2: "Awards are enforced by national courts, not by the ICC Court." },
      why: "The ICC Court supervises ICC arbitrations: it confirms or appoints arbitrators, decides challenges, fixes costs and scrutinises draft awards.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-02", o: "a3c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT correct about the ICC International Court of Arbitration?",
      options: ["It is a court of a national state", "It administers arbitrations under the ICC Rules", "It belongs to the International Chamber of Commerce"],
      answer: 0,
      wrong: { 1: "This is correct: it administers arbitrations under the ICC Rules, while the tribunal decides.", 2: "This is correct: despite its name, it is part of the ICC, a private business organisation." },
      why: "The ICC Court is the arbitration institution of a private international business organisation, not a state court, and it does not itself decide disputes.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-03", o: "a3c", type: "mc", marks: 1, diff: 1,
      stem: "In which city is the ICC International Court of Arbitration based?",
      options: ["Geneva", "The Hague", "Paris"],
      answer: 2,
      wrong: { 0: "Geneva is home to the WTO and other bodies, not the ICC Court.", 1: "The Hague is home to the International Court of Justice and the Permanent Court of Arbitration." },
      why: "The ICC Court was set up in 1923 by the International Chamber of Commerce, whose headquarters are in Paris.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-04", o: "a3c", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a function of the ICC International Court of Arbitration?",
      options: ["Confirming or appointing arbitrators", "Scrutinising draft awards before signature", "Deciding the dispute on its merits"],
      answer: 2,
      wrong: { 0: "The Court does confirm or appoint arbitrators when the tribunal is formed.", 1: "The Court does scrutinise draft awards and may approve their form." },
      why: "The Court administers the arbitration: it forms the tribunal and scrutinises draft awards, but the arbitral tribunal hears the evidence and decides the dispute.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-05", o: "a3c", type: "match", marks: 1, diff: 1,
      stem: "Match each description to the kind of arbitration.",
      rows: [
        "Run by the parties themselves, with no institution",
        "Run under the rules and supervision of a body such as the ICC"
      ],
      cols: ["Ad hoc", "Institutional"],
      answer: [0, 1],
      why: "Ad hoc arbitration is organised by the parties, perhaps under the UNCITRAL Arbitration Rules; institutional arbitration is administered by a body under its own rules.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-06", o: "a3c", type: "mc", marks: 1, diff: 2,
      stem: "Under the ICC Rules, the tribunal may not issue (render) an award until the ICC Court has approved it as to its ________.\nWhich word correctly completes this sentence?",
      options: ["merits", "costs", "form"],
      answer: 2,
      wrong: { 0: "The Court may point out matters of substance, but the decision on the merits stays with the tribunal.", 1: "The Court does fix the costs, but the approval needed before the award is issued is of its form." },
      why: "Scrutiny is a distinctive ICC feature: the Court approves the award's form and may draw attention to points of substance, without limiting the tribunal's freedom to decide.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-07", o: "a3c", type: "mc", marks: 1, diff: 2,
      stem: "The World Trade Organization's dispute settlement system resolves trade disputes between ________.\nWhich words correctly complete this sentence?",
      options: ["private traders", "member governments", "traders and banks"],
      answer: 1,
      wrong: { 0: "Private traders use national courts or arbitration, not the WTO.", 2: "Commercial disputes involving banks also go to courts or arbitration." },
      why: "The WTO deals with disputes between its member states about the trade rules they have agreed; businesses have no direct access to it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-08", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Kessler AG and Mbeki Trading have agreed that disputes will go to ICC arbitration. Kessler files a request for arbitration.\nWhich body confirms or appoints the arbitrators and later scrutinises the draft award?",
      options: [
        "The ICC International Court of Arbitration",
        "The World Trade Organization",
        "The arbitral tribunal itself",
        "The national court at the place of arbitration"
      ],
      answer: 0,
      wrong: { 1: "The WTO handles disputes between governments only.", 2: "The tribunal cannot appoint itself, and it is the tribunal's draft award that is scrutinised.", 3: "In an ICC arbitration these tasks fall to the ICC Court, not the local court." },
      why: "The ICC Court administers ICC arbitrations: it confirms or appoints arbitrators and scrutinises draft awards before signature.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-09", o: "a3c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the ICC International Court of Arbitration true or false?",
      rows: [
        "It was set up in the 1920s",
        "It decides the merits of each dispute referred to it",
        "It can decide a party's challenge to an arbitrator",
        "Only members of the ICC may use it"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The Court dates from 1923 and decides challenges to arbitrators. The tribunal, not the Court, decides the merits, and any parties may agree to ICC arbitration.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-10", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Institutional arbitration gives the parties a body that can step in if, for example, one side fails to appoint an arbitrator.\n2. In ad hoc arbitration, the parties may adopt ready-made rules such as the UNCITRAL Arbitration Rules.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: UNCITRAL's rules were written for ad hoc use.", 1: "Statement 1 is also right: an institution can appoint when a party will not.", 3: "Both statements are right." },
      why: "An institution supervises the process and fills gaps such as a missing appointment. Ad hoc parties have no institution but can adopt published rules such as UNCITRAL's.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-11", o: "a3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following administer arbitrations between businesses?",
      options: [
        "The London Court of International Arbitration",
        "The International Monetary Fund",
        "The Singapore International Arbitration Centre",
        "UNCITRAL, the UN commission on trade law"
      ],
      answer: [0, 2],
      wrong: { 1: "The IMF supports the international monetary system and does not run commercial arbitrations.", 3: "UNCITRAL drafts model laws and rules but does not administer arbitrations." },
      why: "The LCIA and SIAC are arbitration institutions: they administer arbitrations under their own rules, as the ICC Court does.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-12", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a task of the ICC International Court of Arbitration?",
      options: [
        "Fixing the arbitrators' fees",
        "Deciding challenges to arbitrators",
        "Hearing witnesses on the merits",
        "Confirming arbitrators the parties nominate"
      ],
      answer: 2,
      wrong: { 0: "The Court does fix arbitrators' fees and the costs of the arbitration.", 1: "The Court does decide challenges to arbitrators.", 3: "The Court does confirm arbitrators nominated by the parties." },
      why: "The Court administers; the tribunal hears witnesses and decides the merits of the dispute.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-13", o: "a3c", type: "mc", marks: 2, diff: 3,
      stem: "Rosalind Achebe, a finance manager, asks why her company's export contract names ICC arbitration rather than ad hoc arbitration.\nWhat is the main benefit of the ICC choice?",
      options: [
        "The award can be appealed to the ICC on its merits",
        "An institution supervises the process and checks the award",
        "It removes the need to pay any arbitrators' fees",
        "Its awards need no court to enforce them"
      ],
      answer: 1,
      wrong: { 0: "The ICC Court does not rehear disputes on the merits.", 2: "Arbitrators' fees are still paid; the Court fixes them.", 3: "If a party will not comply, enforcement still needs a national court." },
      why: "Institutional arbitration brings supervision: the ICC Court forms the tribunal if needed, decides challenges, sets costs and scrutinises the award.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-14", o: "a3c", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the body.",
      rows: [
        "Resolves trade disputes between member governments",
        "Administers arbitrations under its own rules from Paris",
        "Drafts model laws and rules on international trade"
      ],
      cols: ["ICC International Court of Arbitration", "UNCITRAL", "World Trade Organization"],
      answer: [2, 0, 1],
      why: "The WTO settles disputes between governments; the ICC Court administers ICC arbitrations; UNCITRAL prepares texts such as the Model Law and the Arbitration Rules.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-15", o: "a3c", type: "mc", marks: 1, diff: 1,
      stem: "Two traders, one in Brazil and one in Japan, want to use ICC arbitration. Which of the following is correct?",
      options: ["They may agree to it, wherever they are based", "They may not, since neither is based in France", "They may, but only with the French court's consent"],
      answer: 0,
      wrong: { 1: "ICC arbitration is open to parties of any nationality; the Court's seat in Paris does not limit who uses it.", 2: "No national court's consent is needed; the parties' agreement is enough." },
      why: "The ICC Court is in Paris, but it administers arbitrations worldwide for parties from every region, and they can be seated in many countries.",
      rev: ['solve', 'fact']
    },
    // a3d: the UNCITRAL Model Law: scope, agreement, courts
    {
      id: "a3d-01", o: "a3d", type: "mc", marks: 1, diff: 1,
      stem: "The UNCITRAL Model Law on International Commercial Arbitration is a ________ that states may adopt, with or without changes.\nWhich words correctly complete this sentence?",
      options: ["binding treaty", "model for national law", "set of institution rules"],
      answer: 1,
      wrong: { 0: "A treaty binds the states that join it; the Model Law binds no one until a state enacts it.", 2: "Institutional rules, such as the ICC Rules, apply by the parties' choice; the Model Law becomes a state's law." },
      why: "The Model Law is a template for national legislation: each state decides whether, and how, to adopt it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-02", o: "a3d", type: "mc", marks: 1, diff: 2,
      stem: "Under the Model Law, what is the effect on the arbitration clause of a finding that the main contract is void?",
      options: ["The clause automatically falls with the contract", "The clause is not automatically invalid", "The clause can be enforced only by a court"],
      answer: 1,
      wrong: { 0: "The Model Law treats the clause as independent of the contract, so it does not fall automatically.", 2: "The clause gives the tribunal power to rule; it does not hand the dispute to a court." },
      why: "This is separability: the Model Law treats an arbitration clause as an agreement independent of the other terms, so a finding that the contract is void does not automatically invalidate the clause.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-03", o: "a3d", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following makes an arbitration international under the Model Law?",
      options: [
        "The parties' places of business are in different states",
        "One party is a very large company",
        "The contract is written in English"
      ],
      answer: 0,
      wrong: { 1: "Size is irrelevant to whether an arbitration is international.", 2: "The language of the contract is not one of the tests." },
      why: "An arbitration is international if the parties' places of business are in different states when they make the arbitration agreement, among other tests.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-04", o: "a3d", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT an arbitration agreement under the Model Law?",
      options: ["A clause in the main contract", "A notice the other party never agreed to", "A separate agreement made after a dispute arises"],
      answer: 1,
      wrong: { 0: "An arbitration clause in the main contract is an arbitration agreement.", 2: "A separate agreement may cover disputes that have already arisen." },
      why: "An arbitration agreement needs both parties' assent. It may be a clause in a contract or a separate agreement, and may cover disputes that have arisen or may arise.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-05", o: "a3d", type: "match", marks: 1, diff: 2,
      stem: "Are the following statements about the Model Law true or false?",
      rows: [
        "An arbitration agreement made in an exchange of emails can meet the form requirement",
        "A court must always hear a case itself if one party asks it to"
      ],
      cols: ["True", "False"],
      answer: [0, 1],
      why: "Electronic communications that can be read later count as writing. A court asked in time must refer a matter covered by a valid arbitration agreement to arbitration.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-06", o: "a3d", type: "mc", marks: 1, diff: 2,
      stem: "In matters governed by the Model Law, a court may intervene ________.\nWhich words correctly complete this sentence?",
      options: ["whenever a party asks it to", "where the Model Law allows", "if the sum in dispute is large"],
      answer: 1,
      wrong: { 0: "A party's request is not enough: intervention needs a basis in the Model Law.", 2: "The amount in dispute gives a court no extra power." },
      why: "The Model Law limits court intervention to the cases it provides for, such as appointments, challenges, interim measures and setting aside.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-07", o: "a3d", type: "mc", marks: 1, diff: 2,
      stem: "A party is sued in court over a matter covered by an arbitration agreement. Under the Model Law, by when must it ask the court to refer the parties to arbitration?",
      options: [
        "At any time before judgment",
        "Only once the arbitrators are appointed",
        "No later than its first statement on the substance"
      ],
      answer: 2,
      wrong: { 0: "Waiting until near judgment is too late: the request must be made early.", 1: "No tribunal need exist yet; the request comes in the court case." },
      why: "The request must come no later than the party's first statement on the substance of the dispute; after that, the court is no longer bound to refer.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-08", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Ferrante Srl and Hallam Foods, based in different countries, have a supply contract with a valid arbitration clause. Hallam sues Ferrante in court. With its first statement in the case, Ferrante asks the court to refer the dispute to arbitration. The court's state has adopted the Model Law.\nWhat must the court do?",
      options: [
        "Refer the parties to arbitration",
        "Hear the case, because Hallam chose the court",
        "Decide the merits, then send costs to arbitration",
        "Stay the case only if Hallam agrees"
      ],
      answer: 0,
      wrong: { 1: "One party's choice of court cannot override the arbitration agreement.", 2: "The court may not decide the merits of a matter it must refer.", 3: "Hallam's consent is not needed: the referral is mandatory." },
      why: "On a timely request, the court must refer the parties to arbitration unless the agreement is null and void, inoperative or incapable of being performed.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-09", o: "a3d", type: "match", marks: 2, diff: 3,
      stem: "A state has adopted the 2006 Model Law with Option I for the form of the agreement (the option that keeps a writing requirement). Are the following statements about arbitration agreements under it true or false?",
      rows: [
        "An agreement in emails that can be read later can be valid",
        "An agreement is valid only if both parties sign it in ink",
        "An agreement can cover only disputes that have already arisen",
        "An agreement alleged in a statement of claim and not denied in the defence can count"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Writing is read widely: emails and an exchange of claim and defence in which the agreement is alleged and not denied both count. Signatures in ink are not required, and future disputes may be covered.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-10", o: "a3d", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements about the Model Law.\n1. If the tribunal finds the main contract void, the arbitration clause is automatically void too.\n2. A court may grant interim measures in support of an arbitration without this being incompatible with the arbitration agreement.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: by separability the clause survives unless itself invalid.", 2: "Statement 1 is wrong.", 3: "Statement 2 is right: asking a court for interim measures does not breach the agreement." },
      why: "Separability keeps the clause alive when the contract fails. The Model Law expressly allows a party to seek interim measures from a court before or during the arbitration.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-11", o: "a3d", type: "mr", marks: 2, diff: 2,
      stem: "A court is asked in time to refer a dispute to arbitration under the Model Law. Which TWO of the following would allow it to refuse?",
      options: [
        "The arbitration agreement is null and void",
        "The arbitration agreement is incapable of being performed",
        "The claim is for a very large sum",
        "The claimant prefers to stay in court",
        "Arbitration would cost more than court"
      ],
      answer: [0, 1],
      wrong: { 2: "The size of the claim is irrelevant.", 3: "The claimant agreed to arbitrate; its preference now does not matter.", 4: "Cost is not a ground for refusing referral." },
      why: "Referral may be refused only if the agreement is null and void, inoperative or incapable of being performed.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-12", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a basis for an arbitration being international under the Model Law?",
      options: [
        "The parties' places of business are in different states",
        "The place of arbitration is outside the state of their places of business",
        "The parties expressly agree the subject-matter relates to more than one country",
        "One party's directors are foreign nationals"
      ],
      answer: 3,
      wrong: { 0: "This is a basis: places of business in different states.", 1: "This is a basis: a seat outside the parties' state.", 2: "This is a basis: an express agreement that more than one country is involved." },
      why: "The tests look at places of business, the seat, the place of performance or closest connection, and the parties' express agreement, not anyone's nationality.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-13", o: "a3d", type: "mc", marks: 2, diff: 3,
      stem: "Ingrid Solberg's company and a customer both have their only places of business in the same country. Their arbitration agreement names a city in another country as the place of arbitration, and that country has adopted the Model Law.\nIs the arbitration international under the Model Law?",
      options: [
        "No: both firms are in one country",
        "Yes: the seat is abroad",
        "No: only the goods' route counts",
        "Yes: but only with a court's leave"
      ],
      answer: 1,
      wrong: { 0: "Sharing a country is not decisive: another test can still be met.", 2: "The place of performance is one test among several, not the only one.", 3: "No court permission is needed for an arbitration to be international." },
      why: "An arbitration is international if the place of arbitration fixed in the agreement is outside the state where the parties have their places of business.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-14", o: "a3d", type: "match", marks: 2, diff: 3,
      stem: "An arbitration is seated in a state that has adopted the Model Law. May a court of that state act in each situation?",
      rows: [
        "Appointing an arbitrator when a party fails to do so",
        "Reviewing the tribunal's order on the timetable mid-way",
        "Granting an interim order to preserve the goods in dispute",
        "Replacing the agreed procedure with court rules because one party asks"
      ],
      cols: ["Court may act", "Court may not act"],
      answer: [0, 1, 0, 1],
      why: "Courts may act only where the Model Law provides: appointments and interim measures are provided for. Nothing allows them to review procedural orders or rewrite the agreed procedure.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3d-15", o: "a3d", type: "mc", marks: 1, diff: 1,
      stem: "For which kind of arbitration was the UNCITRAL Model Law written?",
      options: ["Disputes between states under treaties", "Consumer disputes within one state", "International commercial arbitration"],
      answer: 2,
      wrong: { 0: "The Model Law is about commercial arbitration, not disputes between states under treaties.", 1: "Its scope is international commercial arbitration; purely domestic consumer disputes are outside it." },
      why: "The Model Law governs international commercial arbitration, and 'commercial' is read widely to cover all trading relationships.",
      rev: ['solve', 'fact']
    },
    // a3e: the tribunal, challenges, jurisdiction and proceedings
    {
      id: "a3e-01", o: "a3e", type: "mc", marks: 1, diff: 1,
      stem: "If the parties have not agreed the number of arbitrators, the Model Law provides for ________ arbitrators.\nWhich word correctly completes this sentence?",
      options: ["two", "three", "five"],
      answer: 1,
      wrong: { 0: "An even number risks deadlock; the default is three.", 2: "Five is not the default; it would be costly and slow." },
      why: "Failing agreement, there are three arbitrators: one appointed by each party and a third chosen by those two.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-02", o: "a3e", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT correct about an arbitral tribunal's jurisdiction under the Model Law?",
      options: ["The tribunal may rule on its own jurisdiction", "Only a court may rule on its jurisdiction", "A court may later review the tribunal's ruling"],
      answer: 1,
      wrong: { 0: "This is correct: the Model Law expressly gives the tribunal this power.", 2: "This is correct: a party may ask the court to review the tribunal's ruling on jurisdiction." },
      why: "This is competence-competence: the tribunal decides first whether it has jurisdiction, including objections to the arbitration agreement, subject to later review by the court.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-03", o: "a3e", type: "mc", marks: 1, diff: 2,
      stem: "On which ground may an arbitrator be challenged under the Model Law?",
      options: [
        "The arbitrator's nationality differs from both parties'",
        "A party dislikes the arbitrator's procedural orders",
        "Justifiable doubts about impartiality or independence"
      ],
      answer: 2,
      wrong: { 0: "Nationality is no bar to acting as arbitrator unless the parties agree otherwise.", 1: "Disagreement with orders is not a ground; the arbitrator must lack impartiality, independence or agreed qualifications." },
      why: "A challenge lies only for justifiable doubts as to impartiality or independence, or a lack of the qualifications the parties agreed.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-04", o: "a3e", type: "mc", marks: 1, diff: 1,
      stem: "A tribunal of three is to be formed and the parties have agreed no procedure. Which of the following is NOT part of the Model Law's default?",
      options: ["Each party appoints one arbitrator", "The two appointees choose the third", "The court names all three at once"],
      answer: 2,
      wrong: { 0: "Under the default, each party does appoint one arbitrator.", 1: "Under the default, the two party-appointed arbitrators do choose the presiding third." },
      why: "Each party names one arbitrator and the two appointees choose the third. The court steps in only if a party or the two arbitrators fail to appoint in time.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-05", o: "a3e", type: "match", marks: 1, diff: 3,
      stem: "Match each step to the time limit the Model Law sets where the parties have agreed none.",
      rows: [
        "A party appoints its arbitrator after the other party's request",
        "A party sends its written challenge after learning of the grounds"
      ],
      cols: ["15 days", "30 days"],
      answer: [1, 0],
      why: "A party has 30 days from a request to appoint its arbitrator, failing which the court may appoint. A challenge must be made within 15 days of learning of the tribunal's constitution or the grounds.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-06", o: "a3e", type: "mc", marks: 1, diff: 2,
      stem: "A plea that the tribunal has no jurisdiction must be raised no later than the ________.\nWhich words correctly complete this sentence?",
      options: ["statement of defence", "close of the hearings", "delivery of the award"],
      answer: 0,
      wrong: { 1: "Waiting until the hearings close is too late.", 2: "After the award, the point can only be raised in court, and may be lost by delay." },
      why: "The Model Law requires a jurisdiction plea no later than the submission of the statement of defence, so that the question is settled early.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-07", o: "a3e", type: "mc", marks: 1, diff: 2,
      stem: "When must a person approached to be an arbitrator disclose circumstances that may raise doubts about their independence?",
      options: ["Only if a party asks", "Only once the award is made", "From approach to the end"],
      answer: 2,
      wrong: { 0: "Disclosure does not wait for a question: the duty is the arbitrator's own.", 1: "Disclosure after the award would come too late to allow a challenge." },
      why: "The duty to disclose starts when the person is approached and continues for the whole arbitration.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-08", o: "a3e", type: "mc", marks: 2, diff: 3,
      stem: "Kestrel Ltd appointed Tomasz Wierzbicki as its arbitrator. After the appointment, Kestrel learns for the first time that he is a director of the other party's parent company.\nMay Kestrel challenge him under the Model Law?",
      options: [
        "No: it appointed him itself",
        "Yes: it learnt of this after appointing",
        "No: only the other side may challenge him",
        "Yes: but only once the award is made"
      ],
      answer: 1,
      wrong: { 0: "Appointing him does not bar a challenge for reasons learnt later.", 2: "Either party may challenge; the limit on one's own appointee concerns timing of knowledge.", 3: "The challenge must be made within 15 days of learning the facts, not after the award." },
      why: "A party may challenge its own appointee for reasons it became aware of only after the appointment; a directorship in the other side's group gives justifiable doubts.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-09", o: "a3e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about arbitral proceedings under the Model Law true or false?",
      rows: [
        "Each party must be treated equally and given a full opportunity to present its case",
        "If no procedure is agreed, the tribunal may conduct the arbitration as it thinks fit",
        "If the respondent fails to submit a defence, the tribunal must treat the claim as admitted",
        "A tribunal must hold an oral hearing even if the parties agreed to documents only"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Equal treatment is mandatory, and the tribunal sets the procedure failing agreement. A missing defence is not an admission, and the parties may agree to proceed on documents.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-10", o: "a3e", type: "mc", marks: 2, diff: 3,
      stem: "A tribunal has rejected a party's challenge to an arbitrator, and the party has asked the court to decide.\n1. The court's decision on the challenge can be appealed.\n2. While the court considers it, the tribunal, including the challenged arbitrator, may continue and make an award.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the court's decision is not subject to appeal.", 2: "Statement 1 is wrong.", 3: "Statement 2 is right: a challenge does not halt the arbitration." },
      why: "The Model Law makes the court's decision on a challenge final and lets the tribunal carry on meanwhile, so challenges cannot be used just to delay.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-11", o: "a3e", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO of the following statements about the tribunal's jurisdiction under the Model Law are correct?",
      options: [
        "The tribunal may rule on objections to the validity of the arbitration agreement",
        "Having appointed an arbitrator does not stop a party pleading lack of jurisdiction",
        "The tribunal must refer every jurisdiction question to a court first",
        "A ruling that the tribunal has jurisdiction can never be reviewed by a court",
        "A party loses any jurisdiction objection merely by taking part"
      ],
      answer: [0, 1],
      wrong: { 2: "The tribunal may decide the question itself first.", 3: "A party may ask the court to decide within 30 days of a preliminary ruling.", 4: "A party may take part and still raise the plea, provided it does so by the statement of defence." },
      why: "Competence-competence lets the tribunal rule on its own jurisdiction, and the Model Law says appointing an arbitrator does not prevent a plea of no jurisdiction.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-12", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT something the parties are free to agree under the Model Law?",
      options: [
        "That one side may not put its case",
        "The language used in the proceedings",
        "The place where the arbitration sits",
        "How many arbitrators there will be"
      ],
      answer: 0,
      wrong: { 1: "The parties may agree the language.", 2: "The parties may agree the place of arbitration.", 3: "The parties may agree the number of arbitrators." },
      why: "Equal treatment and a full opportunity for each party to present its case are mandatory rules the parties cannot agree away.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-13", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Brightwater Ltd starts an arbitration but then fails, without showing sufficient cause, to send its statement of claim within the time set. The parties have agreed nothing about this.\nWhat does the Model Law say the tribunal shall do?",
      options: [
        "Terminate the proceedings",
        "Continue and award Brightwater its claim",
        "Treat the respondent as admitting the claim",
        "Refer the dispute to the court"
      ],
      answer: 0,
      wrong: { 1: "A claimant that does not set out its claim cannot be awarded it.", 2: "Admission is never inferred from a default, and here the claimant defaulted.", 3: "There is no referral to court for a claimant's default." },
      why: "If the claimant fails to communicate its statement of claim without sufficient cause, the tribunal terminates the proceedings.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-14", o: "a3e", type: "match", marks: 2, diff: 3,
      stem: "The parties have agreed nothing on these matters. Under the Model Law, who decides each one?",
      rows: [
        "Who the sole arbitrator is, when the parties cannot agree on one",
        "The place of arbitration",
        "A challenge that the tribunal has rejected, on a party's request"
      ],
      cols: ["The court or authority", "The tribunal"],
      answer: [0, 1, 0],
      why: "The court appoints a sole arbitrator the parties cannot agree on and decides challenges the tribunal has rejected. The tribunal fixes the place of arbitration, having regard to the circumstances.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-15", o: "a3e", type: "mc", marks: 1, diff: 2,
      stem: "Unless the parties agree otherwise, when do arbitral proceedings begin under the Model Law?",
      options: ["When the respondent receives the request", "When the tribunal holds its first hearing", "When the claimant sends the request"],
      answer: 0,
      wrong: { 1: "The proceedings start well before any hearing, when the respondent receives the request.", 2: "Sending is not enough; the default start is the respondent's receipt of the request." },
      why: "Fixing the start date matters for time limits; the default is the date the respondent receives the request to refer the dispute to arbitration.",
      rev: ['solve', 'fact']
    },
    // a3f: awards, setting aside and enforcement
    {
      id: "a3f-01", o: "a3f", type: "mc", marks: 1, diff: 1,
      stem: "Unless the parties agree otherwise, decisions of a tribunal of three arbitrators are made by ________.\nWhich words correctly complete this sentence?",
      options: ["all members together", "a majority of its members", "the presiding arbitrator"],
      answer: 1,
      wrong: { 0: "Unanimity is not required.", 2: "The presiding arbitrator may decide questions of procedure only if authorised; decisions are by majority." },
      why: "The Model Law provides for decisions by a majority of the members of the tribunal, unless the parties agree otherwise.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-02", o: "a3f", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a ground on which a court may set aside an award under the Model Law?",
      options: ["The award deals with a dispute outside the arbitration agreement", "A party was not given proper notice of the proceedings", "The arbitrators made a mistake of law"],
      answer: 2,
      wrong: { 0: "An award beyond the scope of the submission to arbitration is a listed ground.", 1: "Lack of proper notice, or being unable to present one's case, is a listed ground." },
      why: "Setting aside is limited to listed grounds about the agreement, notice and fairness, scope, the tribunal or procedure, arbitrability and public policy. The court does not review errors of fact or law.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-03", o: "a3f", type: "mc", marks: 1, diff: 2,
      stem: "Within what period must an application to set aside an award be made under the Model Law?",
      options: ["Three months from receipt", "Thirty days from the last hearing", "One year from the award date"],
      answer: 0,
      wrong: { 1: "Thirty days is the period for correction or interpretation, and it runs from receipt of the award.", 2: "One year is far longer than the Model Law allows." },
      why: "An application to set aside may not be made after three months from the date the applicant received the award.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-04", o: "a3f", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is a requirement for the form of an award under the Model Law?",
      options: ["It is approved by a court first", "It is in writing and signed", "It is read aloud to the parties"],
      answer: 1,
      wrong: { 0: "No court approval is needed before an award is delivered.", 2: "A signed copy is delivered to each party; nothing requires the award to be read aloud." },
      why: "An award must be in writing, signed, reasoned unless agreed otherwise, and state its date and place; a signed copy goes to each party. No court approval is needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-05", o: "a3f", type: "match", marks: 1, diff: 3,
      stem: "For each ground for setting aside an award, must the applicant prove it, or may the court find it itself?",
      rows: [
        "The award conflicts with the public policy of the state",
        "A party was not given proper notice of the proceedings",
        "The subject-matter cannot be settled by arbitration under the state's law"
      ],
      cols: ["The applicant must prove it", "The court may find it itself"],
      answer: [1, 0, 1],
      why: "Lack of notice is one of the grounds the applicant must prove. Public policy and non-arbitrability are grounds the court may find itself.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-06", o: "a3f", type: "mc", marks: 1, diff: 1,
      stem: "Under the New York Convention, an award made in one contracting state can be ________ in the courts of another.\nWhich words correctly complete this sentence?",
      options: ["recognised and enforced", "reheard on the full merits", "appealed on points of law"],
      answer: 0,
      wrong: { 1: "Courts do not rehear the dispute; they recognise and enforce subject to narrow grounds.", 2: "The Convention provides no appeal on points of law." },
      why: "The 1958 New York Convention obliges member states to recognise and enforce foreign arbitral awards, refusing only on limited grounds.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-07", o: "a3f", type: "mc", marks: 1, diff: 2,
      stem: "If the parties settle during the arbitration, the tribunal may, if they ask and it does not object, record the settlement as ________.\nWhich words correctly complete this sentence?",
      options: ["an award on agreed terms", "a court judgment", "a new arbitration agreement"],
      answer: 0,
      wrong: { 1: "Tribunals cannot make court judgments.", 2: "A settlement ends the dispute; it is not a new agreement to arbitrate." },
      why: "An award on agreed terms has the same status and effect as any other award, so it can be enforced like one.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-08", o: "a3f", type: "mc", marks: 2, diff: 2,
      stem: "An award is made against Dunmore Freight. Dunmore shows that the tribunal also decided a claim about a second contract that the arbitration agreement does not cover.\nOn which ground may the court set aside that part of the award?",
      options: [
        "The evidence was misjudged",
        "Only a majority signed it",
        "It goes beyond the submission",
        "It breaks public policy"
      ],
      answer: 2,
      wrong: { 0: "Weighing of evidence concerns the merits, which the court does not review.", 1: "Majority signatures are enough if the reason for the missing one is stated.", 3: "Nothing suggests a breach of the state's basic principles; the defect is one of scope." },
      why: "An award dealing with a dispute outside the terms of the submission may be set aside; if that part can be separated, only it is set aside.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-09", o: "a3f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about awards under the Model Law true or false?",
      rows: [
        "An award must give reasons unless the parties agreed none are needed or it records a settlement",
        "An award binds only in the country where it was made",
        "A party may ask the tribunal to correct a typing error within 30 days of receiving the award",
        "A court hearing a setting-aside application reviews the whole case afresh"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Reasons are required with two exceptions, and errors in typing or figures can be corrected within 30 days. Awards are recognised as binding whatever their country of origin, and courts do not rehear the case.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-10", o: "a3f", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements about enforcing an award under the Model Law.\n1. A court may refuse enforcement if the award has been set aside by a court of the country where it was made.\n2. A court may refuse enforcement because it would have decided the dispute differently.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a different view of the merits is no ground.", 2: "Statement 2 is wrong.", 3: "Statement 1 is right: an award set aside where it was made may be refused enforcement." },
      why: "The grounds for refusing enforcement follow the New York Convention and include an award set aside or suspended where it was made; they never allow review of the merits.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-11", o: "a3f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following, if proved, are grounds for setting aside an award under the Model Law?",
      options: [
        "A party lacked capacity to make the arbitration agreement",
        "The tribunal was not formed as the parties had agreed",
        "The losing party has found new lawyers",
        "The damages awarded seem too high",
        "The arbitrator applied the contract strictly"
      ],
      answer: [0, 1],
      wrong: { 2: "A change of lawyers is irrelevant.", 3: "The amount awarded is a matter of merits, which the court does not review.", 4: "Applying the contract is what the tribunal must do." },
      why: "Incapacity of a party and a tribunal not formed in line with the agreement are both listed grounds the applicant must prove.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-12", o: "a3f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a requirement for the form of an award under the Model Law?",
      options: [
        "It is in writing",
        "It is signed by the arbitrator or arbitrators",
        "It states its date and the place of arbitration",
        "It is registered with UNCITRAL"
      ],
      answer: 3,
      wrong: { 0: "Writing is required.", 1: "Signature is required (a majority's suffices if the missing one is explained).", 2: "The date and place must be stated." },
      why: "UNCITRAL drafts texts but keeps no register of awards; an award needs writing, signature, reasons unless excused, date and place.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-13", o: "a3f", type: "mc", marks: 2, diff: 3,
      stem: "Gisela Mortensen's company and its customer chose the law of a named state for their contract. One arbitrator would rather decide the dispute on what seems fair and just.\nWhen may the tribunal decide in that way?",
      options: [
        "Whenever the chosen law seems harsh",
        "If a majority of the arbitrators agree",
        "Only with the parties' express consent",
        "Never, in any arbitration"
      ],
      answer: 2,
      wrong: { 0: "The tribunal must apply the chosen law, however harsh.", 1: "The tribunal's own majority cannot give itself this power.", 3: "It is possible if the parties expressly authorise it." },
      why: "A tribunal may decide on what is fair and just, as amiable compositeur, only if the parties have expressly authorised it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-14", o: "a3f", type: "match", marks: 2, diff: 2,
      stem: "Is each complaint a ground for setting aside an award under the Model Law?",
      rows: [
        "The arbitrator weighed the evidence differently from how a judge would",
        "One party was never told of the hearing and could not present its case",
        "The award requires a party to act against the state's public policy",
        "The award was made by a majority of two to one"
      ],
      cols: ["A ground", "Not a ground"],
      answer: [1, 0, 0, 1],
      why: "Lack of notice and conflict with public policy are grounds. Weighing evidence is the merits, and majority decisions are the default rule.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-15", o: "a3f", type: "mc", marks: 1, diff: 1,
      stem: "Under the Model Law, what status does an award on agreed terms have?",
      options: ["The same effect as any other award", "That of a contract only, not an award", "That of a court judgment once registered"],
      answer: 0,
      wrong: { 1: "Recording the settlement as an award gives it an award's status, not merely that of a contract.", 2: "No registration turns it into a judgment; it is an award, enforceable as one." },
      why: "The Model Law gives an award on agreed terms the same status and effect as any other award on the merits, so the parties can enforce it as an award, for example under the New York Convention.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24 (audit against the specimen and examiner's reports)
    {
      id: "a3e-16", o: "a3e", type: "mc", marks: 1, diff: 2,
      stem: "Orrin Freight and Pellow Mining are in an arbitration under a law based on the UNCITRAL Model Law. Pellow appointed one of the arbitrators without objecting to anything. While preparing its statement of defence, Pellow comes to believe that the arbitration agreement is void and wants to argue that the tribunal has no jurisdiction. By when must Pellow raise this plea?",
      options: [
        "No later than its statement of defence",
        "Before it appointed its own arbitrator",
        "At any time before the tribunal makes its award"
      ],
      answer: 0,
      wrong: { 1: "Appointing, or taking part in appointing, an arbitrator does not stop a party raising the plea.", 2: "The plea must come by the statement of defence; the tribunal admits a later one only if it finds the delay justified." },
      why: "Under Article 16(2) of the Model Law a plea that the tribunal has no jurisdiction is raised no later than the submission of the statement of defence, and having appointed an arbitrator does not bar it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-17", o: "a3e", type: "mc", marks: 2, diff: 3,
      stem: "In an arbitration under a law based on the UNCITRAL Model Law, Quist SA filed its statement of defence on 1 March without saying anything about jurisdiction. On 2 April the claimant, Harlow Ltd, added a new claim, and on 4 April Quist said that the new claim falls outside the arbitration agreement. On 20 April Quist said for the first time that the arbitration clause was never validly agreed, giving no reason for the delay. Which statement is correct?",
      options: [
        "Both pleas are out of time, as each came after the defence",
        "The plea on the clause is late, but the plea on the new claim is in time",
        "The plea on the new claim is late, but the plea on the clause is in time",
        "Both pleas are in time, as the tribunal has not yet made its award"
      ],
      answer: 1,
      wrong: { 0: "A plea that the tribunal is exceeding its authority is raised as soon as the matter arises, which Quist did on 4 April.", 2: "This reverses the two rules: the plea on the clause had to come by the statement of defence.", 3: "Neither plea may wait until the award; each has its own time limit." },
      why: "Article 16(2): a plea of no jurisdiction comes no later than the statement of defence, so the 20 April plea is late; a plea that the tribunal is exceeding its authority is raised as soon as the matter arises, so the 4 April plea is in time.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3f-16", o: "a3f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about an award under the UNCITRAL Model Law true or false?",
      rows: [
        "The award must be made in writing",
        "The award must state its date and the place of arbitration",
        "The signatures of a majority of the arbitrators are enough, if the reason for a missing one is stated",
        "A party may apply to set the award aside within three months of receiving it"
      ],
      cols: ["True","False"],
      answer: [0, 0, 0, 0],
      why: "All four are true. An award is in writing, dated and states the place of arbitration; a majority's signatures suffice when the missing one is explained; and an application to set it aside is made within three months of receiving it.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-a3-01", area: "a", o: ["a3d", "a3e", "a3f"],
      scenario: "Corvina Foods and Taluka Packaging have their places of business in different countries. Their supply contract says that disputes will be settled by arbitration in a named city, in a state that has adopted the UNCITRAL Model Law. It says nothing about the number of arbitrators or how they are appointed. A dispute arises over late deliveries. Taluka starts an arbitration, appoints Dr Ines Halloran as its arbitrator and asks Corvina in writing to appoint one. Forty days later Corvina has still appointed no one. Corvina then learns that Dr Halloran is a paid consultant to Taluka.",
      items: [
        {
          id: "mtq-a3-01-1", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements true or false?",
          rows: [
            "The tribunal will have three arbitrators",
            "Taluka may ask the court or authority of the seat to appoint Corvina's arbitrator",
            "The arbitration is not international, because the contract is for food",
            "As Taluka appointed Dr Halloran, only Taluka may challenge her"
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 1],
          why: "With no agreed number there are three arbitrators, and Corvina has missed the 30-day period, so the court may appoint. Places of business in different states make it international, and either party may challenge an arbitrator.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Corvina wants to challenge Dr Halloran. No challenge procedure has been agreed. What must Corvina do first?",
          options: [
            "Apply straight to the court of the seat at any time before the award",
            "Send the tribunal written reasons within 15 days of learning this",
            "Wait until the award, then apply to the court to set it aside",
            "Write to Taluka within 30 days asking it to replace Dr Halloran"
          ],
          answer: 1,
          wrong: { 0: "The court decides only after the tribunal has rejected the challenge.", 2: "Waiting risks losing the objection; the challenge must be made within 15 days.", 3: "The written statement goes to the tribunal, not to the other party, and within 15 days." },
          why: "Failing an agreed procedure, the challenge is a written statement of reasons to the tribunal within 15 days; if rejected, the court may be asked within 30 days.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a3-01-3", type: "mr", marks: 2, diff: 3,
          stem: "After the award, Corvina considers applying to set it aside. Which TWO of the following would be grounds, if proved?",
          options: [
            "Corvina was not given proper notice of the hearings",
            "The award deals with matters outside the arbitration clause",
            "The tribunal misread the delivery terms of the contract",
            "The award is in a currency Corvina dislikes",
            "Dr Halloran drafted the reasons for the award"
          ],
          answer: [0, 1],
          wrong: { 2: "Misreading the contract is an error on the merits, which the court does not review.", 3: "The currency of the award is not a ground.", 4: "Who drafts the reasons is no ground; the award must simply be signed and reasoned." },
          why: "Lack of proper notice and an award beyond the scope of the submission are listed grounds the applicant must prove; mistakes on the merits are not.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
