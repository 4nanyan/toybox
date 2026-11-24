// ACCA LW part B2: Obligations of seller and buyer under the CISG. Original content (see acca/tools/FORMAT.md).
(window.ACCA_LW_DATA = window.ACCA_LW_DATA || {}).b2 = {
  lessons: {
    b2a: {
      cap: "Delivery and documents",
      tldr: "The seller must deliver the goods, hand over the documents and pass property, at the place and time the contract or the CISG sets.",
      icon: "arrows",
      points: [
        { h: "Three core duties", t: "Under Article 30 the seller must **deliver the goods**, **hand over any documents** relating to them and **transfer the property** in them, as the contract and the Convention require." },
        { h: "Place: with carriage", t: "If the contract involves carriage, delivery is **handing the goods to the first carrier** for passing on to the buyer. The seller does not have to bring them to the buyer's door." },
        { h: "Place: known location", t: "No carriage, and the goods are specific, from a specific stock or to be made, and both parties knew where they were or would be made: delivery is **placing them at the buyer's disposal there**." },
        { h: "Place: the fallback", t: "In any other case the seller delivers by placing the goods at the buyer's disposal at **the seller's place of business** at the time the contract was made." },
        { h: "Carriage duties", t: "Goods handed to a carrier but not clearly marked for the buyer need a **notice of consignment**. A seller bound to arrange carriage must use usual terms; one not bound to insure must give insurance information if asked." },
        { h: "Time of delivery", t: "On the **fixed or determinable date**; within an agreed **period**, at any time in it chosen by the seller (unless the buyer is to choose); otherwise within a **reasonable time** after the contract is made." },
        { h: "Documents", t: "Documents must be handed over at the **time, place and form** the contract requires. If handed over early, the seller may **cure** defects in them until the due time, if this causes no unreasonable inconvenience or expense." },
        { h: "Damages kept", t: "Where the seller cures early documents or early goods, the buyer keeps any **right to damages** for loss the defect caused." }
      ],
      visual: {
        kind: "flow", title: "Where the seller delivers (Article 31)",
        steps: [
          { h: "Carriage involved?", t: "Yes: hand the goods to the first carrier for the buyer" },
          { h: "Known location?", t: "Specific goods known by both to be at a place: make available there" },
          { h: "Otherwise", t: "Make the goods available at the seller's place of business" },
          { h: "Contract first", t: "A place agreed in the contract overrides all three" }
        ]
      },
      terms: [
        { t: "Delivery", d: "The act by which the seller performs its duty to supply the goods, at the place and in the way the contract or the CISG sets." },
        { t: "First carrier", d: "The first independent transport firm to which the seller hands goods to be carried to the buyer." },
        { t: "Placing at the buyer's disposal", d: "Making goods ready so that the buyer can take them over, with nothing more needed from the seller." },
        { t: "Notice of consignment", d: "A notice from the seller telling the buyer which goods have been sent, where they are not clearly marked for the buyer." },
        { t: "Cure", d: "The seller's right to put right a defect in its performance, within the limits the CISG allows." }
      ],
      example: {
        scenario: "Brannock Mills agrees to sell 40 rolls of cloth to Ostend Tailoring. The contract says nothing about the place of delivery, but it requires Brannock to arrange for a road haulier to take the rolls to Ostend's workshop in another country.",
        steps: [
          "The contract sets no place, so Article 31 decides.",
          "The contract involves carriage of the goods to the buyer.",
          "Delivery is therefore made when Brannock hands the rolls to the first carrier, the road haulier.",
          "If the rolls are not clearly marked for Ostend, Brannock must send a notice of consignment.",
          "No date is fixed, so Brannock must deliver within a reasonable time after the contract is made."
        ],
        answer: "Brannock has delivered once the haulier takes the rolls; it does not have to bring them to Ostend's workshop itself."
      },
      traps: [
        { wrong: "Delivery always means bringing goods to the buyer.", right: "With carriage, delivery is handing the goods to the first carrier." },
        { wrong: "With no agreed date, the buyer may demand delivery at once.", right: "The seller must deliver within a reasonable time after the contract is made." },
        { wrong: "Within an agreed period, the buyer picks the day.", right: "The seller chooses the day, unless the circumstances show the buyer is to choose." },
        { wrong: "Faulty documents handed over early end the matter.", right: "The seller may cure them until the due time, and the buyer keeps damages." }
      ],
      check: {
        q: "A contract involving carriage says nothing about the place of delivery. Where does the seller deliver?",
        options: ["By handing the goods to the first carrier", "At the buyer's place of business", "At the port of destination"],
        answer: 0,
        why: "Under Article 31, where the contract involves carriage, the seller delivers by handing the goods to the first carrier for passing on to the buyer."
      }
    },
    b2b: {
      cap: "Conforming goods",
      tldr: "Goods must match the contract and be fit and well packed; the buyer must examine, give notice in time, and get goods free of claims.",
      icon: "search",
      points: [
        { h: "What the contract says", t: "Article 35: goods must be of the **quantity, quality and description** the contract requires and be **contained or packaged** as it requires." },
        { h: "Default standards", t: "Unless agreed otherwise, goods must be **fit for their ordinary purpose**, fit for a **particular purpose made known** and relied on, match any **sample or model**, and be **packaged** in the usual or an adequate way." },
        { h: "Buyer's knowledge", t: "The seller is not liable under the default standards for a defect the buyer **knew of, or could not have been unaware of**, when the contract was made." },
        { h: "When conformity counts", t: "The seller is liable for a defect existing **when risk passes**, even if it appears later, and for later defects caused by its own breach, such as a broken **guarantee**." },
        { h: "Examine promptly", t: "The buyer must examine the goods within **as short a period as is practicable**. Where goods are carried, examination may wait until they **arrive**." },
        { h: "Give notice", t: "The buyer loses its rights unless it gives notice **saying what is wrong** within a **reasonable time** of finding the defect (or when it ought to have), and at the latest **two years** after handover, unless a guarantee runs longer." },
        { h: "Seller who knew", t: "The seller **cannot rely** on late examination or notice if the defect relates to facts it **knew or could not have been unaware of** and did not disclose." },
        { h: "Free of claims", t: "Goods must be **free from any right or claim of a third party**, unless the buyer agreed otherwise. For **intellectual property** claims, the seller is liable only for those it knew or could not have been unaware of." }
      ],
      visual: {
        kind: "compare", title: "Conformity: what the seller must supply",
        cols: ["What it means", "Set by"],
        rows: [
          { h: "Quantity, quality, description", cells: ["Whatever the contract states", "The contract"] },
          { h: "Ordinary purpose", cells: ["Fit for usual uses of such goods", "The CISG, unless excluded"] },
          { h: "Particular purpose", cells: ["Fit for a purpose made known", "The CISG, if buyer relied"] },
          { h: "Sample or model", cells: ["Same qualities as the sample", "The CISG, unless excluded"] },
          { h: "Packaging", cells: ["Usual way, or adequate to protect", "The CISG, unless excluded"] },
          { h: "Third-party claims", cells: ["Free of others' rights and claims", "The CISG, unless buyer agreed"] }
        ]
      },
      terms: [
        { t: "Lack of conformity", d: "A failure of the goods to meet the contract's or the CISG's standards of quantity, quality, description or packaging." },
        { t: "Particular purpose", d: "A special use of the goods that the buyer made known to the seller, expressly or impliedly, when the contract was made." },
        { t: "Notice of non-conformity", d: "A notice from the buyer to the seller describing what is wrong with the goods, which must be given within a reasonable time." },
        { t: "Third-party claim", d: "A right to or claim over the goods held by someone other than the buyer, such as an owner, a lender or the holder of a patent." }
      ],
      example: {
        scenario: "Velloria Pumps sells 20 pumps to Kestrand Farms, which says in its order that they will lift water from a deep well. The pumps are fine for normal use but cannot lift from that depth. Kestrand finds this on the day they are installed and writes to Velloria a week later, saying the pumps fail at that depth.",
        steps: [
          "Kestrand made a particular purpose known when the contract was made.",
          "Nothing shows Kestrand did not rely, or could not reasonably rely, on Velloria's skill, so the pumps had to be fit for it.",
          "The pumps are not fit for that purpose, so they do not conform under Article 35.",
          "Kestrand examined them promptly and gave notice saying what was wrong within a reasonable time.",
          "Kestrand keeps its right to rely on the lack of conformity."
        ],
        answer: "Velloria is liable for non-conforming goods, and Kestrand may use the buyer's remedies."
      },
      traps: [
        { wrong: "Goods fit for normal use always conform.", right: "They must also suit any particular purpose the seller was told of and the buyer relied on." },
        { wrong: "The buyer may complain at any time within two years.", right: "Notice must be given within a reasonable time; two years is only the outer limit." },
        { wrong: "A defect appearing after risk passes is the buyer's problem.", right: "The seller is liable if the defect existed when risk passed." },
        { wrong: "A vague complaint is enough notice.", right: "The notice must say what the lack of conformity is." },
        { wrong: "The seller answers for every IP claim anywhere.", right: "Only for claims it knew or could not have been unaware of, under the law the CISG points to." }
      ],
      check: {
        q: "By when must a buyer give notice of a defect it has discovered in the goods?",
        options: ["Within a reasonable time", "Within 14 days in every case", "Only when it sues the seller"],
        answer: 0,
        why: "Article 39 requires notice within a reasonable time after the buyer discovered, or ought to have discovered, the lack of conformity."
      }
    },
    b2c: {
      cap: "Buyer's remedies",
      tldr: "A buyer facing a seller's breach may demand performance, set extra time, avoid for fundamental breach, cut the price and claim damages.",
      icon: "shield",
      points: [
        { h: "The menu", t: "Article 45: the buyer may use the rights in Articles 46 to 52 and claim **damages**. Using another remedy does not take away damages, and a court may **not grant the seller a period of grace**." },
        { h: "Require performance", t: "The buyer may require the seller to perform, unless it has chosen an **inconsistent remedy** (such as avoidance). A court need not order specific performance unless it would do so under its own law." },
        { h: "Substitute or repair", t: "**Substitute goods** only if the defect is a **fundamental breach**, asked for with the notice or soon after. **Repair** unless unreasonable in the circumstances." },
        { h: "Extra time", t: "The buyer may fix an **additional period of reasonable length**. During it the buyer may not use any remedy for the breach, unless the seller says it will not perform; damages for delay stay." },
        { h: "Seller's cure", t: "Even after the delivery date, the seller may **remedy** its failure at its own cost if this causes no unreasonable delay, inconvenience or uncertainty about reimbursement. The buyer keeps damages." },
        { h: "Avoidance", t: "The buyer may **declare the contract avoided** for a **fundamental breach**, or for non-delivery where the seller fails to deliver within the additional period or says it will not. Notice to the seller is needed." },
        { h: "Price reduction", t: "For non-conforming goods the buyer may cut the price **in proportion**: value of the goods delivered against the value of conforming goods, both **at delivery**. Not if the seller cures or the buyer refuses the cure." },
        { h: "Part, early, excess", t: "Remedies apply to a **missing or faulty part**; the whole is avoided only if that is a fundamental breach of the whole. Early delivery may be refused; **excess** may be refused or kept at the contract rate." }
      ],
      visual: {
        kind: "compare", title: "The buyer's remedies",
        cols: ["What it gives", "Condition"],
        rows: [
          { h: "Performance", cells: ["Deliver as promised", "No inconsistent remedy chosen"] },
          { h: "Substitute goods", cells: ["Replacement goods", "Fundamental breach, timely request"] },
          { h: "Repair", cells: ["Seller fixes defect", "Not unreasonable in the circumstances"] },
          { h: "Additional period", cells: ["Extra time to perform", "Of reasonable length"] },
          { h: "Avoidance", cells: ["Contract ended by notice", "Fundamental breach, or period missed"] },
          { h: "Price reduction", cells: ["Price cut in proportion", "Goods do not conform"] },
          { h: "Damages", cells: ["Money for loss", "Alongside any other remedy"] }
        ]
      },
      terms: [
        { t: "Avoidance", d: "Ending a contract under the CISG by declaring it avoided in a notice to the other party." },
        { t: "Additional period", d: "Extra time of reasonable length that one party fixes for the other to perform." },
        { t: "Price reduction", d: "The buyer's right to lower the price in proportion to the lower value of non-conforming goods." },
        { t: "Substitute goods", d: "Replacement goods the buyer may demand where the defect amounts to a fundamental breach." },
        { t: "Inconsistent remedy", d: "A remedy that cannot sit with another, such as avoiding the contract while also demanding performance." }
      ],
      example: {
        scenario: "Harlowe Instruments was due to deliver 50 microscopes to Teodori Labs on 1 March and has delivered none. On 3 March Teodori writes giving Harlowe until 31 March to deliver. Harlowe delivers nothing by then.",
        steps: [
          "Non-delivery by the due date is a breach.",
          "Teodori fixed an additional period of reasonable length.",
          "During that period Teodori could not use other remedies for the breach, but kept damages for the delay.",
          "Harlowe failed to deliver within the additional period.",
          "Teodori may now declare the contract avoided by notice, without having to prove the delay was fundamental, and claim damages."
        ],
        answer: "Setting an extra period turns an uncertain delay into a clear right to avoid for non-delivery."
      },
      traps: [
        { wrong: "Any defect lets the buyer demand new goods.", right: "Substitute goods need a fundamental breach and a timely request." },
        { wrong: "Choosing a remedy gives up damages.", right: "Damages may be claimed alongside every other remedy." },
        { wrong: "A court may give the seller extra time.", right: "The CISG bars courts and tribunals from granting a period of grace." },
        { wrong: "Price reduction is the cost of repair.", right: "It is a proportional cut, comparing values at the time of delivery." },
        { wrong: "Avoidance happens automatically on breach.", right: "The buyer must declare it by notice to the seller." }
      ],
      check: {
        q: "Under the CISG, what must a buyer do to avoid the contract?",
        options: ["Give notice to the seller", "Obtain a court order", "Wait for the seller to agree"],
        answer: 0,
        why: "A declaration of avoidance is effective only if made by notice to the other party; no court order or agreement is needed."
      }
    },
    b2d: {
      cap: "Buyer's duties",
      tldr: "The buyer must pay the price where and when the contract or the CISG says, without being asked, and take delivery of the goods.",
      icon: "coins",
      points: [
        { h: "Two duties", t: "Article 53: the buyer must **pay the price** and **take delivery** of the goods, as the contract and the Convention require." },
        { h: "Steps to pay", t: "Paying includes taking the steps and meeting the **formalities** the contract or the law requires to make payment possible, such as opening a letter of credit or getting a payment permit." },
        { h: "Price not fixed", t: "If a valid contract sets no price, the parties are taken to mean the **price generally charged**, when the contract was made, for such goods sold in comparable circumstances in that trade." },
        { h: "Price by weight", t: "If the price is fixed by weight, in case of doubt it is the **net weight**." },
        { h: "Place of payment", t: "Unless agreed otherwise, at the **seller's place of business**; or, if payment is against handing over the goods or documents, **where the handing over happens**. A seller who moves bears any extra cost." },
        { h: "Time of payment", t: "When the seller places the **goods or the documents** controlling them **at the buyer's disposal**. The seller may make payment a **condition** of handing them over, and may ship on those terms." },
        { h: "Examine first", t: "The buyer need not pay until it has had a **chance to examine** the goods, unless that is inconsistent with the agreed delivery or payment procedure (such as cash against documents)." },
        { h: "No demand needed", t: "The buyer must pay on the due date **without any request** or formality from the seller. Taking delivery means doing all acts reasonably expected to let the seller deliver, and **taking over the goods**." }
      ],
      visual: {
        kind: "compare", title: "Paying the price: the CISG's defaults",
        cols: ["Default", "Or else"],
        rows: [
          { h: "Where?", cells: ["Seller's place of business", "or where goods or documents are handed over"] },
          { h: "When?", cells: ["Goods or documents at buyer's disposal", "after a chance to examine"] },
          { h: "How much?", cells: ["Price agreed", "or price generally charged in the trade"] },
          { h: "Request?", cells: ["None needed", "Pay on the due date"] }
        ]
      },
      terms: [
        { t: "Taking delivery", d: "Doing all acts reasonably expected to let the seller deliver, and taking over the goods." },
        { t: "Documents controlling disposition", d: "Papers, such as a bill of lading, that give the holder control over the goods." },
        { t: "Net weight", d: "The weight of the goods alone, without their packing." }
      ],
      example: {
        scenario: "Sorrento Glass sells vases to Pemberly Interiors. The contract fixes the price but says nothing about where or when to pay. Sorrento makes the vases available at its own warehouse, which is its place of business, and tells Pemberly they are ready.",
        steps: [
          "No place of payment is agreed and payment is not tied to handing over documents elsewhere.",
          "So Pemberly must pay at Sorrento's place of business.",
          "The vases are now at Pemberly's disposal, so payment is due now.",
          "Pemberly may first have a chance to examine the vases, as nothing in the contract rules this out.",
          "Sorrento need not send an invoice or demand before payment falls due."
        ],
        answer: "Pemberly must pay at Sorrento's place of business once the vases are at its disposal and it has had the chance to examine them."
      },
      traps: [
        { wrong: "Payment is due only after the seller sends a demand.", right: "The buyer must pay on the due date with no request needed." },
        { wrong: "By default the buyer pays at its own place of business.", right: "The default is the seller's place of business." },
        { wrong: "With no price agreed there is never a contract.", right: "A validly made contract with no price takes the price generally charged in the trade." },
        { wrong: "Taking delivery just means waiting for the goods.", right: "The buyer must do what is reasonably expected to let the seller deliver, and take over the goods." }
      ],
      check: {
        q: "What are the buyer's two main duties under the CISG?",
        options: ["Pay the price and take delivery", "Insure and examine the goods", "Arrange carriage and resell"],
        answer: 0,
        why: "Article 53 makes the buyer pay the price for the goods and take delivery of them."
      }
    },
    b2e: {
      cap: "Seller's remedies",
      tldr: "A seller facing a buyer's breach may require payment or taking delivery, set extra time, avoid the contract and claim damages.",
      icon: "shield",
      points: [
        { h: "The menu", t: "Article 61: the seller may use the rights in Articles 62 to 65 and claim **damages**, which other remedies never take away. No court may grant the buyer a **period of grace**." },
        { h: "Require performance", t: "The seller may require the buyer to **pay the price**, **take delivery** or perform its other duties, unless the seller has chosen an **inconsistent remedy** such as avoidance." },
        { h: "Extra time", t: "The seller may fix an **additional period of reasonable length** for the buyer to perform. During it the seller may not use other remedies unless the buyer says it will not perform; damages for delay stay." },
        { h: "Avoidance", t: "The seller may declare the contract avoided for a **fundamental breach**, or where the buyer does not pay or take delivery **within the additional period**, or says it will not." },
        { h: "Lost right to avoid", t: "Once the buyer has **paid the price**, the seller loses the right to avoid unless it acts in time: for late payment, before it learns payment was made; for other breaches, within a reasonable time." },
        { h: "Missing specification", t: "If the buyer must specify the **form, measurements or other features** and fails to by the agreed date, the seller may make the specification itself, in line with the buyer's known needs." },
        { h: "Telling the buyer", t: "A seller that makes the specification must **tell the buyer** the details and fix a reasonable time for a different one. If the buyer does not reply, the seller's specification **binds**." }
      ],
      visual: {
        kind: "compare", title: "Remedies side by side",
        cols: ["Buyer", "Seller"],
        rows: [
          { h: "Performance", cells: ["Deliver, substitute, repair", "Pay, take delivery"] },
          { h: "Extra time", cells: ["Yes", "Yes"] },
          { h: "Avoidance", cells: ["Fundamental breach or period missed", "Fundamental breach or period missed"] },
          { h: "Price reduction", cells: ["Yes", "No"] },
          { h: "Own specification", cells: ["No", "Yes"] },
          { h: "Damages", cells: ["Yes", "Yes"] }
        ]
      },
      terms: [
        { t: "Specification", d: "The buyer's choice of form, measurements or other features of the goods, where the contract leaves it to the buyer." },
        { t: "Period of grace", d: "Extra time granted by a court to a party in breach, which the CISG forbids." }
      ],
      example: {
        scenario: "Quillon Steel agrees to make 300 brackets for Darbley Shelving, which must send the sizes by 1 May. Darbley sends nothing. On 5 May Quillon writes giving Darbley until 20 May to pay a deposit that is also overdue and to send the sizes.",
        steps: [
          "Darbley has failed to make the specification by the agreed date.",
          "Quillon may make the specification itself, following any needs of Darbley that it knows of.",
          "If it does, it must tell Darbley the details and give it a reasonable time to send a different one.",
          "For the deposit, Quillon has fixed an additional period; during it Quillon may not use other remedies for that breach.",
          "If Darbley still does not pay by 20 May, Quillon may declare the contract avoided by notice and claim damages."
        ],
        answer: "Quillon can keep the contract moving with its own specification, or end it once the extra time passes unpaid."
      },
      traps: [
        { wrong: "A seller may reduce the price.", right: "Price reduction is a buyer's remedy only." },
        { wrong: "A seller can always avoid, even long after the price is paid.", right: "Once the price is paid, the seller must avoid in time or lose the right." },
        { wrong: "A seller may make its own specification and keep it secret.", right: "It must tell the buyer and give a reasonable time for a different one." },
        { wrong: "Demanding payment and avoiding can be used together.", right: "Requiring performance is not available once an inconsistent remedy is chosen." }
      ],
      check: {
        q: "A buyer fails to send the measurements the contract says it must supply. What may the seller do?",
        options: ["Make the specification itself", "Reduce the price", "Nothing at all"],
        answer: 0,
        why: "Article 65 lets the seller make the missing specification itself, in line with the buyer's known needs, telling the buyer and allowing time for a different one."
      }
    },
    b2f: {
      cap: "Fundamental breach",
      tldr: "A breach is fundamental if it foreseeably and substantially deprives a party of what it expected; early and instalment breaches differ.",
      icon: "warning",
      points: [
        { h: "The test", t: "Article 25: a breach is **fundamental** if it causes the other party such **detriment** as **substantially to deprive it of what it was entitled to expect** under the contract." },
        { h: "Foreseeability", t: "It is not fundamental if the party in breach **did not foresee** that result and a **reasonable person of the same kind in the same circumstances** would not have foreseen it either." },
        { h: "Why it matters", t: "A fundamental breach is the main ground for **avoidance** and for demanding **substitute goods**. Lesser breaches give damages, repair, price reduction or extra time instead." },
        { h: "Suspending performance", t: "If, after contracting, it becomes **apparent** the other party will not perform a **substantial part** of its duties, due to a serious lack of **ability or creditworthiness** or to its conduct, a party may **suspend** its own performance." },
        { h: "Notice and assurance", t: "A party that suspends must **immediately notify** the other, and must carry on if the other gives **adequate assurance** of performance. A seller that has shipped may stop the goods being handed to the buyer." },
        { h: "Anticipatory breach", t: "If before the due date it is **clear** a party **will commit a fundamental breach**, the other may **avoid**. If time allows, it must first give **reasonable notice** inviting assurance, unless the party has declared it will not perform." },
        { h: "Instalments: one delivery", t: "Article 73: a fundamental breach as to **one instalment** lets the other party avoid the contract **for that instalment**." },
        { h: "Instalments: the rest", t: "If it gives **good grounds** to expect fundamental breaches of **future instalments**, the other may avoid for the future within a reasonable time. A buyer may also avoid **interdependent** past or future deliveries that cannot serve the intended purpose." }
      ],
      visual: {
        kind: "flow", title: "Is the breach fundamental? (Article 25)",
        steps: [
          { h: "Detriment", t: "Has the breach harmed the other party?" },
          { h: "Substantial deprivation", t: "Does it substantially take away what the contract entitled it to expect?" },
          { h: "Foreseeable", t: "Would a reasonable person of the same kind have foreseen it?" },
          { h: "Fundamental", t: "Yes to all three: avoidance and substitute goods are open" }
        ]
      },
      terms: [
        { t: "Fundamental breach", d: "A breach that substantially deprives the other party of what it was entitled to expect, where that result was foreseeable." },
        { t: "Anticipatory breach", d: "A breach that, before performance is due, it is clear a party will commit." },
        { t: "Suspension of performance", d: "Holding back one's own performance because it has become apparent the other party will not perform a substantial part of its duties." },
        { t: "Adequate assurance", d: "A reliable promise or security, such as a bank guarantee, that a party will perform after all." },
        { t: "Instalment contract", d: "A contract under which the goods are delivered in separate parts at different times." }
      ],
      example: {
        scenario: "Marisco Fabrics must deliver cloth to Lindqvist Fashion in six monthly instalments for a seasonal range. The second instalment arrives badly stained and unusable. The cause is a fault in Marisco's dye plant that will affect every later batch.",
        steps: [
          "An unusable instalment substantially deprives Lindqvist of what it expected from that delivery, and this was foreseeable: a fundamental breach as to instalment two.",
          "Lindqvist may avoid the contract for instalment two.",
          "The dye fault gives good grounds to conclude that later instalments will also be fundamentally breached.",
          "Lindqvist may avoid for the future, if it does so within a reasonable time.",
          "If instalment one cannot be used for the range without the rest, being interdependent, Lindqvist may avoid for it too."
        ],
        answer: "Lindqvist can end the whole arrangement, step by step, under Article 73."
      },
      traps: [
        { wrong: "Any breach lets the other party avoid.", right: "Only a fundamental breach, or a missed additional period for delivery, payment or taking delivery, does." },
        { wrong: "A breach is fundamental if the victim says so.", right: "The test is substantial deprivation of what it was entitled to expect, and foreseeability." },
        { wrong: "Fear of non-performance lets a party avoid at once.", right: "Doubts justify suspension; avoidance before the due date needs clarity of a fundamental breach." },
        { wrong: "A suspending party need tell no one.", right: "It must notify the other at once and resume if given adequate assurance." },
        { wrong: "One bad instalment ends the whole contract.", right: "It ends that instalment; the future needs good grounds to expect more fundamental breaches." }
      ],
      check: {
        q: "Under Article 25, a fundamental breach must substantially deprive the other party of what?",
        options: ["What it was entitled to expect", "All of its profit", "Its chosen remedy"],
        answer: 0,
        why: "A breach is fundamental if it substantially deprives the other party of what it was entitled to expect under the contract, and that was foreseeable."
      }
    },
    b2g: {
      cap: "Damages and exemption",
      tldr: "Damages are the foreseeable loss, profit included, less what mitigation would save; late sums carry interest; impediments can exempt.",
      icon: "money",
      points: [
        { h: "The basic measure", t: "Article 74: damages are a sum **equal to the loss, including loss of profit**, suffered because of the breach." },
        { h: "Foreseeability cap", t: "Damages may **not exceed** the loss the party in breach **foresaw or ought to have foreseen**, at the time of contracting, as a possible result of the breach, given what it then knew or ought to have known." },
        { h: "Substitute deal", t: "Article 75: if the contract is avoided and the buyer **buys replacements**, or the seller **resells**, reasonably and within a reasonable time, the difference between the **contract price** and the **substitute price** is recoverable, plus any further loss." },
        { h: "Current price", t: "Article 76: with no substitute deal and a **current price**, the measure is the contract price minus the **current price at avoidance** (or at taking over, if the goods were taken over first), plus further loss." },
        { h: "Mitigation", t: "Article 77: the party relying on a breach must take **reasonable measures** to reduce the loss. If it does not, the damages are **reduced** by the amount it should have saved." },
        { h: "Interest", t: "Article 78: if a party fails to pay the **price or any other sum** in arrears, the other is entitled to **interest** on it, on top of any damages. The Convention does not state the rate." },
        { h: "Exemption", t: "Article 79: a party is **not liable** for a failure due to an **impediment beyond its control** that it could not reasonably have taken into account when contracting, avoided or overcome." },
        { h: "Limits of exemption", t: "It lasts only **while the impediment exists**, needs **notice** to the other party (or the party pays for loss from no notice), and blocks only **damages**: the other party may still avoid, reduce the price or claim interest." }
      ],
      visual: {
        kind: "flow", title: "Working out damages",
        steps: [
          { h: "Loss caused", t: "Total loss from the breach, including lost profit" },
          { h: "Foreseeable?", t: "Cut to what was foreseeable when the contract was made" },
          { h: "Mitigation", t: "Deduct what reasonable measures would have saved" },
          { h: "Interest", t: "Add interest on any price or sum paid late" },
          { h: "Exempt?", t: "No damages if an impediment beyond control applies" }
        ]
      },
      terms: [
        { t: "Damages", d: "Money paid to make up for the loss caused by a breach of contract." },
        { t: "Foreseeability", d: "Whether the party in breach could have expected a loss, judged when the contract was made." },
        { t: "Mitigation", d: "Taking reasonable steps to reduce the loss caused by the other party's breach." },
        { t: "Substitute transaction", d: "A replacement purchase by the buyer, or resale by the seller, after the contract is avoided." },
        { t: "Current price", d: "The price generally charged for such goods at the place where delivery should have been made." },
        { t: "Impediment", d: "An event beyond a party's control, such as a natural disaster or a ban, that stops it performing." }
      ],
      example: {
        scenario: "Tavistrom Grain avoids its contract to buy 1,000 tonnes of wheat from Ruelle Farms at $200 a tonne after Ruelle fails to deliver within an additional period. Two weeks later Tavistrom reasonably buys the same wheat elsewhere at $230 a tonne. Its storage costs rise by $2,000 because of the delay, a loss Ruelle could have foreseen when contracting.",
        steps: [
          "The contract was avoided and Tavistrom made a substitute purchase reasonably and within a reasonable time: Article 75 applies.",
          "Difference in price: ($230 - $200) x 1,000 tonnes = $30,000.",
          "Further loss under Article 74: the $2,000 extra storage, which was foreseeable.",
          "Tavistrom acted promptly, so no reduction for failure to mitigate.",
          "Total damages: $32,000."
        ],
        answer: "Ruelle must pay $32,000, the price difference plus foreseeable further loss."
      },
      traps: [
        { wrong: "Damages cover every loss the breach caused.", right: "They are capped at what was foreseeable when the contract was made." },
        { wrong: "The party in breach must keep the other side's loss down.", right: "The duty to mitigate rests on the party relying on the breach; failing it reduces the damages, never increases them." },
        { wrong: "Foreseeability is judged at the time of the breach.", right: "It is judged at the time the contract was concluded." },
        { wrong: "Lost profit cannot be claimed.", right: "Article 74 expressly includes loss of profit." },
        { wrong: "An exempt party is free of every remedy.", right: "Exemption bars damages only; avoidance, price reduction and interest stay open." },
        { wrong: "Any hard event, such as rising costs, exempts.", right: "It must be beyond control, not reasonably foreseeable, and impossible to avoid or overcome." }
      ],
      check: {
        q: "Under Article 77, what happens to damages if the injured party fails to take reasonable steps to reduce its loss?",
        options: ["They are reduced by the loss it could have avoided", "They are doubled as a penalty", "They are unaffected"],
        answer: 0,
        why: "The party in breach may claim a reduction in damages equal to the amount by which the loss should have been mitigated."
      }
    },
    b2h: {
      cap: "After avoidance",
      tldr: "Avoidance frees both parties but keeps damages and dispute terms; each returns what it got, and goods held for the other must be cared for.",
      icon: "cycle",
      points: [
        { h: "Released from duties", t: "Article 81: avoidance **releases both parties** from their obligations, **except** for any damages due. Terms on **settling disputes** (such as an arbitration clause) and on rights after avoidance survive." },
        { h: "Restitution", t: "A party that has performed may claim back **what it supplied or paid**. If both must give something back, they do so **at the same time**." },
        { h: "Buyer must return goods", t: "Article 82: the buyer loses avoidance and substitute goods if it **cannot return the goods substantially as received**, unless this is not its fault, follows proper **examination**, or came from normal **sale, use or change** before the defect was discoverable." },
        { h: "Other remedies stay", t: "A buyer that loses the right to avoid in this way **keeps all its other remedies**, such as damages and price reduction." },
        { h: "Interest and benefits", t: "Article 84: a seller refunding the price must add **interest from the date it was paid**. A buyer returning goods must account for **all benefits** it gained from them." },
        { h: "Seller holding goods", t: "Article 85: if the buyer is late taking delivery, or fails to pay where payment and delivery go together, the seller holding the goods must take **reasonable steps to preserve** them, and may keep them until its **expenses are repaid**." },
        { h: "Buyer holding goods", t: "Article 86: a buyer rejecting goods it has received must **preserve** them, and must take charge of rejected goods awaiting it at the destination, if possible without paying or undue cost, where the seller has no one there." },
        { h: "Store or sell", t: "The holder may **store** goods with a third party at the other's reasonable cost, and **sell** them after unreasonable delay, with notice. **Perishable** goods must, where reasonable, be sold. Expenses come off the proceeds; the rest is paid over." }
      ],
      visual: {
        kind: "flow", title: "What follows avoidance",
        steps: [
          { h: "Notice of avoidance", t: "The contract is avoided by a declaration to the other party" },
          { h: "Released", t: "Both parties are freed from future duties" },
          { h: "Survives", t: "Damages, dispute terms and post-avoidance terms remain" },
          { h: "Restitution", t: "Goods and price go back, at the same time" },
          { h: "Adjust", t: "Seller adds interest; buyer accounts for benefits" }
        ]
      },
      terms: [
        { t: "Restitution", d: "Giving back what a party received under a contract that has been avoided." },
        { t: "Preservation of goods", d: "A party's duty to take reasonable care of goods it holds that belong, or will go back, to the other party." },
        { t: "Right of retention", d: "The right to keep goods until the other party repays the reasonable costs of preserving them." },
        { t: "Perishable goods", d: "Goods that go bad or lose value quickly, such as fresh food." }
      ],
      example: {
        scenario: "Corvane Seafoods delivers frozen fish to Adebayo Catering, which finds the fish badly thawed and lawfully avoids the contract. Corvane has no agent in Adebayo's city and does not reply to messages. The fish will spoil within days, and Adebayo has already paid.",
        steps: [
          "Avoidance releases both parties; Adebayo may claim back the price, with interest from when it paid.",
          "Adebayo holds goods it is rejecting, so it must take reasonable steps to preserve them.",
          "The fish will spoil quickly, so Adebayo must take reasonable measures to sell it, telling Corvane as far as possible.",
          "Adebayo may keep its reasonable costs of preserving and selling from the proceeds.",
          "It must account to Corvane for the balance, and the two sides settle what each owes the other."
        ],
        answer: "Adebayo sells the fish, deducts its costs, accounts for the rest, and recovers the price with interest and any damages."
      },
      traps: [
        { wrong: "Avoidance wipes out the whole contract, arbitration clause included.", right: "Dispute-settlement terms and the right to damages survive." },
        { wrong: "A rejecting buyer may leave the goods to rot.", right: "It must take reasonable steps to preserve them for the seller." },
        { wrong: "A buyer who cannot return the goods loses every remedy.", right: "It loses avoidance and substitute goods but keeps the others." },
        { wrong: "A party holding goods may sell them at once.", right: "Only after unreasonable delay and notice, unless they are perishable or costly to keep." }
      ],
      check: {
        q: "Which term of a contract survives its avoidance under the CISG?",
        options: ["An arbitration clause", "The duty to deliver", "The duty to pay the price"],
        answer: 0,
        why: "Article 81 keeps any provision for settling disputes in force after avoidance; the duties to deliver and pay end."
      }
    },
    b2i: {
      cap: "Passing of risk",
      tldr: "Risk passes on handover to the first carrier, at contracting for goods in transit, or when the buyer takes over the goods.",
      icon: "flag",
      points: [
        { h: "Why risk matters", t: "Article 66: once risk has passed, loss of or damage to the goods **does not free the buyer** from paying the price, unless the loss is due to the **seller's act or omission**." },
        { h: "With carriage", t: "Article 67: if the contract involves carriage and the seller need not hand over at a particular place, risk passes when the goods are **handed to the first carrier** for passing on to the buyer." },
        { h: "Named handover place", t: "If the seller must hand the goods to a carrier **at a particular place**, risk passes only when they are handed over **at that place**. The seller keeping the shipping documents does not stop risk passing." },
        { h: "Identification", t: "Risk does not pass until the goods are **clearly identified** to the contract, by markings, shipping documents, notice to the buyer or otherwise." },
        { h: "Goods in transit", t: "Article 68: for goods sold while already at sea or on the road, risk passes **when the contract is made**; if the circumstances show it, from handover to the carrier that issued the transport documents." },
        { h: "Seller who knew", t: "If, when selling goods in transit, the seller **knew or ought to have known** they had been lost or damaged and **did not tell** the buyer, that loss stays with the seller." },
        { h: "Other cases", t: "Article 69: risk passes when the **buyer takes over** the goods or, if it is late and in breach, when they were at its disposal. Collecting elsewhere: when delivery is due and it knows they await it there." },
        { h: "Fundamental breach", t: "Article 70: if the seller has committed a **fundamental breach**, the rules on risk **do not take away the buyer's remedies** for that breach, such as avoidance." }
      ],
      visual: {
        kind: "compare", title: "When risk passes to the buyer",
        cols: ["Risk passes", "Article"],
        rows: [
          { h: "Carriage, no named place", cells: ["Handover to the first carrier", "67(1)"] },
          { h: "Carriage, named place", cells: ["Handover to the carrier at that place", "67(1)"] },
          { h: "Goods sold in transit", cells: ["When the contract is made", "68"] },
          { h: "Buyer collects at seller's", cells: ["When the buyer takes over", "69(1)"] },
          { h: "Buyer late collecting", cells: ["When at disposal and delay is a breach", "69(1)"] },
          { h: "Buyer collects elsewhere", cells: ["Delivery due and buyer aware", "69(2)"] }
        ]
      },
      terms: [
        { t: "Risk", d: "Who bears the loss if the goods are lost or damaged by accident: once risk passes, the buyer must still pay." },
        { t: "Identification to the contract", d: "Marking out particular goods as those that the seller will deliver under this contract." },
        { t: "Goods in transit", d: "Goods that are already being carried when the contract for their sale is made." }
      ],
      example: {
        scenario: "Haldane Ceramics sells tiles to Moravec Builders. The contract requires Haldane to hand the tiles to a shipping line at a named port. Haldane's own lorry takes the marked crates towards the port, but they are smashed in a road accident before reaching it.",
        steps: [
          "The contract involves carriage and names a particular place for handing over to the carrier.",
          "Risk passes only when the goods are handed to the carrier at that port.",
          "The crates were destroyed before reaching the port, on Haldane's own lorry.",
          "So risk was still with Haldane when the loss happened.",
          "Moravec need not pay for the smashed tiles, and Haldane must still deliver."
        ],
        answer: "Haldane bears the loss because risk had not yet passed at the named handover place."
      },
      traps: [
        { wrong: "Risk passes when ownership passes.", right: "The CISG ties risk to delivery events, not to ownership." },
        { wrong: "Risk passes only when the buyer receives the goods.", right: "With carriage it usually passes on handover to the first carrier." },
        { wrong: "Holding the documents keeps risk with the seller.", right: "Retaining documents does not affect when risk passes." },
        { wrong: "Unmarked bulk goods are at the buyer's risk once shipped.", right: "Risk cannot pass until the goods are clearly identified to the contract." },
        { wrong: "Once risk passes the buyer loses all remedies.", right: "A seller's fundamental breach still gives the buyer its remedies." }
      ],
      check: {
        q: "Risk has passed to the buyer, and the goods are then destroyed by accident. What follows?",
        options: ["The buyer must still pay", "The seller must replace them", "The contract ends"],
        answer: 0,
        why: "Article 66: once risk has passed, accidental loss or damage does not free the buyer from paying the price."
      }
    }
  },
  questions: [

    // b2a: delivery of the goods and documents
    {
      id: "b2a-01", o: "b2a", type: "mc", marks: 1, diff: 1,
      stem: "Under Article 30 of the CISG, the seller must deliver the goods, hand over any documents relating to them and ________.\nWhich words correctly complete this sentence?",
      options: ["insure the goods for the buyer", "transfer the property in the goods", "pay the cost of carrying the goods to the buyer"],
      answer: 1,
      wrong: { 0: "The seller must insure only if the contract requires it.", 2: "Who pays for carriage depends on the contract; it is not one of the Article 30 duties." },
      why: "Article 30 sets three core duties of the seller: deliver the goods, hand over the documents relating to them and transfer the property in them, as the contract and the Convention require.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-02", o: "b2a", type: "mc", marks: 1, diff: 1,
      stem: "Where a contract of sale involves carriage of the goods and names no place of delivery, the seller delivers by handing the goods to ________.\nWhich words correctly complete this sentence?",
      options: ["the buyer at its premises", "the last carrier before arrival", "the first carrier for the buyer"],
      answer: 2,
      wrong: { 0: "With carriage, the seller does not have to bring the goods to the buyer.", 1: "The CISG looks to the first carrier, not the last." },
      why: "Article 31(a): where the contract involves carriage, delivery consists in handing the goods over to the first carrier for transmission to the buyer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-03", o: "b2a", type: "mc", marks: 1, diff: 2,
      stem: "Under the CISG, where the contract fixes a period of time for delivery, who chooses the date of delivery within that period?",
      options: ["The buyer, whatever the circumstances of the contract", "The seller, unless the circumstances point to the buyer", "Neither: delivery is due on the last day of the period"],
      answer: 1,
      wrong: { 0: "The buyer chooses only where the circumstances indicate that it is to do so.", 2: "Within the period the seller may deliver at any time, not only on the last day." },
      why: "Article 33(b): where a period is fixed, the seller may deliver at any time within it, unless the circumstances indicate that the buyer is to choose the date.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-04", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Fenwick Timber sells Aurelio Joinery a particular stack of oak beams kept at a sawmill in another town. When the contract was made both parties knew the beams were there. The contract does not involve carriage and names no place of delivery. Where must Fenwick deliver?",
      options: ["At the sawmill where the beams are", "At the seller's head office", "At the buyer's yard", "By handing them to a carrier"],
      answer: 0,
      wrong: { 1: "The seller's place of business is the fallback only where no other rule applies.", 2: "The CISG does not require the seller to bring goods to the buyer.", 3: "The contract does not involve carriage, so the first-carrier rule does not apply." },
      why: "Article 31(b): specific goods that both parties knew, at the time of contracting, to be at a particular place are delivered by placing them at the buyer's disposal at that place.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-05", o: "b2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the time of delivery under the CISG true or false?",
      rows: [
        "If a date is fixed by the contract, the seller must deliver on that date",
        "If no date or period is fixed, the seller must deliver within a reasonable time after the contract is made",
        "If no date is fixed, the seller may wait until the buyer asks for the goods",
        "Where a period is fixed, the seller generally chooses the day within it"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Article 33: on a fixed or determinable date; within a fixed period at a time the seller chooses, unless the buyer is to choose; otherwise within a reasonable time after the conclusion of the contract. The seller does not wait for a request.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-06", o: "b2a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a duty of the seller under Article 30 of the CISG?",
      options: ["Hand over the documents relating to the goods", "Transfer the property in the goods", "Pay import duties in the buyer's country"],
      answer: 2,
      wrong: { 0: "Handing over the documents is one of the three Article 30 duties.", 1: "Transferring the property in the goods is one of the three Article 30 duties." },
      why: "Article 30 requires the seller to deliver the goods, hand over any documents relating to them and transfer the property in them. Who pays import duties is left to the contract, often through an Incoterm.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-07", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Grisholm Metals hands 200 steel bars to a rail carrier for delivery to Petrakis Engineering. The bars carry no markings, and the transport documents do not show that they are meant for Petrakis. What must Grisholm now do?",
      options: ["Nothing more, as delivery is complete", "Insure the bars in Petrakis's name", "Take the bars back and mark them", "Notify Petrakis of the consignment"],
      answer: 3,
      wrong: { 0: "Where goods handed to a carrier are not clearly identified to the contract, Article 32(1) also requires a notice of consignment.", 1: "Insurance is needed only if the contract requires the seller to insure.", 2: "The CISG does not require the goods to be taken back; a notice is enough." },
      why: "Article 32(1): if goods handed to a carrier are not clearly identified to the contract by markings, documents or otherwise, the seller must give the buyer notice of the consignment specifying the goods.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-08", o: "b2a", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct under the CISG?\n(1) A seller that is not bound to insure the goods must, at the buyer's request, give it all the information it has that the buyer needs to insure them.\n(2) A seller that is bound to arrange carriage may use any means of transport it likes, however unusual.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false and statement 1 is true, so the answer is the reverse.", 2: "Statement 2 is false: carriage must be by means appropriate in the circumstances and on the usual terms.", 3: "Statement 1 is true: it is the seller's duty under Article 32(3)." },
      why: "Article 32: a seller bound to arrange carriage must contract for it by appropriate means and on usual terms; a seller not bound to insure must, on request, provide the available information the buyer needs to insure.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-09", o: "b2a", type: "mc", marks: 1, diff: 2,
      stem: "If the seller hands over documents early, it may cure any lack of conformity in them up to ________, as long as this causes the buyer no unreasonable inconvenience or expense.\nWhich words correctly complete this sentence?",
      options: ["the time set for handing them over", "the time the goods arrive", "the end of the two-year notice limit for defects"],
      answer: 0,
      wrong: { 1: "The cure right runs to the time set for the documents, not the arrival of the goods.", 2: "The two-year limit concerns the buyer's notice of defects in goods, not curing documents." },
      why: "Article 34: a seller that has handed over documents before the time required may, until that time, cure any lack of conformity in them; the buyer keeps any right to damages.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-10", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Hollis Trading hands Navarro Imports the bill of lading and the invoice two weeks before they are due. The invoice shows the wrong quantity. Correcting it would cause Navarro no inconvenience or cost. Which statement is correct?",
      options: ["Navarro may avoid the contract at once", "Hollis may correct it before the due time", "Hollis lost any right to correct it", "Navarro must accept the invoice as issued"],
      answer: 1,
      wrong: { 0: "A curable error in early documents is not a ground to avoid at once.", 2: "Handing documents over early does not take away the right to cure.", 3: "Navarro is entitled to documents that conform to the contract." },
      why: "Article 34: documents handed over early may be cured until the time they are due, if this causes no unreasonable inconvenience or expense; the buyer keeps any right to damages.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-11", o: "b2a", type: "mc", marks: 1, diff: 1,
      stem: "Where the contract involves no carriage and the goods are not at a place both parties knew of, the seller delivers at ________.\nWhich words correctly complete this sentence?",
      options: ["the place of payment", "the buyer's main place of business", "the seller's place of business"],
      answer: 2,
      wrong: { 0: "The place of payment is a separate question under Article 57.", 1: "The CISG never makes the buyer's premises the default place of delivery." },
      why: "Article 31(c): in other cases the seller delivers by placing the goods at the buyer's disposal at the place where the seller had its place of business when the contract was made.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-12", o: "b2a", type: "mr", marks: 2, diff: 3,
      stem: "Ingersoll Kitchens agrees to make 30 ovens for Mbeki Hotels. The contract does not involve carriage and says nothing about the place or date of delivery. When the contract was made, both parties knew the ovens would be built at Ingersoll's factory in another city, not at its head office. Which TWO statements are correct?",
      options: [
        "Delivery is by placing the ovens at Mbeki's disposal at the factory",
        "Ingersoll must bring the ovens to Mbeki's hotel",
        "Delivery is due within a reasonable time after the contract",
        "Delivery is at Ingersoll's head office",
        "Mbeki may demand the ovens the day after the contract"
      ],
      answer: [0, 2],
      wrong: { 1: "The CISG does not require the seller to bring goods to the buyer.", 3: "The head office is the fallback, used only where no known place applies.", 4: "With no date fixed, the seller has a reasonable time." },
      why: "Article 31(b) covers goods to be manufactured at a place both parties knew of: delivery is at that place. Article 33(c): with no date or period fixed, delivery is due within a reasonable time after the conclusion of the contract.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-13", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT one of the CISG's rules on the place of delivery in Article 31?",
      options: [
        "Handing goods to the first carrier where carriage is involved",
        "Making goods available where both parties knew they were",
        "Making goods available at the seller's place of business",
        "Delivering goods to the buyer's own premises"
      ],
      answer: 3,
      wrong: { 0: "This is Article 31(a), for contracts involving carriage.", 1: "This is Article 31(b), for specific goods at a known place.", 2: "This is Article 31(c), the fallback rule." },
      why: "Article 31 has three default rules: first carrier, a place both knew of, and the seller's place of business. None requires the seller to deliver to the buyer's premises; that happens only if the contract says so.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-14", o: "b2a", type: "match", marks: 1, diff: 1,
      stem: "Match each case to the place of delivery under Article 31 of the CISG.",
      rows: ["The contract involves carriage by sea", "No carriage, and generic goods at no known place"],
      cols: ["Handover to the first carrier", "Seller's place of business", "Buyer's place of business"],
      answer: [0, 1],
      why: "With carriage, the seller delivers to the first carrier (Article 31(a)). Without carriage and with no known place, it delivers at its own place of business (Article 31(c)).",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-15", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Which statement about the CISG's rules on the place of delivery is correct?",
      options: [
        "They apply only if the contract sets no other place",
        "They override any place agreed in the contract",
        "They apply only to goods carried by sea",
        "They require delivery to the buyer in every case"
      ],
      answer: 0,
      wrong: { 1: "The parties' agreement comes first; the Convention fills gaps.", 2: "They cover carriage of every kind, and sales with no carriage at all.", 3: "None of the default rules requires delivery to the buyer." },
      why: "Article 31 applies where the seller is not bound to deliver at any other particular place. A place set by the contract (often through an Incoterm) takes priority.",
      rev: ['solve', 'fact']
    },

    // b2b: conformity, examination and notice, third-party claims
    {
      id: "b2b-01", o: "b2b", type: "mc", marks: 1, diff: 1,
      stem: "Unless the parties agree otherwise, goods conform only if they are fit for the purposes for which goods of the same description would ________ be used.\nWhich word correctly completes this sentence?",
      options: ["occasionally", "possibly", "ordinarily"],
      answer: 2,
      wrong: { 0: "The test is the usual use of such goods, not an occasional one.", 1: "Goods need not be fit for every possible use." },
      why: "Article 35(2)(a): unless otherwise agreed, goods must be fit for the purposes for which goods of the same description would ordinarily be used.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-02", o: "b2b", type: "mc", marks: 1, diff: 2,
      stem: "Under Article 36 of the CISG, for which defects in the goods is the seller liable?",
      options: ["Defects existing when risk passes, even if apparent later", "Only defects already apparent when risk passes to the buyer", "Only defects the buyer notices within 30 days of taking over the goods"],
      answer: 0,
      wrong: { 1: "A defect that exists when risk passes counts even if it becomes apparent only later.", 2: "The CISG sets no 30-day limit; the buyer must give notice within a reasonable time of discovering the defect." },
      why: "Article 36(1): the seller is liable for any lack of conformity existing when risk passes, even though it becomes apparent only after that time.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-03", o: "b2b", type: "mc", marks: 2, diff: 3,
      stem: "Lucan Coatings, a general wholesaler, sells varnish to Ferreira Boats, which says it will use it on hulls in salt water. Ferreira's own chemist chose the exact product, and Lucan made clear it had no expertise in marine coatings. The varnish works for ordinary uses but fails at sea. Are the goods non-conforming under the particular-purpose rule?",
      options: ["Yes, as the purpose was made known", "Yes, as goods must suit any use", "No, as Ferreira did not rely on Lucan", "No, as the defect was hidden"],
      answer: 2,
      wrong: { 0: "Making the purpose known is not enough where the buyer did not rely, or could not reasonably rely, on the seller.", 1: "Goods must suit ordinary uses and any purpose made known and relied on, not every use.", 3: "A hidden defect still counts if the goods fail a standard they had to meet." },
      why: "Article 35(2)(b): goods must be fit for a particular purpose made known to the seller, unless the circumstances show the buyer did not rely, or it was unreasonable to rely, on the seller's skill and judgement.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-04", o: "b2b", type: "match", marks: 2, diff: 2,
      stem: "In each case, do the goods conform to the contract under Article 35 of the CISG? Assume nothing else was agreed.",
      rows: [
        "Wine sold by sample tastes the same as the sample",
        "Glassware packed loose, with no padding, which is not the usual way for glass",
        "Generators fit for ordinary use, where no special purpose was made known",
        "500 chairs delivered under a contract for 600"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Goods must match the contract's quantity, any sample, ordinary-use fitness and usual or adequate packaging. The wine and generators meet the standards; the loose glass fails the packaging rule and the short delivery fails on quantity.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-05", o: "b2b", type: "mc", marks: 1, diff: 1,
      stem: "The buyer must examine the goods, or have them examined, within as short a period as is ________ in the circumstances.\nWhich word correctly completes this sentence?",
      options: ["convenient", "practicable", "agreed by the carrier"],
      answer: 1,
      wrong: { 0: "The test is what is practicable, not what suits the buyer.", 2: "The carrier has no say in the buyer's duty to examine." },
      why: "Article 38(1): the buyer must examine the goods within as short a period as is practicable in the circumstances; with carriage, examination may wait until arrival.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-06", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Okonkwo Textiles takes delivery of looms from Strelitz Machines. A hidden defect that could not have been found earlier shows up 27 months after the looms were handed over. There is no contractual guarantee, and Strelitz did not know of the defect. Okonkwo gives notice at once. Can Okonkwo rely on the lack of conformity?",
      options: ["No, as notice came after two years", "Yes, as it gave notice promptly", "Yes, as the defect was hidden", "No, as defects must be found on delivery"],
      answer: 0,
      wrong: { 1: "Prompt notice does not help once the two-year outer limit has passed.", 2: "The two-year limit applies even to defects that could not have been found earlier.", 3: "Defects found later can be relied on if notice is given within a reasonable time and within two years." },
      why: "Article 39(2): the buyer loses the right to rely on a lack of conformity if it does not give notice at the latest within two years of the goods being actually handed over, unless a contractual guarantee period is longer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-07", o: "b2b", type: "mc", marks: 1, diff: 1,
      stem: "Under Article 39 of the CISG, which of the following is NOT a requirement of a buyer's notice of lack of conformity?",
      options: ["It must specify the nature of the lack of conformity", "It must be approved by a court", "It must be given within a reasonable time after discovery"],
      answer: 1,
      wrong: { 0: "Article 39(1) requires the notice to specify the nature of the lack of conformity.", 2: "Article 39(1) requires the notice within a reasonable time after the buyer discovered, or ought to have discovered, the defect." },
      why: "Article 39(1): the buyer must give the seller notice specifying the nature of the lack of conformity within a reasonable time. Notice goes from buyer to seller; no court is involved.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-08", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct under the CISG?\n(1) Where the contract involves carriage, the buyer may defer examining the goods until they arrive at their destination.\n(2) The buyer's notice must specify the nature of the lack of conformity.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: a vague complaint is not enough.", 1: "Statement 1 is also correct: Article 38(2) allows examination on arrival.", 3: "Both statements reflect Articles 38 and 39." },
      why: "Article 38(2) lets examination wait until carried goods arrive. Article 39(1) requires the notice to specify the nature of the lack of conformity, so the seller knows what is wrong.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-09", o: "b2b", type: "mc", marks: 1, diff: 1,
      stem: "The seller must deliver goods that are free from any right or claim of a third party, unless the buyer ________.\nWhich words correctly complete this sentence?",
      options: ["paid the whole price in advance of delivery", "failed to examine them", "agreed to take them subject to it"],
      answer: 2,
      wrong: { 0: "Paying early does not take away the buyer's right to goods free of claims.", 1: "Examination concerns conformity of the goods, not third-party claims." },
      why: "Article 41: the seller must deliver goods free from any right or claim of a third party, unless the buyer agreed to take the goods subject to that right or claim.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-10", o: "b2b", type: "mc", marks: 2, diff: 3,
      stem: "Pellucid Electronics makes speakers exactly to design drawings supplied by Varga Audio. A third party now claims the design infringes its patent. Is Pellucid liable to Varga for this claim under the CISG?",
      options: ["Yes, as goods must be free of all claims", "Yes, as Pellucid manufactured them", "No, as the CISG ignores patents", "No, as it followed Varga's own designs"],
      answer: 3,
      wrong: { 0: "Article 42 limits the seller's liability for intellectual property claims.", 1: "Making the goods does not make the seller liable where the claim comes from the buyer's own designs.", 2: "Article 42 deals expressly with industrial and intellectual property claims." },
      why: "Article 42(2)(b): the seller is not liable for an intellectual property claim that results from its compliance with technical drawings, designs or other specifications furnished by the buyer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-11", o: "b2b", type: "mc", marks: 1, diff: 2,
      stem: "When the contract was made, a buyer knew that the goods had a defect making them unfit for their ordinary purpose. Under Article 35(3) of the CISG, what is the position?",
      options: ["The seller is liable for the defect under the default rules", "The seller is liable only if the buyer gave notice in time", "The seller is not liable for it under Article 35(2)"],
      answer: 2,
      wrong: { 0: "Article 35(3) removes the seller's liability under the default rules for defects the buyer knew of when contracting.", 1: "Notice does not help here: the buyer's knowledge at the time of contracting excludes liability under Article 35(2)." },
      why: "Article 35(3): the seller is not liable under Article 35(2)(a) to (d) for any lack of conformity of which the buyer knew or could not have been unaware at the conclusion of the contract.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-12", o: "b2b", type: "mr", marks: 2, diff: 2,
      stem: "Dalgety Foods receives a shipment of tinned tomatoes from Ishikawa Canneries. Which TWO statements about Dalgety's duties under the CISG are correct?",
      options: [
        "It must examine the tins within as short a period as practicable",
        "It may wait two years before examining the tins",
        "A notice saying only 'goods unsatisfactory' is enough",
        "Notice is due a reasonable time after it finds, or ought to find, a defect",
        "It must obtain an expert report before giving notice"
      ],
      answer: [0, 3],
      wrong: { 1: "Two years is the outer limit for notice, not a period of grace for examination.", 2: "The notice must specify the nature of the lack of conformity.", 4: "The CISG requires no expert report." },
      why: "Article 38 requires prompt examination; Article 39 requires notice specifying the defect within a reasonable time after the buyer discovered, or ought to have discovered, it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-13", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a standard that goods must meet under Article 35(2) of the CISG, unless the parties agree otherwise?",
      options: [
        "Fit for the purposes for which such goods are ordinarily used",
        "Having the qualities of any sample or model shown to the buyer",
        "Packaged in the usual way, or adequately to protect them",
        "The best quality available anywhere on the market"
      ],
      answer: 3,
      wrong: { 0: "Ordinary-purpose fitness is Article 35(2)(a).", 1: "Matching a sample or model is Article 35(2)(c).", 2: "Usual or adequate packaging is Article 35(2)(d)." },
      why: "Article 35(2) sets fitness for ordinary use, fitness for a particular purpose made known and relied on, matching a sample or model, and usual or adequate packaging. It sets no 'best available' standard.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-14", o: "b2b", type: "match", marks: 1, diff: 1,
      stem: "Match each rule to the article of the CISG that sets it.",
      rows: ["Goods must not be subject to others' rights", "The buyer must check the goods promptly", "The buyer must tell the seller what is wrong"],
      cols: ["Article 38: examination", "Article 39: notice", "Article 41: third-party claims"],
      answer: [2, 0, 1],
      why: "Article 38 sets the duty to examine, Article 39 the duty to give notice of a lack of conformity, and Article 41 the seller's duty to deliver goods free of third-party rights and claims.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-15", o: "b2b", type: "mc", marks: 2, diff: 3,
      stem: "Brightwater Optics sold lenses to Kowalczyk Cameras knowing they had a flaw in their coating, and said nothing. Kowalczyk examined them late and gave notice 10 months after delivery, well after a reasonable time. Which statement is correct?",
      options: ["Kowalczyk lost its rights, as notice was late", "Brightwater cannot rely on the late notice", "Kowalczyk may only reduce the price", "Brightwater is liable only under a guarantee"],
      answer: 1,
      wrong: { 0: "The late-notice rule does not protect a seller that knew of the defect and did not disclose it.", 2: "Kowalczyk keeps its full range of remedies.", 3: "No guarantee is needed; the lenses simply fail to conform." },
      why: "Article 40: the seller cannot rely on Articles 38 and 39 if the lack of conformity relates to facts it knew or could not have been unaware of and did not disclose to the buyer.",
      rev: ['solve', 'fact']
    },

    // b2c: the buyer's remedies
    {
      id: "b2c-01", o: "b2c", type: "mc", marks: 1, diff: 1,
      stem: "Where goods do not conform, the buyer may require the seller to deliver substitute goods only if the lack of conformity amounts to a ________ breach.\nWhich word correctly completes this sentence?",
      options: ["fundamental", "minor", "anticipatory"],
      answer: 0,
      wrong: { 1: "A minor defect gives repair, price reduction or damages, not replacement.", 2: "Anticipatory breach concerns breaches expected before performance is due." },
      why: "Article 46(2): the buyer may require substitute goods only if the lack of conformity constitutes a fundamental breach and the request is made in time.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-02", o: "b2c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following statements about a buyer's remedies under the CISG is NOT correct?",
      options: ["A court may give the seller a period of grace", "The buyer may fix an additional period of reasonable length for performance", "The buyer may require the seller to perform its obligations"],
      answer: 0,
      wrong: { 1: "Article 47(1) lets the buyer fix an additional period of reasonable length.", 2: "Article 46(1) lets the buyer require the seller to perform." },
      why: "Article 45(3): no period of grace may be granted to the seller by a court or arbitral tribunal when the buyer resorts to a remedy for breach.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-03", o: "b2c", type: "mc", marks: 2, diff: 3,
      stem: "Albescu Furniture buys desks from Thorsby Woodworks for $10,000. The desks delivered do not conform. At the time of delivery, conforming desks would have been worth $12,000 and the desks delivered were worth $9,000. Albescu chooses to reduce the price. What price must it pay?",
      options: ["$7,000", "$7,500", "$9,000", "$10,000"],
      answer: 1,
      wrong: { 0: "This deducts the $3,000 difference in value instead of reducing the price in proportion.", 2: "This simply pays the value of the goods delivered, ignoring the contract price.", 3: "This makes no reduction at all." },
      why: "Article 50: the price is reduced in the proportion that the value of the goods delivered bears to the value of conforming goods, both at the time of delivery: $10,000 x 9,000 / 12,000 = $7,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-04", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Nakamura Cycles was due to receive bicycle frames from Ellwood Alloys on 1 June. None arrived. On 2 June Nakamura gave Ellwood until 30 June to deliver. Ellwood has said nothing since. What is Nakamura's position on 10 June?",
      options: ["It may avoid now for the late delivery", "It has lost its damages for the delay", "It must wait, unless Ellwood refuses", "Ellwood may deliver whenever it likes"],
      answer: 2,
      wrong: { 0: "During the additional period the buyer may not resort to any remedy for breach.", 1: "Fixing extra time does not take away damages for the delay.", 3: "Ellwood must deliver within the period Nakamura fixed." },
      why: "Article 47: during an additional period the buyer may not use any remedy for breach unless the seller says it will not perform within it; the buyer keeps its right to damages for delay.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-05", o: "b2c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a remedy of a buyer under the CISG?",
      options: ["Reducing the price for non-conforming goods", "Fixing an additional period for performance", "Making the specification itself"],
      answer: 2,
      wrong: { 0: "Price reduction under Article 50 is a buyer's remedy.", 1: "Fixing an additional period under Article 47 is a buyer's remedy." },
      why: "A buyer may require performance, fix an additional period, avoid, reduce the price and claim damages. Making a missing specification is the seller's right under Article 65.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-06", o: "b2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the buyer's right to require performance true or false?",
      rows: [
        "A buyer may require repair unless this is unreasonable in all the circumstances",
        "A request for substitute goods must come with the notice of non-conformity or within a reasonable time after it",
        "A buyer may demand substitute goods for any lack of conformity, however small",
        "A buyer that has declared the contract avoided may still require the seller to perform"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Article 46: repair unless unreasonable; substitute goods only for a fundamental breach and on a timely request; and no performance once the buyer has chosen an inconsistent remedy such as avoidance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-07", o: "b2c", type: "mc", marks: 1, diff: 1,
      stem: "A buyer's declaration that the contract is avoided is effective only if it is made by ________ to the seller.\nWhich word(s) correctly complete this sentence?",
      options: ["court order", "public announcement", "notice"],
      answer: 2,
      wrong: { 0: "No court order is needed: avoidance is a right of the party.", 1: "The declaration must reach the other party, not the public." },
      why: "Article 26: a declaration of avoidance of the contract is effective only if made by notice to the other party.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-08", o: "b2c", type: "mc", marks: 2, diff: 3,
      stem: "Sefton Pumps delivers a pump with a faulty valve to Akerlund Dairy. The fault is not a fundamental breach. Sefton offers to fit a new valve at its own cost within two days, which would cause Akerlund no unreasonable delay or inconvenience and no doubt about repayment of any costs. Which statement is correct?",
      options: ["Akerlund may refuse and avoid", "Sefton lost its right to cure on delivery", "Akerlund must accept and gives up damages", "Sefton may remedy it; Akerlund keeps damages"],
      answer: 3,
      wrong: { 0: "A breach that is not fundamental gives no right to avoid.", 1: "Article 48 allows cure even after the date for delivery.", 2: "The buyer keeps any right to damages after a cure." },
      why: "Article 48: the seller may, even after the date for delivery, remedy a failure at its own expense if it can do so without unreasonable delay, inconvenience or uncertainty of reimbursement; the buyer keeps any right to damages.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-09", o: "b2c", type: "mc", marks: 1, diff: 2,
      stem: "A buyer under the CISG reduces the price for non-conforming goods. What effect does this have on its right to claim damages?",
      options: ["It loses the right to damages altogether", "It keeps any right to claim damages", "It may claim damages only with the court's leave"],
      answer: 1,
      wrong: { 0: "Article 45(2) keeps the right to damages alongside every other remedy.", 2: "No leave of the court is needed; the right to damages simply remains." },
      why: "Article 45(2): the buyer is not deprived of any right to claim damages by exercising its right to other remedies.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-10", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct under the CISG?\n(1) If the seller delivers only part of the goods, the buyer's remedies apply to the part that is missing.\n(2) A buyer may always avoid the whole contract if any part of the goods is missing.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct and statement 2 is not, so the answer is the reverse.", 2: "Statement 2 is false: the whole contract may be avoided only if the partial failure is a fundamental breach of the whole.", 3: "Statement 1 is correct under Article 51(1)." },
      why: "Article 51: where only part of the goods is delivered or conforms, the remedies apply to that part; the buyer may avoid the contract in its entirety only if the failure amounts to a fundamental breach of the contract.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-11", o: "b2c", type: "mc", marks: 1, diff: 2,
      stem: "Where the seller delivers more goods than the contract provides for, the buyer may ________.\nWhich words correctly complete this sentence?",
      options: ["refuse the whole delivery", "take the excess or refuse it", "keep the excess free of charge"],
      answer: 1,
      wrong: { 0: "The rule on excess concerns only the extra goods; the contract quantity must be taken.", 2: "Excess goods that are taken must be paid for at the contract rate." },
      why: "Article 52(2): if the seller delivers a greater quantity than agreed, the buyer may take delivery of or refuse the excess; if it takes any of it, it must pay at the contract rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-12", o: "b2c", type: "mr", marks: 2, diff: 2,
      stem: "Rosendahl Printing receives a press from Mitrovic Engineering on time, but a faulty part means it runs at half speed. The fault can easily be repaired and is not a fundamental breach. Which TWO remedies are open to Rosendahl?",
      options: [
        "Requiring Mitrovic to repair the press",
        "Demanding a substitute press",
        "Declaring the contract avoided at once",
        "Claiming damages for its loss",
        "Asking a court for a period of grace for Mitrovic"
      ],
      answer: [0, 3],
      wrong: { 1: "Substitute goods need a fundamental breach.", 2: "Avoidance needs a fundamental breach.", 4: "Periods of grace are barred, and they would help the seller, not the buyer." },
      why: "For a breach that is not fundamental, the buyer may require repair (unless unreasonable), reduce the price and claim damages, but may not demand substitutes or avoid (Articles 45, 46 and 49).",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-13", o: "b2c", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements about the buyer's right to reduce the price under the CISG is NOT correct?",
      options: [
        "It is available where the goods do not conform",
        "It compares values at the time of delivery",
        "It is not available once the seller has cured the defect under Article 37 or 48",
        "It is measured as the cost of repairing the goods"
      ],
      answer: 3,
      wrong: { 0: "This is correct: price reduction is a remedy for non-conforming goods.", 1: "This is correct: both values are taken at the time of delivery.", 2: "This is correct: Article 50 excludes reduction where the seller remedies its failure under Article 37 or 48." },
      why: "Article 50 reduces the price in proportion to the lower value of the goods delivered, compared with conforming goods at the time of delivery. It is a proportional cut, not the cost of repair.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-14", o: "b2c", type: "match", marks: 1, diff: 1,
      stem: "Match each situation to the step the CISG allows the buyer to take.",
      rows: ["The seller has delivered nothing by the due date", "Conforming goods arrive two weeks before the date fixed"],
      cols: ["Fix an additional period for delivery", "Refuse to take delivery for now"],
      answer: [0, 1],
      why: "For late performance the buyer may fix an additional period (Article 47). Where goods are delivered before the date fixed, the buyer may take delivery or refuse it (Article 52(1)).",
      rev: ['solve', 'fact']
    },
    {
      id: "b2c-15", o: "b2c", type: "mc", marks: 2, diff: 3,
      stem: "Lacroix Wines delivers a shipment to Oyelaran Stores so late that the delay is a fundamental breach. Oyelaran takes the goods. By when must Oyelaran declare the contract avoided if it wants to keep that right?",
      options: ["At any time within two years of delivery", "Within a reasonable time of learning of it", "Before the goods were actually delivered", "Only once it has fixed an additional period"],
      answer: 1,
      wrong: { 0: "Two years is the outer limit for notice of defects, not for avoidance.", 2: "It cannot declare avoidance for late delivery before the delivery has happened and become known.", 3: "An additional period is not needed where the breach is already fundamental." },
      why: "Article 49(2)(a): once goods have been delivered, the buyer loses the right to avoid for late delivery unless it does so within a reasonable time after it became aware that delivery had been made.",
      rev: ['solve', 'fact']
    },

    // b2d: the buyer's duties to pay and take delivery
    {
      id: "b2d-01", o: "b2d", type: "mc", marks: 1, diff: 1,
      stem: "Under Article 53 of the CISG, the buyer must pay the price for the goods and ________.\nWhich words correctly complete this sentence?",
      options: ["take delivery of them", "insure them in transit", "examine them for the seller"],
      answer: 0,
      wrong: { 1: "Insurance falls on whichever party the contract makes responsible.", 2: "The buyer examines goods to protect its own rights, not as a duty to the seller." },
      why: "Article 53: the buyer must pay the price for the goods and take delivery of them as required by the contract and the Convention.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-02", o: "b2d", type: "mc", marks: 1, diff: 1,
      stem: "Under Article 59 of the CISG, when must the buyer pay the price?",
      options: ["On the date fixed, without any request from the seller", "Only once the seller has sent a formal demand for payment", "Within 30 days of receiving the seller's invoice"],
      answer: 0,
      wrong: { 1: "Article 59 requires payment without the need for any request or formality from the seller.", 2: "The CISG sets no 30-day rule; the date is the one fixed by or determinable from the contract and the Convention." },
      why: "Article 59: the buyer must pay the price on the date fixed by or determinable from the contract and the Convention, without the need for any request or compliance with any formality by the seller.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-03", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "Kirkland Tools sells drills to Basri Hardware. The contract fixes the price but not where it is to be paid, and payment is not tied to handing over the goods or documents. Where must Basri pay?",
      options: ["At Basri's place of business", "At Kirkland's place of business", "At a bank of Basri's choice", "Wherever the goods arrive"],
      answer: 1,
      wrong: { 0: "The CISG's default favours the seller's place of business, not the buyer's.", 2: "The buyer cannot choose the place of payment alone.", 3: "The place the goods arrive matters only where payment is against handing them over there." },
      why: "Article 57(1)(a): if the buyer is not bound to pay at any other particular place, it must pay at the seller's place of business.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-04", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "Under a contract between Ferrante Olive Oil and Sandoval Delis, the price is to be paid against handing over the shipping documents, which takes place at Sandoval's bank in its own city. Where must Sandoval pay?",
      options: ["At Ferrante's place of business", "At the port of shipment", "Where the documents are handed over", "At any place Ferrante later names"],
      answer: 2,
      wrong: { 0: "The seller's place of business is the default only where payment is not tied to handing over goods or documents.", 1: "The port of shipment is not where the documents change hands.", 3: "The seller cannot change the place of payment alone." },
      why: "Article 57(1)(b): if payment is to be made against the handing over of the goods or documents, the buyer pays at the place where the handing over takes place.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-05", o: "b2d", type: "mc", marks: 1, diff: 2,
      stem: "Where a contract has been validly made but does not fix the price, the parties are taken to have meant the price generally charged, at the time ________, for such goods sold in comparable circumstances in the trade.\nWhich words correctly complete this sentence?",
      options: ["the goods were delivered", "the buyer paid", "the contract was made"],
      answer: 2,
      wrong: { 0: "The CISG looks to the time of contracting, not delivery.", 1: "The time of payment does not fix the price." },
      why: "Article 55: in a validly concluded contract with no price, the parties are taken to refer to the price generally charged at the time of the conclusion of the contract for such goods in comparable circumstances.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-06", o: "b2d", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT part of the buyer's duty to take delivery under Article 60 of the CISG?",
      options: ["Taking over the goods", "Arranging insurance for the seller", "Doing all acts reasonably expected to let the seller deliver"],
      answer: 1,
      wrong: { 0: "Taking over the goods is part of taking delivery under Article 60(b).", 2: "Doing the acts reasonably expected to enable the seller to deliver is part of taking delivery under Article 60(a)." },
      why: "Article 60: taking delivery consists in doing all the acts reasonably expected of the buyer to enable the seller to deliver, and taking over the goods. Insuring the goods for the seller is not part of it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-07", o: "b2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the time of payment under the CISG true or false? Assume the contract says nothing on the point.",
      rows: [
        "The buyer must always pay before it has any chance to examine the goods",
        "The price is due when the seller places the goods or the documents at the buyer's disposal",
        "The seller may make payment a condition for handing over the goods or documents",
        "The buyer may delay payment until the seller sends a formal demand"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Article 58: payment is due when the goods or documents are placed at the buyer's disposal, and the seller may make payment a condition of handing them over. The buyer may first examine the goods unless the agreed procedures rule it out. Article 59 needs no demand.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-08", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct under the CISG?\n(1) If the price is fixed by weight, in case of doubt it is set by the net weight.\n(2) A seller that moves its place of business after the contract is made must bear any increase in the expenses of payment caused by the move.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct under Article 57(2).", 1: "Statement 1 is also correct under Article 56.", 3: "Both statements state rules of the Convention." },
      why: "Article 56: a price fixed by weight is, in case of doubt, set by the net weight. Article 57(2): the seller bears any increase in the expenses incidental to payment caused by a change in its place of business after the contract.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-09", o: "b2d", type: "mc", marks: 1, diff: 2,
      stem: "The buyer's duty to pay includes taking the steps and meeting the ________ that the contract or laws and regulations require to enable payment to be made.\nWhich word correctly completes this sentence?",
      options: ["formalities", "penalties", "bank guarantees"],
      answer: 0,
      wrong: { 1: "Penalties are not a step towards making payment.", 2: "A guarantee may be agreed, but the rule speaks of the formalities needed for payment." },
      why: "Article 54: the buyer's obligation to pay includes taking the steps and complying with the formalities required under the contract or any laws and regulations to enable payment, such as applying for a letter of credit or a permit to transfer funds.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-10", o: "b2d", type: "mc", marks: 2, diff: 2,
      stem: "Pradhan Ceramics places a consignment of plates at the disposal of Hartigan Cafés at Pradhan's warehouse. The contract does not say when payment is due and does not provide for payment against documents. Hartigan asks to inspect the plates before paying. Which statement is correct?",
      options: ["Hartigan must pay before inspecting", "Hartigan may inspect before paying", "Hartigan may pay within two years", "Hartigan need pay only once it resells"],
      answer: 1,
      wrong: { 0: "The buyer need not pay until it has had an opportunity to examine the goods, unless the agreed procedures rule this out.", 2: "Two years is the outer limit for notice of defects, not a time for payment.", 3: "Payment does not depend on resale." },
      why: "Article 58(3): the buyer is not bound to pay until it has had an opportunity to examine the goods, unless the procedures for delivery or payment agreed by the parties are inconsistent with this.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-11", o: "b2d", type: "mc", marks: 1, diff: 2,
      stem: "Unless otherwise agreed, payment is due when the seller places either the goods or the ________ controlling their disposition at the buyer's disposal.\nWhich word correctly completes this sentence?",
      options: ["carriers", "documents", "insurance companies"],
      answer: 1,
      wrong: { 0: "Carriers move the goods; they are not placed at the buyer's disposal.", 2: "Insurers cover risks; they do not control the goods." },
      why: "Article 58(1): the buyer must pay when the seller places either the goods or documents controlling their disposition, such as a bill of lading, at the buyer's disposal.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-12", o: "b2d", type: "mr", marks: 2, diff: 2,
      stem: "Galbraith Paper must collect rolls of paper from the yard of Tomasz Mills on 5 May. It sends no lorry, and it does not give Tomasz the labelling details the contract says Galbraith must supply before collection. Which TWO duties has Galbraith breached?",
      options: [
        "The duty to take over the goods",
        "The duty to insure the goods while they await collection at the yard",
        "The duty to do all acts reasonably expected to let the seller deliver",
        "The duty to examine the goods within two years",
        "The duty to transfer the property in the goods"
      ],
      answer: [0, 2],
      wrong: { 1: "Insurance is not part of the buyer's duty to take delivery.", 3: "Examination protects the buyer's rights; the two years is a limit on notice, not a duty.", 4: "Transferring property is the seller's duty." },
      why: "Article 60: taking delivery means doing all acts reasonably expected of the buyer to enable the seller to deliver (here, supplying the labelling details) and taking over the goods (here, collecting them).",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-13", o: "b2d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a duty of the buyer under the CISG?",
      options: ["Paying the price", "Taking delivery of the goods", "Meeting the formalities needed for payment", "Handing over the shipping documents"],
      answer: 3,
      wrong: { 0: "Paying the price is the buyer's main duty under Article 53.", 1: "Taking delivery is the buyer's other duty under Article 53.", 2: "Article 54 makes this part of the duty to pay." },
      why: "The buyer must pay the price (including meeting payment formalities) and take delivery. Handing over the documents relating to the goods, such as shipping documents, is one of the seller's duties under Article 30.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-14", o: "b2d", type: "match", marks: 1, diff: 2,
      stem: "Match each case to how the price is set under the CISG.",
      rows: ["The price is fixed by weight and there is doubt about the packing", "A validly made contract fixes no price"],
      cols: ["Net weight", "Gross weight", "Price generally charged in the trade"],
      answer: [0, 2],
      why: "Article 56: in case of doubt, a price fixed by weight is set by the net weight. Article 55: a validly made contract with no price takes the price generally charged at the time of contracting for such goods in comparable circumstances.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2d-15", o: "b2d", type: "mc", marks: 2, diff: 3,
      stem: "Montagu Spirits ships whisky by sea to Yildiz Bars. The contract fixes the price but sets no terms about the timing of payment. Which statement is correct under the CISG?",
      options: ["Montagu must release the documents before payment", "Yildiz must pay before the ship sails", "Yildiz need not pay until it resells", "Montagu may release the documents only on payment"],
      answer: 3,
      wrong: { 0: "The seller may make payment a condition of handing over the documents.", 1: "Payment is due when the goods or documents are placed at the buyer's disposal, not on sailing.", 2: "Resale has nothing to do with the time of payment." },
      why: "Article 58(2): where the contract involves carriage, the seller may dispatch the goods on terms that the goods, or the documents controlling them, will not be handed over to the buyer except against payment.",
      rev: ['solve', 'fact']
    },

    // b2e: the seller's remedies
    {
      id: "b2e-01", o: "b2e", type: "mc", marks: 1, diff: 1,
      stem: "If the buyer fails to pay, the seller may require it to pay the price, unless the seller has resorted to a remedy that is ________ with that requirement.\nWhich word correctly completes this sentence?",
      options: ["closely connected", "inconsistent", "combined"],
      answer: 1,
      wrong: { 0: "A connected remedy, such as damages, does not bar a demand for payment.", 2: "Remedies may be combined; only an inconsistent one bars performance." },
      why: "Article 62: the seller may require the buyer to pay the price, take delivery or perform its other obligations, unless the seller has resorted to a remedy inconsistent with that requirement, such as avoidance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-02", o: "b2e", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is a remedy of the buyer, but not of the seller, under the CISG?",
      options: ["Claiming damages", "Fixing an additional period", "Reducing the price"],
      answer: 2,
      wrong: { 0: "Both buyer and seller may claim damages.", 1: "Both buyer (Article 47) and seller (Article 63) may fix an additional period." },
      why: "The seller's remedies are requiring performance, fixing an additional period, avoidance, making a missing specification and damages (with interest on late sums). Price reduction under Article 50 belongs to the buyer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-03", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "Sorensen Boats has built a yacht for Achebe Charters, which fails to pay the price due on 1 April. Sorensen fixes an additional period ending on 30 April. On 15 April Achebe writes that it will not pay at all. Which statement is correct?",
      options: ["Sorensen may now avoid by notice", "Sorensen must wait until 30 April", "Sorensen has lost its right to damages", "Sorensen may only demand payment"],
      answer: 0,
      wrong: { 1: "The bar on other remedies during the period ends once the buyer says it will not perform.", 2: "Fixing extra time never takes away damages.", 3: "Once the buyer refuses to pay within the period, avoidance is also open." },
      why: "Article 64(1)(b): the seller may declare the contract avoided if the buyer declares that it will not pay within the additional period fixed under Article 63.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-04", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "In a contract governed by the CISG, Valdés Leather (Spain) agreed to make handbags for Okafor Boutiques (Kenya), which was to choose the colours by 1 March. Okafor has chosen none. Valdés knows that Okafor's shops sell mainly black and brown bags. What may Valdés do?",
      options: ["Avoid the contract at once for that failure", "Choose any colours and keep the choice quiet", "Choose colours itself and notify Okafor", "Do nothing until Okafor makes its choice"],
      answer: 2,
      wrong: { 0: "A missing specification is not by itself a fundamental breach allowing immediate avoidance.", 1: "The seller must follow the buyer's known needs, tell the buyer what it has chosen and fix a reasonable time for a different choice.", 3: "The seller need not wait: it may make the specification itself." },
      why: "Article 65: if the buyer fails to make a required specification, the seller may make it in line with the buyer's known requirements, must tell the buyer the details and fix a reasonable time for a different one; without a reply, the seller's specification binds.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-05", o: "b2e", type: "mc", marks: 1, diff: 1,
      stem: "A buyer under the CISG refuses to take delivery of conforming goods. Which of the following may the seller do?",
      options: ["Demand that the buyer accept substitute goods instead", "Require the buyer to take delivery", "Claim a reduction in the price under Article 50"],
      answer: 1,
      wrong: { 0: "Substitute goods are a buyer's remedy against a seller whose goods amount to a fundamental breach.", 2: "Price reduction under Article 50 is a buyer's remedy, not a seller's." },
      why: "Article 62: the seller may require the buyer to pay the price, take delivery or perform its other obligations. It may also claim damages under Articles 74 to 77.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-06", o: "b2e", type: "match", marks: 2, diff: 3,
      stem: "May the seller declare the contract avoided in each case? Assume the buyer has not yet paid.",
      rows: [
        "The buyer's failure to pay is a fundamental breach",
        "The buyer fails to take delivery within an additional period the seller fixed",
        "The buyer is two days late in paying, causing no real harm, and no additional period has been fixed",
        "The buyer declares it will not pay within the additional period"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "Article 64(1): the seller may avoid for a fundamental breach, or where the buyer does not pay or take delivery within the additional period, or declares it will not. A short, harmless delay with no extra period fixed is neither.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-07", o: "b2e", type: "mc", marks: 1, diff: 2,
      stem: "Once the buyer has paid the price, the seller loses the right to avoid the contract for late payment unless it declares avoidance ________ it has become aware that payment has been made.\nWhich word(s) correctly complete this sentence?",
      options: ["within two years after", "after", "before"],
      answer: 2,
      wrong: { 0: "No two-year period applies; the seller must act before it learns of the payment.", 1: "A seller that learns payment has been made and only then avoids is too late." },
      why: "Article 64(2)(a): where the buyer has paid, the seller loses the right to avoid for late performance unless it does so before it has become aware that performance has been rendered.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-08", o: "b2e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct under the CISG?\n(1) By fixing an additional period for the buyer to pay, the seller loses any right to damages for the delay.\n(2) During an additional period it has fixed, the seller may not use any remedy for breach, unless the buyer says it will not perform within that period.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false and statement 2 is true, so the answer is the reverse.", 2: "Statement 1 is false: the seller keeps its right to damages for delay.", 3: "Statement 2 is true: it is the rule in Article 63(2)." },
      why: "Article 63(2): unless it hears the buyer will not perform, the seller may not use any remedy for breach during the additional period, but it is not deprived of any right to claim damages for delay.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-09", o: "b2e", type: "mc", marks: 1, diff: 2,
      stem: "A seller under the CISG resorts to a remedy against a buyer in breach. May a court grant the buyer a period of grace?",
      options: ["Yes, if the buyer shows good reason for its delay", "Yes, but only for payment of the price", "No, the CISG bars it"],
      answer: 2,
      wrong: { 0: "Article 61(3) bars a period of grace whatever reason the buyer gives.", 1: "The bar applies to all the buyer's obligations, payment included." },
      why: "Article 61(3): no period of grace may be granted to the buyer by a court or arbitral tribunal when the seller resorts to a remedy for breach of contract. Article 45(3) sets the same rule where the buyer resorts to a remedy against the seller.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-10", o: "b2e", type: "mc", marks: 2, diff: 1,
      stem: "Ashworth Turbines delivered machinery to Ghosh Power, which is keeping and using it but has not paid. Ashworth wants to be paid, not to have the machinery back. Which remedy fits Ashworth's aim?",
      options: ["Declaring the contract avoided", "Reducing the price for Ghosh", "Requiring Ghosh to pay the price", "Making a specification for Ghosh"],
      answer: 2,
      wrong: { 0: "Avoidance would end the contract and lead to the machinery being returned.", 1: "Price reduction is a buyer's remedy.", 3: "A specification is relevant only where the buyer had to specify features of the goods." },
      why: "Article 62: the seller may require the buyer to pay the price. Damages and interest on the late sum may be claimed alongside it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-11", o: "b2e", type: "mc", marks: 1, diff: 2,
      stem: "A seller that makes a missing specification itself must tell the buyer the details and fix a ________ time within which the buyer may make a different one.\nWhich word correctly completes this sentence?",
      options: ["reasonable", "two-year", "fixed seven-day"],
      answer: 0,
      wrong: { 1: "The CISG sets no two-year period for this.", 2: "The CISG sets no fixed number of days; the time must be reasonable." },
      why: "Article 65(2): the seller must inform the buyer of the details of its specification and fix a reasonable time for a different one; if the buyer does not respond, the seller's specification is binding.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-12", o: "b2e", type: "mr", marks: 2, diff: 3,
      stem: "Dunmore Engines delivered engines to Petrov Marine, which paid the full price six weeks late. Dunmore learned of the payment on 1 July. On 3 July it sent Petrov a notice declaring the contract avoided for the late payment. Which TWO statements are correct?",
      options: [
        "Dunmore has lost the right to avoid for late payment",
        "Dunmore's avoidance is valid because payment was late",
        "Dunmore may still claim interest and damages for the delay",
        "Dunmore may reduce the price it charges",
        "Petrov must now return the engines"
      ],
      answer: [0, 2],
      wrong: { 1: "Once the seller knew payment had been made, it was too late to avoid for late payment.", 3: "Price reduction is a buyer's remedy.", 4: "The avoidance is not effective, so there is nothing to return." },
      why: "Article 64(2)(a): after payment, the seller must avoid for late payment before it becomes aware that payment was made. Losing avoidance does not affect interest on the late sum (Article 78) or damages for loss (Article 74).",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-13", o: "b2e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a remedy the CISG gives the seller?",
      options: ["Fixing an additional period for the buyer", "Avoiding the contract for fundamental breach", "Requiring the buyer to take delivery", "Requiring the buyer to accept a higher price"],
      answer: 3,
      wrong: { 0: "Article 63 gives the seller this right.", 1: "Article 64 gives the seller this right.", 2: "Article 62 gives the seller this right." },
      why: "The seller may require performance, fix an additional period, avoid, make a missing specification and claim damages. Nothing lets it raise the agreed price because of the buyer's breach.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-14", o: "b2e", type: "match", marks: 1, diff: 1,
      stem: "Match each aim of the seller to the remedy that serves it under Article 62 of the CISG.",
      rows: ["The buyer has not collected the goods and the seller wants them taken", "The buyer has not paid and the seller wants the money"],
      cols: ["Require payment of the price", "Require the buyer to take delivery"],
      answer: [1, 0],
      why: "Article 62 lets the seller require the buyer to pay the price, take delivery or perform its other obligations, as long as it has not chosen an inconsistent remedy.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2e-15", o: "b2e", type: "mc", marks: 2, diff: 3,
      stem: "Rasmussen Cranes declared its contract with Mwangi Ports avoided by notice after a fundamental breach by Mwangi. A week later Rasmussen demands that Mwangi take delivery of the cranes and pay the full price. Is Rasmussen entitled to do so?",
      options: ["It may, since Mwangi is in breach", "It may, as long as it acts within two years", "It cannot, as it has lost every remedy", "It cannot, having avoided the contract"],
      answer: 3,
      wrong: { 0: "A breach does not allow a seller to combine avoidance with a demand to perform.", 1: "No two-year period applies here.", 2: "Rasmussen keeps its right to damages after avoiding." },
      why: "Article 62: the seller may require performance unless it has resorted to an inconsistent remedy. Having avoided the contract, Rasmussen may claim damages but cannot demand that Mwangi perform.",
      rev: ['solve', 'fact']
    },

    // b2f: fundamental breach, anticipatory breach and instalments
    {
      id: "b2f-01", o: "b2f", type: "mc", marks: 1, diff: 1,
      stem: "A breach is fundamental if it results in such detriment to the other party as ________ to deprive it of what it is entitled to expect under the contract.\nWhich word correctly completes this sentence?",
      options: ["slightly", "entirely and permanently", "substantially"],
      answer: 2,
      wrong: { 0: "A slight loss of what was expected is not enough.", 1: "The test does not require total deprivation, only substantial deprivation." },
      why: "Article 25: a breach is fundamental if it causes the other party such detriment as substantially to deprive it of what it is entitled to expect, unless the result was not foreseeable.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-02", o: "b2f", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following statements about a fundamental breach under Article 25 of the CISG is NOT correct?",
      options: ["It must substantially deprive the other party of what it was entitled to expect", "It depends only on the harm caused, whether or not the result was foreseeable", "It is not fundamental if neither the party in breach nor a reasonable person of the same kind would have foreseen the result"],
      answer: 1,
      wrong: { 0: "Substantial deprivation of what the other party was entitled to expect is the core of Article 25.", 2: "Article 25 excludes a result that neither the party in breach nor a reasonable person of the same kind would have foreseen." },
      why: "A breach is fundamental if it substantially deprives the other party of what it was entitled to expect, unless the party in breach did not foresee the result and a reasonable person of the same kind in the same circumstances would not have foreseen it either.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-03", o: "b2f", type: "mc", marks: 2, diff: 2,
      stem: "Ivanova Florists ordered 5,000 roses from Kipchoge Farms for delivery on 13 February, for Valentine's Day sales, as Kipchoge knew when it contracted. The roses, in perfect condition, arrive on 20 February, when they can no longer be sold for the occasion. Is the late delivery a fundamental breach?",
      options: ["No, as late delivery is always minor", "Yes, as Ivanova lost what it expected", "No, as the roses are perfect", "Yes, as any delay is fundamental"],
      answer: 1,
      wrong: { 0: "Delay can be fundamental where the date matters and that was foreseeable.", 2: "Good quality does not help when the goods arrive too late to serve the known purpose.", 3: "A short delay that causes little harm is not fundamental." },
      why: "Article 25: delivery after the known sales date substantially deprives Ivanova of what it was entitled to expect, and Kipchoge foresaw this result, so the breach is fundamental and Ivanova may avoid.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-04", o: "b2f", type: "mc", marks: 2, diff: 2,
      stem: "After agreeing to supply engine parts on credit to Benedetti Motors, Okoro Castings learns that Benedetti has stopped paying all its suppliers and its bank has frozen its account. The first delivery is due next week. What may Okoro do under the CISG?",
      options: ["Avoid at once without telling Benedetti", "Suspend for good, whatever Benedetti offers", "Do nothing until payment falls due", "Suspend, notify at once and resume on assurance"],
      answer: 3,
      wrong: { 0: "Doubts about creditworthiness allow suspension; avoiding early needs clarity of a fundamental breach and, if time allows, notice.", 1: "A suspending party must continue if the other provides adequate assurance.", 2: "Article 71 allows action before performance falls due." },
      why: "Article 71: a party may suspend performance if it becomes apparent the other will not perform a substantial part of its obligations because of a serious deficiency in creditworthiness; it must notify the other at once and continue if given adequate assurance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-05", o: "b2f", type: "mc", marks: 1, diff: 2,
      stem: "Under Article 71 of the CISG, a party may suspend its performance if it becomes apparent that the other party will not perform a substantial part of its obligations as a result of certain matters. Which of the following is NOT one of them?",
      options: ["A serious deficiency in the other party's ability to perform or creditworthiness", "The other party's conduct in preparing to perform or in performing", "A rise in the market price of the goods"],
      answer: 2,
      wrong: { 0: "Article 71(1)(a) names a serious deficiency in ability to perform or in creditworthiness.", 1: "Article 71(1)(b) names conduct in preparing to perform or in performing the contract." },
      why: "Article 71(1) lists two causes: a serious deficiency in the other party's ability to perform or in its creditworthiness, and its conduct in preparing to perform or in performing. A change in market price is a normal business risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-06", o: "b2f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about anticipatory breach under the CISG true or false?",
      rows: [
        "Mere doubts about the other party's performance are enough to avoid before the due date",
        "If it is clear before the due date that a party will commit a fundamental breach, the other may avoid",
        "Notice inviting assurance is needed even where the other party has declared it will not perform",
        "If time allows, a party intending to avoid early must give reasonable notice so the other can offer assurance"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Article 72: avoidance before the due date needs it to be clear that a fundamental breach will occur; doubts allow only suspension. If time allows, reasonable notice must be given, but not where the other party has declared it will not perform.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-07", o: "b2f", type: "mc", marks: 1, diff: 1,
      stem: "In a contract for delivery in instalments, a fundamental breach as to one instalment allows the other party to avoid the contract ________.\nWhich words correctly complete this sentence?",
      options: ["for that instalment", "for every instalment", "for past instalments only"],
      answer: 0,
      wrong: { 1: "Avoiding for later instalments needs good grounds to expect further fundamental breaches.", 2: "The first rule of Article 73 concerns the instalment that was breached." },
      why: "Article 73(1): a failure as to any instalment that is a fundamental breach as to that instalment lets the other party avoid the contract with respect to that instalment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-08", o: "b2f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct under the CISG?\n(1) A party that suspends its performance need not tell the other party.\n(2) A party that suspends its performance may go on suspending even after the other party provides adequate assurance of performance.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is false: notice must be given immediately.", 1: "Statement 2 is false: adequate assurance ends the right to suspend.", 2: "Both statements are false under Article 71(3)." },
      why: "Article 71(3): a party suspending performance must immediately give notice of the suspension to the other party and must continue with performance if the other party provides adequate assurance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-09", o: "b2f", type: "mc", marks: 1, diff: 3,
      stem: "A buyer under an instalment contract avoids it for one delivery. When may it, at the same time, also avoid it for deliveries already made?",
      options: ["Never: avoiding one delivery affects only that single delivery and no other", "Where, being interdependent, they cannot serve the purpose contemplated", "Only where the seller agrees in writing to take them back"],
      answer: 1,
      wrong: { 0: "Article 73(3) allows avoidance for past deliveries where the deliveries are interdependent.", 2: "The seller's agreement is not needed; the test is interdependence." },
      why: "Article 73(3): a buyer avoiding for any delivery may at the same time avoid for deliveries already made or still to come if, by reason of their interdependence, they could not be used for the purpose contemplated when the contract was made.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-10", o: "b2f", type: "mc", marks: 2, diff: 3,
      stem: "Fairbanks Coffee must deliver beans to Novak Roasters in 12 monthly instalments. The fourth instalment is mouldy and unusable, a fundamental breach as to that instalment. The cause was a one-off leak that Fairbanks has repaired, and nothing suggests later instalments will be affected. Each instalment is used on its own. What may Novak do?",
      options: ["Avoid for the fourth instalment only", "Avoid the whole contract", "Avoid for all future instalments", "Nothing, as it has no right to avoid at all"],
      answer: 0,
      wrong: { 1: "The deliveries are not interdependent, and no further breaches are expected.", 2: "Avoiding for the future needs good grounds to expect fundamental breaches of later instalments.", 3: "A fundamental breach as to an instalment allows avoidance for that instalment." },
      why: "Article 73(1) lets Novak avoid for the fourth instalment. Nothing gives good grounds to expect future fundamental breaches (Article 73(2)) and the deliveries are used separately (Article 73(3)).",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-11", o: "b2f", type: "mc", marks: 1, diff: 1,
      stem: "Where it is clear before the date for performance that one party will commit a fundamental breach, the other party may ________.\nWhich words correctly complete this sentence?",
      options: ["ask a court for a period of grace", "declare the contract avoided", "do nothing until the due date"],
      answer: 1,
      wrong: { 0: "Periods of grace are barred under the CISG, and would help the party in breach.", 2: "The innocent party need not wait for the due date." },
      why: "Article 72(1): if prior to the date for performance it is clear that one party will commit a fundamental breach, the other party may declare the contract avoided.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-12", o: "b2f", type: "mr", marks: 2, diff: 2,
      stem: "Morrow Tiles agreed to deliver floor tiles to Ndlovu Builders on 1 September. In July Morrow tells Ndlovu in writing that it has sold its factory and will not deliver. Which TWO statements are correct?",
      options: [
        "Ndlovu may declare the contract avoided now",
        "Ndlovu must wait until 1 September before acting",
        "Ndlovu need not first invite assurance from Morrow",
        "Ndlovu must ask a court to confirm the breach",
        "Ndlovu may only suspend its own performance"
      ],
      answer: [0, 2],
      wrong: { 1: "Article 72 allows avoidance before the date for performance.", 3: "Avoidance is by notice; no court is needed.", 4: "Where a fundamental breach is clear, avoidance is open, not only suspension." },
      why: "Article 72: it is clear Morrow will commit a fundamental breach, so Ndlovu may avoid now; the notice inviting assurance is not needed where the other party has declared that it will not perform.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-13", o: "b2f", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is NOT relevant to whether a breach is fundamental under Article 25 of the CISG?",
      options: [
        "How far it deprives the party of what it expected",
        "Whether a reasonable person would have foreseen the result",
        "Whether the party in breach foresaw the result",
        "Whether the party in breach acted in bad faith"
      ],
      answer: 3,
      wrong: { 0: "Substantial deprivation of what was expected is the core of the test.", 1: "The test asks whether a reasonable person of the same kind would have foreseen the result.", 2: "The test also asks whether the party in breach itself foresaw the result." },
      why: "Article 25 looks at the detriment caused and its foreseeability. It does not ask about fault or bad faith: an honest breach can be fundamental.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-14", o: "b2f", type: "match", marks: 1, diff: 2,
      stem: "Match each situation in an instalment contract to what the other party may do under Article 73 of the CISG.",
      rows: ["A fundamental breach as to one instalment", "Good grounds to expect fundamental breaches of future instalments"],
      cols: ["Avoid for that instalment", "Avoid for the future, within a reasonable time", "Avoid for past deliveries only"],
      answer: [0, 1],
      why: "Article 73(1) allows avoidance for the instalment fundamentally breached. Article 73(2) allows avoidance for the future, within a reasonable time, where there are good grounds to expect fundamental breaches of later instalments.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2f-15", o: "b2f", type: "mc", marks: 2, diff: 3,
      stem: "Grisewood Chemicals delivers dye to Tanaka Textiles that contains a tiny impurity, in breach of the contract's purity figure. Tanaka uses the dye in a rare process that Grisewood knew nothing about, and the impurity ruins its whole production run. No reasonable dye supplier would have foreseen this. Is the breach fundamental?",
      options: ["Yes, as Tanaka lost a whole run", "Yes, as fault is not required", "No, as the result was not foreseeable", "No, as a small impurity is never a breach"],
      answer: 2,
      wrong: { 0: "Serious harm is not enough where the result was not foreseeable.", 1: "Fault is indeed not required, but the foreseeability test is not met.", 3: "Missing the contract's purity figure is a breach, however small." },
      why: "Article 25: a breach is not fundamental if the party in breach did not foresee the result and a reasonable person of the same kind in the same circumstances would not have foreseen it. Tanaka keeps the remedies for a breach that is not fundamental, such as damages for foreseeable loss.",
      rev: ['solve', 'fact']
    },

    // b2g: damages, interest and exemption
    {
      id: "b2g-01", o: "b2g", type: "mc", marks: 1, diff: 1,
      stem: "Under Article 74 of the CISG, damages for breach are a sum equal to the loss suffered as a consequence of the breach, ________ loss of profit.\nWhich word(s) correctly complete this sentence?",
      options: ["including", "excluding", "limited to"],
      answer: 0,
      wrong: { 1: "Article 74 expressly includes loss of profit.", 2: "Damages cover all foreseeable loss, not lost profit alone." },
      why: "Article 74: damages consist of a sum equal to the loss, including loss of profit, suffered by the other party as a consequence of the breach, capped by foreseeability.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2g-02", o: "b2g", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following statements about damages under Article 74 of the CISG is NOT correct?",
      options: ["Foreseeability is judged at the time of the breach", "Damages include loss of profit suffered as a consequence of the breach", "Damages may not exceed the loss the party in breach foresaw or ought to have foreseen"],
      answer: 0,
      wrong: { 1: "Article 74 expressly includes loss of profit.", 2: "Article 74 caps damages at the loss foreseen or that ought to have been foreseen." },
      why: "Article 74: damages, including loss of profit, may not exceed the loss the party in breach foresaw or ought to have foreseen at the time of the conclusion of the contract, not at the time of the breach.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2g-03", o: "b2g", type: "mc", marks: 2, diff: 2,
      stem: "Ulverston Cement agreed to sell 500 tonnes of cement to Bianchi Construction at $80 a tonne. Ulverston failed to deliver, and Bianchi avoided the contract. Bianchi then reasonably and promptly bought 500 tonnes elsewhere at $95 a tonne. It has no other loss. What damages can Bianchi recover?",
      options: ["$40,000", "$7,500", "$47,500", "$87,500"],
      answer: 1,
      wrong: { 0: "This is the whole contract price, not the loss.", 2: "This is the whole cost of the replacement, ignoring the $40,000 Bianchi would have paid anyway.", 3: "This adds both prices together instead of taking the difference." },
      why: "Article 75: after avoidance and a reasonable substitute purchase, the buyer recovers the difference between the contract price and the substitute price: ($95 - $80) x 500 = $7,500, plus any further foreseeable loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2g-04", o: "b2g", type: "mc", marks: 2, diff: 3,
      stem: "Yamamoto Rice agreed to sell 200 tonnes of rice to Delgado Foods at $500 a tonne. Delgado wrongfully refused to take delivery, and Yamamoto avoided the contract. Yamamoto did not resell. At the time of avoidance the current price at the place of delivery was $440 a tonne. Ignoring any further loss, what damages can Yamamoto recover?",
      options: ["$100,000", "$88,000", "$12,000", "$0"],
      answer: 2,
      wrong: { 0: "This is the whole contract price, although Yamamoto still has the rice.", 1: "This is the current value of the rice, which Yamamoto keeps.", 3: "Article 76 applies exactly where there was no substitute transaction." },
      why: "Article 76: if the contract is avoided, there is a current price and no substitute deal, the loss is the difference between the contract price and the current price at the time of avoidance: ($500 - $440) x 200 = $12,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2g-05", o: "b2g", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following statements about mitigation of loss under Article 77 of the CISG is NOT correct?",
      options: ["The injured party must take reasonable measures to reduce its loss", "An injured party that fails to mitigate loses all its damages", "Damages may be cut by the loss that should have been avoided"],
      answer: 1,
      wrong: { 0: "Article 77 requires reasonable measures to mitigate the loss.", 2: "Article 77 allows a reduction equal to the loss that should have been mitigated." },
      why: "Article 77: a party relying on a breach must take reasonable measures to mitigate its loss; if it fails, the party in breach may claim a reduction equal to the amount by which the loss should have been mitigated. The damages are reduced, not lost.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2g-06", o: "b2g", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about exemption under Article 79 of the CISG true or false?",
      rows: [
        "An exempt party cannot have the contract avoided against it",
        "The exemption lasts only while the impediment exists",
        "A party that fails to give notice of the impediment is liable for damages caused by the notice not being received",
        "A party may be exempt for a failure caused by an impediment beyond its control that it could not reasonably have foreseen, avoided or overcome"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Article 79: exemption covers an unforeseeable, unavoidable impediment beyond the party's control, lasts only while the impediment exists, needs notice (or the party pays for loss from its absence) and bars only damages, so the other party may still avoid.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2g-07", o: "b2g", type: "mc", marks: 1, diff: 1,
      stem: "If a party fails to pay the price or any other sum that is in arrears, the other party is entitled to ________ on it, without prejudice to any claim for damages.\nWhich word(s) correctly complete this sentence?",
      options: ["a penalty", "a price reduction", "interest"],
      answer: 2,
      wrong: { 0: "The CISG gives interest, not a penalty.", 1: "Price reduction is a buyer's remedy for non-conforming goods." },
      why: "Article 78: a party that fails to pay the price or any other sum in arrears must pay interest on it, and the other party may also claim damages under Article 74.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2g-08", o: "b2g", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct under the CISG?\n(1) The CISG states the rate of interest payable on a sum in arrears.\n(2) Damages may not exceed the loss the party in breach foresaw or ought to have foreseen, when the contract was made, as a possible consequence of the breach.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false and statement 2 is true, so the answer is the reverse.", 2: "Statement 1 is false: Article 78 gives a right to interest but sets no rate.", 3: "Statement 2 is true: it is the foreseeability cap in Article 74." },
      why: "Article 78 gives the right to interest without fixing a rate. Article 74 caps damages at the loss that was foreseeable, at the time of contracting, as a possible consequence of the breach.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2g-09", o: "b2g", type: "mc", marks: 1, diff: 2,
      stem: "A seller's raw material costs rise, as it could have foreseen when contracting, and the sale becomes unprofitable. Is the seller exempt under Article 79 of the CISG?",
      options: ["No, as the rise was foreseeable", "Yes, because the rise in cost is beyond its control", "Yes, provided it gives the buyer notice within a reasonable time"],
      answer: 0,
      wrong: { 1: "Being beyond its control is not enough: the impediment must also be one it could not reasonably have taken into account.", 2: "Notice is required for an exemption, but it cannot create one where there is no qualifying impediment." },
      why: "Article 79 exempts only for an impediment beyond a party's control that it could not reasonably have taken into account at the time of contracting, or avoided or overcome. A foreseeable cost rise that merely removes profit does not qualify.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2g-10", o: "b2g", type: "mc", marks: 2, diff: 2,
      stem: "Ostrova Grain agreed to ship wheat to Mensah Mills. After the contract was made, Ostrova's government suddenly banned all grain exports, which no one could have foreseen and Ostrova could not get round. Ostrova promptly told Mensah of the ban and its effect. Which statement is correct?",
      options: ["Ostrova must pay damages for non-delivery", "Ostrova is exempt; Mensah loses every remedy", "The contract is avoided automatically", "Ostrova is free of damages; Mensah may avoid"],
      answer: 3,
      wrong: { 0: "The ban is an impediment beyond Ostrova's control that it could not foresee or overcome, so it is exempt from damages.", 1: "Exemption bars only a claim for damages; other rights remain.", 2: "Avoidance is never automatic; it needs a declaration by notice." },
      why: "Article 79(1) and (5): Ostrova is not liable in damages for a failure caused by an unforeseeable, unavoidable impediment beyond its control, but Mensah may still use any right other than damages, such as avoidance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2g-11", o: "b2g", type: "mc", marks: 1, diff: 2,
      stem: "If a party's failure is due to the failure of a third party it engaged to perform all or part of the contract, it is exempt only if ________ would be exempt under Article 79.\nWhich words correctly complete this sentence?",
      options: ["it alone", "only the third party it engaged", "both it and the third party"],
      answer: 2,
      wrong: { 0: "The third party's position must also meet the exemption test.", 1: "The party itself must also meet the test." },
      why: "Article 79(2): where the failure is due to a third party engaged to perform, the party is exempt only if it is exempt under Article 79(1) and the third party would be so exempt if the rule were applied to it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2g-12", o: "b2g", type: "mr", marks: 2, diff: 2,
      stem: "Harrowgate Fruit wrongfully refuses to accept 10 tonnes of fresh cherries from Pazzi Orchards. Pazzi could have resold them at once at a slightly lower price, but it left them in a store until they rotted. Which TWO statements are correct?",
      options: [
        "Pazzi's damages may be cut by the loss a prompt resale would have avoided",
        "Pazzi may recover its full loss despite letting the cherries rot",
        "Pazzi had to take reasonable measures to reduce its loss",
        "Harrowgate is exempt because cherries perish",
        "Pazzi loses all its right to damages"
      ],
      answer: [0, 2],
      wrong: { 1: "Loss that reasonable mitigation would have avoided cannot be recovered.", 3: "The perishable nature of the goods is not an impediment to Harrowgate's performance.", 4: "Damages are reduced, not lost entirely." },
      why: "Article 77: Pazzi had to take reasonable measures, such as a prompt resale, to mitigate its loss; Harrowgate may claim a reduction equal to the loss that should have been avoided.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2g-13", o: "b2g", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a condition for a party to be exempt under Article 79(1) of the CISG?",
      options: [
        "The failure was due to an impediment beyond its control",
        "It could not reasonably have taken the impediment into account",
        "It could not have avoided or overcome the impediment",
        "The other party agreed in advance to give up damages"
      ],
      answer: 3,
      wrong: { 0: "This is part of the Article 79(1) test.", 1: "This is part of the Article 79(1) test, judged at the time of contracting.", 2: "This is part of the Article 79(1) test, covering the impediment and its consequences." },
      why: "Article 79(1) requires an impediment beyond the party's control that it could not reasonably have taken into account when contracting, or avoided or overcome. No prior agreement by the other party is needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2g-14", o: "b2g", type: "match", marks: 1, diff: 2,
      stem: "Match each case to the measure of damages the CISG uses, before any further loss is added.",
      rows: ["Contract avoided and the buyer buys replacement goods", "Contract avoided, no replacement bought, the goods have a current price"],
      cols: ["Difference between contract and substitute price", "Difference between contract and current price", "The whole contract price"],
      answer: [0, 1],
      why: "Article 75 uses the substitute transaction where one was made reasonably and in time; Article 76 uses the current price where there was none. Either may be topped up with further loss under Article 74.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2g-15", o: "b2g", type: "mc", marks: 2, diff: 3,
      stem: "Which statement about a party that is exempt under Article 79 of the CISG is correct?",
      options: ["It is protected only from claims for damages", "It is protected from every remedy", "It must pay damages but not interest", "It is protected for as long as it chooses"],
      answer: 0,
      wrong: { 1: "The other party keeps every right other than damages, such as avoidance.", 2: "Exemption is precisely a protection from damages.", 3: "It lasts only for the period during which the impediment exists." },
      why: "Article 79(3) and (5): exemption has effect only while the impediment exists, and it does not stop the other party exercising any right other than to claim damages.",
      rev: ['solve', 'fact']
    },

    // b2h: effects of avoidance and preservation of the goods
    {
      id: "b2h-01", o: "b2h", type: "mc", marks: 1, diff: 1,
      stem: "Avoidance of the contract releases both parties from their obligations under it, subject to any ________ which may be due.\nWhich word correctly completes this sentence?",
      options: ["penalties", "damages", "taxes"],
      answer: 1,
      wrong: { 0: "The CISG speaks of damages, not penalties.", 2: "Taxes are a matter for national law, not the effect of avoidance." },
      why: "Article 81(1): avoidance releases both parties from their obligations under the contract, subject to any damages which may be due.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2h-02", o: "b2h", type: "mc", marks: 1, diff: 1,
      stem: "Under Article 81 of the CISG, what is the effect of avoiding the contract on an arbitration clause in it?",
      options: ["The clause stays in force", "The clause ends with the rest of the contract", "The clause survives only if a court confirms it"],
      answer: 0,
      wrong: { 1: "Article 81(1) keeps dispute-settlement clauses in force after avoidance.", 2: "No court confirmation is needed; the clause survives by the Convention itself." },
      why: "Article 81(1): avoidance does not affect any provision of the contract for the settlement of disputes, or any other provision governing the parties' rights and obligations after avoidance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2h-03", o: "b2h", type: "mc", marks: 2, diff: 2,
      stem: "Quintero Cables paid Hasegawa Wire $50,000 in advance. Hasegawa delivered nothing, and Quintero lawfully declared the contract avoided. What is Quintero's position on the money it paid?",
      options: ["It may claim it back, but without interest", "It loses it, as the contract has ended", "It may claim it back, with interest from payment", "It must wait until Hasegawa performs"],
      answer: 2,
      wrong: { 0: "A seller that refunds the price must also pay interest.", 1: "A party that has performed may claim restitution of what it supplied or paid.", 3: "Avoidance releases Hasegawa from performing; Quintero need not wait." },
      why: "Article 81(2): a party that has performed may claim restitution of what it supplied or paid. Article 84(1): a seller bound to refund the price must also pay interest from the date the price was paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2h-04", o: "b2h", type: "mc", marks: 2, diff: 3,
      stem: "Belmont Apparel buys cloth from Rashid Weavers and, in the normal course of its business, cuts most of it into shirts before any defect could reasonably have been found. A hidden defect amounting to a fundamental breach then appears. May Belmont still declare the contract avoided?",
      options: ["Yes, as normal use came before discovery", "No, as it cannot return the cloth as received", "No, as using goods ends every remedy", "Yes, but only after paying for the cloth used"],
      answer: 0,
      wrong: { 1: "The usual rule gives way where goods were transformed in normal use before the defect was, or ought to have been, discovered.", 2: "Even where avoidance is lost, the buyer keeps its other remedies.", 3: "No such payment is a condition of avoidance; the buyer instead accounts for benefits gained." },
      why: "Article 82(2)(c): the buyer keeps the right to avoid although it cannot return the goods as received, if they were transformed in the normal course of use before it discovered or ought to have discovered the lack of conformity.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2h-05", o: "b2h", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following does NOT survive the avoidance of a contract under the CISG?",
      options: ["A clause for settling disputes", "The right to claim damages due", "The seller's duty to deliver"],
      answer: 2,
      wrong: { 0: "Article 81(1) keeps dispute-settlement clauses in force.", 1: "Avoidance releases the parties subject to any damages that may be due." },
      why: "Article 81(1): avoidance releases both parties from their obligations, so the seller no longer has to deliver, but subject to any damages due, and it does not affect dispute-settlement provisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2h-06", o: "b2h", type: "match", marks: 2, diff: 3,
      stem: "In each case, must the party take reasonable steps to preserve the goods for the other party under the CISG?",
      rows: [
        "A buyer has received goods and intends to reject them",
        "A buyer has accepted conforming goods and paid for them",
        "A seller holds goods that the buyer is late in taking delivery of",
        "Goods sent to a rejecting buyer await it at the destination; it can take them without paying or undue cost, and the seller has no one there"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 0],
      why: "Articles 85 and 86 require a party holding goods for the other to preserve them: a seller whose buyer is late taking delivery, a buyer that means to reject goods received, and a rejecting buyer at the destination in the stated conditions. A buyer that has accepted and paid holds its own goods.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2h-07", o: "b2h", type: "mc", marks: 1, diff: 2,
      stem: "A party bound to preserve goods may deposit them in a third person's warehouse at the other party's expense, provided the expense is not ________.\nWhich word correctly completes this sentence?",
      options: ["insured", "agreed in advance", "unreasonable"],
      answer: 2,
      wrong: { 0: "Insurance is not a condition of the right to store with a third person.", 1: "No prior agreement on the cost is needed." },
      why: "Article 87: a party bound to take steps to preserve the goods may deposit them in a warehouse of a third person at the expense of the other party, provided that the expense incurred is not unreasonable.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2h-08", o: "b2h", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct under the CISG, after a contract has been avoided?\n(1) A seller refunding the price must also pay interest on it from the date it was paid.\n(2) A buyer returning the goods must account to the seller for all benefits it has derived from them.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct under Article 84(2).", 1: "Statement 1 is also correct under Article 84(1).", 3: "Both statements are rules of Article 84." },
      why: "Article 84 balances restitution: the seller adds interest to the price it refunds, and the buyer accounts for the benefits it gained from the goods, so neither side ends up better off.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2h-09", o: "b2h", type: "mc", marks: 1, diff: 2,
      stem: "Under Article 88 of the CISG, a party holding goods for the other party finds that they are likely to deteriorate rapidly. What must it do?",
      options: ["Take reasonable measures to sell them", "Keep them unchanged until the other party collects them", "Destroy them and claim their value as damages"],
      answer: 0,
      wrong: { 1: "Keeping perishable goods would let them spoil; Article 88(2) requires steps to sell them.", 2: "The CISG requires a sale, not destruction, and the proceeds are accounted for to the other party." },
      why: "Article 88(2): if the goods are subject to rapid deterioration, or keeping them would involve unreasonable expense, the party bound to preserve them must take reasonable measures to sell them, giving notice to the extent possible.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2h-10", o: "b2h", type: "mc", marks: 2, diff: 2,
      stem: "Szabo Machinery holds a lathe that Fontaine Workshop should have collected three months ago. Fontaine has ignored every letter and has not paid the storage costs. The lathe is not perishable. What may Szabo do?",
      options: ["Sell it at once without telling Fontaine", "Sell it and keep all of the proceeds", "Scrap it to save on storage costs", "Sell it by appropriate means after notice"],
      answer: 3,
      wrong: { 0: "Reasonable notice of the intention to sell must first be given.", 1: "Szabo may keep only its reasonable expenses and must account for the balance.", 2: "A party bound to preserve goods may not destroy them." },
      why: "Article 88(1): a party bound to preserve goods may sell them by any appropriate means if there has been unreasonable delay by the other in taking possession or paying the cost of preservation, provided reasonable notice of the intention to sell is given.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2h-11", o: "b2h", type: "mc", marks: 1, diff: 1,
      stem: "A seller preserving goods for a buyer that is late in taking delivery may ________ them until the buyer repays its reasonable expenses.\nWhich word correctly completes this sentence?",
      options: ["use", "destroy", "retain"],
      answer: 2,
      wrong: { 0: "The seller holds the goods to preserve them, not to use them.", 1: "Destroying them would breach the duty to preserve." },
      why: "Article 85: the seller must take reasonable steps to preserve the goods and is entitled to retain them until it has been reimbursed its reasonable expenses by the buyer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2h-12", o: "b2h", type: "mr", marks: 2, diff: 2,
      stem: "Kaminski Tiles and Okeke Homes agreed that any dispute would go to arbitration. Kaminski delivered defective tiles, a fundamental breach, and Okeke lawfully declared the contract avoided. Okeke had paid half the price. Which TWO statements are correct?",
      options: [
        "The arbitration clause still applies to their dispute",
        "Okeke may claim back what it paid, against returning the tiles",
        "Okeke must still pay the other half of the price",
        "Kaminski must still deliver tiles under the contract",
        "Okeke can no longer claim damages"
      ],
      answer: [0, 1],
      wrong: { 2: "Avoidance releases Okeke from paying the rest of the price.", 3: "Avoidance releases Kaminski from delivering.", 4: "Avoidance is subject to any damages due." },
      why: "Article 81: avoidance keeps the dispute-settlement clause and the right to damages, releases both parties from their remaining obligations, and lets each claim back what it supplied or paid, concurrently where both must return something.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2h-13", o: "b2h", type: "mc", marks: 2, diff: 3,
      stem: "A buyer normally loses the right to avoid if it cannot return the goods substantially as it received them. Which of the following is NOT an exception to that rule under Article 82?",
      options: [
        "The impossibility is not due to its own act or omission",
        "The goods deteriorated because of a proper examination",
        "They were resold in the normal course before the defect was found",
        "The buyer would simply prefer to keep the goods"
      ],
      answer: 3,
      wrong: { 0: "This is the exception in Article 82(2)(a).", 1: "This is the exception in Article 82(2)(b).", 2: "This is the exception in Article 82(2)(c), for goods sold before the defect was or ought to have been discovered." },
      why: "Article 82(2) lists three exceptions: impossibility not caused by the buyer, deterioration from examination under Article 38, and sale, consumption or transformation in the normal course before the defect was or ought to have been discovered. A wish to keep the goods is none of them.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2h-14", o: "b2h", type: "match", marks: 1, diff: 2,
      stem: "Match each party to its position after avoidance under the CISG.",
      rows: ["A buyer that cannot make restitution, where no exception applies", "A seller that refunds the price"],
      cols: ["Loses avoidance but keeps other remedies", "Must pay interest from the date of payment", "Loses every remedy"],
      answer: [0, 1],
      why: "Article 83: a buyer that has lost the right to avoid under Article 82 keeps all its other remedies. Article 84(1): a seller refunding the price must pay interest on it from the date of payment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2h-15", o: "b2h", type: "mc", marks: 2, diff: 2,
      stem: "Abernethy Hotels lawfully rejected 2 tonnes of fresh salmon delivered by Castellanos Seafood. As the salmon would spoil, Abernethy sold it for $9,000, spending $1,000 reasonably on cold storage and the sale. Ignoring any other claims between them, how much must Abernethy account to Castellanos for?",
      options: ["$9,000", "$8,000", "$1,000", "$10,000"],
      answer: 1,
      wrong: { 0: "This ignores Abernethy's right to keep its reasonable expenses.", 2: "This is the expense Abernethy may keep, not the balance it owes.", 3: "This adds the expenses to the proceeds instead of deducting them." },
      why: "Article 88(3): a party selling the goods may retain from the proceeds an amount equal to its reasonable expenses of preserving and selling them, and must account to the other party for the balance: $9,000 - $1,000 = $8,000.",
      rev: ['solve', 'fact']
    },

    // b2i: passing of risk
    {
      id: "b2i-01", o: "b2i", type: "mc", marks: 1, diff: 1,
      stem: "Once risk has passed to the buyer, loss of or damage to the goods does not free the buyer from paying the price, unless the loss or damage is due to ________.\nWhich words correctly complete this sentence?",
      options: ["bad weather during carriage", "an act or omission of the seller", "a mistake by the carrier"],
      answer: 1,
      wrong: { 0: "Accidental loss in carriage after risk has passed is exactly the buyer's risk.", 2: "The carrier's mistake does not shift the loss back to the seller; the buyer may have a claim against the carrier." },
      why: "Article 66: loss or damage after risk has passed does not discharge the buyer from its obligation to pay the price, unless it is due to an act or omission of the seller.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2i-02", o: "b2i", type: "mc", marks: 1, diff: 1,
      stem: "Under the CISG, what does the passing of risk from seller to buyer depend on?",
      options: ["The transfer of the property in the goods to the buyer", "The buyer's payment of the full price to the seller", "Events such as handing the goods to the first carrier"],
      answer: 2,
      wrong: { 0: "The CISG links risk to delivery events, not to the transfer of property.", 1: "Payment of the price does not decide when risk passes." },
      why: "Articles 67 to 69 tie the passing of risk to events such as handover to the first carrier, the conclusion of the contract for goods in transit, or the buyer taking over the goods, not to ownership or payment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2i-03", o: "b2i", type: "mc", marks: 2, diff: 2,
      stem: "Ruiz Furniture sells chairs to Holmberg Interiors under a contract involving carriage; Ruiz is not bound to hand them over at any particular place. Ruiz hands the clearly labelled chairs to a road haulier at its factory. The haulier passes them to a shipping line at the port, and the ship sinks. Who bears the loss?",
      options: ["Ruiz, as the chairs never arrived", "Holmberg, as risk passed at the factory", "Ruiz, as risk passed only on the ship", "Neither, so Holmberg need not pay"],
      answer: 1,
      wrong: { 0: "Risk does not wait for arrival where the contract involves carriage.", 2: "Risk passed to the first carrier, the haulier, not the later shipping line.", 3: "Once risk has passed, accidental loss does not free the buyer from paying." },
      why: "Article 67(1): where the contract involves carriage and the seller is not bound to hand over at a particular place, risk passes when the goods are handed over to the first carrier for transmission to the buyer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2i-04", o: "b2i", type: "mc", marks: 2, diff: 3,
      stem: "Oduya Grain ships 30,000 tonnes of unmarked wheat in one hold, to be split among three buyers including Fischer Mills. Nothing shows which wheat is Fischer's, and Oduya has sent no notice. Part of the wheat is lost in a storm. Had risk in Fischer's share passed to Fischer when the loss happened?",
      options: ["Yes, on handover to the carrier", "Yes, when the contract was made", "No, as the goods were not identified", "No, as risk passes only on arrival"],
      answer: 2,
      wrong: { 0: "Handover to the carrier passes risk only for goods clearly identified to the contract.", 1: "That rule is for goods sold while already in transit, and identification is still needed.", 3: "With carriage, risk normally passes on handover to the first carrier, not on arrival." },
      why: "Article 67(2): risk does not pass to the buyer until the goods are clearly identified to the contract, whether by markings, shipping documents, notice to the buyer or otherwise.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2i-05", o: "b2i", type: "mc", marks: 1, diff: 1,
      stem: "Under Article 67(2) of the CISG, which of the following does NOT identify goods to the contract so that risk may pass?",
      options: ["Markings on the goods themselves", "A deposit paid by the buyer", "Shipping documents naming the buyer"],
      answer: 1,
      wrong: { 0: "Article 67(2) names markings on the goods.", 2: "Article 67(2) names shipping documents." },
      why: "Article 67(2): goods are identified to the contract by markings on them, by shipping documents, by notice given to the buyer or otherwise. Paying a deposit does not mark out which goods belong to the contract.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2i-06", o: "b2i", type: "match", marks: 2, diff: 2,
      stem: "Match each situation to the time risk passes to the buyer under the CISG's default rules.",
      rows: ["The buyer collects from the seller's premises on time", "The goods are sold while already at sea", "The contract involves carriage, with no particular place of handover"],
      cols: ["When the contract is made", "When the buyer takes over the goods", "When handed to the first carrier"],
      answer: [1, 0, 2],
      why: "Article 69(1): in other cases, risk passes when the buyer takes over the goods. Article 68: goods sold in transit, at the conclusion of the contract. Article 67(1): with carriage, on handover to the first carrier.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2i-07", o: "b2i", type: "mc", marks: 1, diff: 1,
      stem: "For goods sold while they are in transit, risk generally passes to the buyer from the time ________.\nWhich words correctly complete this sentence?",
      options: ["the contract is concluded", "the goods are unloaded at the port", "the buyer pays"],
      answer: 0,
      wrong: { 1: "Unloading at the destination is not the point the CISG uses.", 2: "Risk does not depend on payment." },
      why: "Article 68: risk in goods sold in transit passes to the buyer from the time of the conclusion of the contract, or from handover to the carrier that issued the transport documents if the circumstances so indicate.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2i-08", o: "b2i", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct under the CISG?\n(1) The seller's right to keep the documents controlling the goods until payment does not affect the passing of risk.\n(2) Where the seller must hand the goods to a carrier at a particular place, risk passes as soon as the goods leave the seller's premises.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct and statement 2 is not, so the answer is the reverse.", 2: "Statement 2 is false: risk passes only when the goods are handed to the carrier at that place.", 3: "Statement 1 is correct under Article 67(1)." },
      why: "Article 67(1): where the seller must hand over at a particular place, risk passes only on handover to the carrier at that place; the fact that the seller may retain the documents does not affect the passage of risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2i-09", o: "b2i", type: "mc", marks: 1, diff: 2,
      stem: "Risk has passed to a buyer under the CISG, but the seller had committed a fundamental breach. What is the effect on the buyer's remedies?",
      options: ["They remain available", "They are lost once risk has passed", "They are limited to a reduction in the price"],
      answer: 0,
      wrong: { 1: "Article 70 expressly keeps the buyer's remedies in this case.", 2: "All remedies for the breach remain, including avoidance." },
      why: "Article 70: if the seller has committed a fundamental breach, Articles 67, 68 and 69 do not impair the remedies available to the buyer on account of the breach, such as avoidance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2i-10", o: "b2i", type: "mc", marks: 2, diff: 3,
      stem: "Lombardi Wines sells a cargo of wine already at sea to Asante Imports. When the contract was made, Lombardi had been told that the ship had met a storm and that some barrels were smashed, but it said nothing to Asante. Who bears the loss of the smashed barrels?",
      options: ["Asante, as risk passed on contracting", "Asante, as goods in transit are its risk", "The loss is shared equally between them", "Lombardi, as it knew and did not disclose"],
      answer: 3,
      wrong: { 0: "The general rule gives way where the seller knew of the loss and kept quiet.", 1: "The buyer does not bear losses the seller knew of and did not disclose.", 2: "The CISG does not split the loss." },
      why: "Article 68: if, at the time of the conclusion of the contract, the seller knew or ought to have known that the goods had been lost or damaged and did not disclose this to the buyer, the loss or damage is at the risk of the seller.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2i-11", o: "b2i", type: "mc", marks: 1, diff: 1,
      stem: "Where no carriage is involved and the buyer collects the goods from the seller's place of business on time, risk passes when the buyer ________.\nWhich words correctly complete this sentence?",
      options: ["signs the contract of sale", "pays the price", "takes over the goods"],
      answer: 2,
      wrong: { 0: "Signing the contract passes risk only for goods sold in transit.", 1: "Risk does not depend on payment." },
      why: "Article 69(1): in cases not covered by Articles 67 and 68, risk passes to the buyer when it takes over the goods, or, if it does not do so in due time, when it is in breach by failing to take delivery.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2i-12", o: "b2i", type: "mr", marks: 2, diff: 3,
      stem: "Underhill Paints sets aside and labels 400 tins of paint for Bergström Decorators at Underhill's warehouse, the agreed place of collection, and tells Bergström they are ready on 1 May, the agreed date. Without any excuse, Bergström has not collected them by 10 May, when a fire not caused by Underhill destroys the tins. Which TWO statements are correct?",
      options: [
        "Risk had passed to Bergström by 10 May",
        "Bergström must still pay the price",
        "Underhill must deliver replacement tins",
        "Risk stays with Underhill until collection",
        "The contract is avoided automatically"
      ],
      answer: [0, 1],
      wrong: { 2: "Risk had passed, so the loss falls on Bergström and Underhill need not deliver again.", 3: "A buyer in breach by failing to take delivery bears the risk from that time.", 4: "Avoidance is never automatic under the CISG." },
      why: "Article 69(1): where the buyer does not take over identified goods in due time, risk passes when they are placed at its disposal and it commits a breach by failing to take delivery. Article 66: the buyer must still pay.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2i-13", o: "b2i", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a point at which risk passes to the buyer under the CISG's default rules?",
      options: [
        "Handover to the first carrier, where carriage is involved",
        "Transfer of ownership of the goods to the buyer",
        "Conclusion of the contract, for goods sold in transit",
        "The buyer taking over the goods, in other cases"
      ],
      answer: 1,
      wrong: { 0: "This is the rule in Article 67(1).", 2: "This is the general rule in Article 68.", 3: "This is the rule in Article 69(1)." },
      why: "The CISG's risk rules (Articles 67 to 69) look to handover to a carrier, the conclusion of the contract for goods in transit and taking over by the buyer. Transfer of ownership is not one of them.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2i-14", o: "b2i", type: "match", marks: 1, diff: 3,
      stem: "Match each case to the time risk passes to the buyer under the CISG.",
      rows: ["Carriage is involved, and the seller must hand over to a carrier at a named port", "The buyer must collect the goods from a third party's warehouse"],
      cols: ["On handover to the carrier at that port", "When delivery is due and the buyer knows the goods await it there", "When the contract is made"],
      answer: [0, 1],
      why: "Article 67(1): with a named handover place, risk passes on handover to the carrier there. Article 69(2): where the buyer takes over elsewhere than the seller's place of business, risk passes when delivery is due and the buyer is aware the goods are at its disposal at that place.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2i-15", o: "b2i", type: "mc", marks: 2, diff: 3,
      stem: "Fairweather Pottery hands clearly labelled vases to the first carrier under a contract involving carriage, so risk passes to Nyberg Gifts. The vases break in transit because Fairweather packed them in a way it knew was inadequate for the journey. Must Nyberg pay the price?",
      options: ["No, as the damage is due to the seller's packing", "Yes, as risk had passed to Nyberg", "Yes, but it may sue the carrier", "No, as fragile goods never pass at the buyer's risk"],
      answer: 0,
      wrong: { 1: "Passing of risk does not cover loss caused by the seller's own act or omission.", 2: "The loss came from Fairweather's packing, not the carrier's fault.", 3: "Fragile goods follow the same risk rules as any other goods." },
      why: "Article 66: loss or damage after risk has passed does not free the buyer from paying unless it is due to an act or omission of the seller. Inadequate packing is also a lack of conformity existing when risk passed (Articles 35 and 36).",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-16", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "A contract governed by the CISG does not say where the seller must deliver. Which of the following is NOT a way in which the Convention may require the seller to deliver?",
      options: [
        "Handing the goods to the first carrier, where the contract involves carriage",
        "Placing the goods at the buyer's disposal where both knew they were held",
        "Placing the goods at the buyer's disposal at the seller's place of business",
        "Bringing the goods to the buyer's place of business"
      ],
      answer: 3,
      wrong: { 0: "Article 31(a) sets this rule where the contract involves carriage of the goods.", 1: "Article 31(b) applies to specific goods, or goods from a stock, that both parties knew were at a particular place.", 2: "Article 31(c) is the fallback rule in all other cases." },
      why: "Article 31 never makes the buyer's place of business the default place of delivery: the seller hands over to the first carrier, or puts the goods at the buyer's disposal where they are known to be or at its own place of business.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2h-16", o: "b2h", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT an effect of avoiding a contract under the CISG?",
      options: [
        "Both parties are released from their duties to perform",
        "Any clause on how disputes are settled ceases to apply",
        "A party who has performed may claim back what it supplied"
      ],
      answer: 1,
      wrong: { 0: "Article 81(1) releases both parties from their obligations, subject to any damages due.", 2: "Article 81(2) lets a party who has performed claim restitution of what it supplied or paid." },
      why: "Article 81(1): avoidance does not affect any provision of the contract for the settlement of disputes, or any other provision governing the parties' rights and obligations once the contract is avoided.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2i-16", o: "b2i", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about the passing of risk under the CISG is NOT correct?",
      options: [
        "Risk passes to the buyer only when it becomes owner of the goods",
        "Risk does not pass until the goods are clearly identified to the contract",
        "Risk on goods sold in transit generally passes when the contract is concluded",
        "Once risk has passed, the buyer must still pay for goods later lost by accident"
      ],
      answer: 0,
      wrong: { 1: "Article 67(2) holds risk back until the goods are clearly identified, by markings, documents, notice or otherwise.", 2: "Article 68 passes risk on goods sold in transit from the time the contract is concluded.", 3: "Article 66: loss after risk has passed does not free the buyer from paying, unless it is due to the seller's act or omission." },
      why: "The CISG is not concerned with the effect of the contract on the property in the goods (Article 4(b)), and its risk rules in Articles 67 to 69 turn on handover to a carrier, conclusion of the contract or taking over, not on when ownership passes.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24 (audit against the specimen and examiner's reports)
    {
      id: "b2g-16", o: "b2g", type: "mc", marks: 1, diff: 2,
      stem: "Ravello Glass agreed to sell 1,000 crates of bottles to Stenmark Drinks under a contract governed by the CISG. Stenmark wrongfully refused to take delivery, and Ravello avoided the contract. Another buyer at once offered Ravello almost the contract price, but Ravello turned the offer down and sold the bottles two months later at a much lower price. What is the likely effect on Ravello's damages?",
      options: [
        "They are reduced by the loss Ravello could have avoided",
        "They are increased to cover the later, lower resale",
        "They are unaffected, as Stenmark was the party in breach"
      ],
      answer: 0,
      wrong: { 1: "Failing to mitigate never increases damages; the extra loss from waiting is Ravello's own.", 2: "The party in breach may claim a reduction where the other party failed to take reasonable measures to reduce its loss." },
      why: "Article 77: the party relying on the breach must take reasonable measures to mitigate the loss. If it does not, the party in breach may claim a reduction equal to the loss that should have been avoided.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2g-17", o: "b2g", type: "mc", marks: 2, diff: 3,
      stem: "Larkfield Machines, in one CISG Contracting State, agreed to build a press to the specification of Moreau Industries, in another, for $600,000, with Moreau to collect it from Larkfield's works. Before delivery Moreau said it no longer wanted the press, and Larkfield avoided the contract. Within a month Larkfield resold the press, in a reasonable way, to another buyer for $540,000, and spent $8,000 on transport and an agent's commission to make that sale. Larkfield had spent $450,000 building the press. What damages can Larkfield recover, assuming all the loss was foreseeable?",
      options: ["$52,000", "$60,000", "$68,000", "$150,000"],
      answer: 2,
      steps: [
        "Article 75: contract price less resale price: $600,000 - $540,000 = $60,000.",
        "Further loss under Article 74: the costs of the resale, $8,000.",
        "Total: $60,000 + $8,000 = $68,000.",
        "Check: Larkfield should have received $600,000; it received $540,000 and paid $8,000 to get it, a net $532,000, so it is short by $68,000."
      ],
      wrong: { 0: "This deducts the resale costs instead of adding them as further loss.", 1: "This leaves out the further loss that Article 75 allows on top of the price difference.", 3: "This is the profit Larkfield expected over its building costs, ignoring that the resale recovered most of the price." },
      why: "After avoidance and a reasonable resale, the seller recovers the contract price less the resale price, plus further foreseeable loss such as the costs of the resale: $60,000 + $8,000 = $68,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2g-18", o: "b2g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about mitigation of loss under Article 77 of the CISG are correct?",
      options: [
        "The party relying on the breach must take reasonable measures to reduce its loss",
        "The party in breach must take reasonable measures to reduce the other party's loss",
        "The party in breach may claim a reduction equal to the loss that should have been avoided",
        "A party that fails to mitigate loses every remedy, including avoidance"
      ],
      answer: [0, 2],
      wrong: { 1: "The duty rests on the party that suffers the breach and claims for it, not on the party in breach.", 3: "Failing to mitigate only reduces the damages; other remedies are not lost." },
      why: "Article 77 puts the duty on the party relying on the breach. If it fails to take reasonable measures, the party in breach may claim a reduction of the damages by the loss that should have been mitigated.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2i-17", o: "b2i", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the passing of risk under the CISG true or false?",
      rows: [
        "Where the contract involves carriage and no particular place is fixed, risk passes when the goods are handed to the first carrier",
        "The seller keeping the documents that control the goods does not stop risk passing",
        "Risk does not pass until the goods are clearly identified to the contract",
        "Once risk has passed, loss of the goods does not free the buyer from paying, unless the seller caused it"
      ],
      cols: ["True","False"],
      answer: [0, 0, 0, 0],
      why: "All four are true: Article 67 passes risk to the buyer on handover to the first carrier, whatever the seller does with the documents, once the goods are identified; under Article 66 the buyer then pays unless the seller caused the loss.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b2-01", area: "b", o: ["b2b", "b2c", "b2i"],
      scenario: "Penrose Valves agrees to sell 1,000 industrial valves to Mahlangu Refinery for $100,000. The contract is governed by the CISG and involves carriage by sea. Penrose is not bound to hand the valves over at any particular place; it hands the crates, clearly marked for Mahlangu, to a road haulier at its own factory, and the haulier takes them to the port for shipment. During the voyage 50 valves are ruined by seawater, although they were properly packed. The other valves arrive on 4 March. Mahlangu tests them two days later and finds that 200 leak at the pressure the contract says they must hold. The leaks can easily be fixed and do not amount to a fundamental breach. Penrose offers to fit new seals within 10 days at its own cost, which would cause Mahlangu no unreasonable delay or inconvenience and no doubt about repayment of any costs. Mahlangu wants to end the whole contract.",
      items: [
        {
          id: "mtq-b2-01-1", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements about the 50 valves ruined by seawater are correct?",
          options: [
            "Risk passed to Mahlangu when the haulier took the crates",
            "Mahlangu must still pay for the 50 ruined valves",
            "Penrose must replace the 50 valves free of charge",
            "Risk passed only when the ship reached Mahlangu's port",
            "Mahlangu may reduce the price for the 50 valves"
          ],
          answer: [0, 1],
          wrong: { 2: "The loss happened after risk passed and was not caused by Penrose, so Penrose need not replace them.", 3: "With carriage and no named handover place, risk passes on handover to the first carrier.", 4: "The valves conformed when risk passed; loss after that is the buyer's risk, not a ground for price reduction." },
          why: "Article 67(1): risk passed when the clearly marked crates were handed to the first carrier, the haulier. Article 66: later accidental loss does not free Mahlangu from paying; any claim lies against the carrier.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-01-2", type: "match", marks: 2, diff: 2,
          stem: "Is each of the following statements about the 200 leaking valves correct?",
          rows: [
            "The 200 leaking valves do not conform to the contract",
            "Mahlangu examined the valves within as short a period as was practicable",
            "To keep its rights, Mahlangu must give Penrose notice saying what is wrong within a reasonable time",
            "Mahlangu may reject Penrose's offer and avoid the whole contract at once"
          ],
          cols: ["Yes", "No"],
          answer: [0, 0, 0, 1],
          why: "The valves fail the pressure the contract requires (Article 35). Testing two days after arrival is prompt (Article 38), and notice specifying the defect must follow within a reasonable time (Article 39). The breach is not fundamental, so Mahlangu may not avoid (Articles 49 and 51).",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-01-3", type: "mc", marks: 2, diff: 3,
          stem: "What is the effect of Penrose's offer to fit new seals?",
          options: [
            "Mahlangu may refuse it and reduce the price instead",
            "The offer removes any right Mahlangu had to damages",
            "Penrose may repair; Mahlangu keeps damages",
            "Mahlangu may demand 200 new valves instead"
          ],
          answer: 2,
          wrong: { 0: "Penrose is entitled to cure under Article 48, and Article 50 bars a price reduction where the buyer refuses such a cure.", 1: "The buyer keeps any right to damages after a cure (Article 48(1)).", 3: "Substitute goods need a fundamental breach (Article 46(2))." },
          why: "Article 48(1): the seller may, even after the delivery date, remedy a failure at its own cost if this causes no unreasonable delay or inconvenience and no doubt about reimbursement; the buyer keeps any right to damages.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-b2-02", area: "b", o: ["b2f", "b2g", "b2h"],
      scenario: "Halvard Timber agrees to sell 500 cubic metres of oak to Okonjo Furniture at $400 a cubic metre, for delivery on 1 June. The contract is governed by the CISG. On 1 May Halvard emails Okonjo that it has sold the oak to another customer and will not deliver. On 3 May, when the market price is $450 a cubic metre, Okonjo sends Halvard a notice declaring the contract avoided. On 10 May it reasonably buys 500 cubic metres from another supplier at $460 a cubic metre. Because the new supplier is further away, Okonjo pays $3,000 more for transport, a cost Halvard could have foreseen. The replacement oak arrives late, so Okonjo misses a $20,000 early-finish bonus under a hotel contract that Halvard knew nothing about and could not have foreseen.",
      items: [
        {
          id: "mtq-b2-02-1", type: "match", marks: 4, diff: 2,
          stem: "Is each of the following statements about Okonjo's avoidance of the contract correct?",
          rows: [
            "Okonjo could declare the contract avoided before 1 June, the date for delivery",
            "Okonjo first had to give Halvard notice so that it could give adequate assurance that it would perform",
            "Okonjo's avoidance was effective only once it was declared by notice to Halvard",
            "Okonjo had to wait until 1 June before buying replacement oak"
          ],
          cols: ["Yes", "No"],
          answer: [0, 1, 0, 1],
          why: "Article 72(1): where it is clear before the date for performance that a party will commit a fundamental breach, the other may avoid. No notice to allow assurance is needed where the party has declared it will not perform (Article 72(3)). Avoidance must be declared by notice (Article 26), and the buyer may then buy replacements.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-02-2", type: "mc", marks: 2, diff: 3, fixed: true,
          stem: "Okonjo validly avoided the contract. What is the most Okonjo can claim from Halvard as damages?",
          options: ["$28,000", "$30,000", "$33,000", "$53,000"],
          answer: 2,
          wrong: { 0: "This uses the market price on 3 May under Article 76 ($25,000, plus the $3,000 transport), which applies only where there was no substitute purchase.", 1: "This leaves out the further loss of $3,000 extra transport, which Article 75 allows on top of the price difference.", 3: "This adds the $20,000 bonus, which Halvard could not have foreseen, so Article 74 excludes it." },
          why: "Article 75: the price difference on the substitute purchase, 500 x ($460 - $400) = $30,000, plus further foreseeable loss under Article 74, the $3,000 transport: $33,000. The unforeseeable $20,000 bonus is excluded.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-b2-03", area: "b", o: ["b2d", "b2e", "b2g"],
      scenario: "Castellan Ceramics sells 2,000 floor tiles to Rudd Interiors for $50,000 under a contract governed by the CISG. The contract says the price is due 30 days after delivery but names no place for payment. Castellan delivers conforming tiles on time. The 30 days pass and Rudd has not paid. Castellan writes to Rudd fixing an additional period of 15 days for payment. Rudd does not reply. The 15 days pass and the price is still unpaid.",
      items: [
        {
          id: "mtq-b2-03-1", type: "mc", marks: 1, diff: 2,
          stem: "Where must Rudd pay the price?",
          options: [
            "At Rudd's own place of business",
            "Where the tiles were handed over",
            "At Castellan's place of business"
          ],
          answer: 2,
          wrong: { 0: "The Convention never makes the buyer's premises the default place of payment.", 1: "Payment at the place of handover applies only where the price is to be paid against the handing over of the goods or documents (Article 57(1)(b)); here it is due 30 days later." },
          why: "Article 57(1)(a): where the buyer is not bound to pay at any other particular place, it must pay at the seller's place of business.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-03-2", type: "mc", marks: 1, diff: 2,
          stem: "Rudd sent no notice that it would not pay. While the 15 days were running, what could Castellan do?",
          options: [
            "Claim damages for the delay",
            "Declare the contract avoided",
            "Sue Rudd for the price"
          ],
          answer: 0,
          wrong: { 1: "During the additional period the seller may not resort to any remedy for breach, including avoidance (Article 63(2)).", 2: "Requiring payment is also a remedy the seller may not use during the additional period (Article 63(2))." },
          why: "Article 63(2): unless the buyer has said it will not perform within the additional period, the seller may not resort to any remedy for breach during it, but it is not deprived of any right to claim damages for delay.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-03-3", type: "match", marks: 4, diff: 2,
          stem: "The 15 days have now passed. Are the following statements about Castellan's position true or false?",
          rows: [
            "Castellan may now declare the contract avoided",
            "Castellan may claim interest on the $50,000 at a rate the Convention fixes",
            "Instead of avoiding, Castellan may require Rudd to pay the price",
            "If Castellan avoids the contract, it loses any right to claim damages"
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "Article 64(1)(b): the seller may avoid once the buyer fails to pay within the additional period. Article 62: it may instead require payment. Article 78 gives interest on sums in arrears but sets no rate. Avoidance does not end the right to damages (Articles 61(2) and 81(1)).",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-b2-04", area: "b", o: ["b2f", "b2g", "b2h"],
      scenario: "Corvina Textiles, in State X, agreed to sell 20,000 metres of printed cotton to Haldane Fashions, in State Y, for $200,000, for delivery in May. Both states are Contracting States to the CISG, and the contract says nothing about damages. In April Haldane told Corvina plainly that it would not take the cloth, because its own customer had cancelled an order. Corvina at once declared the contract avoided. The same week a wholesaler offered Corvina $185,000 for the cloth, but Corvina's sales director refused, hoping that prices would rise. Prices fell instead, and in August Corvina sold the cloth for $150,000. Corvina has no other loss and now claims damages from Haldane.",
      items: [
        {
          id: "mtq-b2-04-1", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements about the parties' positions are correct?",
          options: [
            "Haldane's statement in April allowed Corvina to avoid the contract before the delivery date",
            "Corvina had to wait until the delivery date in May before it could avoid the contract",
            "Corvina's damages are not limited to what Haldane could have foreseen",
            "Corvina had to take reasonable measures to reduce its loss",
            "Haldane is exempt under Article 79, as its own customer cancelled"
          ],
          answer: [0, 3],
          wrong: { 1: "Article 72 allows avoidance before the date for performance when it is clear that the other party will commit a fundamental breach.", 2: "Article 74 caps damages at the loss the party in breach foresaw or ought to have foreseen.", 4: "A customer's cancellation is an ordinary business risk, not an impediment beyond Haldane's control." },
          why: "Haldane's clear refusal before delivery was an anticipatory fundamental breach, so Corvina could avoid at once (Article 72). Article 77 then required Corvina, as the party relying on the breach, to mitigate its loss.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-04-2", type: "mc", marks: 2, diff: 3,
          stem: "Ignoring interest, what damages is Corvina most likely to recover from Haldane?",
          options: ["$0", "$15,000", "$50,000", "$200,000"],
          answer: 1,
          steps: [
            "Loss on the actual resale: $200,000 - $150,000 = $50,000.",
            "Loss Corvina should have avoided by accepting the reasonable offer: $185,000 - $150,000 = $35,000.",
            "Damages after the Article 77 reduction: $50,000 - $35,000 = $15,000.",
            "Check: had Corvina accepted $185,000, its loss would have been $200,000 - $185,000 = $15,000."
          ],
          wrong: { 0: "Failing to mitigate reduces the damages; it does not take them away altogether.", 2: "This ignores the reduction for the loss Corvina could have avoided by accepting $185,000.", 3: "This is the whole price, though Corvina kept and resold the cloth." },
          why: "Corvina's damages are reduced by the loss it should have avoided (Article 77). A reasonable resale at $185,000 would have left a loss of $15,000, which is what it recovers.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-04-3", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Corvina's claim true or false?",
          rows: [
            "It is Haldane, as the party in breach, that may claim the reduction for Corvina's failure to mitigate",
            "Had Corvina accepted the $185,000 offer, it could still have claimed the $15,000 difference",
            "Because Corvina avoided the contract, it cannot also claim damages",
            "Corvina's damages are measured at the date of its August sale, whatever the delay"
          ],
          cols: ["True","False"],
          answer: [0, 0, 1, 1],
          why: "Article 77 lets the party in breach claim the reduction, and Article 75 gives a seller that resells reasonably the price difference. Avoidance keeps the right to damages (Article 81), and an unreasonable delay in reselling is not charged to Haldane.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
