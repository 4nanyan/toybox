// ACCA LW part C1: Transport documents and payment. Original content (see acca/tools/FORMAT.md).
(window.ACCA_LW_DATA = window.ACCA_LW_DATA || {}).c1 = {
  lessons: {
    c1a: {
      cap: "Bill of lading",
      tldr: "A bill of lading is the carrier's document for goods sent by sea: a receipt, evidence of the carriage contract and a document of title.",
      icon: "book",
      points: [
        { h: "What it is", t: "A **bill of lading** is a document the **carrier** (or its agent) issues to the **shipper** once it has the goods for carriage by sea. It describes the goods, the ship, the ports and the consignee." },
        { h: "A receipt", t: "It records the **quantity and apparent condition** of the goods. A **clean** bill notes no defects; a **claused** bill notes damage or shortage, and buyers and banks usually refuse it." },
        { h: "Evidence of the contract", t: "The contract of carriage is usually made earlier, when the shipper books space, so the bill is **evidence of its terms**, not the contract itself. For a later holder who takes the bill, its terms govern the carriage." },
        { h: "A document of title", t: "Holding the bill gives the right to **take delivery** of the goods. Handing it on, with any endorsement needed, passes that right, so goods can be **sold while still at sea**." },
        { h: "Delivery against the bill", t: "The carrier should deliver only to a person who presents an **original** bill. A carrier that delivers without one risks a claim from the true holder." },
        { h: "Order and straight bills", t: "An **order** bill, made out 'to order', passes by **endorsement and delivery**; a **bearer** bill by delivery alone. A **straight** bill names one consignee and cannot be passed on by endorsement." },
        { h: "Shipped or received", t: "A **shipped** (on board) bill confirms the goods are on the named ship; a **received for shipment** bill confirms only that the carrier has them. Buyers and banks usually ask for a shipped bill." },
        { h: "Sets of originals", t: "Bills are often issued in a **set** of several originals. Once the goods are delivered against one of them, the others **lose their effect**." }
      ],
      visual: {
        kind: "compare", title: "The three roles of a bill of lading",
        cols: ["What it shows", "Why it matters"],
        rows: [
          { h: "Receipt", cells: ["Goods received, quantity and apparent condition", "Buyer and bank see what was shipped"] },
          { h: "Evidence of contract", cells: ["Terms of the contract of carriage", "Sets the carrier's duties on the voyage"] },
          { h: "Document of title", cells: ["Holder may take delivery", "Goods can be sold or pledged at sea"] }
        ]
      },
      terms: [
        { t: "Bill of lading", d: "A document issued by a sea carrier for goods it has received, serving as a receipt, evidence of the carriage contract and a document of title." },
        { t: "Carrier", d: "The person who agrees to carry goods, such as a shipping line." },
        { t: "Shipper", d: "The person who hands goods to the carrier to be carried, usually the seller." },
        { t: "Consignee", d: "The person to whom the goods are to be delivered at the end of the voyage." },
        { t: "Clean bill of lading", d: "A bill that records no defect in the goods or their packing." },
        { t: "Document of title", d: "A document whose holder is entitled to take delivery of the goods it covers, so passing it passes that right." },
        { t: "Endorsement", d: "A signature, with or without a named person, written on a document to pass it on to someone else." }
      ],
      example: {
        scenario: "Ferrano Ceramics ships 800 crates of tiles to its buyer, Ostrel Interiors, under an order bill of lading. While the ship is at sea, Ostrel resells the tiles to Pembury Builders.",
        steps: [
          "Receipt: the bill shows 800 crates loaded in apparent good order, so it is a clean bill.",
          "Contract: the bill records the carrier's terms, which govern the voyage.",
          "Title: Ferrano endorses the bill to Ostrel and sends it; Ostrel endorses it to Pembury and hands it over.",
          "Delivery: at the port of arrival Pembury presents an original bill and the carrier releases the crates to it."
        ],
        answer: "Because the bill is a document of title, the tiles changed hands twice while at sea, simply by passing the bill on."
      },
      traps: [
        { wrong: "The bill is the contract of carriage.", right: "The contract is usually made earlier; the bill is evidence of its terms." },
        { wrong: "A sea waybill works just like an order bill.", right: "A sea waybill is not a document of title; goods go to the named consignee." },
        { wrong: "A claused bill is as good as a clean one.", right: "A note of damage makes the bill claused, and buyers and banks usually reject it." },
        { wrong: "Anyone with a copy can collect the goods.", right: "The carrier delivers against an original bill." }
      ],
      check: {
        q: "Who issues a bill of lading?",
        options: ["The carrier", "The buyer", "The buyer's bank"],
        answer: 0,
        why: "The carrier, or its agent such as the ship's master, issues the bill to the shipper once it has received the goods."
      }
    },
    c1b: {
      cap: "Bank transfers",
      tldr: "The payer's bank debits the payer and sends a payment order, through other banks if needed, to the payee's bank, which credits the payee.",
      icon: "money",
      points: [
        { h: "Credit transfer", t: "The payer (the **originator**) tells its bank to pay a sum to the payee (the **beneficiary**): money is 'pushed' from payer to payee. In a **debit transfer**, such as a direct debit, the payee starts it and 'pulls' the money." },
        { h: "Payment orders", t: "Each instruction to the next bank is a **payment order**: an unconditional instruction to place a fixed or determinable sum at the beneficiary's disposal. The party giving it is the **sender**; the bank getting it is the **receiving bank**." },
        { h: "The banks in the chain", t: "The **originator's bank**, any **intermediary banks** and the **beneficiary's bank**. An intermediary bank receives one order and sends the next, so it is both a receiving bank and a sender." },
        { h: "No cash moves", t: "The originator's bank **debits** the originator's account, the banks **settle** between themselves, and the beneficiary's bank **credits** the beneficiary's account. It is all done by entries in accounts." },
        { h: "Messages and settlement", t: "Banks send the instructions over secure **messaging networks** (SWIFT is the best known) and settle the money separately, through accounts they hold with each other or through a **clearing system**." },
        { h: "Correspondent banks", t: "Banks with no direct link use **correspondent banks**, which hold accounts for one another. That is why an international transfer may pass through one or more intermediaries." },
        { h: "Completion", t: "The transfer is **complete** when the beneficiary's bank **accepts** the payment order for the beneficiary. That bank then owes the money to the beneficiary." }
      ],
      visual: {
        kind: "flow", title: "How a credit transfer moves",
        steps: [
          { h: "Originator instructs", t: "Payer tells its bank to pay the beneficiary" },
          { h: "Originator's bank", t: "Debits the payer and sends a payment order" },
          { h: "Intermediary bank", t: "Passes a matching order on, if the banks have no direct link" },
          { h: "Beneficiary's bank", t: "Accepts the order: the transfer is complete" },
          { h: "Beneficiary", t: "Account credited and the funds are at its disposal" }
        ]
      },
      terms: [
        { t: "Credit transfer", d: "A payment started by the payer, who instructs its bank to send money to the payee." },
        { t: "Debit transfer", d: "A payment started by the payee, who draws money from the payer's account under the payer's authority, as with a direct debit." },
        { t: "Originator", d: "The person who gives the first payment order in a credit transfer: the payer." },
        { t: "Beneficiary", d: "The person to be paid at the end of a credit transfer." },
        { t: "Payment order", d: "An unconditional instruction to a bank to place a fixed or determinable sum at the beneficiary's disposal." },
        { t: "Intermediary bank", d: "A bank between the originator's bank and the beneficiary's bank that passes the payment on." },
        { t: "Correspondent bank", d: "A bank that holds an account for another bank and makes or receives payments for it." }
      ],
      example: {
        scenario: "Tavish Engineering, in one country, must pay $40,000 to its supplier Lumen Parts, which banks in another country. Tavish's bank has no account with Lumen's bank, but both banks hold accounts with Corran Bank.",
        steps: [
          "Tavish (originator) instructs its bank to pay $40,000 to Lumen (beneficiary).",
          "Tavish's bank debits Tavish's account and sends a payment order to Corran Bank.",
          "Corran Bank (intermediary) debits the account of Tavish's bank and sends its own order to Lumen's bank, crediting that bank's account.",
          "Lumen's bank accepts the order and credits Lumen's account."
        ],
        answer: "No cash travels: a chain of payment orders and account entries moves the value, and the transfer is complete when Lumen's bank accepts the order."
      },
      traps: [
        { wrong: "Cash is carried from bank to bank.", right: "Value moves by entries in accounts; settlement is separate from the messages." },
        { wrong: "The payer's bank pays the payee directly.", right: "The beneficiary's bank credits the payee, often after intermediaries." },
        { wrong: "A direct debit is a credit transfer.", right: "A direct debit is started by the payee: it is a debit transfer." },
        { wrong: "The transfer is complete when the payer is debited.", right: "It is complete when the beneficiary's bank accepts the order." }
      ],
      check: {
        q: "Who starts a credit transfer?",
        options: ["The payer", "The payee", "The payee's bank"],
        answer: 0,
        why: "In a credit transfer the payer (originator) instructs its bank to pay, pushing the money towards the payee."
      }
    },
    c1c: {
      cap: "Credit transfer rules",
      tldr: "A model for States to adopt: the sender pays, each bank passes the order on in time, and a failed transfer is refunded.",
      icon: "law",
      points: [
        { h: "Scope", t: "UNCITRAL's **Model Law on International Credit Transfers** (1992) covers **credit transfers** between sending and receiving banks in **different States**. As a **model law** it applies only where a State adopts it; most rules can be **varied by agreement**." },
        { h: "Who is bound", t: "A sender is bound by a payment order it issued, or one issued by a person with authority to bind it. Where an agreed, **commercially reasonable authentication** procedure was followed by the bank, the purported sender is generally bound." },
        { h: "Sender pays", t: "The sender must **pay the receiving bank** for an order once that bank **accepts** it, but payment is not due until the **execution date** begins." },
        { h: "Receiving bank's duty", t: "A receiving bank (other than the beneficiary's bank) that accepts an order must issue its **own order**, consistent with the one received, to the beneficiary's bank or a suitable intermediary, normally on the **day it receives** it." },
        { h: "Revoking an order", t: "A payment order can be **revoked** only if the revocation reaches the receiving bank in time for it to cancel the order before it is executed." },
        { h: "Beneficiary's bank", t: "On accepting the order, the beneficiary's bank must **place the funds at the beneficiary's disposal**. The transfer is then **complete**, and the bank owes the amount to the beneficiary." },
        { h: "Money-back guarantee", t: "If the transfer is **not completed**, the originator's bank must **refund** the originator what it was paid, **with interest**, and each receiving bank must refund its own sender. Banks cannot generally contract out of this." },
        { h: "Late completion", t: "If the transfer is completed **late**, the bank that caused the delay pays the beneficiary **interest** for the delay. This remedy is generally **exclusive**, unless the bank acted intending loss or recklessly knowing loss was likely." }
      ],
      visual: {
        kind: "compare", title: "Who owes what under the Model Law",
        cols: ["Main duty", "If it goes wrong"],
        rows: [
          { h: "Sender", cells: ["Pay for an order the bank accepts", "Owes the bank the amount"] },
          { h: "Receiving bank", cells: ["Issue a matching order on time", "Interest for any delay it causes"] },
          { h: "Beneficiary's bank", cells: ["Put funds at the beneficiary's disposal", "Interest to the beneficiary for delay"] },
          { h: "Originator's bank", cells: ["See the transfer through", "Refund the originator with interest"] }
        ]
      },
      terms: [
        { t: "Model Law on International Credit Transfers", d: "UNCITRAL's 1992 model rules for credit transfers between banks in different States, for countries to adopt in their own law." },
        { t: "Sender", d: "The person who issues a payment order, including the originator and any bank that passes an order on." },
        { t: "Receiving bank", d: "The bank to which a payment order is sent." },
        { t: "Acceptance", d: "The point at which a receiving bank takes on a payment order, after which it must carry it out." },
        { t: "Execution date", d: "The date on which a receiving bank is to carry out a payment order." },
        { t: "Money-back guarantee", d: "The rule that an originator's bank must refund the originator, with interest, if the credit transfer is not completed." }
      ],
      example: {
        scenario: "Merrow Ltd orders its bank, Arbury Bank, to pay $50,000 to Taiga Oy abroad. Arbury accepts the order and sends one to Burrell Bank, an intermediary of its own choosing. By mistake Burrell sends the money to the wrong bank, and the transfer is never completed.",
        steps: [
          "Merrow is the originator and sender; Arbury is the originator's bank and a receiving bank.",
          "Arbury accepted Merrow's order, so Merrow had to pay Arbury the $50,000.",
          "The transfer was not completed: Taiga's bank never accepted an order for Taiga.",
          "Money-back guarantee: Arbury must refund Merrow the $50,000 with interest from the day of payment.",
          "Burrell, as a receiving bank, must in turn refund Arbury, its sender."
        ],
        answer: "Merrow claims from its own bank, not from the bank that made the mistake; the loss passes back along the chain to Burrell."
      },
      traps: [
        { wrong: "The originator must sue the bank at fault.", right: "Its own bank refunds it, with interest, under the money-back guarantee." },
        { wrong: "A sender pays as soon as it sends the order.", right: "It must pay once the bank accepts, and payment is due on the execution date." },
        { wrong: "The Model Law binds every State.", right: "It is a model: it applies only where a State has adopted it in its law." },
        { wrong: "An order can be cancelled at any time.", right: "Only a revocation that arrives in time to stop execution is effective." }
      ],
      check: {
        q: "Under the Model Law, which kind of payment does it cover?",
        options: ["Credit transfers between banks in different States", "Cash payments across a counter", "Direct debits within one country"],
        answer: 0,
        why: "The Model Law covers international credit transfers: those where a sending bank and its receiving bank are in different States."
      }
    },
    c1d: {
      cap: "Bills and notes",
      tldr: "A bill orders the drawee to pay; a note is the maker's promise. Under the UN Convention's rules both pass by endorsement and delivery.",
      icon: "coins",
      points: [
        { h: "The Convention", t: "The **UN Convention on International Bills of Exchange and International Promissory Notes** (1988) sets uniform rules but has **not entered into force**. Its rules cover only instruments that **say so** in heading and text: '(UNCITRAL Convention)'." },
        { h: "Bill of exchange", t: "A written **unconditional order** by the **drawer** to the **drawee** to pay a **definite sum** of money to the **payee** or to its order, on demand or at a definite time. It is dated and signed by the drawer." },
        { h: "Promissory note", t: "A written **unconditional promise** by the **maker** to pay a definite sum to the payee or to its order, on demand or at a definite time, dated and signed by the maker. It starts with **two parties**, not three." },
        { h: "International", t: "It must show at least **two** of the places the Convention lists, such as where drawn or made and where payable, two of them in **different States**, and the place drawn or of payment in a **Contracting State**." },
        { h: "Transfer", t: "An instrument passes by **endorsement and delivery** to the endorsee, or by **delivery alone** if the last endorsement is **in blank**." },
        { h: "Kinds of endorsement", t: "A **special** endorsement names the endorsee; an endorsement **in blank** is the endorser's signature alone (or with words making it payable to bearer). An endorsement is written on the instrument, or a slip fixed to it, and signed." },
        { h: "Barring transfer", t: "If the drawer or maker writes words such as '**not negotiable**', '**not transferable**' or '**pay X only**', the instrument may be transferred only for collection." },
        { h: "Acceptance", t: "The drawee is **not liable** on a bill until it **accepts** it, by signing it (with or without the word 'accepted'). It then becomes the **acceptor**." }
      ],
      visual: {
        kind: "compare", title: "Bill of exchange and promissory note",
        cols: ["Bill of exchange", "Promissory note"],
        rows: [
          { h: "Nature", cells: ["An order to pay", "A promise to pay"] },
          { h: "Signed by", cells: ["The drawer", "The maker"] },
          { h: "Parties at the start", cells: ["Drawer, drawee and payee", "Maker and payee"] },
          { h: "Pays according to its terms", cells: ["The acceptor, once it accepts", "The maker"] },
          { h: "Transfer", cells: ["Endorsement and delivery", "Endorsement and delivery"] }
        ]
      },
      terms: [
        { t: "Bill of exchange", d: "A signed written order by a drawer to a drawee to pay a definite sum of money to a payee or to its order." },
        { t: "Promissory note", d: "A signed written promise by a maker to pay a definite sum of money to a payee or to its order." },
        { t: "Drawer", d: "The person who draws a bill of exchange, ordering the drawee to pay." },
        { t: "Drawee", d: "The person a bill orders to pay; it becomes liable only when it accepts the bill." },
        { t: "Payee", d: "The person to whom, or to whose order, an instrument is payable." },
        { t: "Maker", d: "The person who signs a promissory note, promising to pay it." },
        { t: "Endorsement in blank", d: "An endorsement made by signature alone, after which the instrument can pass by delivery." },
        { t: "Special endorsement", d: "An endorsement that names the person to whom the instrument is transferred." }
      ],
      example: {
        scenario: "Kalin Exports, in State A, sells machines to Brennor Ltd in State B. Kalin draws a bill headed 'International bill of exchange (UNCITRAL Convention)', ordering Brennor to pay $90,000 to Kalin or order 90 days after sight, payable in State B.",
        steps: [
          "Kalin is the drawer and also the payee; Brennor is the drawee.",
          "The bill shows the place where it was drawn (State A) and the place of payment (State B), which are in different States, so it is international.",
          "Brennor signs the front of the bill: it has accepted it and is now the acceptor.",
          "Kalin writes 'Pay Dunlow Bank' on the back, signs and hands the bill over: a special endorsement and delivery."
        ],
        answer: "Dunlow Bank is now the holder of an international bill within the Convention's rules, under which Brennor, as acceptor, must pay at maturity."
      },
      traps: [
        { wrong: "The drawee is liable once it is named on the bill.", right: "The drawee is liable only after it accepts the bill." },
        { wrong: "A note has three parties at the start.", right: "A note has two: the maker and the payee." },
        { wrong: "The Convention is law in force in every State.", right: "It has not entered into force; its rules are a uniform model, applying only to instruments that refer to it in heading and text." },
        { wrong: "A blank-endorsed bill needs a further endorsement to pass.", right: "It can pass by delivery alone." }
      ],
      check: {
        q: "Who gives the order to pay in a bill of exchange?",
        options: ["The drawee", "The drawer", "The payee"],
        answer: 1,
        why: "The drawer signs the bill and orders the drawee to pay the payee."
      }
    },
    c1e: {
      cap: "Holders and liability",
      tldr: "Under the Convention's rules a protected holder takes free of most defences; maker and acceptor pay, drawer and endorsers on dishonour.",
      icon: "shield",
      points: [
        { h: "Holder", t: "The **payee** in possession of the instrument, or a person in possession to whom it was **endorsed**, or who holds it with the last endorsement **in blank**. A holder may enforce it against the parties liable on it." },
        { h: "Protected holder", t: "A holder who took a **complete** instrument (or one completed as authorised) and, at that time, **knew of no defence** against it, no valid **claim** to it, and no **dishonour**, before the time to present it for payment had **expired**." },
        { h: "Clean hands", t: "A protected holder must also not have obtained the instrument by **fraud or theft**, or taken part in either. Every holder is **presumed** to be a protected holder unless the contrary is proved." },
        { h: "Free of defences", t: "Most defences, such as **faulty goods**, fail against a protected holder; **forgery**, **incapacity** and its **own dealings** with that holder remain. A holder **not protected** also faces underlying defences it **knew of**, and others' claims." },
        { h: "Presenting for payment", t: "A **demand** instrument is presented for payment **within one year of its date**; a time instrument on **maturity** or the **two business days** after. If not duly presented, the **drawer and endorsers** are freed; the acceptor or maker is not." },
        { h: "Signature needed", t: "No one is liable on an instrument **unless they signed it**. A person whose signature was **forged** is not liable; the forger is liable as if it had signed in its own name." },
        { h: "Primary liability", t: "The **maker** of a note and the **acceptor** of a bill must pay it according to its terms. The maker cannot exclude this. A drawee that has **not accepted** is not liable." },
        { h: "On dishonour", t: "The **drawer** and each **endorser** must pay if the instrument is **dishonoured** by non-acceptance or non-payment. An endorser may exclude this by 'without recourse'; a drawer may exclude liability for payment only if another party is liable." }
      ],
      visual: {
        kind: "compare", title: "Holder and protected holder",
        cols: ["Holder", "Protected holder"],
        rows: [
          { h: "Who", cells: ["Payee or endorsee in possession", "A holder meeting the extra conditions"] },
          { h: "Knew of a defence or claim", cells: ["May have known", "Knew of none"] },
          { h: "Faulty-goods defence", cells: ["Can be raised if it knew", "Cannot be raised"] },
          { h: "Forged signature", cells: ["Victim not liable", "Victim still not liable"] }
        ]
      },
      terms: [
        { t: "Holder", d: "The payee or endorsee in possession of an instrument, or a person holding it under a blank endorsement." },
        { t: "Protected holder", d: "A holder who took the instrument without knowing of any defence, claim or dishonour, in time and without fraud or theft, and so takes it free of most defences." },
        { t: "Dishonour", d: "A refusal to accept or to pay an instrument when it is properly presented." },
        { t: "Acceptor", d: "A drawee who has signed a bill to accept it and so must pay it according to its terms." },
        { t: "Without recourse", d: "Words an endorser writes to exclude its liability if the instrument is dishonoured." },
        { t: "Protest", d: "A formal statement, made by an authorised person, that an instrument has been dishonoured." }
      ],
      example: {
        scenario: "Dresner Ltd buys a machine from Avalon Tools and makes a note for $30,000 payable to Avalon or order in 60 days. Avalon endorses the note to Bexley Finance, which knows nothing of any problem. The machine proves faulty and Dresner refuses to pay Bexley.",
        steps: [
          "Dresner is the maker, so it must pay the note according to its terms.",
          "Bexley took a complete note, before it was due, knowing of no defence, claim or dishonour: it is a protected holder.",
          "The faulty machine is a defence from the underlying sale, which cannot be raised against a protected holder.",
          "Dresner must pay Bexley, and can pursue Avalon under the sale contract for the faulty machine.",
          "Had Avalon kept the note, Dresner could have raised the fault against Avalon, with whom it dealt."
        ],
        answer: "Transferring the note to a protected holder cut off Dresner's defence; the dispute about the machine stays between Dresner and Avalon."
      },
      traps: [
        { wrong: "A protected holder is free of every defence.", right: "Forgery, incapacity and defences from its own dealings still apply." },
        { wrong: "The drawer must pay first.", right: "The drawer pays only if the bill is dishonoured; the acceptor pays first." },
        { wrong: "Anyone who handled the bill is liable.", right: "Only those who signed it are liable on it." },
        { wrong: "A maker may write 'without recourse'.", right: "A maker cannot exclude or limit its liability; an endorser can." },
        { wrong: "A bill can be presented for payment whenever the holder likes.", right: "A demand bill within one year of its date, a time bill on maturity or within two business days; late, the drawer and endorsers are freed." }
      ],
      check: {
        q: "Who must pay a promissory note according to its terms?",
        options: ["The maker", "The payee", "The first endorsee"],
        answer: 0,
        why: "The maker promises to pay the note, so it is liable according to the note's terms."
      }
    },
    c1f: {
      cap: "Letters of credit",
      tldr: "The buyer's bank promises to pay the seller when the seller presents documents that match the credit; the bank looks at papers, not goods.",
      icon: "handshake",
      points: [
        { h: "Why use one", t: "A distant seller wants to be sure of payment before the goods leave; the buyer wants to pay only once they are shipped. A **documentary credit** puts a **bank's promise** between them." },
        { h: "The parties", t: "The **applicant** (buyer) asks its **issuing bank** to open the credit for the **beneficiary** (seller). An **advising bank** in the seller's country passes it on; a **confirming bank** adds its own promise to pay." },
        { h: "The documents", t: "The credit lists the documents the seller must present, usually a **bill of lading**, a commercial **invoice** and an **insurance** document, sometimes a certificate of origin, within a set time." },
        { h: "Autonomy", t: "The credit is **separate** from the sale contract. Banks deal in **documents, not goods** and pay against complying documents whatever the buyer says about the goods. The one narrow exception: the seller's **fraud**, such as knowingly false documents." },
        { h: "Strict compliance", t: "The bank checks the documents **on their face** and may refuse documents that do not comply with the credit (Equitable Trust Co of New York v Dawson Partners, 1927). It has no duty to inspect the goods." },
        { h: "Irrevocable or revocable", t: "An **irrevocable** credit cannot be amended or cancelled without the seller's (and any confirming bank's) agreement; under **UCP 600**, which most credits adopt, every credit is irrevocable, even if silent. A **revocable** one could be cancelled at will." },
        { h: "Confirmed or unconfirmed", t: "**Confirmed**: a second bank, usually in the seller's country, adds its own promise to pay, so two banks are bound. **Unconfirmed**: the advising bank only checks the credit appears **genuine** and passes it on, promising no payment." },
        { h: "Standby and revolving", t: "A **standby** credit works like a guarantee: the bank pays only on the applicant's **default**, against a statement saying so. A **revolving** credit **renews itself** for a series of shipments, up to a set amount each period." }
      ],
      visual: {
        kind: "flow", title: "A documentary credit, step by step",
        steps: [
          { h: "Sale contract", t: "Buyer and seller agree payment by letter of credit" },
          { h: "Credit opened", t: "Buyer's issuing bank opens the credit for the seller" },
          { h: "Credit advised", t: "A bank in the seller's country advises it, perhaps confirming it" },
          { h: "Goods shipped", t: "Seller ships and gets the bill of lading" },
          { h: "Documents paid", t: "Seller presents the documents; the bank checks them and pays" },
          { h: "Buyer pays", t: "Buyer reimburses its bank, which holds the bill of lading until then" }
        ]
      },
      terms: [
        { t: "Documentary credit", d: "A bank's promise to pay a seller a sum of money when the seller presents stated documents that comply with the credit's terms." },
        { t: "Applicant", d: "The buyer who asks its bank to open a documentary credit." },
        { t: "Issuing bank", d: "The bank that opens a documentary credit and promises to pay against complying documents." },
        { t: "Advising bank", d: "A bank that tells the seller of a credit without adding its own promise to pay." },
        { t: "Confirming bank", d: "A bank that adds its own promise to pay to a credit opened by another bank." },
        { t: "Autonomy principle", d: "The rule that a documentary credit is separate from the sale contract, so banks deal in documents, not goods." },
        { t: "UCP 600", d: "The ICC's Uniform Customs and Practice for Documentary Credits, rules that apply when a credit adopts them." }
      ],
      example: {
        scenario: "Selwyn Coffee sells beans to Baltrum Roasters, payable by an irrevocable credit from Baltrum's bank, Cardew Bank. Selwyn presents a clean shipped bill of lading, an invoice and an insurance certificate, all matching the credit. Baltrum then says the beans are mouldy and tells Cardew not to pay.",
        steps: [
          "Check the documents: they comply on their face with the credit.",
          "Autonomy: the credit is separate from the sale, so Cardew's promise does not depend on the beans' quality.",
          "No fraud by Selwyn is shown, so the exception does not apply.",
          "Cardew must pay Selwyn and is reimbursed by Baltrum, which receives the bill of lading.",
          "Baltrum's complaint about the beans is a claim against Selwyn under the sale contract."
        ],
        answer: "Cardew pays because the documents comply; the quarrel over the goods is for the buyer and seller."
      },
      traps: [
        { wrong: "The bank inspects the goods before paying.", right: "The bank checks documents only, on their face." },
        { wrong: "The buyer can stop payment if the goods are poor.", right: "The credit is separate from the sale; the buyer sues the seller." },
        { wrong: "The advising bank must pay.", right: "Only a confirming bank adds its own promise to pay." },
        { wrong: "The buyer can cancel the credit at will.", right: "Under UCP 600 a credit is irrevocable without the seller's agreement." },
        { wrong: "An unconfirmed credit binds the advising bank.", right: "It only shows the credit appears genuine; only the issuing bank has promised to pay." },
        { wrong: "A standby credit pays for each shipment.", right: "It is a back-up, drawn on only if the applicant defaults." }
      ],
      check: {
        q: "Under a letter of credit, what does the bank examine before it pays?",
        options: ["The goods", "The documents", "The buyer's accounts"],
        answer: 1,
        why: "Banks deal in documents, not goods: they pay when the documents presented comply with the credit."
      }
    },
    c1g: {
      cap: "Letters of comfort",
      tldr: "A letter of comfort reassures a lender about a borrower, usually without the binding promise to pay that a guarantee gives.",
      icon: "warning",
      points: [
        { h: "What it is", t: "A **letter of comfort** is a letter, usually from a **parent company** to a bank lending to its **subsidiary**, meant to reassure the lender, for example by stating the parent's **policy** of supporting the subsidiary." },
        { h: "A guarantee", t: "A **guarantee** is a binding promise to pay the borrower's debt if the borrower **fails to pay**. The lender can sue the guarantor for the debt." },
        { h: "Why parents prefer it", t: "A letter of comfort usually avoids a **binding liability** that the parent may have to disclose and that may limit its own borrowing; a lender may accept it for a higher rate or to win the business." },
        { h: "Kleinwort Benson", t: "In **Kleinwort Benson v Malaysia Mining Corporation** (1989) a parent wrote that its 'policy' was to ensure the subsidiary could meet its liabilities. This stated **present policy**, not a promise, so the parent was not liable." },
        { h: "Wording decides", t: "Whether a letter binds depends on its **wording** and whether the parties **intended to create legal relations**. Clear words of promise, such as 'we will ensure that it repays you', make a binding contract more likely." },
        { h: "False when made", t: "If the policy stated was **untrue when the letter was written**, the lender may have a claim for that false statement, though not simply because the parent **later changes** its policy." },
        { h: "Moral force", t: "Even when it does not bind, a parent that ignores its letter of comfort risks its **reputation** with banks and its future borrowing." }
      ],
      visual: {
        kind: "scale", title: "From comfort to commitment",
        left: { h: "Letter of comfort", t: "Reassures; usually no binding promise" },
        right: { h: "Guarantee", t: "Binding promise to pay on default" },
        marks: [
          { at: 10, h: "We are aware of the loan" },
          { at: 35, h: "It is our policy to support it" },
          { at: 90, h: "We will pay if it does not" }
        ]
      },
      terms: [
        { t: "Letter of comfort", d: "A letter, usually from a parent company, reassuring a lender about a borrower's ability to repay, which usually creates no binding obligation." },
        { t: "Guarantee", d: "A binding promise to answer for another person's debt if that person fails to pay." },
        { t: "Intention to create legal relations", d: "The parties' intention that an agreement be legally binding, needed for a contract." },
        { t: "Subsidiary", d: "A company controlled by another company, its parent." }
      ],
      example: {
        scenario: "Dalby Holdings writes to Elstree Bank, which is lending to its subsidiary: 'It is our policy that our subsidiary is at all times able to meet its liabilities.' Two years later Dalby changes its policy and the subsidiary fails, owing Elstree $2 million.",
        steps: [
          "Read the wording: it states Dalby's policy at the time; it does not promise to pay or to keep the policy.",
          "Intention: a statement of present policy shows no intention to be bound for the future (Kleinwort Benson).",
          "Truth when made: the policy was Dalby's real policy when the letter was written, so there was no false statement.",
          "Result: Elstree has no claim against Dalby for the debt."
        ],
        answer: "Elstree took a commercial risk; had it wanted a legal claim against Dalby, it should have asked for a guarantee."
      },
      traps: [
        { wrong: "A letter of comfort is a guarantee.", right: "It usually states policy or awareness, not a binding promise to pay." },
        { wrong: "A letter of comfort can never bind.", right: "Clear promissory wording and intention can make it binding." },
        { wrong: "A later change of policy makes the parent liable.", right: "Only a statement untrue when made may give a claim." }
      ],
      check: {
        q: "Which gives a lender a binding right to claim from a parent if its subsidiary fails to pay?",
        options: ["A letter of comfort stating present policy", "A board minute of the subsidiary", "A guarantee from the parent"],
        answer: 2,
        why: "A guarantee is a binding promise to pay if the borrower defaults; a letter of comfort usually is not."
      }
    }
  },
  questions: [
    // c1a: bill of lading
    {
      id: "c1a-01", o: "c1a", type: "mc", marks: 1, diff: 1,
      stem: "A bill of lading is issued by the ________ once it has received the goods for carriage by sea.\nWhich word(s) correctly complete this sentence?",
      options: ["buyer's bank", "carrier", "port authority"],
      answer: 1,
      wrong: { 0: "A bank may ask for the bill under a letter of credit, but it does not issue it.", 2: "A port authority runs the port; it does not carry the goods or issue the bill." },
      why: "The carrier, or its agent such as the ship's master, issues the bill of lading to the shipper as a receipt once it has the goods.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-02", o: "c1a", type: "mc", marks: 1, diff: 1,
      stem: "A bill of lading records that three crates arrived at the ship broken. What kind of bill is this?",
      options: ["A received for shipment bill", "A straight bill", "A claused bill"],
      answer: 2,
      wrong: { 0: "A received for shipment bill shows the carrier has the goods but not that they are loaded; it says nothing of their condition.", 1: "A straight bill names a single consignee; that is about transfer, not condition." },
      why: "A bill noting damage or shortage is claused (or 'dirty'); a bill noting no defect is clean.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-03", o: "c1a", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following best describes the link between a bill of lading and the contract of carriage?",
      options: ["The bill is usually evidence of a contract made earlier", "The bill is usually the contract itself, made when it is issued", "The bill replaces the contract once the goods are loaded"],
      answer: 0,
      wrong: { 1: "The contract is usually made earlier, when space is booked; the bill evidences its terms.", 2: "The bill does not replace the contract; it is evidence of its terms." },
      why: "The contract of carriage is normally agreed before the goods are loaded, so the bill of lading is evidence of that contract rather than the contract itself.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-04", o: "c1a", type: "mc", marks: 1, diff: 1,
      stem: "Because a bill of lading is a document of ________, passing it to a buyer passes the right to take delivery of the goods.\nWhich word correctly completes this sentence?",
      options: ["title", "origin", "insurance"],
      answer: 0,
      wrong: { 1: "A certificate of origin shows where goods were produced; it gives no right to the goods.", 2: "An insurance document covers loss of the goods; it does not entitle the holder to collect them." },
      why: "As a document of title, the bill entitles its holder to delivery, so the goods can be sold or pledged by passing the bill on.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-05", o: "c1a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a role of a bill of lading?",
      options: ["A receipt for the goods", "Evidence of the contract of carriage", "A bank's promise to pay the seller"],
      answer: 2,
      wrong: { 0: "A bill of lading is the carrier's receipt for the goods shipped.", 1: "A bill of lading evidences the contract of carriage." },
      why: "A bill of lading is a receipt for the goods, evidence of the contract of carriage and a document of title. A bank's promise to pay is a documentary credit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-06", o: "c1a", type: "match", marks: 1, diff: 1,
      stem: "Match each kind of bill of lading to what it confirms.",
      rows: ["Received for shipment bill", "Shipped bill"],
      cols: ["The goods are on board the named ship", "The carrier holds the goods, not yet loaded"],
      answer: [1, 0],
      why: "A shipped (on board) bill confirms loading on the ship; a received for shipment bill confirms only that the carrier has taken charge of the goods.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-07", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Hallam Steel ships steel coils. The ship's master signs a bill of lading noting 'outer coils rusted'. The buyer's bank, under a letter of credit, requires a clean bill of lading. Which statement is correct?",
      options: [
        "The bank must accept it, as every bill of lading is a document of title",
        "The bill is void, as a carrier may not add notes to a bill",
        "The bank may refuse it, as it is claused and not clean",
        "The bank must accept it, as rust is a matter for the buyer"
      ],
      answer: 2,
      wrong: { 0: "Being a document of title does not make the bill clean; the credit asks for a clean bill.", 1: "Noting the apparent condition of the goods is exactly what a bill of lading does as a receipt.", 3: "The bank checks the documents against the credit, and a claused bill does not comply." },
      why: "A bill noting a defect in the goods is claused. A credit that calls for a clean bill is not met by it, so the bank may reject it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-08", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about bills of lading.\n1. A clean bill records that the goods appeared to be in good order when the carrier received them.\n2. A bill made out to one named consignee only can be passed on by endorsement.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a straight bill naming one consignee cannot be passed on by endorsement.", 2: "Statement 2 is wrong: only an order bill passes by endorsement.", 3: "Statement 1 is correct: that is what makes a bill clean." },
      why: "A clean bill notes no defect in the goods' apparent condition. A straight bill names one consignee and is not transferred by endorsement; an order bill is.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-09", o: "c1a", type: "mr", marks: 2, diff: 2,
      stem: "Pellucid Wines has shipped wine under an order bill of lading. Which TWO of the following statements are correct?",
      options: [
        "A photocopy of the bill gives its holder the same rights as an original",
        "Pellucid can pass the right to the wine by endorsing and handing over the bill",
        "Endorsing the bill makes the endorsee the carrier of the wine",
        "The carrier should release the wine only against an original bill",
        "The bill stops being a document of title once the ship sails"
      ],
      answer: [1, 3],
      wrong: { 0: "The carrier delivers against an original bill; a copy gives no right to the goods.", 2: "The endorsee becomes entitled to the goods; the carrier is unchanged.", 4: "The bill remains a document of title during the voyage, which is why goods can be sold at sea." },
      why: "An order bill passes by endorsement and delivery, giving the endorsee the right to take delivery. The carrier must deliver to the person presenting an original bill.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-10", o: "c1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about bills of lading true or false?",
      rows: [
        "The bill records the quantity and apparent condition of the goods",
        "A sea waybill is a document of title in the same way as an order bill",
        "Bills of lading are often issued as a set of several originals",
        "After delivery against one original, the other originals still entitle their holders to the goods"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "As a receipt the bill records quantity and condition. A sea waybill is not a document of title. Bills are often issued in sets, and once one original is used for delivery the others lose effect.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-11", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually shown on a bill of lading?",
      options: [
        "The name of the ship",
        "The ports of loading and discharge",
        "The price agreed for the goods",
        "The description and quantity of the goods"
      ],
      answer: 2,
      wrong: { 0: "The bill names the ship that carries the goods.", 1: "The bill states where the goods are loaded and where they are to be discharged.", 3: "As a receipt, the bill describes the goods and their quantity." },
      why: "A bill of lading concerns the carriage: the goods, the ship and the route. The sale price belongs to the sale contract and the invoice, not the bill.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-12", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Norland Grain sells a cargo of wheat to Ilkay Mills and endorses the order bill of lading to it. While the ship is at sea, Ilkay resells the wheat to Corvo Foods and endorses and hands the bill to Corvo. When the ship arrives, who is entitled to take delivery?",
      options: [
        "Norland Grain, as the shipper named on the bill",
        "Ilkay Mills, as the first buyer",
        "Whoever first reaches the port with proof of purchase",
        "Corvo Foods, as holder of the endorsed bill"
      ],
      answer: 3,
      wrong: { 0: "Norland passed its right to the goods when it endorsed and delivered the bill.", 1: "Ilkay passed the right on to Corvo by endorsing and delivering the bill.", 2: "The carrier delivers against the original bill, not against other proof of purchase." },
      why: "An order bill of lading is a document of title: each endorsement and delivery passes the right to take delivery, so the last holder, Corvo, is entitled.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-13", o: "c1a", type: "mc", marks: 2, diff: 3,
      stem: "A carrier releases goods at the port to a person who has no original bill of lading. Why does the carrier take a risk?",
      options: [
        "The true holder may sue it for the goods' value",
        "The contract of carriage is then treated as never having been made",
        "Title to the goods then passes to the carrier itself",
        "The buyer's bank must then refund the seller"
      ],
      answer: 0,
      wrong: { 1: "Delivering to the wrong person is a breach of the carriage contract, not a reason to treat it as never made.", 2: "The carrier never becomes owner of the goods by delivering them.", 3: "A credit between the buyer's bank and the seller is not affected by the carrier's mistake." },
      why: "Because the bill is a document of title, the carrier should deliver only against an original. If it releases the goods without one, the true holder can sue it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-14", o: "c1a", type: "match", marks: 2, diff: 2,
      stem: "Match each situation to the role of the bill of lading it mainly relies on.",
      rows: [
        "The buyer pledges the bill to its bank as security for a loan",
        "The buyer checks that 500 cartons were loaded in good order",
        "A dispute about the carrier's limit of liability is settled by the bill's printed terms"
      ],
      cols: ["Receipt", "Evidence of the contract of carriage", "Document of title"],
      answer: [2, 0, 1],
      why: "Pledging relies on the bill as a document of title; checking quantity and condition relies on it as a receipt; the carrier's terms are found in it as evidence of the carriage contract.",
      rev: ['solve', 'fact']
    },
    // c1b: bank transfers
    {
      id: "c1b-01", o: "c1b", type: "mc", marks: 1, diff: 1,
      stem: "In a credit transfer, the person who gives the first payment order is the ________.\nWhich word correctly completes this sentence?",
      options: ["beneficiary", "originator", "intermediary"],
      answer: 1,
      wrong: { 0: "The beneficiary is the person to be paid at the end of the transfer.", 2: "An intermediary is a bank that passes the payment on between other banks." },
      why: "The originator is the payer who starts a credit transfer by instructing its bank.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-02", o: "c1b", type: "mc", marks: 1, diff: 1,
      stem: "A bank that passes a payment order on between the originator's bank and the beneficiary's bank is an ________ bank.\nWhich word correctly completes this sentence?",
      options: ["intermediary", "issuing", "advising"],
      answer: 0,
      wrong: { 1: "An issuing bank opens a documentary credit; that is a different payment method.", 2: "An advising bank passes on a documentary credit to the seller; it plays no part in a credit transfer." },
      why: "Where the payer's and payee's banks have no direct link, one or more intermediary banks pass the payment along the chain.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-03", o: "c1b", type: "mc", marks: 1, diff: 1,
      stem: "In a direct debit, who starts the payment?",
      options: ["The payee", "The payer", "The payer's bank"],
      answer: 0,
      wrong: { 1: "The payer starts a credit transfer; a direct debit is a debit transfer.", 2: "The payer's bank carries out the debit but does not start it." },
      why: "A direct debit is a debit transfer: the payee starts the payment and money is drawn from the payer's account under the payer's authority. In a credit transfer the payer starts it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-04", o: "c1b", type: "mc", marks: 1, diff: 1,
      stem: "In a credit transfer, which bank credits the payee's account?",
      options: ["The central bank", "The originator's bank", "The beneficiary's bank"],
      answer: 2,
      wrong: { 0: "A central bank may run a settlement system, but it does not keep the payee's account.", 1: "The originator's bank debits the payer; it does not hold the payee's account." },
      why: "The beneficiary's bank accepts the payment order and credits the beneficiary's account.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-05", o: "c1b", type: "mc", marks: 1, diff: 2,
      stem: "A payer and a payee use two different banks. Which of the following is NOT always involved in a credit transfer between them?",
      options: ["The originator", "An intermediary bank", "The beneficiary's bank"],
      answer: 1,
      wrong: { 0: "Every credit transfer starts with the originator's payment order.", 2: "Every credit transfer ends with the beneficiary's bank accepting an order." },
      why: "Every credit transfer starts with the originator's order and ends with the beneficiary's bank; an intermediary is needed only where the two banks have no direct link.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-06", o: "c1b", type: "match", marks: 1, diff: 1,
      stem: "Match each step of a credit transfer to the party that carries it out.",
      rows: ["Debits the payer's account", "Credits the payee's account", "Gives the first instruction to pay"],
      cols: ["Originator", "Originator's bank", "Beneficiary's bank"],
      answer: [1, 2, 0],
      why: "The originator instructs; the originator's bank debits the originator and sends the order on; the beneficiary's bank credits the beneficiary.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-07", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Orrin Textiles must pay Samaya Dyes, whose bank is in another country. Orrin's bank has no account with Samaya's bank, but both banks hold accounts with Kessel Bank, which passes the payment on. What is Kessel Bank's role?",
      options: ["The beneficiary's bank", "An intermediary bank", "The originator", "The issuing bank"],
      answer: 1,
      wrong: { 0: "The beneficiary's bank is Samaya's own bank, which credits Samaya.", 2: "Orrin, the payer, is the originator.", 3: "An issuing bank opens a documentary credit; there is none here." },
      why: "A bank between the originator's bank and the beneficiary's bank that receives an order and sends a matching one on is an intermediary bank.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-08", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about credit transfers.\n1. A payment order may be made conditional on the goods arriving safely.\n2. An intermediary bank is the receiving bank for the order it gets and the sender of the order it passes on.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a payment order is an unconditional instruction.", 2: "Statement 1 is wrong: a payment order cannot depend on the goods arriving.", 3: "Statement 2 is correct: an intermediary both receives and sends orders." },
      why: "A payment order is unconditional, so it cannot depend on delivery of goods. An intermediary bank receives one order and issues the next, so it is both a receiving bank and a sender.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-09", o: "c1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about a credit transfer are correct?",
      options: [
        "Coins and notes are carried from bank to bank",
        "The money is pushed from the payer's side towards the payee",
        "The payee must sign each payment order",
        "Only the beneficiary's bank keeps a record of the transfer",
        "Banks settle with each other through accounts they hold or a clearing system"
      ],
      answer: [1, 4],
      wrong: { 0: "No cash moves; value passes by entries in accounts.", 2: "Payment orders are given by the senders, starting with the payer, not by the payee.", 3: "Every bank in the chain records the debits and credits it makes." },
      why: "In a credit transfer the payer pushes the money, and the banks settle between themselves by account entries, either through accounts with each other or through a clearing system.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-10", o: "c1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about credit transfers true or false?",
      rows: [
        "A transfer may pass through more than one intermediary bank",
        "The originator's bank usually debits the originator's account",
        "A payment order must state why the money is owed",
        "The transfer is complete as soon as the originator gives its instruction"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "A chain of correspondent banks may be needed, and the originator's bank debits its customer. A payment order need not give the reason for payment, and the transfer is complete only when the beneficiary's bank accepts the order.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-11", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a credit transfer?",
      options: [
        "A business paying its supplier by giving an instruction to its own bank",
        "An employer paying wages straight into its staff's accounts",
        "A gym collecting monthly fees from members' accounts by direct debit",
        "A customer sending money abroad to a relative through her bank"
      ],
      answer: 2,
      wrong: { 0: "The payer instructs its bank to push the money: a credit transfer.", 1: "The employer, as payer, starts the payments: a credit transfer.", 3: "The customer, as payer, instructs her bank: a credit transfer." },
      why: "A direct debit is started by the payee, which draws the money from the payer's account: it is a debit transfer, not a credit transfer.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-12", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "At what point is a credit transfer complete, so that the beneficiary's bank owes the money to the beneficiary?",
      options: [
        "When the originator signs its instruction",
        "When the originator's bank debits the originator",
        "When the beneficiary withdraws the money",
        "When the beneficiary's bank accepts the order"
      ],
      answer: 3,
      wrong: { 0: "Signing the instruction only starts the transfer.", 1: "Debiting the payer is an early step; the money has not yet reached the beneficiary's bank.", 2: "The transfer is complete before the beneficiary uses the money." },
      why: "A credit transfer is complete when the beneficiary's bank accepts a payment order for the beneficiary; that bank then becomes the beneficiary's debtor for the amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-13", o: "c1b", type: "mc", marks: 2, diff: 1,
      stem: "Why do banks use a messaging network such as SWIFT in an international credit transfer?",
      options: [
        "To send secure payment instructions between banks",
        "To carry the funds themselves from one country to another",
        "To guarantee that the payee delivers the goods",
        "To fix one exchange rate for every transfer"
      ],
      answer: 0,
      wrong: { 1: "The messages carry instructions; the money is settled separately through accounts.", 2: "A messaging network says nothing about the underlying sale.", 3: "Exchange rates are set by the banks and the market, not by the messaging network." },
      why: "Messaging networks carry the payment orders securely between banks. Settlement of the money happens separately, through accounts the banks hold or a clearing system.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-14", o: "c1b", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a credit transfer or a debit transfer?",
      rows: [
        "Valdis asks her bank to send $5,000 to a supplier",
        "An energy company takes a customer's monthly bill from his account under his standing authority",
        "A tenant sets up a standing order to pay rent each month",
        "A club collects a member's annual fee by direct debit"
      ],
      cols: ["Credit transfer", "Debit transfer"],
      answer: [0, 1, 0, 1],
      why: "Where the payer instructs its bank (a one-off order or a standing order), it is a credit transfer. Where the payee draws the money under the payer's authority, it is a debit transfer.",
      rev: ['solve', 'fact']
    },
    // c1c: UNCITRAL Model Law on International Credit Transfers
    {
      id: "c1c-01", o: "c1c", type: "mc", marks: 1, diff: 1,
      stem: "Under the Model Law, a receiving bank that must execute a payment order is in principle required to do so on the day the order is ________.\nWhich word(s) correctly complete this sentence?",
      options: ["dated", "received", "paid for"],
      answer: 1,
      wrong: { 0: "The date written on an order is not the test; the day the bank receives it is.", 2: "The sender's payment falls due on the execution date; execution does not wait for it." },
      why: "The Model Law's starting point is that a receiving bank executes an order on the day it receives it, unless a later execution date is given.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-02", o: "c1c", type: "mc", marks: 1, diff: 1,
      stem: "The Model Law on International Credit Transfers applies where a sending bank and its receiving bank are in ________ States.\nWhich word(s) correctly complete this sentence?",
      options: ["the same", "neighbouring", "different"],
      answer: 2,
      wrong: { 0: "A transfer wholly within one State is not international and falls outside the Model Law.", 1: "The States need not share a border; they need only be different." },
      why: "The Model Law covers international credit transfers: those in which any sending bank and its receiving bank are in different States.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-03", o: "c1c", type: "mc", marks: 1, diff: 2,
      stem: "Under the UNCITRAL Model Law on International Credit Transfers, when does a sender become obliged to pay the receiving bank for a payment order?",
      options: ["When the receiving bank accepts it", "As soon as it sends the order", "When the goods paid for are delivered"],
      answer: 0,
      wrong: { 1: "Sending creates no obligation to pay; it arises only on acceptance.", 2: "The credit transfer is separate from the underlying sale of goods." },
      why: "A sender becomes obliged to pay the receiving bank when that bank accepts the order, but payment is not due until the beginning of the execution date.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-04", o: "c1c", type: "mc", marks: 1, diff: 1,
      stem: "Under the Model Law, when is a credit transfer completed?",
      options: [
        "When the beneficiary's bank accepts the payment order",
        "When the originator's bank debits the originator's account for the amount",
        "When the beneficiary is told by its bank that the money is on its way"
      ],
      answer: 0,
      wrong: { 1: "Debiting the originator happens at the start of the chain.", 2: "Being told about the payment does not complete it." },
      why: "Completion comes when the beneficiary's bank accepts a payment order for the beneficiary; that bank then owes the beneficiary the amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-05", o: "c1c", type: "mc", marks: 1, diff: 2,
      stem: "Under the Model Law, which of the following is NOT a duty of a receiving bank, other than the beneficiary's bank, once it accepts a payment order?",
      options: ["Issue its own payment order consistent with the one received", "Issue that order within the time the Model Law requires", "Check that the beneficiary has delivered the goods"],
      answer: 2,
      wrong: { 0: "An accepting bank must pass on an order matching the one it received.", 1: "The Model Law sets time limits for issuing the onward order." },
      why: "A receiving bank that accepts an order must pass on a matching order to the beneficiary's bank or an intermediary within the Model Law's time limits. Banks do not police the underlying sale.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-06", o: "c1c", type: "match", marks: 1, diff: 2,
      stem: "Match each event to the remedy the Model Law gives.",
      rows: ["The transfer is completed late", "The transfer is never completed"],
      cols: ["Refund with interest to the sender", "Interest to the beneficiary for the delay"],
      answer: [1, 0],
      why: "A failed transfer triggers the money-back guarantee: refunds with interest along the chain. A late but completed transfer makes the bank that caused the delay pay the beneficiary interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-07", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Quillon Ltd orders its bank, Arden Bank, to pay €80,000 to Rasmus GmbH abroad. Arden accepts and sends the order through Brisk Bank, an intermediary Arden chose. Brisk sends the money to the wrong bank, and the transfer is never completed. What can Quillon do under the Model Law?",
      options: [
        "Claim only from Brisk Bank, as Brisk made the error",
        "Claim a refund of €80,000 with interest from Arden Bank",
        "Nothing, as the originator bears the risk of a failed transfer",
        "Claim the €80,000 from Rasmus GmbH, the intended beneficiary"
      ],
      answer: 1,
      wrong: { 0: "The originator's own bank must refund it; Arden then recovers from Brisk.", 2: "The money-back guarantee puts the risk of a failed transfer on the banks, not the originator.", 3: "Rasmus never received the money, so it has nothing to repay." },
      why: "If a credit transfer is not completed, the originator's bank must refund the originator what it paid, with interest, and each receiving bank refunds its own sender.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-08", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Teodor Freight pays a supplier abroad by credit transfer. Calder Bank, an intermediary, holds the order for four days before passing it on, so the transfer is completed four days late. Which statement is correct under the Model Law?",
      options: [
        "The originator's bank must refund the whole amount, as the transfer was late",
        "The supplier may refuse the payment and demand a new transfer",
        "No bank is liable, as the transfer was completed in the end",
        "Calder Bank must pay the supplier interest for the four days' delay"
      ],
      answer: 3,
      wrong: { 0: "A refund is due only if the transfer is not completed; this one was completed, though late.", 1: "Nothing in the Model Law lets the beneficiary reject a completed transfer.", 2: "A bank that causes delay pays interest even though the transfer is completed." },
      why: "Where a transfer is completed late, the receiving bank that caused the delay must pay the beneficiary interest on the amount for the period of delay it caused.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-09", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the Model Law on International Credit Transfers.\n1. Most of its rules may be varied by agreement between the parties concerned.\n2. An originator's bank may generally contract out of its duty to refund the originator if the transfer is not completed.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the money-back guarantee cannot generally be varied by agreement.", 2: "Statement 2 is wrong: the refund duty is one of the rules the parties cannot generally exclude.", 3: "Statement 1 is correct: the Model Law generally allows the parties to agree otherwise." },
      why: "The Model Law lets the parties vary most of its rules by agreement, but the originator's bank's duty to refund on a failed transfer is protected from being contracted out of.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-10", o: "c1c", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO statements about payment orders under the Model Law are correct?",
      options: [
        "A sender may revoke an order at any time until the beneficiary withdraws the money",
        "A revocation works only if it arrives in time for the bank to cancel before execution",
        "A sender is never bound by any payment order that it did not personally issue, whatever checks the bank made",
        "An order checked by an agreed, commercially reasonable authentication procedure may bind the sender",
        "A receiving bank may ignore an order it does not wish to execute, without giving notice"
      ],
      answer: [1, 3],
      wrong: { 0: "Once an order has been executed it is too late to revoke it.", 2: "A sender is bound by orders issued by those with authority to bind it, and possibly by orders checked under an agreed authentication procedure.", 4: "A bank that rejects an order must give notice of the rejection." },
      why: "A revocation must reach the bank in time to stop execution. Where sender and bank agreed a commercially reasonable authentication procedure and the bank followed it, the purported sender is generally bound.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-11", o: "c1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about credit transfers under the Model Law true or false?",
      rows: [
        "A sender's payment to the receiving bank is not due until the execution date begins",
        "The beneficiary's bank must place the funds at the beneficiary's disposal once it accepts the order",
        "Each receiving bank must refund its own sender if the transfer is not completed",
        "The Model Law applies in the same way to direct debits"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 1],
      why: "Payment by the sender is due from the execution date; the beneficiary's bank must make the funds available; refunds run back along the chain. The Model Law covers credit transfers only, not debit transfers.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-12", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a duty or rule under the Model Law on International Credit Transfers?",
      options: [
        "A bank that accepts an order must issue a matching order onwards",
        "A bank must check that the originator really owes the beneficiary the money",
        "The originator's bank must refund the originator if the transfer is not completed",
        "A bank that causes late completion pays interest for the delay"
      ],
      answer: 1,
      wrong: { 0: "This is a receiving bank's main duty once it accepts an order.", 2: "This is the money-back guarantee.", 3: "This is the remedy for delay." },
      why: "Banks carry out payment orders as given; why the money is owed is a matter between originator and beneficiary, not something the banks must check.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-13", o: "c1c", type: "mc", marks: 2, diff: 3,
      stem: "Dunmore Bank, an intermediary, delays a credit transfer by two days through an ordinary clerical error. The beneficiary, Ysolde Foods, loses a profitable contract because the money arrived late. What can Ysolde usually claim from Dunmore Bank under the Model Law?",
      options: [
        "Its full loss of profit on the contract",
        "Interest on the amount for the two days' delay",
        "Twice the amount of the transfer as a penalty",
        "Nothing, as only the originator may claim against banks"
      ],
      answer: 1,
      wrong: { 0: "The interest remedy is generally exclusive; wider losses are open only if the bank intended loss or acted recklessly knowing loss was likely.", 2: "The Model Law has no penalty of this kind.", 3: "The beneficiary itself can claim interest from the bank that caused the delay." },
      why: "For late completion the bank at fault pays the beneficiary interest for the delay, and this remedy is generally exclusive unless the bank acted with intent to cause loss or recklessly.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-14", o: "c1c", type: "mc", marks: 2, diff: 3,
      stem: "Esk Bank receives a payment order from Garron Bank and, as payment for it, debits the account Garron holds with Esk. What is the effect under the Model Law?",
      options: [
        "Esk Bank has accepted the order and must now execute it",
        "Esk Bank may still reject the order without giving notice",
        "The credit transfer is now complete",
        "Garron Bank may still revoke the order at any time"
      ],
      answer: 0,
      wrong: { 1: "Debiting the sender's account counts as acceptance, so the bank can no longer simply reject it.", 2: "Completion needs acceptance by the beneficiary's bank; Esk is a bank further up the chain.", 3: "A revocation is effective only if it arrives in time to stop execution." },
      why: "A receiving bank accepts an order when, among other things, it debits the sender's account with it as payment for the order. Once it has accepted, it must execute the order.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-15", o: "c1c", type: "match", marks: 2, diff: 2,
      stem: "Match each duty under the Model Law to the party that owes it.",
      rows: [
        "Issue a matching order to the next bank in time",
        "Pay its own bank for the first order once that bank accepts it",
        "Place the funds at the beneficiary's disposal"
      ],
      cols: ["Originator", "Intermediary bank", "Beneficiary's bank"],
      answer: [1, 0, 2],
      why: "An intermediary, as a receiving bank, must pass on a matching order in time; the originator, as the first sender, must pay its bank for an accepted order; the beneficiary's bank must make the funds available to the beneficiary.",
      rev: ['solve', 'fact']
    },
    // c1d: international bills of exchange and promissory notes
    {
      id: "c1d-01", o: "c1d", type: "mc", marks: 1, diff: 1,
      stem: "A promissory note is an unconditional ________ by the maker to pay a definite sum of money to the payee or to its order.\nWhich word correctly completes this sentence?",
      options: ["order", "request", "promise"],
      answer: 2,
      wrong: { 0: "An unconditional order to pay is a bill of exchange, given by a drawer to a drawee.", 1: "A request is not binding; a note contains a firm promise." },
      why: "A promissory note is the maker's own written, unconditional promise to pay; a bill of exchange is an order to someone else to pay.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-02", o: "c1d", type: "mc", marks: 1, diff: 1,
      stem: "In a bill of exchange, the party that the bill orders to pay is the ________.\nWhich word correctly completes this sentence?",
      options: ["drawer", "drawee", "payee"],
      answer: 1,
      wrong: { 0: "The drawer gives the order to pay.", 2: "The payee is the person who is to be paid." },
      why: "The drawer orders the drawee to pay the payee. The drawee becomes liable only if it accepts the bill.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-03", o: "c1d", type: "mc", marks: 1, diff: 2,
      stem: "When does the drawee of a bill of exchange become liable on the bill?",
      options: ["When the bill is drawn on it", "When it accepts the bill by signing it", "When the payee endorses the bill to another"],
      answer: 1,
      wrong: { 0: "Being named as drawee creates no liability on the bill.", 2: "An endorsement binds the endorser, not the drawee." },
      why: "A drawee is not bound by a bill until it accepts it. By signing to accept, the drawee becomes the acceptor, liable to pay the bill.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-04", o: "c1d", type: "mc", marks: 1, diff: 1,
      stem: "An endorsement that consists only of the endorser's signature is ________.\nWhich word(s) correctly complete this sentence?",
      options: ["an endorsement in blank", "a special endorsement", "an acceptance"],
      answer: 0,
      wrong: { 1: "A special endorsement names the endorsee.", 2: "Acceptance is the drawee's signature agreeing to pay a bill, not a transfer." },
      why: "A signature alone on the back of an instrument is an endorsement in blank; the instrument can then pass by delivery alone.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-05", o: "c1d", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a party to a promissory note when it is made?",
      options: ["The maker of the note", "The payee", "The drawee"],
      answer: 2,
      wrong: { 0: "The maker is the party who promises to pay.", 1: "The payee is the party who is to be paid." },
      why: "A promissory note starts with two parties: the maker, who promises to pay, and the payee. There is no drawee, as the maker promises to pay rather than ordering someone else to pay.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-06", o: "c1d", type: "match", marks: 1, diff: 1,
      stem: "Match each description to the instrument it describes.",
      rows: ["An order by one party to another to pay", "A promise by one party to pay", "Signed first by a drawer"],
      cols: ["Bill of exchange", "Promissory note"],
      answer: [0, 1, 0],
      why: "A bill of exchange is an order by the drawer to the drawee; a promissory note is the maker's own promise.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-07", o: "c1d", type: "mc", marks: 2, diff: 2,
      stem: "Brask GmbH holds a note payable to 'Brask GmbH or order'. On the back Brask writes 'Pay Lorne Trading', signs it and hands the note to Lorne Trading. What is the effect?",
      options: [
        "An endorsement in blank, so anyone holding the note may now claim on it",
        "An acceptance by Brask, making Brask the party primarily liable",
        "A special endorsement and delivery, so Lorne Trading is now the holder",
        "No effect, as a promissory note cannot be transferred"
      ],
      answer: 2,
      wrong: { 0: "The endorsement names Lorne, so it is special, not in blank.", 1: "Acceptance is something a drawee does to a bill; Brask was the payee of a note.", 3: "A note payable to order passes by endorsement and delivery." },
      why: "An endorsement naming the endorsee is a special endorsement. Together with delivery it transfers the note, and Lorne, as endorsee in possession, is the holder.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-08", o: "c1d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the UN Convention on International Bills of Exchange and International Promissory Notes.\n1. An instrument whose last endorsement is in blank may be transferred by delivery alone.\n2. The Convention applies to any bill drawn in one State and payable in another, whether or not the bill refers to the Convention.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the parties must choose the Convention by referring to it on the instrument.", 2: "Statement 2 is wrong: a bill that does not refer to the Convention is outside it.", 3: "Statement 1 is correct: a blank endorsement lets the instrument pass by delivery." },
      why: "After an endorsement in blank, delivery alone transfers the instrument. The Convention applies only to an instrument whose heading and text refer to it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-09", o: "c1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following must a bill of exchange contain under the Convention?",
      options: [
        "A promise by the drawee to pay",
        "An unconditional order to pay",
        "The signature of the payee",
        "A definite sum of money",
        "A description of the goods supplied"
      ],
      answer: [1, 3],
      wrong: { 0: "The drawee makes no promise until it accepts; the bill is the drawer's order.", 2: "The drawer signs the bill; the payee need not.", 4: "A bill is separate from the sale and need not describe any goods." },
      why: "A bill of exchange is a written, unconditional order to pay a definite sum of money, dated and signed by the drawer.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-10", o: "c1d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about international bills and notes under the Convention's rules true or false?",
      rows: [
        "A bill may be payable on demand or at a definite time",
        "A promissory note must be accepted by a drawee before the maker is liable",
        "An instrument marked 'not negotiable' by its drawer may be transferred only for collection",
        "An endorsement must be signed by the endorser"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Bills may be payable on demand or at a definite time. A note has no drawee; the maker is liable on its own promise. Words such as 'not negotiable' limit transfer to collection, and an endorsement must be signed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-11", o: "c1d", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is NOT a condition for the Convention to apply to an international bill of exchange?",
      options: [
        "The bill's heading and text refer to the Convention",
        "The bill is approved by the central banks of both States",
        "At least two of the listed places are shown, two of them in different States",
        "The place where it was drawn or the place of payment is shown and is in a Contracting State"
      ],
      answer: 1,
      wrong: { 0: "The parties choose the Convention by these words in the heading and the text.", 2: "This is what makes the bill international.", 3: "This links the bill to a State that is party to the Convention." },
      why: "The Convention applies by the parties' choice on the face of the instrument. No approval by any authority is needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-12", o: "c1d", type: "mc", marks: 2, diff: 2,
      stem: "Corrie Ltd, in one State, draws a bill on Halvard SA, in another, payable to Corrie's order. Halvard writes 'accepted' across the front and signs. What has Halvard become?",
      options: ["The acceptor of the bill", "The payee of the bill", "The maker of the bill", "An endorser of the bill"],
      answer: 0,
      wrong: { 1: "Corrie, not Halvard, is to be paid.", 2: "A maker signs a promissory note; this is a bill.", 3: "An endorser transfers an instrument; Halvard has agreed to pay it." },
      why: "A drawee who signs a bill to accept it becomes the acceptor and must pay the bill according to the terms of its acceptance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-13", o: "c1d", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements.\n1. A promissory note has three parties from the start: maker, drawee and payee.\n2. A bill of exchange is signed by the drawer and orders the drawee to pay.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a note has only a maker and a payee.", 2: "Statement 1 is wrong: there is no drawee on a note.", 3: "Statement 2 is correct: that is what a bill of exchange is." },
      why: "A bill has three parties at the start (drawer, drawee, payee); a note has two (maker, payee), because the maker promises to pay itself.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-14", o: "c1d", type: "match", marks: 2, diff: 2,
      stem: "Under the Convention's rules, match each entry on an instrument to its effect.",
      rows: [
        "'Pay Odell Mills', with the endorser's signature",
        "'Not negotiable', written by the drawer on the front",
        "The endorser's signature alone on the back"
      ],
      cols: ["Endorsement in blank", "Special endorsement", "Bars transfer except for collection"],
      answer: [1, 2, 0],
      why: "Naming the endorsee makes a special endorsement; a bare signature is an endorsement in blank; words such as 'not negotiable' from the drawer limit transfer to collection.",
      rev: ['solve', 'fact']
    },
    // c1e: holders and liability on bills and notes
    {
      id: "c1e-01", o: "c1e", type: "mc", marks: 1, diff: 1,
      stem: "Under the Convention, a person is not liable on an instrument unless that person has ________ it.\nWhich word(s) correctly complete this sentence?",
      options: ["seen", "signed", "paid for"],
      answer: 1,
      wrong: { 0: "Seeing an instrument creates no liability.", 2: "Giving value for an instrument does not by itself make a person liable on it." },
      why: "Liability on a bill or note comes from signing it, as drawer, maker, acceptor, endorser or guarantor.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-02", o: "c1e", type: "mc", marks: 1, diff: 2,
      stem: "An endorser who writes '________' on an instrument excludes its liability to later holders if the instrument is dishonoured.\nWhich word(s) correctly complete this sentence?",
      options: ["without recourse", "pay to bearer", "accepted"],
      answer: 0,
      wrong: { 1: "These words make the instrument payable to whoever holds it; they do not limit the endorser's liability.", 2: "'Accepted' is written by a drawee agreeing to pay a bill." },
      why: "An endorser may exclude or limit its liability by an express stipulation such as 'without recourse'.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-03", o: "c1e", type: "mc", marks: 1, diff: 2,
      stem: "Under the UN Convention on International Bills of Exchange and International Promissory Notes, which of the following is correct?",
      options: ["A holder is presumed protected unless the contrary is proved", "A holder must prove it is protected before it can claim payment", "Protected status must be granted by a court"],
      answer: 0,
      wrong: { 1: "The burden is the other way: the party resisting payment must prove the holder is not protected.", 2: "No court grants it: a holder who meets the Convention's conditions is protected." },
      why: "The Convention presumes that every holder is a protected holder unless the contrary is proved, so a party who says otherwise must prove it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-04", o: "c1e", type: "mc", marks: 1, diff: 1,
      stem: "Who must pay a bill of exchange according to the terms of its acceptance?",
      options: ["The payee", "The drawee who has not yet accepted", "The acceptor"],
      answer: 2,
      wrong: { 0: "The payee is the person to be paid, not the one who pays.", 1: "A drawee who has not accepted is not liable on the bill." },
      why: "By accepting the bill the drawee becomes the acceptor and must pay it according to its acceptance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-05", o: "c1e", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following must pay an instrument in the first place, rather than only if it is dishonoured?",
      options: ["The drawer of a bill", "The maker of a note", "An endorser"],
      answer: 1,
      wrong: { 0: "The drawer of a bill is liable only on dishonour by non-acceptance or non-payment.", 2: "An endorser is liable only if the instrument is dishonoured." },
      why: "The maker of a note, like an acceptor of a bill, must pay according to its terms. The drawer and endorsers are liable only on dishonour.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-06", o: "c1e", type: "match", marks: 1, diff: 2,
      stem: "Match each party to its power to exclude liability under the Convention.",
      rows: ["Maker of a note", "Endorser"],
      cols: ["May exclude liability by 'without recourse'", "May not exclude or limit its liability"],
      answer: [1, 0],
      why: "An endorser may write 'without recourse'. A maker's promise is the heart of a note, so the maker cannot exclude or limit its liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-07", o: "c1e", type: "mc", marks: 2, diff: 2,
      stem: "Ferris Ltd makes a note payable to Glenmore Supplies for goods. Glenmore endorses the note to Hartwell Bank, which knows nothing of any dispute and takes it before it is due. The goods prove faulty and Ferris refuses to pay Hartwell. Under the Convention's rules, which statement is correct?",
      options: [
        "Ferris need not pay, as the goods were faulty",
        "Ferris need pay only for the part of the goods that was worth having",
        "Ferris must pay, as the fault is no defence against a protected holder",
        "Hartwell can claim only from Glenmore, as Ferris never dealt with Hartwell"
      ],
      answer: 2,
      wrong: { 0: "The fault is a defence from the underlying sale, which cannot be raised against a protected holder.", 1: "A protected holder is entitled to the full amount of the note.", 3: "As maker, Ferris is liable to the holder of the note, whoever that is." },
      why: "Hartwell took a complete note in time and without knowledge of any defence, so it is a protected holder. Ferris cannot raise the sale dispute against it and must pay, then pursue Glenmore.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-08", o: "c1e", type: "mc", marks: 2, diff: 3,
      stem: "Iona Traders makes a note payable to a supplier for goods, which prove defective. The supplier endorses the note to Ingram Finance, which knows of the dispute over the goods when it takes the note. Under the Convention's rules, which statement is correct?",
      options: [
        "Ingram is a protected holder, simply because it is in possession of the note",
        "Ingram is not a holder at all, because it knew of the dispute over the goods",
        "Ingram can enforce the note in full against Iona, as its knowledge is irrelevant",
        "Ingram is an unprotected holder, open to the defect defence"
      ],
      answer: 3,
      wrong: { 0: "A holder who knew of a defence when it took the instrument is not a protected holder.", 1: "Ingram is an endorsee in possession, so it is a holder; knowledge affects only whether it is protected.", 2: "Knowledge of the defence is exactly what lets Iona raise it." },
      why: "A holder who knew of a defence when it took the instrument is not protected, and a party may raise against it a defence from the underlying deal that it knew of.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-09", o: "c1e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A person whose signature on a bill was forged is not liable on the bill.\n2. A protected holder can enforce an instrument against a party even where that party's signature was forged.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: forgery is a defence even against a protected holder.", 2: "Statement 2 is wrong: a person who never signed is not liable, whoever holds the instrument.", 3: "Statement 1 is correct: liability needs the person's own signature." },
      why: "No one is liable on an instrument without signing it, so the victim of a forged signature is not liable, even to a protected holder. The forger is liable instead.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-10", o: "c1e", type: "mr", marks: 2, diff: 2,
      stem: "Under the Convention's rules, which TWO of the following are conditions for being a protected holder?",
      options: [
        "It is a bank or other financial institution",
        "When it took the instrument it knew of no defence against liability on it",
        "It dealt directly with the maker or drawer",
        "It took the instrument after the time for presenting it for payment had expired",
        "When it took the instrument it did not know it had been dishonoured"
      ],
      answer: [1, 4],
      wrong: { 0: "Anyone may be a protected holder; no particular kind of business is needed.", 2: "Protected holders are usually later holders who did not deal with the maker or drawer.", 3: "The instrument must be taken before the time for presentment has expired." },
      why: "A protected holder took a complete instrument without knowledge of any defence, claim or dishonour, before the time for presentment expired, and without fraud or theft.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-11", o: "c1e", type: "match", marks: 2, diff: 3,
      stem: "Are the following statements about liability under the Convention true or false?",
      rows: [
        "The drawer of a bill must pay it if it is dishonoured by non-acceptance or non-payment",
        "A drawee that has not accepted a bill is liable to the holder",
        "The maker of a note may exclude its liability by writing 'without recourse'",
        "A drawer may exclude liability for payment only if another party is or becomes liable on the bill"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "The drawer is liable on dishonour and may exclude liability for payment only where someone else is or becomes liable. An unaccepted drawee is not liable, and a maker cannot exclude its liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-12", o: "c1e", type: "mc", marks: 2, diff: 2,
      stem: "Under the Convention's rules, which of the following can a party NOT usually raise against a protected holder?",
      options: [
        "That its own signature was forged",
        "That it lacked capacity to be bound",
        "A defence arising from its own dealings with that holder",
        "That the goods bought with the instrument were faulty"
      ],
      answer: 3,
      wrong: { 0: "Forgery remains a defence: a person who never signed is not liable.", 1: "Incapacity remains a defence even against a protected holder.", 2: "Defences from a party's own dealings with that holder remain available." },
      why: "A protected holder takes free of defences arising from the underlying transaction with other parties, such as faulty goods, but not of forgery, incapacity or its own dealings with the party.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-13", o: "c1e", type: "mc", marks: 2, diff: 3,
      stem: "Jarrow Ltd draws a bill on Kestrel Ltd, which accepts it. The payee, Lister Ltd, endorses it to Morven Ltd. At maturity Kestrel refuses to pay when the bill is duly presented, and the dishonour is properly protested. Under the Convention's rules, from whom may Morven claim?",
      options: [
        "Only Kestrel, as acceptor",
        "Only Lister, as the party that transferred the bill to it",
        "Kestrel, Lister or Jarrow, each being liable to it",
        "Only Jarrow, as drawer"
      ],
      answer: 2,
      wrong: { 0: "On dishonour, the drawer and endorsers also become liable.", 1: "The acceptor and drawer are liable too, not only the endorser.", 3: "The acceptor and endorser are liable as well as the drawer." },
      why: "The acceptor must pay, and after dishonour and any necessary protest the drawer and every endorser are liable to the holder too.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-14", o: "c1e", type: "mc", marks: 2, diff: 2,
      stem: "Under the Convention's rules, which of the following holders is a protected holder?",
      options: [
        "Pryce Ltd, which took a complete note knowing it had already been dishonoured by non-payment",
        "Oriel Bank, which took a complete note before it was due, knowing of no defence or claim",
        "Quarry Ltd, which took a complete note after the time for presenting it for payment had run out",
        "Rhona, who took a complete note before it was due, knowing it had been stolen from its owner"
      ],
      answer: 1,
      wrong: { 0: "Knowledge of dishonour stops a holder being protected.", 2: "A holder who takes the instrument after the time for presentment has expired is not protected.", 3: "Knowing of another person's valid claim to the instrument stops a holder being protected." },
      why: "Oriel took a complete note in time, knowing of no defence, claim or dishonour, which are the conditions for protected status.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-15", o: "c1e", type: "match", marks: 2, diff: 3,
      stem: "Match each party to its liability under the Convention.",
      rows: [
        "Maker of a note",
        "Endorser who wrote 'without recourse'",
        "Drawee who has not accepted the bill",
        "Drawer who has not excluded liability"
      ],
      cols: ["Pays according to its terms", "Pays only if it is dishonoured", "Not liable on the instrument"],
      answer: [0, 2, 2, 1],
      why: "The maker pays according to the note's terms. An endorser who excluded recourse and a drawee who never accepted are not liable. The drawer is liable if the bill is dishonoured.",
      rev: ['solve', 'fact']
    },
    // c1f: documentary letters of credit
    {
      id: "c1f-01", o: "c1f", type: "mc", marks: 1, diff: 1,
      stem: "Under a documentary credit, the seller who is to be paid is the ________.\nWhich word correctly completes this sentence?",
      options: ["applicant", "issuing bank", "beneficiary"],
      answer: 2,
      wrong: { 0: "The applicant is the buyer, who asks its bank to open the credit.", 1: "The issuing bank promises to pay; it is not the party paid." },
      why: "The credit is opened in favour of the seller, who is its beneficiary.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-02", o: "c1f", type: "mc", marks: 1, diff: 1,
      stem: "A bank that adds its own promise to pay to a credit opened by another bank is a ________ bank.\nWhich word correctly completes this sentence?",
      options: ["confirming", "advising", "collecting"],
      answer: 0,
      wrong: { 1: "An advising bank only passes the credit on to the seller, without promising to pay.", 2: "A collecting bank handles documents for collection and gives no promise to pay." },
      why: "Confirmation gives the seller a second bank's promise, often from a bank in its own country.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-03", o: "c1f", type: "mc", marks: 1, diff: 2,
      stem: "Under UCP 600, which of the following is correct about a documentary credit that does not say whether it is revocable?",
      options: ["It is irrevocable", "It is revocable until the goods are shipped", "It is revocable by the issuing bank alone"],
      answer: 0,
      wrong: { 1: "UCP 600 treats every credit as irrevocable, whether or not it says so.", 2: "The issuing bank cannot cancel or amend the credit without the beneficiary's agreement." },
      why: "Under UCP 600 a credit is irrevocable even if it does not say so: it cannot be amended or cancelled without the agreement of the beneficiary and the banks bound by it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-04", o: "c1f", type: "mc", marks: 1, diff: 2,
      stem: "Why does a bank paying under a documentary credit look at documents rather than goods?",
      options: [
        "It owns the goods while they are at sea",
        "The buyer has already checked the goods",
        "Its promise is to pay against complying documents"
      ],
      answer: 2,
      wrong: { 0: "The bank holds the bill of lading as security, but that does not make it the owner obliged to check the goods.", 1: "The buyer usually has not seen the goods when the bank pays." },
      why: "Under the autonomy principle the credit is separate from the sale: the bank's promise is to pay when the documents comply on their face.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-05", o: "c1f", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT commonly required under a documentary credit?",
      options: ["A bill of lading", "A commercial invoice for the goods", "The buyer's annual accounts"],
      answer: 2,
      wrong: { 0: "Transport documents such as a bill of lading are usually required.", 1: "A commercial invoice is almost always required." },
      why: "A credit usually calls for transport documents such as a bill of lading, a commercial invoice and often an insurance document. The buyer's accounts concern its own bank, not what the seller presents.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-06", o: "c1f", type: "match", marks: 1, diff: 1,
      stem: "Match each role in a documentary credit to the party that plays it.",
      rows: [
        "Tells the seller of the credit, without promising to pay",
        "Asks its bank to open the credit",
        "Opens the credit and promises to pay"
      ],
      cols: ["Applicant", "Issuing bank", "Advising bank"],
      answer: [2, 0, 1],
      why: "The buyer (applicant) asks; the issuing bank opens the credit and promises; the advising bank passes it on without adding a promise.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-07", o: "c1f", type: "mc", marks: 2, diff: 2,
      stem: "Tamsin Fabrics sells cloth to Ulverston Ltd, payable by an irrevocable credit from Vale Bank. Tamsin presents documents that comply with the credit. Ulverston then tells Vale Bank the cloth is the wrong colour and asks it not to pay. Which statement is correct?",
      options: [
        "Vale Bank must refuse, as the buyer has complained",
        "Vale Bank must inspect the cloth before deciding",
        "Vale Bank may pay only part of the price",
        "Vale Bank must pay Tamsin, as the documents comply"
      ],
      answer: 3,
      wrong: { 0: "The buyer's complaint about the goods does not affect the bank's promise.", 1: "Banks deal in documents, not goods, and have no duty to inspect.", 2: "Complying documents entitle the seller to the full amount of the credit." },
      why: "The credit is separate from the sale. The bank pays against complying documents; Ulverston's complaint is a claim against Tamsin under the sale contract.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-08", o: "c1f", type: "mc", marks: 2, diff: 2,
      stem: "A credit requires a bill of lading showing shipment by 15 May. The seller, Wexley Metals, presents a bill showing shipment on 18 May. What may the bank do?",
      options: [
        "Refuse to pay, as the documents do not comply",
        "It must pay, as three days is a minor difference",
        "It must pay but may deduct interest for the delay",
        "It must ask the carrier why loading was late before deciding"
      ],
      answer: 0,
      wrong: { 1: "The bank is not required to accept documents that do not meet the credit's terms.", 2: "The credit gives no right to pay a reduced sum for late shipment.", 3: "The bank checks the documents on their face; it need not investigate the facts behind them." },
      why: "Under the rule of strict compliance the bank may refuse documents that do not meet the credit's terms; a late shipment date is a clear discrepancy.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-09", o: "c1f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about documentary credits.\n1. A confirmed credit gives the seller the promise of a second bank as well as that of the issuing bank.\n2. An advising bank becomes liable to pay the seller simply by passing the credit on.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: advising alone adds no promise to pay.", 2: "Statement 2 is wrong: only confirmation makes a second bank liable.", 3: "Statement 1 is correct: that is what confirmation adds." },
      why: "A confirming bank adds its own promise to pay. An advising bank only passes on the credit and checks that it appears genuine, without promising to pay.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-10", o: "c1f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about a documentary credit are correct?",
      options: [
        "The buyer may cancel it once the seller has shipped",
        "It is separate from the contract of sale it pays for",
        "The bank must check that the goods match the invoice",
        "It removes any need for a contract of sale",
        "The bank checks the documents on their face"
      ],
      answer: [1, 4],
      wrong: { 0: "The credit is irrevocable without the beneficiary's agreement.", 2: "The bank deals only in documents and does not check the goods.", 3: "The credit is a way of paying under a sale contract, which still governs the goods." },
      why: "Under the autonomy principle the credit stands apart from the sale, and the bank examines the documents on their face to see whether they comply.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-11", o: "c1f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about documentary credits true or false?",
      rows: [
        "The issuing bank's promise depends on the buyer being satisfied with the goods",
        "A bank that holds the bill of lading can control the goods until it is reimbursed",
        "A credit under UCP 600 can be amended without the beneficiary's agreement",
        "A seller who knowingly presents false documents may be refused payment"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "The bank's promise turns on documents, not the buyer's satisfaction. Holding the bill of lading, a document of title, gives the bank security. A UCP 600 credit cannot be amended without the beneficiary, and the seller's own fraud is an exception to payment.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-12", o: "c1f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason why sellers in international trade ask to be paid by documentary credit?",
      options: [
        "They gain a bank's promise of payment",
        "They are paid once they present complying documents",
        "They need not ship the goods before being paid",
        "They need not rely only on a distant buyer's ability to pay"
      ],
      answer: 2,
      wrong: { 0: "A bank's promise is the main attraction of a credit for a seller.", 1: "Payment follows the presentation of complying documents, not the buyer's approval of the goods.", 3: "The bank's promise replaces reliance on the buyer alone." },
      why: "The seller must ship the goods to obtain the bill of lading the credit requires, so it is paid only after shipment, against the documents.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-13", o: "c1f", type: "mc", marks: 2, diff: 1,
      stem: "Xanthe Spices has shipped goods to be paid for under a documentary credit and holds the bill of lading. What should she do next to be paid?",
      options: [
        "Send samples of the goods to the issuing bank",
        "Present the documents the credit lists to the bank named in it",
        "Ask the buyer to sign that the goods have arrived",
        "Wait until the buyer has resold the goods"
      ],
      answer: 1,
      wrong: { 0: "Banks deal in documents, not goods or samples.", 2: "Payment does not depend on the buyer confirming arrival.", 3: "The buyer's resale has nothing to do with the bank's promise." },
      why: "The seller is paid by presenting the documents the credit requires, within its time limits, to the nominated or issuing bank.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-14", o: "c1f", type: "mc", marks: 2, diff: 2,
      stem: "Why might a seller want a credit confirmed by a bank in its own country?",
      options: [
        "The buyer then loses the right to sue for faulty goods",
        "The issuing bank's promise is then cancelled",
        "It no longer needs to ship the goods",
        "It gains a promise from a bank at home"
      ],
      answer: 3,
      wrong: { 0: "The buyer's rights under the sale contract are unaffected by confirmation.", 1: "Confirmation adds a promise; the issuing bank remains bound.", 2: "The seller must still ship and present the documents." },
      why: "A confirming bank adds its own promise, so the seller can be paid by a bank it knows, under its own law, without relying only on a foreign bank.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-15", o: "c1f", type: "match", marks: 2, diff: 2,
      stem: "Calloway Ltd buys goods from abroad. Match each party to its role in the documentary credit.",
      rows: [
        "Yardley Bank, in the buyer's country, which opens the credit",
        "Zenda Bank, in the seller's country, which adds its own promise to pay",
        "Abbot Bank, which passes the credit on without promising anything",
        "Calloway Ltd"
      ],
      cols: ["Applicant", "Issuing bank", "Advising bank", "Confirming bank"],
      answer: [1, 3, 2, 0],
      why: "The buyer is the applicant; the bank opening the credit issues it; a bank adding its own promise confirms it; a bank passing it on without promise advises it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-16", o: "c1f", type: "mc", marks: 1, diff: 1,
      stem: "Where a credit is ________, the advising bank passes it on to the seller and checks that it appears genuine, but does not promise to pay.\nWhich word correctly completes this sentence?",
      options: ["confirmed", "revolving", "unconfirmed"],
      answer: 2,
      wrong: { 0: "Confirming means adding the bank's own promise to pay, the opposite of this.", 1: "A revolving credit renews itself for further shipments; it says nothing about the advising bank." },
      why: "In an unconfirmed credit the advising bank only checks the apparent authenticity of the credit and advises it, without any promise to pay; only the issuing bank is bound.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-17", o: "c1f", type: "mc", marks: 1, diff: 1,
      stem: "Which kind of documentary credit renews itself for a series of shipments without a new credit being opened each time?",
      options: ["A standby credit", "A revolving credit", "A confirmed credit"],
      answer: 1,
      wrong: { 0: "A standby credit is a back-up paid only on the applicant's default.", 2: "Confirmation adds a second bank's promise; it does not renew the credit." },
      why: "A revolving credit is reinstated, up to a set amount per period or shipment, so buyer and seller trading regularly need not open a new credit each time.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-18", o: "c1f", type: "mc", marks: 1, diff: 2,
      stem: "A ________ letter of credit is a back-up: the bank pays only if the applicant fails to pay or perform as agreed.\nWhich word correctly completes this sentence?",
      options: ["standby", "revolving", "revocable"],
      answer: 0,
      wrong: { 1: "A revolving credit is meant to be drawn on for each shipment in a series.", 2: "A revocable credit can be cancelled by the issuing bank; it is not a back-up." },
      why: "A standby credit works like a guarantee: the beneficiary draws on it by presenting a statement that the applicant has defaulted.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-19", o: "c1f", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT done by an advising bank that does not confirm the credit?",
      options: ["Passing the credit on to the seller", "Checking the credit appears genuine", "Paying the seller on presentation"],
      answer: 2,
      wrong: { 0: "Advising the credit to the seller is exactly the advising bank's role.", 1: "By advising, the bank shows it is satisfied the credit appears authentic." },
      why: "An advising bank that has not confirmed the credit gives no promise to pay; the seller looks to the issuing bank for payment.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-20", o: "c1f", type: "mc", marks: 1, diff: 2,
      stem: "A credit subject to UCP 600 has been advised to the seller. May the issuing bank cancel it without the seller's agreement?",
      options: ["Yes, at any time before shipment", "Yes, if the buyer asks it to", "No, the credit is irrevocable"],
      answer: 2,
      wrong: { 0: "That describes a revocable credit; UCP 600 treats every credit as irrevocable.", 1: "The buyer's request does not change the bank's irrevocable promise to the seller." },
      why: "Under UCP 600 a credit is irrevocable even if it does not say so: it cannot be amended or cancelled without the agreement of the beneficiary.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-21", o: "c1f", type: "mc", marks: 2, diff: 2,
      stem: "Sven Aldane's firm presents complying documents under an irrevocable credit issued by Halvard Bank and confirmed by Lisle Bank. Halvard Bank has just become insolvent.\nWhat may Sven's firm do?",
      options: [
        "Claim payment from Lisle Bank, which must pay",
        "Only prove as a creditor in Halvard's insolvency",
        "Claim from Lisle Bank, but only if the buyer agrees",
        "Nothing: the credit ended when Halvard failed"
      ],
      answer: 0,
      wrong: { 1: "The confirming bank's own promise means the seller is not left with the issuing bank alone.", 2: "The confirming bank's promise does not depend on the buyer's consent.", 3: "The credit does not end with the issuer's failure; the confirmation still binds Lisle Bank." },
      why: "A confirming bank gives its own promise to pay against complying documents, so the seller is protected if the issuing bank cannot pay.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-22", o: "c1f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about letters of credit true or false?",
      rows: [
        "A standby credit is normally drawn on only if the applicant defaults",
        "A revolving credit must be reopened by the applicant for each shipment",
        "An advising bank that does not confirm a credit has no duty to pay the seller",
        "Under UCP 600, a credit is revocable unless it states that it is irrevocable"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A standby credit is a back-up for default, and a revolving credit renews itself. An advising bank promises nothing unless it confirms. Under UCP 600 a credit is irrevocable even if silent.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-23", o: "c1f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT true of a confirmed documentary credit?",
      options: [
        "The confirming bank adds its own promise to pay",
        "The seller may claim payment from either bank",
        "The confirming bank pays against complying documents",
        "The confirming bank must first inspect the goods"
      ],
      answer: 3,
      wrong: { 0: "This is true: confirmation is a second, independent promise to pay.", 1: "This is true: both the issuing and the confirming bank are bound to the seller.", 2: "This is true: like the issuing bank, it pays on documents that comply." },
      why: "Every bank under a credit deals in documents, not goods: the confirming bank checks the documents on their face and never has to inspect the goods.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-24", o: "c1f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about standby and revolving letters of credit are correct?",
      options: [
        "A standby credit acts as security for the applicant's performance",
        "A standby credit is paid only after the bank inspects the goods",
        "A revolving credit is reinstated for further shipments up to a set limit",
        "A revolving credit can be drawn on only once",
        "A standby credit is the usual way to pay for each shipment"
      ],
      answer: [0, 2],
      wrong: { 1: "Like any credit, a standby is paid against documents, here a statement of default.", 3: "Being reusable is the point of a revolving credit.", 4: "A standby is not meant to be drawn on if the applicant pays as agreed." },
      why: "A standby credit backs the applicant's duty to pay or perform and is drawn on default. A revolving credit renews itself for a series of shipments up to a limit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-25", o: "c1f", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements about documentary credits.\n1. An unconfirmed credit gives the seller the advising bank's promise to pay.\n2. A revocable credit may be cancelled by the issuing bank without the seller's agreement.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: an advising bank that does not confirm promises nothing.", 2: "Statement 1 is wrong, as only the issuing bank is bound under an unconfirmed credit.", 3: "Statement 2 is right: that is what makes a revocable credit weak security." },
      why: "Without confirmation the advising bank only checks the credit appears genuine. A revocable credit, which UCP 600 does not provide for, can be cancelled at any time.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-26", o: "c1f", type: "mc", marks: 1, diff: 1,
      stem: "Under an irrevocable credit that no other bank has confirmed, which bank has promised the seller to pay?",
      options: ["The advising bank only", "The issuing bank only", "Both banks equally"],
      answer: 1,
      wrong: { 0: "The advising bank passes the credit on without any promise to pay.", 2: "Two banks are bound only when the credit is confirmed." },
      why: "Without confirmation, the only bank bound to pay against complying documents is the issuing bank that opened the credit.",
      rev: ['solve', 'fact']
    },
    // c1g: letters of comfort
    {
      id: "c1g-01", o: "c1g", type: "mc", marks: 1, diff: 1,
      stem: "A ________ is a binding promise to pay a borrower's debt if the borrower fails to pay.\nWhich word(s) correctly complete this sentence?",
      options: ["letter of comfort", "guarantee", "debenture"],
      answer: 1,
      wrong: { 0: "A letter of comfort usually reassures without a binding promise to pay.", 2: "A debenture records a company's own borrowing, not a promise to pay someone else's debt." },
      why: "A guarantor promises to answer for another person's debt if that person defaults, and the lender can enforce that promise.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1g-02", o: "c1g", type: "mc", marks: 1, diff: 2,
      stem: "In Kleinwort Benson v Malaysia Mining Corporation, the letter of comfort was held to be a statement of present ________, not a contractual promise.\nWhich word correctly completes this sentence?",
      options: ["policy", "debt", "value"],
      answer: 0,
      wrong: { 1: "The parent did not admit any debt in the letter.", 2: "The letter did not state the value of anything; it described the parent's policy." },
      why: "The court read the parent's words as describing its policy at the time, not as a promise about what it would do in future, so there was no contractual liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1g-03", o: "c1g", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is correct about a letter of comfort?",
      options: ["It can never be a binding contract, whatever its wording says", "It is always binding, in the same way as a guarantee", "Whether it binds depends on its wording and intention"],
      answer: 2,
      wrong: { 0: "Clear words of promise and an intention to be bound can make a letter of comfort binding.", 1: "Most letters of comfort are not binding; it depends on their wording." },
      why: "Whether a letter of comfort binds depends on its wording and the parties' intention to create legal relations; most do not, but some can.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1g-04", o: "c1g", type: "mc", marks: 1, diff: 1,
      stem: "Who usually writes a letter of comfort to a lender?",
      options: ["The lender's own regulator", "The borrower's auditor", "A parent company of the borrower"],
      answer: 2,
      wrong: { 0: "A regulator supervises the lender; it does not reassure it about one borrower.", 1: "An auditor reports on accounts; it does not give comfort about repayment." },
      why: "Letters of comfort are typically given by a parent company to a bank lending to one of its subsidiaries.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1g-05", o: "c1g", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a reason a parent company may prefer to give a letter of comfort rather than a guarantee?",
      options: ["It usually avoids taking on a binding liability", "It gives the lender stronger rights", "It may leave the parent's own borrowing less affected"],
      answer: 1,
      wrong: { 0: "Avoiding a binding liability is the main reason to prefer a letter of comfort.", 2: "With no binding commitment, the parent's own accounts and borrowing may be less affected." },
      why: "A letter of comfort usually creates no binding liability, so it gives the lender weaker rights than a guarantee, and the parent avoids a commitment that could weigh on its own borrowing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1g-06", o: "c1g", type: "match", marks: 1, diff: 1,
      stem: "Match each wording to what it most likely is.",
      rows: [
        "'We undertake to pay Grimley Ltd's debt to you if it does not'",
        "'It is our present policy that Grimley Ltd meets its debts'"
      ],
      cols: ["A letter of comfort", "A guarantee"],
      answer: [1, 0],
      why: "An undertaking to pay if the borrower does not is a guarantee. A statement of present policy is the typical wording of a letter of comfort.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1g-07", o: "c1g", type: "mc", marks: 2, diff: 2,
      stem: "Hallgarth plc wrote to a bank lending to its subsidiary: 'It is our policy to ensure that our subsidiary is always in a position to meet its liabilities.' This was true at the time. Hallgarth later changed its policy and the subsidiary failed. Which is most likely correct?",
      options: [
        "Hallgarth is liable as guarantor for the whole debt",
        "Hallgarth is probably not liable, as the letter stated policy rather than a promise",
        "Hallgarth is liable, because any written assurance given to a bank is a binding contract",
        "The bank can sue Hallgarth's directors personally for the debt"
      ],
      answer: 1,
      wrong: { 0: "The letter contains no promise to pay if the subsidiary defaults.", 2: "A letter binds only if the parties intended legal relations and it contains a promise.", 3: "The directors made no personal promise and are not parties to the loan." },
      why: "As in Kleinwort Benson v Malaysia Mining Corporation, a true statement of present policy is not a promise about the future, so a later change of policy breaks no contract.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1g-08", o: "c1g", type: "mc", marks: 2, diff: 3,
      stem: "Iverson plc's letter of comfort told a bank that it was Iverson's policy to support its subsidiary's borrowing. In fact Iverson's board had already decided, before writing, to withdraw that support. Which statement is correct?",
      options: [
        "The bank can claim nothing, as letters of comfort never give rise to any claim",
        "Iverson is liable as guarantor in every case of this kind",
        "The bank may have a claim, because the statement was untrue when it was made",
        "The bank may claim only if Iverson later changed its policy again"
      ],
      answer: 2,
      wrong: { 0: "A false statement of present fact can give a claim even where there is no binding promise.", 1: "The letter still contains no promise to pay, so it is not a guarantee.", 3: "What matters is that the statement was untrue when made, not later changes." },
      why: "A statement of present policy is a statement of fact. If it was untrue when made and the bank relied on it, the bank may have a claim for that false statement.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1g-09", o: "c1g", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements.\n1. A guarantee makes the guarantor liable if the borrower fails to pay.\n2. A letter of comfort may carry moral force even if it is not legally binding.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: ignoring a letter of comfort can harm the writer's standing.", 1: "Statement 1 is also correct: that is what a guarantee does.", 3: "Both statements are correct." },
      why: "A guarantee is a binding promise to pay on default. A letter of comfort may not bind, but a parent that ignores it risks its reputation with lenders.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1g-10", o: "c1g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about letters of comfort are correct?",
      options: [
        "They are often given by a parent for a subsidiary's borrowing",
        "They are always cheaper for the lender than a guarantee",
        "They transfer the loan to the parent company",
        "Ignoring one can harm the writer's reputation with lenders",
        "Lenders are required by law to accept them"
      ],
      answer: [0, 3],
      wrong: { 1: "A lender relying on comfort takes more risk, and often charges more, not less.", 2: "The subsidiary remains the borrower; the letter only reassures the lender.", 4: "No lender is bound to accept a letter of comfort; it may insist on a guarantee." },
      why: "Letters of comfort are typically given by parents for subsidiaries' loans. Even when not binding, breaking them damages the writer's standing with banks.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1g-11", o: "c1g", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about guarantees and letters of comfort true or false?",
      rows: [
        "A guarantee gives the lender a legal claim against the guarantor if the borrower defaults",
        "In Kleinwort Benson v Malaysia Mining Corporation, the parent was held liable for the subsidiary's debt",
        "Words such as 'we will ensure that it repays you' make a binding promise more likely",
        "A letter of comfort becomes binding as soon as the lender relies on it"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A guarantee is enforceable. In Kleinwort Benson the parent was not liable. Promissory words point towards a binding contract, but reliance alone does not turn a statement of policy into a promise.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1g-12", o: "c1g", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually true of a letter of comfort?",
      options: [
        "It reassures a lender about a borrower's ability to repay",
        "It is often written by a parent company for a subsidiary's loan",
        "It gives the lender a right to repayment from the writer",
        "Its legal effect depends on its wording and the intention it shows"
      ],
      answer: 2,
      wrong: { 0: "Reassurance is the purpose of a letter of comfort.", 1: "Parents commonly write them for their subsidiaries.", 3: "The wording, and the intention it shows, decides whether it binds." },
      why: "A typical letter of comfort states awareness or policy and gives no enforceable right to be repaid by the writer; that is what a guarantee does.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1g-13", o: "c1g", type: "mc", marks: 2, diff: 1,
      stem: "Juno Bank is asked to lend to Kirby Ltd with only a letter of comfort from Kirby's parent. If Juno wants a legal right to be repaid by the parent should Kirby default, what should it do?",
      options: [
        "Accept the letter, as it has the same effect",
        "Ask Kirby's auditors to countersign the letter",
        "Insist on a guarantee from the parent",
        "Rely on a court treating the letter as a guarantee"
      ],
      answer: 2,
      wrong: { 0: "A typical letter of comfort does not give the same rights as a guarantee.", 1: "The auditors' signature would add no promise to pay.", 3: "Courts usually treat a statement of policy as no promise at all, so this is a gamble." },
      why: "Only a binding promise to pay on default, such as a guarantee, gives the lender a sure legal claim against the parent.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1g-14", o: "c1g", type: "mc", marks: 2, diff: 1,
      stem: "What is the main legal difference between a guarantee and a typical letter of comfort?",
      options: [
        "A guarantee must come from a bank; a letter of comfort from a parent",
        "A letter of comfort is binding only if it is made by deed",
        "A guarantee covers only interest, not the loan itself",
        "A guarantee is a binding promise; a letter of comfort usually is not"
      ],
      answer: 3,
      wrong: { 0: "Anyone, including a parent company, may give a guarantee.", 1: "Whether a letter of comfort binds depends on its wording and intention, not on a deed.", 2: "A guarantee usually covers the whole debt, capital and interest." },
      why: "The guarantor is bound to pay if the borrower defaults. A letter of comfort usually lacks the promise and intention needed for a binding contract.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24 (audit against the specimen and examiner's reports)
    {
      id: "c1c-16", o: "c1c", type: "mc", marks: 2, diff: 3,
      stem: "Vantor Ltd, an exporter in one State, instructs its bank, Melk Bank, to send $50,000 by credit transfer to a supplier's bank in another State, with an execution date of 10 June. Melk Bank accepts the order on 8 June. Under the UNCITRAL Model Law on International Credit Transfers, which statement about Vantor's obligation to pay is correct?",
      options: [
        "Vantor must pay Melk Bank once Melk accepts, and payment is due at once on 8 June",
        "Vantor must pay Melk Bank only once the supplier's bank accepts the order",
        "Vantor must pay the supplier's bank once Melk Bank accepts the order",
        "Vantor must pay Melk Bank once Melk accepts, but payment is not due until 10 June"
      ],
      answer: 3,
      wrong: { 0: "The obligation arises on acceptance, but payment is not due until the execution date begins.", 1: "Vantor's obligation is owed to its own receiving bank and arises when that bank accepts, not when a later bank does.", 2: "A sender pays its own receiving bank, Melk Bank, not the beneficiary's bank." },
      why: "Article 5(6): the sender becomes obliged to pay the receiving bank for the order when that bank accepts it, but payment is not due until the beginning of the execution date.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-17", o: "c1c", type: "mc", marks: 1, diff: 2,
      stem: "Under the Model Law on International Credit Transfers, a sender becomes obliged to pay for a payment order when ________ accepts it.\nWhich words correctly complete this sentence?",
      options: ["the beneficiary's bank", "the receiving bank", "the beneficiary"],
      answer: 1,
      wrong: { 0: "The beneficiary's bank is the last bank in the chain; the sender's obligation is owed to its own receiving bank.", 2: "The beneficiary does not accept payment orders; banks do." },
      why: "The sender's obligation to pay arises when its receiving bank accepts the order, and payment falls due at the start of the execution date.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-15", o: "c1d", type: "mr", marks: 2, diff: 2,
      stem: "Under the Convention's rules, which TWO of the following are true of a promissory note when it is made?",
      options: [
        "It contains an unconditional promise to pay",
        "It contains an unconditional order to pay",
        "It has two parties: the maker and the payee",
        "It has three parties: the drawer, the drawee and the payee"
      ],
      answer: [0, 2],
      wrong: { 1: "An unconditional order to pay is a bill of exchange, not a note.", 3: "Three parties is the shape of a bill of exchange." },
      why: "A promissory note is the maker's written unconditional promise to pay a definite sum to the payee, so it starts with two parties.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-16", o: "c1e", type: "mc", marks: 1, diff: 1,
      stem: "Under the UN Convention on International Bills of Exchange and International Promissory Notes, an instrument payable on demand must be presented for payment within ________ of its date.\nWhich words correctly complete this sentence?",
      options: ["six months", "one year", "three years"],
      answer: 1,
      wrong: { 0: "Six months is not the Convention's limit for a demand instrument.", 2: "Three years is too long; the limit is one year from the date of the instrument." },
      why: "An instrument payable on demand must be presented for payment within one year of its date; otherwise the drawer and endorsers are discharged.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-17", o: "c1e", type: "mc", marks: 1, diff: 2,
      stem: "Petra Shipping holds a bill of exchange payable on demand, governed by the UN Convention on International Bills of Exchange and International Promissory Notes. Quorn Ltd drew the bill and Ranfurly Ltd endorsed it to Petra. Petra keeps the bill in a drawer and, with nothing to prevent it, presents it for payment two years after its date. The drawee refuses to pay. Which statement is correct?",
      options: [
        "Quorn and Ranfurly are no longer liable to Petra on the bill",
        "Quorn and Ranfurly must pay, as the bill has been dishonoured",
        "Only Ranfurly must pay, as Petra's own endorser"
      ],
      answer: 0,
      wrong: { 1: "Their liability on dishonour depends on the bill being duly presented, and it was not.", 2: "An endorser is discharged in the same way as the drawer when the bill is not duly presented." },
      why: "A demand instrument must be presented within one year of its date. If it is not duly presented, the drawer and the endorsers are not liable on it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-18", o: "c1e", type: "mc", marks: 2, diff: 3,
      stem: "Sorrel Ltd holds a bill of exchange governed by the UN Convention on International Bills of Exchange and International Promissory Notes. The bill is payable on 1 March; Tamsin SA accepted it, and Ulverton Ltd endorsed it to Sorrel. With nothing to prevent earlier presentment, Sorrel presents the bill to Tamsin for payment on 20 March, a normal business day. Tamsin does not pay. Which statement is correct?",
      options: [
        "Tamsin and Ulverton are both still liable, as Tamsin accepted the bill",
        "Neither Tamsin nor Ulverton is liable, as Sorrel presented the bill late",
        "Ulverton is still liable, but Tamsin is not, as Sorrel presented the bill late",
        "Tamsin is still liable, but Ulverton is not, as Sorrel presented the bill late"
      ],
      answer: 3,
      wrong: { 0: "Late presentment discharges the endorsers; acceptance keeps only the acceptor liable.", 1: "Failure to present duly does not discharge the acceptor.", 2: "This reverses the rule: the acceptor stays liable and the endorser is freed." },
      why: "A bill payable at a definite time is presented on its maturity date or within the two business days after. Presented late, it no longer binds the drawer and endorsers, but the acceptor stays liable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1f-27", o: "c1f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about documentary letters of credit true or false?",
      rows: [
        "The banks deal with documents, not with the goods",
        "An irrevocable credit cannot be changed or cancelled without the agreement of the issuing bank, any confirming bank and the beneficiary",
        "A confirming bank adds its own promise to pay to that of the issuing bank",
        "The credit is separate from the sale contract it supports"
      ],
      cols: ["True","False"],
      answer: [0, 0, 0, 0],
      why: "All four are true. A credit is a promise to pay against complying documents, independent of the sale contract; an irrevocable credit can be changed only with the agreement of those bound by it; and a confirming bank adds its own undertaking.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c1-01", area: "c", o: ["c1a", "c1f"],
      scenario: "Marisol Tiles, in one State, sells 2,000 boxes of floor tiles to Northgate Interiors, in another. Payment is by an irrevocable documentary credit opened by Northgate's bank, Orme Bank, and confirmed by Pelham Bank in Marisol's State. The credit calls for a clean shipped bill of lading dated no later than 10 March, a commercial invoice and an insurance certificate. The carrier issues an order bill of lading dated 8 March, showing the boxes loaded on board in apparent good order. Marisol presents the documents, which match the credit, to Pelham Bank. Northgate then tells Orme Bank that it has heard the tiles are poor and asks it not to pay.",
      items: [
        {
          id: "mtq-c1-01-1", type: "match", marks: 2, diff: 2,
          stem: "Is each of the following statements about the parties correct?",
          rows: [
            "Northgate Interiors is the applicant",
            "Pelham Bank has promised to pay Marisol against complying documents",
            "Orme Bank is only an advising bank",
            "Marisol Tiles is the beneficiary"
          ],
          cols: ["Yes", "No"],
          answer: [0, 0, 1, 0],
          why: "The buyer applies for the credit and the seller benefits from it. Orme opened the credit, so it is the issuing bank, and Pelham, by confirming, added its own promise.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Can the banks refuse to pay because of Northgate's complaint?",
          options: [
            "Yes, as a complaint from the buyer suspends the credit until it is settled",
            "Yes, but only until the tiles have been inspected at the port of arrival",
            "No, as the banks deal in documents, not goods",
            "No, but Marisol must first give the banks security for the full price"
          ],
          answer: 2,
          wrong: { 0: "An irrevocable credit is not suspended by a complaint from the buyer.", 1: "Banks have no duty to inspect the goods and do not wait for an inspection.", 3: "Complying documents entitle Marisol to payment without further conditions." },
          why: "Under the autonomy principle the credit is separate from the sale. The documents comply and no fraud by Marisol is shown, so the banks must pay; Northgate's complaint lies against Marisol.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-01-3", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements about the bill of lading in this case are correct?",
          options: [
            "It is the contract of sale between Marisol and Northgate",
            "It is a receipt showing the boxes appeared in good order when loaded",
            "It is claused, so the banks must reject it",
            "It can be endorsed to pass the right to take delivery of the tiles",
            "It lets anyone with a copy collect the tiles"
          ],
          answer: [1, 3],
          wrong: { 0: "A bill of lading concerns the carriage; the sale contract is separate.", 2: "It records apparent good order, so it is a clean bill.", 4: "The carrier delivers against an original bill, not a copy." },
          why: "As a receipt the bill records the goods' apparent good order, making it clean. As an order bill it is a document of title that passes by endorsement and delivery.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
