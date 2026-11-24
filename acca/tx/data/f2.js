// ACCA TX-UK part F2: Working out VAT. Original content (see acca/tools/FORMAT.md).
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).f2 = {
  lessons: {
    f2a: {
      cap: "VAT returns",
      tldr: "VAT payable is output VAT less input VAT for the period, filed digitally and paid one month and seven days after it ends.",
      icon: "money",
      points: [
        { h: "Output less input", t: "**VAT payable = output VAT on taxable supplies - input VAT on business purchases.** If input VAT is larger, HMRC **repays** the difference." },
        { h: "Exclusive or inclusive", t: "On a VAT-exclusive figure VAT is **20%** of it; on a VAT-inclusive figure it is **1/6** of it (the VAT fraction)." },
        { h: "Return periods", t: "Returns are normally **quarterly**. A trader due regular repayments, such as a zero-rated exporter, may choose **monthly** returns to get its money sooner." },
        { h: "Deadlines", t: "The return is filed and the VAT paid **one month and seven days** after the end of the period: for a quarter to 31 March, by 7 May." },
        { h: "Making Tax Digital", t: "Every VAT-registered business keeps **digital records** and files its returns through compatible software." },
        { h: "Records", t: "VAT records, including copies of invoices, are kept for **6 years**." },
        { h: "Correcting errors", t: "A net error of up to the **greater of £10,000 and 1% of turnover** (capped at £50,000), not deliberate, can be corrected on the next return; larger errors are disclosed to HMRC separately." }
      ],
      visual: {
        kind: "flow", title: "From transactions to a VAT payment",
        steps: [
          { h: "Output VAT", t: "20% of VAT-exclusive taxable sales" },
          { h: "Input VAT", t: "Reclaimable VAT on business purchases" },
          { h: "Net figure", t: "Output less input: pay or reclaim" },
          { h: "File and pay", t: "One month and seven days after the period" }
        ]
      },
      terms: [
        { t: "Output VAT", d: "VAT a registered business charges on its taxable supplies and pays over to HMRC." },
        { t: "VAT fraction", d: "The part of a VAT-inclusive price that is VAT: 1/6 at the standard rate of 20%." },
        { t: "Repayment trader", d: "A business whose input VAT usually exceeds its output VAT, such as one making mainly zero-rated supplies." },
        { t: "Making Tax Digital", d: "HMRC's rules requiring VAT records to be kept digitally and returns filed through compatible software." }
      ],
      example: {
        scenario: "Telvani Prints Ltd's quarter to 31 March 2026: standard-rated sales £72,000 and zero-rated sales £20,000; standard-rated purchases and expenses £31,000. All figures exclude VAT.",
        steps: [
          "Output VAT = £72,000 x 20% = £14,400; zero-rated sales carry no VAT.",
          "Input VAT = £31,000 x 20% = £6,200.",
          "VAT payable = £14,400 - £6,200 = £8,200.",
          "File the return and pay by 7 May 2026."
        ],
        answer: "Telvani pays £8,200 of VAT by 7 May 2026."
      },
      traps: [
        { wrong: "VAT in a VAT-inclusive price is 20% of it.", right: "It is 1/6 of the VAT-inclusive price." },
        { wrong: "The return is due one month after the quarter.", right: "One month and seven days." },
        { wrong: "Zero-rated sales add output VAT.", right: "They carry VAT at 0%, so no output VAT, but they are taxable supplies." },
        { wrong: "Any error can wait for the next return.", right: "Only errors within the limit, and not deliberate." }
      ],
      check: {
        q: "A trader's quarter ends on 30 June 2026. By when must the VAT return be filed?",
        options: ["31 July 2026", "7 August 2026", "30 September 2026"],
        answer: 1,
        why: "Returns and payments are due one month and seven days after the end of the period."
      }
    },
    f2b: {
      cap: "Tax point and invoices",
      tldr: "The tax point fixes the period VAT belongs to: delivery or performance, moved earlier by invoice or payment, or later by a prompt invoice.",
      icon: "book",
      points: [
        { h: "Basic tax point", t: "For goods, the date they are **delivered or made available**; for services, the date they are **performed**." },
        { h: "Earlier invoice or payment", t: "If an invoice is issued or payment received **before** the basic tax point, that earlier date is the tax point." },
        { h: "The 14-day rule", t: "If an invoice is issued **within 14 days after** the basic tax point (and no earlier payment), the **invoice date** is the tax point." },
        { h: "Deposits", t: "A deposit has its **own tax point** when it is received; the balance follows the normal rules." },
        { h: "Sale or return", t: "Goods on sale or return: the earlier of the customer **adopting** them and **12 months** after they were sent." },
        { h: "Continuous services", t: "For services supplied over a period and paid periodically, the earlier of each **invoice** and each **payment**." },
        { h: "VAT invoices", t: "Issue within **30 days** of the tax point: supplier's name, address and VAT number, date, tax point, number, customer's name and address, description, rates, VAT-exclusive amounts and total VAT." },
        { h: "Less detailed invoices", t: "A retailer may issue a simplified invoice for a supply of **£250 or less** including VAT." }
      ],
      visual: {
        kind: "flow", title: "Finding the tax point",
        steps: [
          { h: "Basic tax point", t: "Delivery of goods or performance of services" },
          { h: "Earlier invoice or payment?", t: "Then the earlier date" },
          { h: "Invoice within 14 days after?", t: "Then the invoice date" },
          { h: "Otherwise", t: "The basic tax point stands" }
        ]
      },
      terms: [
        { t: "Tax point", d: "The time of supply for VAT, which decides the return period in which VAT is accounted for." },
        { t: "Basic tax point", d: "The date goods are delivered or made available, or services are performed." },
        { t: "Actual tax point", d: "An earlier date of invoice or payment, or an invoice within 14 days after the basic tax point, which replaces it." },
        { t: "VAT invoice", d: "The document a registered trader must issue for a taxable supply to a registered customer, showing the details HMRC requires." }
      ],
      example: {
        scenario: "Brivacci Ceramics delivers goods on 24 June 2026, issues an invoice on 5 July and is paid on 30 July. Its VAT quarters end on 30 June, 30 September, 31 December and 31 March.",
        steps: [
          "Basic tax point: delivery on 24 June.",
          "No invoice or payment came earlier.",
          "The invoice on 5 July is within 14 days after delivery, so it becomes the tax point.",
          "Output VAT goes on the return for the quarter to 30 September 2026, not the June quarter; the payment date does not matter."
        ],
        answer: "The tax point is 5 July 2026, so the VAT belongs to the quarter to 30 September."
      },
      traps: [
        { wrong: "The tax point is when the customer pays.", right: "Payment counts only if it comes before the basic tax point." },
        { wrong: "An invoice 20 days after delivery is the tax point.", right: "Beyond 14 days the delivery date stands." },
        { wrong: "A deposit is taxed when the goods are delivered.", right: "A deposit has its own tax point when received." },
        { wrong: "A VAT invoice must show the customer's VAT number.", right: "It shows the supplier's VAT number, not the customer's." }
      ],
      check: {
        q: "Goods are invoiced on 2 May and delivered on 9 May. What is the tax point?",
        options: ["2 May", "9 May", "The date of payment"],
        answer: 0,
        why: "An invoice issued before the basic tax point (delivery) becomes the tax point."
      }
    },
    f2c: {
      cap: "Values and rates",
      tldr: "VAT is charged on what the customer actually pays after discounts; zero-rated supplies are taxable at 0%, exempt ones are outside VAT.",
      icon: "scale",
      points: [
        { h: "Value of a supply", t: "VAT is charged on the **consideration** for the supply, excluding VAT. If the price includes VAT, the value is **5/6** of it." },
        { h: "Trade discounts", t: "VAT is charged on the **discounted** price." },
        { h: "Prompt payment discounts", t: "VAT is charged on the amount the customer **actually pays**: on the discounted amount if the discount is taken, on the full price if not." },
        { h: "Gifts and fuel", t: "Gifts of goods costing over **£50** per person in a year bear output VAT on cost. Private fuel for a car brings output VAT of 1/6 of a VAT-inclusive **fuel scale charge** (given)." },
        { h: "Zero-rated supplies", t: "Taxable at 0%: most **food**, **books and newspapers**, **children's clothing**, **passenger transport**, exports of goods and new homes. Input VAT is reclaimable." },
        { h: "Exempt supplies", t: "Outside VAT: **insurance**, **finance**, **education** and **health** by eligible bodies, postal services, burial, and most land and buildings. Related input VAT is **not** reclaimable." },
        { h: "Why it matters", t: "A trader making only exempt supplies cannot register, and its input VAT becomes a cost; a zero-rated trader can register and reclaim." }
      ],
      visual: {
        kind: "compare", title: "Zero-rated or exempt",
        cols: ["Zero-rated", "Exempt"],
        rows: [
          { h: "Output VAT", cells: ["At 0%", "None: outside VAT"] },
          { h: "Taxable supply", cells: ["Yes, counts for registration", "No"] },
          { h: "Input VAT", cells: ["Reclaimable", "Not reclaimable"] },
          { h: "Examples", cells: ["Food, books, children's clothes, transport", "Insurance, finance, education, health"] }
        ]
      },
      terms: [
        { t: "Zero-rated supply", d: "A taxable supply charged to VAT at 0%, so no VAT is added but input VAT can be reclaimed." },
        { t: "Exempt supply", d: "A supply on which no VAT is charged and for which related input VAT cannot be reclaimed." },
        { t: "Prompt payment discount", d: "A reduction offered for paying within a set time; VAT follows the amount actually paid." },
        { t: "Fuel scale charge", d: "A set, VAT-inclusive amount on which a business accounts for output VAT when it provides fuel for private motoring." }
      ],
      example: {
        scenario: "Dravelia Mills invoices goods of £3,000, excluding VAT, offering a 3% discount for payment within 14 days. The customer pays within 14 days.",
        steps: [
          "The customer pays £3,000 x 97% = £2,910 for the goods.",
          "VAT follows the amount actually paid: £2,910 x 20% = £582.",
          "If the customer had paid late, VAT would be £3,000 x 20% = £600."
        ],
        answer: "Output VAT is £582, on the discounted amount actually paid."
      },
      traps: [
        { wrong: "Zero-rated and exempt mean the same.", right: "Zero-rated traders reclaim input VAT; exempt traders cannot." },
        { wrong: "Always charge VAT on the full price before a prompt payment discount.", right: "VAT follows the amount actually paid." },
        { wrong: "Every business gift bears output VAT.", right: "Only gifts costing over £50 per person in a year." },
        { wrong: "The fuel scale charge is VAT-exclusive.", right: "It includes VAT: the output VAT is 1/6 of it." }
      ],
      check: {
        q: "Which kind of supply lets the supplier reclaim the input VAT on its costs?",
        options: ["Exempt", "Zero-rated", "Outside the scope"],
        answer: 1,
        why: "Zero-rated supplies are taxable at 0%, so related input VAT is reclaimable; exempt supplies give no reclaim."
      }
    },
    f2d: {
      cap: "Blocked VAT, bad debts",
      tldr: "Input VAT on UK customer entertaining and on cars with private use cannot be reclaimed; VAT on debts over six months old can be.",
      icon: "lock",
      points: [
        { h: "Business entertaining", t: "Input VAT on entertaining **customers and suppliers** is not reclaimable. Entertaining **staff** is reclaimable." },
        { h: "Cars", t: "Input VAT on buying a car is not reclaimable unless the car is used **only for business** (a pool car, a driving school car). Vans and lorries are reclaimable." },
        { h: "Leased cars", t: "If a leased car has any private use, **50%** of the input VAT on the lease is irrecoverable." },
        { h: "Car running costs", t: "VAT on **repairs and maintenance** is reclaimable in full if there is some business use. Fuel VAT is reclaimable, with output VAT on a fuel scale charge for private fuel." },
        { h: "Non-business use", t: "Input VAT on goods or services not used for the business, such as the owner's personal items, is not reclaimable." },
        { h: "Bad debt relief", t: "A trader can reclaim output VAT paid on a debt if the debt is **over 6 months** past its **due date** for payment and has been **written off** in its records." },
        { h: "Time limits", t: "Input VAT and bad debt relief must be claimed within **4 years**; a VAT invoice is needed as evidence." }
      ],
      visual: {
        kind: "compare", title: "Can the input VAT be reclaimed?",
        cols: ["Reclaimable", "Not reclaimable"],
        rows: [
          { h: "Entertaining", cells: ["Staff events", "Customers and suppliers"] },
          { h: "Buying a vehicle", cells: ["Vans; cars only for business", "Cars with any private use"] },
          { h: "Leasing a car", cells: ["50% if private use", "The other 50%"] },
          { h: "Running a car", cells: ["Repairs in full; fuel", "Nothing for business use"] },
          { h: "Unpaid debts", cells: ["Over 6 months past due, written off", "Newer debts"] }
        ]
      },
      terms: [
        { t: "Irrecoverable input VAT", d: "VAT on purchases that the law does not allow a registered trader to reclaim, such as on customer entertaining." },
        { t: "Bad debt relief", d: "A reclaim of output VAT already paid on a sale whose debt is more than six months overdue and written off." },
        { t: "Pool car", d: "A car available to employees for business only, not kept at home, whose input VAT can be reclaimed." }
      ],
      example: {
        scenario: "Eskavia Print Ltd's quarter includes, excluding VAT: entertaining customers £1,200; a staff party £900; a car for a salesman who uses it privately £18,000; a van £22,000; repairs to the salesman's car £500; stationery £300.",
        steps: [
          "Customer entertaining and the car: not reclaimable.",
          "Staff party £900 x 20% = £180; van £22,000 x 20% = £4,400.",
          "Car repairs £500 x 20% = £100; stationery £300 x 20% = £60.",
          "Reclaimable input VAT = £180 + £4,400 + £100 + £60 = £4,740."
        ],
        answer: "Eskavia can reclaim £4,740 of the input VAT."
      },
      traps: [
        { wrong: "All entertaining VAT is blocked.", right: "Staff entertaining is reclaimable." },
        { wrong: "Private use of a car blocks VAT on its repairs.", right: "Repairs are reclaimable in full if there is some business use." },
        { wrong: "Bad debt relief runs from the invoice date.", right: "Six months from the date payment was due." },
        { wrong: "The customer must be insolvent for bad debt relief.", right: "The debt need only be over six months overdue and written off." }
      ],
      check: {
        q: "Is input VAT on a van used in the business reclaimable?",
        options: ["Yes", "No, as for cars", "Only 50% of it"],
        answer: 0,
        why: "The block applies to cars; VAT on vans used in the business is reclaimable."
      }
    },
    f2e: {
      cap: "Going concerns",
      tldr: "Selling a business as a going concern to a buyer who carries it on and is VAT-registered is outside VAT: no VAT is charged.",
      icon: "handshake",
      points: [
        { h: "Outside the scope", t: "The transfer of a business as a **going concern** (TOGC) is not a supply for VAT, so **no output VAT** is charged on the assets." },
        { h: "Same business", t: "The buyer must use the assets to carry on the **same kind of business** as the seller." },
        { h: "Buyer registered", t: "The buyer must be VAT-registered, or **become liable** to register, as a result of the transfer." },
        { h: "A whole or a part", t: "A whole business, or a **part that can operate on its own**, can be a TOGC; a sale of assets alone, such as a van, cannot." },
        { h: "No break", t: "There must be **no significant break** in trading before the buyer carries on." },
        { h: "If it fails", t: "If the conditions are not met, the seller must charge VAT on the standard-rated assets sold, such as fixtures and inventory." },
        { h: "Registration", t: "The seller deregisters (no deregistration VAT on assets transferred as a TOGC) and the buyer may take over the seller's **VAT registration number**." }
      ],
      visual: {
        kind: "flow", title: "Is it a transfer of a going concern?",
        steps: [
          { h: "A business or separate part?", t: "Not just odd assets" },
          { h: "Same kind of business?", t: "Buyer carries it on" },
          { h: "Buyer VAT-registered?", t: "Or must register as a result" },
          { h: "No significant break?", t: "Then no VAT on the sale" }
        ]
      },
      terms: [
        { t: "Transfer of a going concern", d: "The sale of a business, or a separate part of one, that the buyer carries on, treated as outside the scope of VAT." },
        { t: "Outside the scope", d: "A transaction that is not a supply for VAT at all, so no VAT is charged and none is counted in turnover." }
      ],
      example: {
        scenario: "Kira Lowe sells her bakery, with fixtures of £30,000 and inventory of £12,000 (VAT-exclusive), to Lucas Oyelaran, who is VAT-registered and runs it as a bakery from the next day.",
        steps: [
          "A whole business is sold.",
          "Lucas carries on the same kind of business with no break.",
          "Lucas is VAT-registered.",
          "So it is a TOGC: no VAT is charged. Had Lucas turned the premises into a gift shop, Kira would charge £42,000 x 20% = £8,400."
        ],
        answer: "The sale is a TOGC, so no VAT is charged on the £42,000 of assets."
      },
      traps: [
        { wrong: "A TOGC is zero-rated.", right: "It is outside the scope of VAT altogether." },
        { wrong: "Any sale of a whole set of assets is a TOGC.", right: "The buyer must carry on the same kind of business." },
        { wrong: "The buyer need not be registered.", right: "The buyer must be or become VAT-registered." }
      ],
      check: {
        q: "A VAT-registered buyer acquires a shop and runs the same shop. What VAT does the seller charge on the assets?",
        options: ["20%", "None", "0%, as a zero-rated supply"],
        answer: 1,
        why: "It is a transfer of a going concern, which is not a supply for VAT."
      }
    },
    f2f: {
      cap: "VAT penalties",
      tldr: "Late returns earn points up to a £200 penalty; late payment costs 3%, then 6% and a daily penalty, plus interest at 8.5%.",
      icon: "warning",
      points: [
        { h: "Points for late returns", t: "Each late return earns **one point**. At the threshold (**4** for quarterly returns, 2 annual, 5 monthly), a **£200** penalty is charged, and £200 for each later late return." },
        { h: "Losing points", t: "Below the threshold a point expires after **24 months**. At it, points reset only after **12 months** of on-time returns (quarterly) with all earlier returns filed." },
        { h: "Late payment penalty", t: "Paid within **15 days**: none. **16-30 days**: 3% of the VAT unpaid at day 15. **Over 30 days**: a further 3% of the VAT unpaid at day 30, plus a daily penalty at **10% a year**." },
        { h: "Late payment interest", t: "Interest at **8.5%** a year runs on late VAT from the due date to the date of payment." },
        { h: "Repayment interest", t: "HMRC pays interest at **3.5%** on VAT repaid late." },
        { h: "Errors", t: "An inaccurate return can bring a penalty of a percentage of the VAT lost: careless up to **30%**, deliberate up to 70%, deliberate and concealed up to 100%, reduced for disclosure." }
      ],
      visual: {
        kind: "compare", title: "Late payment penalties",
        cols: ["Paid", "Penalty"],
        rows: [
          { h: "Days 1-15", cells: ["Up to 15 days late", "None"] },
          { h: "Days 16-30", cells: ["16 to 30 days late", "3% of VAT unpaid at day 15"] },
          { h: "Day 31 on", cells: ["Over 30 days late", "6% in total, plus 10% a year daily"] },
          { h: "Interest", cells: ["Any day late", "8.5% a year from the due date"] }
        ]
      },
      terms: [
        { t: "Penalty point", d: "A mark given for each late VAT return; reaching the threshold brings a fixed £200 penalty." },
        { t: "Late payment penalty", d: "A penalty on VAT paid more than 15 days after it was due, rising after 30 days." },
        { t: "Late payment interest", d: "Interest charged on VAT paid late, from the due date until payment." }
      ],
      example: {
        scenario: "Brovanti Tiling Ltd owes VAT of £40,000 due on 7 February 2026. It pays nothing until 25 days after the due date, then pays in full.",
        steps: [
          "Paid within 30 days but after day 15: first penalty only.",
          "VAT unpaid at day 15 = £40,000.",
          "Penalty = £40,000 x 3% = £1,200.",
          "Interest at 8.5% a year also runs for the 25 days late: £40,000 x 8.5% x 25/365 = £233."
        ],
        answer: "Brovanti pays a late payment penalty of £1,200, plus interest of £233."
      },
      traps: [
        { wrong: "A first late return brings a penalty.", right: "It earns a point; money is charged only at the threshold." },
        { wrong: "The 3% penalty runs from day 1.", right: "Nothing is charged if paid within 15 days." },
        { wrong: "The penalty is on the whole VAT due, whatever was paid.", right: "It is on the amount still unpaid at day 15 (and day 30)." }
      ],
      check: {
        q: "How many points bring a £200 penalty for a business filing quarterly VAT returns?",
        options: ["2", "4", "5"],
        answer: 1,
        why: "The points threshold is 4 for quarterly returns (2 for annual and 5 for monthly)."
      }
    },
    f2g: {
      cap: "Trading abroad",
      tldr: "Exports of goods are zero-rated; import VAT can be accounted for on the return; B2B services follow the customer, with a reverse charge.",
      icon: "globe",
      points: [
        { h: "Exports of goods", t: "Goods sent to a customer **outside the UK**, in the EU or elsewhere, are **zero-rated**, if the trader holds evidence of export (normally within 3 months)." },
        { h: "Imports of goods", t: "VAT is due on goods brought into the UK, at the rate for that kind of goods, as if supplied in the UK." },
        { h: "Postponed accounting", t: "With **postponed VAT accounting**, the importer shows import VAT as **output VAT** and as **input VAT** on the same return: no cash at the border, and a nil net cost if fully taxable." },
        { h: "Services: business customers", t: "Business-to-business services are supplied **where the customer belongs**. A UK business buying from abroad accounts for VAT by the **reverse charge**." },
        { h: "The reverse charge", t: "The UK customer adds output VAT on the service to its return and reclaims the same amount as input VAT, so a fully taxable business pays nothing net." },
        { h: "Services to overseas businesses", t: "Services a UK business supplies to an overseas business customer are **outside the scope** of UK VAT." },
        { h: "The EU after Brexit", t: "Trade with the EU (Northern Ireland aside) is treated like trade with any other country." }
      ],
      visual: {
        kind: "compare", title: "Cross-border VAT",
        cols: ["Goods", "Services to businesses"],
        rows: [
          { h: "Selling abroad", cells: ["Exports zero-rated", "Outside the scope of UK VAT"] },
          { h: "Buying from abroad", cells: ["Import VAT, postponed on the return", "Reverse charge on the return"] },
          { h: "Net cost if fully taxable", cells: ["Nil", "Nil"] }
        ]
      },
      terms: [
        { t: "Postponed VAT accounting", d: "Accounting for import VAT on the VAT return, as output and input VAT, instead of paying it when the goods arrive." },
        { t: "Reverse charge", d: "The rule under which a UK business customer, not the overseas supplier, accounts for VAT on services bought from abroad." },
        { t: "Place of supply", d: "The country in which a supply is treated as made, which decides whose VAT applies." }
      ],
      example: {
        scenario: "Corvalli Tools Ltd, fully taxable, makes UK standard-rated sales of £90,000 in a quarter, imports goods valued at £25,000 using postponed accounting, and buys £35,000 of UK supplies. Figures exclude VAT.",
        steps: [
          "Output VAT: sales £90,000 x 20% = £18,000, plus import VAT £25,000 x 20% = £5,000: £23,000.",
          "Input VAT: UK purchases £7,000, plus the same import VAT of £5,000: £12,000.",
          "VAT payable = £23,000 - £12,000 = £11,000.",
          "The import adds nothing net, and no cash was paid at the border."
        ],
        answer: "Corvalli pays £11,000; the import VAT cancels out on the return."
      },
      traps: [
        { wrong: "Exports are exempt.", right: "They are zero-rated, so input VAT stays reclaimable." },
        { wrong: "Postponed accounting means no import VAT.", right: "It is accounted for and reclaimed on the same return." },
        { wrong: "The overseas supplier charges UK VAT on services.", right: "The UK business customer applies the reverse charge." },
        { wrong: "Sales to the EU are still intra-EU supplies.", right: "Since Brexit they are exports like any other." }
      ],
      check: {
        q: "A UK company sells goods to a customer in Canada and holds proof of export. What VAT applies?",
        options: ["Standard-rated", "Zero-rated", "Exempt"],
        answer: 1,
        why: "Exports of goods outside the UK are zero-rated."
      }
    }
  },
  questions: [
    // f2a: VAT returns
    {
      id: "f2a-01", o: "f2a", type: "num", marks: 2, diff: 1,
      stem: "Garvenzi Dyes Ltd made standard-rated sales of £84,000 and zero-rated sales of £16,000 in the quarter to 31 March 2026. Its standard-rated purchases and expenses, all reclaimable, were £39,000. All figures exclude VAT. What VAT is payable for the quarter? Give your answer to the nearest £.",
      answer: { value: 9000, dp: 0, unit: "£" },
      steps: [
        "Output VAT = £84,000 x 20% = £16,800 (zero-rated sales add nothing).",
        "Input VAT = £39,000 x 20% = £7,800.",
        "VAT payable = £16,800 - £7,800 = £9,000."
      ],
      why: "VAT payable is output VAT on standard-rated supplies less reclaimable input VAT; zero-rated supplies are taxable at 0%.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-02", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Harvessa Gifts, a retailer, had sales of £54,000 including VAT in its quarter, all standard-rated, and standard-rated purchases of £21,600 including VAT. What VAT is payable for the quarter?",
      options: ["£6,480", "£9,000", "£5,400", "£3,600"],
      answer: 2,
      wrong: { 0: "This takes 20% of VAT-inclusive figures; the VAT in an inclusive price is 1/6.", 1: "This is output VAT alone, before deducting input VAT.", 3: "This is the input VAT alone." },
      why: "Output VAT = £54,000 x 1/6 = £9,000; input VAT = £21,600 x 1/6 = £3,600; VAT payable = £5,400.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-03", o: "f2a", type: "mc", marks: 2, diff: 1,
      stem: "Ivarno Joinery Ltd's VAT quarter ends on 31 March 2026. By what date must it file the return and pay the VAT?",
      options: ["30 April 2026", "7 April 2026", "31 May 2026", "7 May 2026"],
      answer: 3,
      wrong: { 0: "This allows one month only; the deadline is one month and seven days.", 1: "This allows seven days only.", 2: "This allows two months." },
      why: "VAT returns are filed, and VAT paid, one month and seven days after the end of the return period.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-04", o: "f2a", type: "mc", marks: 2, diff: 1,
      stem: "For how long must Kenvaria Ltd keep its VAT records, including copies of the invoices it issues?",
      options: ["6 years", "4 years", "12 months after the return", "Until the next VAT inspection"],
      answer: 0,
      wrong: { 1: "Four years is the time limit for claims, not for keeping records.", 2: "Records must be kept much longer than a year.", 3: "There is a fixed period, not one tied to an inspection." },
      why: "VAT records must normally be kept for six years.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-05", o: "f2a", type: "mc", marks: 2, diff: 1,
      stem: "Larvezo Electrical Ltd is VAT-registered with turnover of £120,000. Under Making Tax Digital, which statement is correct?",
      options: [
        "It may file paper returns as its turnover is under £150,000",
        "It files digitally only if it chooses to",
        "It must file monthly returns",
        "Digital records and software filing are required"
      ],
      answer: 3,
      wrong: { 0: "There is no turnover exemption; all VAT-registered businesses are within Making Tax Digital.", 1: "Digital records and filing are compulsory, not a choice.", 2: "Making Tax Digital does not change the return period." },
      why: "All VAT-registered businesses must keep digital VAT records and file returns through Making Tax Digital compatible software.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-06", o: "f2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about VAT returns are correct?",
      options: [
        "A trader that is usually due repayments may choose to file monthly returns",
        "Returns are normally made each quarter",
        "VAT is paid two months after the end of the quarter",
        "A trader with VAT repayable must wait until its annual return to be repaid",
        "Returns are due 30 days after the end of each quarter"
      ],
      answer: [0, 1],
      wrong: { 2: "Payment is due one month and seven days after the period ends.", 3: "Repayments are made for each return period.", 4: "The deadline is one month and seven days, not 30 days." },
      why: "VAT returns are normally quarterly, and repayment traders may opt for monthly returns to improve cash flow.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-07", o: "f2a", type: "num", marks: 2, diff: 2,
      stem: "Medzora Fabrics Ltd has turnover of £2,400,000 a year (the figure on its VAT return). It finds a careless net error in an earlier return. What is the largest net error it could correct on its next VAT return instead of making a separate disclosure? Give your answer to the nearest £.",
      answer: { value: 24000, dp: 0, unit: "£" },
      steps: [
        "1% of turnover = £2,400,000 x 1% = £24,000.",
        "The limit is the greater of £10,000 and 1% of turnover, capped at £50,000.",
        "Limit = £24,000."
      ],
      why: "Errors that are not deliberate can be corrected on the next return if the net error is no more than the greater of £10,000 and 1% of turnover, up to £50,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-08", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Nivaldo Engineering Ltd, with turnover of £600,000 a year, finds it understated output VAT by £8,000 in an earlier quarter through carelessness. How can it correct the error?",
      options: [
        "It must disclose it separately to HMRC, as it exceeds 1% of turnover",
        "It can correct it on its next VAT return",
        "It must wait for HMRC to raise an assessment",
        "It can correct it only on its annual accounts"
      ],
      answer: 1,
      wrong: { 0: "1% of turnover is £6,000, but the limit is the greater of that and £10,000.", 2: "The trader should correct the error itself; waiting would make the disclosure prompted, not unprompted.", 3: "VAT errors are corrected through VAT returns or a disclosure, not the accounts." },
      why: "The limit is the greater of £10,000 and £6,000 (1% of turnover), so an £8,000 careless error can go on the next return.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-09", o: "f2a", type: "mc", marks: 2, diff: 3,
      stem: "Orvenzi Freight Ltd, with turnover of £7,000,000 a year, discovers a careless net underpayment of £55,000 of VAT in earlier returns. How must it be corrected?",
      options: [
        "On the next VAT return, as it is under 1% of turnover",
        "On the next VAT return, as the error was not deliberate",
        "By separate disclosure, as it exceeds £50,000",
        "By amending the original returns online without telling HMRC"
      ],
      answer: 2,
      wrong: { 0: "1% of turnover is £70,000, but the limit is capped at £50,000.", 1: "Only errors within the limit can go on the next return, deliberate or not.", 3: "An error above the limit must be disclosed to HMRC." },
      why: "1% of turnover would be £70,000, but the limit is capped at £50,000; £55,000 exceeds it, so it must be disclosed separately.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-10", o: "f2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about VAT administration true or false?",
      rows: [
        "VAT payable is output VAT less reclaimable input VAT.",
        "A VAT return for the quarter to 30 June is due by 31 July.",
        "If input VAT exceeds output VAT, HMRC repays the difference.",
        "Zero-rated sales are left off the VAT return."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The return nets output and input VAT, and a surplus of input VAT is repaid. The deadline is one month and seven days (7 August). Zero-rated sales are taxable supplies and are shown on the return.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-11", o: "f2a", type: "num", marks: 2, diff: 2,
      stem: "Penvaro Exports Ltd made zero-rated export sales of £120,000 and standard-rated UK sales of £5,000 in its quarter. Its standard-rated purchases, all reclaimable, were £48,000. All figures exclude VAT. What VAT is repayable to Penvaro for the quarter? Give your answer to the nearest £.",
      answer: { value: 8600, dp: 0, unit: "£" },
      steps: [
        "Output VAT = £5,000 x 20% = £1,000.",
        "Input VAT = £48,000 x 20% = £9,600.",
        "Repayable = £9,600 - £1,000 = £8,600."
      ],
      why: "A business making mainly zero-rated supplies reclaims input VAT in full, so input VAT exceeds output VAT and HMRC repays the difference.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-12", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) A trader that is regularly due VAT repayments may choose to file monthly returns. (2) VAT due for a quarter must be paid by the same date as the return is due. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: payment and filing share the deadline.", 1: "Statement 1 is also correct: monthly returns help repayment traders.", 3: "Both statements are correct." },
      why: "Repayment traders may opt for monthly returns, and VAT is paid electronically by the same deadline as the return, one month and seven days after the period.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-13", o: "f2a", type: "mc", marks: 2, diff: 1,
      stem: "A VAT-registered business must file its VAT return and pay its VAT within ________ of the end of each return period. Which words correctly complete this sentence?",
      options: ["one month and seven days", "30 days", "two months", "nine months and seven days"],
      answer: 0,
      wrong: { 1: "30 days is the time for notifying a liability to register.", 2: "Two months is the deadline for the annual accounting scheme's return.", 3: "This mixes up the corporation tax due date of nine months and one day." },
      why: "Returns and payment are due one month and seven days after the end of the period.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-14", o: "f2a", type: "num", marks: 2, diff: 2,
      stem: "Quantavia Trading made standard-rated sales of £36,000 including VAT to the public and £20,000 excluding VAT to businesses in its quarter, as well as zero-rated sales of £8,000. What is its output VAT for the quarter? Give your answer to the nearest £.",
      answer: { value: 10000, dp: 0, unit: "£" },
      steps: [
        "VAT-inclusive sales: £36,000 x 1/6 = £6,000.",
        "VAT-exclusive sales: £20,000 x 20% = £4,000.",
        "Zero-rated sales: nil. Output VAT = £10,000."
      ],
      why: "VAT is 1/6 of a VAT-inclusive amount and 20% of a VAT-exclusive one; zero-rated sales add no output VAT.",
      rev: ['solve', 'fact']
    },
    // f2b: tax point and invoices
    {
      id: "f2b-01", o: "f2b", type: "mc", marks: 2, diff: 1,
      stem: "Holvenza Ceramics delivered goods on 10 March 2026, issued an invoice on 20 March 2026 and was paid on 15 April 2026. What is the tax point?",
      options: ["10 March 2026", "15 April 2026", "20 March 2026", "31 March 2026"],
      answer: 2,
      wrong: { 0: "This is the basic tax point, but an invoice within 14 days after it replaces it.", 1: "Payment counts only if it comes before the basic tax point.", 3: "The tax point is a transaction date, not the end of the VAT period." },
      why: "An invoice issued within 14 days after the basic tax point (delivery) becomes the actual tax point.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-02", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Ilzavo Ltd delivered goods on 3 June 2025, issued the invoice on 25 June 2025 and was paid on 30 July 2025. What is the tax point?",
      options: ["3 June 2025", "25 June 2025", "30 July 2025", "17 June 2025"],
      answer: 0,
      wrong: { 1: "The invoice came 22 days after delivery, outside the 14-day rule.", 2: "Payment after the basic tax point does not change it.", 3: "This is 14 days after delivery, which is a deadline, not a tax point." },
      why: "The invoice was issued more than 14 days after delivery, so the basic tax point, the date of delivery, stands.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-03", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Juvarra Kitchens received a 10% deposit on 1 February 2026 for a kitchen delivered on 15 February 2026. It issued an invoice for the balance on 20 February 2026 and was paid on 10 March 2026. What are the tax points?",
      options: [
        "1 February for the whole price",
        "15 February for the deposit and the balance",
        "1 February for the deposit; 15 February for the balance",
        "1 February for the deposit; 20 February for the balance"
      ],
      answer: 3,
      wrong: { 0: "The deposit's tax point covers only the deposit, not the balance.", 1: "The deposit has its own, earlier tax point when it was received.", 2: "The balance was invoiced within 14 days of delivery, so the invoice date, not delivery, is its tax point." },
      why: "A deposit has its own tax point on receipt. For the balance, the invoice on 20 February came within 14 days of delivery, so it is the tax point.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-04", o: "f2b", type: "mc", marks: 2, diff: 1,
      stem: "Kelzaro Ltd issued an invoice on 5 March 2026, delivered the goods on 12 March 2026 and was paid on 30 March 2026. What is the tax point?",
      options: ["12 March 2026", "30 March 2026", "19 March 2026", "5 March 2026"],
      answer: 3,
      wrong: { 0: "Delivery is the basic tax point, but an earlier invoice replaces it.", 1: "Payment came after both the invoice and delivery.", 2: "This is 14 days after the invoice and has no meaning for the tax point." },
      why: "An invoice issued before the basic tax point becomes the actual tax point.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-05", o: "f2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following must appear on a full VAT invoice for a UK supply?",
      options: [
        "The supplier's VAT registration number",
        "The customer's VAT registration number",
        "The rate of VAT and the amount of VAT charged",
        "The supplier's bank account details",
        "The date by which the customer must pay"
      ],
      answer: [0, 2],
      wrong: { 1: "A UK VAT invoice shows the supplier's number, not the customer's.", 3: "Bank details are commercial information, not a VAT requirement.", 4: "Payment terms are not required on a VAT invoice." },
      why: "A VAT invoice must show, among other things, the supplier's name, address and VAT number, the rate of VAT and the VAT charged.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-06", o: "f2b", type: "mc", marks: 2, diff: 1,
      stem: "Luvessa Café, a VAT-registered retailer, may issue a less detailed (simplified) VAT invoice for a supply whose VAT-inclusive value is not more than ________. Which amount correctly completes this sentence?",
      options: ["£250", "£1,000", "£100", "£500"],
      answer: 0,
      wrong: { 1: "£1,000 is the de minimis for VAT on deregistration, not an invoice limit.", 2: "The limit is higher than £100.", 3: "The limit is lower than £500." },
      why: "A retailer may issue a less detailed VAT invoice for a supply of £250 or less including VAT.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-07", o: "f2b", type: "mc", marks: 2, diff: 1,
      stem: "Mirvanto Ltd made a standard-rated supply to a VAT-registered customer with a tax point of 4 May 2026. By what date must it issue the VAT invoice?",
      options: ["18 May 2026", "3 June 2026", "4 November 2026", "7 June 2026"],
      answer: 1,
      wrong: { 0: "Fourteen days is the rule for an invoice to become the tax point, not the deadline for issuing it.", 2: "Six months is the bad debt relief period.", 3: "One month and seven days is the return deadline." },
      why: "A VAT invoice must be issued within 30 days of the tax point.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-08", o: "f2b", type: "match", marks: 2, diff: 2,
      stem: "For each supply of goods by Nevarzo Ltd, which date is the tax point?",
      rows: [
        "Delivered 2 April, invoiced 10 April, paid 2 May",
        "Delivered 2 April, invoiced 25 April, paid 2 May",
        "Paid in full 28 March, delivered 2 April, invoiced 3 April",
        "Invoiced 30 March, delivered 2 April, paid 20 April"
      ],
      cols: ["Delivery date", "Invoice date", "Payment date"],
      answer: [1, 0, 2, 1],
      why: "An invoice within 14 days after delivery is the tax point (10 April). An invoice 23 days later leaves delivery as the tax point. An earlier payment or an earlier invoice is the tax point.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-09", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Orzavia Crafts sent goods to a shop on sale or return on 1 July 2025. The shop adopted them on 15 March 2026; no invoice or payment was made before then. What is the basic tax point?",
      options: ["1 July 2025", "15 March 2026", "1 July 2026", "29 March 2026"],
      answer: 1,
      wrong: { 0: "Goods on sale or return are not supplied when sent.", 2: "Twelve months after sending applies only if the goods are not adopted earlier.", 3: "This is 14 days after adoption and has no effect without an invoice." },
      why: "For sale or return the basic tax point is the earlier of adoption by the customer and 12 months after the goods were sent: 15 March 2026.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-10", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Pentavra Ltd supplies cleaning services to a client continuously, billed quarterly. What is the tax point for each part of the supply?",
      options: [
        "The last day of each VAT quarter in which work is done",
        "The date the contract for the services was signed",
        "The earlier of each invoice and each payment",
        "The date on which all the services end"
      ],
      answer: 2,
      wrong: { 0: "VAT quarter ends do not set tax points.", 1: "The contract date is not a supply date.", 3: "Continuous services have tax points throughout, not only at the end." },
      why: "For continuous supplies of services the tax point is the earlier of the date each invoice is issued and the date each payment is received.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-11", o: "f2b", type: "mc", marks: 2, diff: 1,
      stem: "Why does the tax point of a supply matter?",
      options: [
        "It decides whether the supply is standard-rated or zero-rated",
        "It decides which VAT return the output VAT belongs to",
        "It decides who must pay the VAT",
        "It decides whether a VAT invoice is needed"
      ],
      answer: 1,
      wrong: { 0: "The rate depends on the kind of goods or services, not the date.", 2: "The supplier always accounts for output VAT on a UK supply.", 3: "The need for an invoice depends on the customer being VAT-registered." },
      why: "The tax point is the time of supply, which fixes the VAT period in which the output VAT is accounted for (and the rate if a rate changes).",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-12", o: "f2b", type: "num", marks: 2, diff: 3,
      stem: "Quinzella Ltd's VAT quarter ends on 31 March 2026. Using the transactions below, what output VAT belongs to that quarter? Give your answer to the nearest £.",
      table: { caption: "Quinzella Ltd: standard-rated transactions", head: ["Transaction", "Amount"], rows: [["Deposit received 25 March for goods delivered 5 April", "£1,200 incl. VAT"], ["Goods delivered 28 March, invoiced 8 April", "£5,000 excl. VAT"], ["Goods delivered 10 March, invoiced 30 March", "£3,000 excl. VAT"], ["Goods delivered 2 March, invoiced 20 March", "£2,000 excl. VAT"]] },
      answer: { value: 1200, dp: 0, unit: "£" },
      steps: [
        "Deposit: tax point on receipt, 25 March: £1,200 x 1/6 = £200.",
        "Delivered 28 March, invoiced 8 April (within 14 days): tax point 8 April, next quarter.",
        "Delivered 10 March, invoiced 30 March (20 days later): tax point 10 March: £600.",
        "Delivered 2 March, invoiced 20 March (18 days later): tax point 2 March: £400. Total £1,200."
      ],
      why: "Each supply goes in the quarter of its tax point: deposits on receipt, invoices within 14 days after delivery move it to the invoice date, later invoices leave the delivery date.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-13", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about VAT invoices. (1) A full VAT invoice shows the customer's name and address. (2) A less detailed invoice may be issued for any supply under £1,000. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the limit for a less detailed invoice is £250.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct." },
      why: "A full VAT invoice includes the customer's name and address; a less detailed invoice is allowed only for retail supplies of £250 or less including VAT.",
      rev: ['solve', 'fact']
    },
    // f2c: values, discounts and rates
    {
      id: "f2c-01", o: "f2c", type: "num", marks: 2, diff: 2,
      stem: "Iovanta Mills invoiced goods of £2,000, excluding VAT, offering a 4% discount for payment within 14 days. The customer paid within 14 days. What output VAT is due on the supply? Give your answer to the nearest £.",
      answer: { value: 384, dp: 0, unit: "£" },
      steps: [
        "Amount actually paid for the goods = £2,000 x 96% = £1,920.",
        "Output VAT = £1,920 x 20% = £384."
      ],
      why: "VAT on a supply with a prompt payment discount is charged on the amount the customer actually pays.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-02", o: "f2c", type: "mc", marks: 2, diff: 1,
      stem: "Jazelli Supplies sells goods with a list price of £5,000, excluding VAT, to a trade customer, giving a 10% trade discount. What output VAT is charged?",
      options: ["£1,000", "£750", "£833", "£900"],
      answer: 3,
      wrong: { 0: "This charges VAT on the list price before the trade discount.", 1: "This takes 1/6 of the discounted price, but it is VAT-exclusive.", 2: "This takes 1/6 of the list price, which is VAT-exclusive and before discount." },
      why: "VAT is charged on the discounted price: £5,000 x 90% = £4,500, and £4,500 x 20% = £900.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-03", o: "f2c", type: "match", marks: 2, diff: 1,
      stem: "How is each of the following supplies treated for VAT?",
      rows: ["Children's clothing", "Insurance", "Books", "Adult clothing"],
      cols: ["Standard-rated", "Zero-rated", "Exempt"],
      answer: [1, 2, 1, 0],
      why: "Children's clothing and books are zero-rated; insurance is exempt; adult clothing is standard-rated.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-04", o: "f2c", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following supplies zero-rated or exempt?",
      rows: ["Medical care by a registered doctor", "Most food for human consumption", "Financial services", "Passenger transport by bus"],
      cols: ["Zero-rated", "Exempt"],
      answer: [1, 0, 1, 0],
      why: "Health services by registered practitioners and financial services are exempt; most food and passenger transport are zero-rated.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-05", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "Kemvoro Books Ltd sells only books (zero-rated). Lyzantra Insure Ltd sells only insurance (exempt). Which statement about their VAT is correct?",
      options: [
        "Kemvoro can register and reclaim input VAT; Lyzantra cannot",
        "Both can register and reclaim input VAT",
        "Neither can reclaim input VAT, as neither charges VAT",
        "Lyzantra can register and reclaim input VAT; Kemvoro cannot"
      ],
      answer: 0,
      wrong: { 1: "Exempt supplies are not taxable supplies, so Lyzantra cannot register or reclaim.", 2: "Zero-rated supplies are taxable at 0%, so Kemvoro can reclaim.", 3: "This reverses the two treatments." },
      why: "Zero-rated supplies are taxable supplies at 0%, so related input VAT is reclaimable; exempt supplies give no right to register or reclaim.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-06", o: "f2c", type: "num", marks: 2, diff: 2,
      stem: "During the year Marvenzo Paints Ltd gave each of 50 customers a gift of goods costing £40 and each of 20 other customers a gift costing £80. No customer received any other gift. All costs exclude VAT, and input VAT was reclaimed. What output VAT is due on the gifts? Give your answer to the nearest £.",
      answer: { value: 320, dp: 0, unit: "£" },
      steps: [
        "Gifts of £40 per person are within the £50 limit: no output VAT.",
        "Gifts of £80 per person exceed £50: output VAT on cost.",
        "Output VAT = 20 x £80 x 20% = £320."
      ],
      why: "Business gifts of goods bear output VAT on their cost when the gifts to one person in a 12-month period cost more than £50.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-07", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "Nolvara Ltd pays for all the fuel of its director's car, including private mileage, and reclaims the input VAT on it. The fuel scale charge for the car for the quarter, which includes VAT, is £408. What output VAT must Nolvara account for?",
      options: ["£408", "£82", "Nil", "£68"],
      answer: 3,
      wrong: { 0: "This is the scale charge itself, not the VAT in it.", 1: "This takes 20% of a VAT-inclusive figure; the VAT is 1/6 of it.", 2: "Private fuel provided by the business brings output VAT through the scale charge." },
      why: "The fuel scale charge is VAT-inclusive, so the output VAT is £408 x 1/6 = £68.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-08", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "Oxavella Ltd invoiced goods of £10,000, excluding VAT, offering a 5% discount for payment within 14 days. The customer paid after 30 days, without the discount. What output VAT is due?",
      options: ["£1,900", "£2,000", "£1,667", "£1,583"],
      answer: 1,
      wrong: { 0: "This charges VAT on the discounted price, but the discount was not taken.", 2: "This takes 1/6 of a VAT-exclusive price.", 3: "This takes 1/6 of the discounted price, a double mistake." },
      why: "VAT follows the amount actually paid. The customer paid the full £10,000, so VAT is £10,000 x 20% = £2,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-09", o: "f2c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following supplies are exempt from VAT?",
      options: ["Insurance", "Children's shoes", "Medical care by a doctor", "Newspapers", "Restaurant meals"],
      answer: [0, 2],
      wrong: { 1: "Children's clothing and footwear are zero-rated.", 3: "Newspapers are zero-rated.", 4: "Restaurant meals are standard-rated." },
      why: "Insurance and health services by registered practitioners are exempt supplies.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-10", o: "f2c", type: "mc", marks: 2, diff: 1,
      stem: "Pryzanta Garden Centre sells a bench for £1,440 including VAT at 20%. What is the value of the supply for VAT, excluding VAT?",
      options: ["£1,152", "£1,200", "£1,440", "£1,728"],
      answer: 1,
      wrong: { 0: "This deducts 20% of the inclusive price instead of the VAT fraction of 1/6.", 2: "This is the VAT-inclusive price.", 3: "This adds VAT on top of a price that already includes it." },
      why: "The VAT-exclusive value is 5/6 of the inclusive price: £1,440 x 5/6 = £1,200, and the VAT is £240.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-11", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) A business making only exempt supplies cannot reclaim input VAT on its costs. (2) Zero-rated supplies count towards the VAT registration limit. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: zero-rated supplies are taxable supplies.", 1: "Statement 1 is also correct: exempt supplies give no right to reclaim.", 3: "Both statements are correct." },
      why: "Exempt supplies are outside the VAT system, so input VAT is a cost. Zero-rated supplies are taxable, so they count towards the £90,000 limit.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-12", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following businesses can register for VAT and reclaim the input VAT on its costs?",
      options: ["An insurance broker", "A dental practice", "A bookseller", "A bank"],
      answer: 2,
      wrong: { 0: "Insurance broking is exempt.", 1: "Dental care by a registered dentist is exempt.", 3: "Financial services are exempt." },
      why: "Books are zero-rated: taxable at 0%, so the bookseller can register and reclaim input VAT. The others make exempt supplies.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-13", o: "f2c", type: "num", marks: 2, diff: 3,
      stem: "Quarvelli Ltd invoiced a customer £6,000 for goods, excluding VAT, less a 5% trade discount, and offered a further 2% discount for payment within 10 days. The customer paid within 10 days. What output VAT is due? Give your answer to the nearest £.",
      answer: { value: 1117, dp: 0, unit: "£" },
      steps: [
        "Price after trade discount = £6,000 x 95% = £5,700.",
        "Amount actually paid after the prompt payment discount = £5,700 x 98% = £5,586.",
        "Output VAT = £5,586 x 20% = £1,117.20, so £1,117."
      ],
      why: "VAT is charged on the price after trade discount and, where a prompt payment discount is taken, on the amount actually paid.",
      rev: ['solve', 'fact']
    },
    // f2d: irrecoverable input VAT and bad debts
    {
      id: "f2d-01", o: "f2d", type: "num", marks: 2, diff: 2,
      stem: "Juvenzo Print Ltd's expenses for its VAT quarter are below, all standard-rated and excluding VAT. How much input VAT can it reclaim? Give your answer to the nearest £.",
      table: { caption: "Juvenzo Print Ltd: expenses for the quarter (VAT-exclusive)", head: ["Expense", "£"], rows: [["Entertaining UK customers", "2,000"], ["Staff party", "1,500"], ["Car for a salesman, used privately too", "20,000"], ["Delivery van", "18,000"], ["Repairs to the salesman's car", "600"], ["Office stationery", "400"]] },
      answer: { value: 4100, dp: 0, unit: "£" },
      steps: [
        "Customer entertaining and the car with private use: not reclaimable.",
        "Staff party £1,500 x 20% = £300; van £18,000 x 20% = £3,600.",
        "Car repairs £600 x 20% = £120 (some business use); stationery £400 x 20% = £80.",
        "Reclaimable input VAT = £4,100."
      ],
      why: "VAT on customer entertaining and on buying a car with private use is blocked; staff entertaining, vans, car repairs and general costs are reclaimable.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2d-02", o: "f2d", type: "mc", marks: 2, diff: 2,
      stem: "Kestavra Ltd leases a car for its sales director at £450 a month, excluding VAT. The director also uses it privately. How much input VAT on the lease can Kestavra reclaim for a quarter?",
      options: ["£270", "£135", "Nil", "£225"],
      answer: 1,
      wrong: { 0: "This reclaims all the VAT; with private use 50% is blocked.", 2: "Leasing is not blocked in full like buying a car; half is reclaimable.", 3: "This takes 1/6 of a VAT-exclusive figure." },
      why: "Lease rentals for the quarter = £1,350, with VAT of £270. Because the car has private use, 50% is irrecoverable, leaving £135.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2d-03", o: "f2d", type: "mc", marks: 2, diff: 2,
      stem: "Lanzorra Driving School Ltd buys a new car for £24,000 plus VAT. The car is used only for driving lessons and is never available for private use. How much input VAT can it reclaim?",
      options: ["Nil", "£2,400", "£4,000", "£4,800"],
      answer: 3,
      wrong: { 0: "The block on cars does not apply to a car used only for the business, such as a driving school's.", 1: "There is no 50% restriction on buying a business-only car; that is for leased cars with private use.", 2: "This takes 1/6 of a VAT-exclusive price." },
      why: "Input VAT on a car is reclaimable when the car is used wholly for business, as for a driving school: £24,000 x 20% = £4,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2d-04", o: "f2d", type: "mc", marks: 2, diff: 3,
      stem: "Morvelza Ltd made a sale with payment due on 31 August 2025. The customer has not paid, and Morvelza wrote the debt off in its accounts in January 2026. Its VAT quarters end on 31 March, 30 June, 30 September and 31 December. In the return for which quarter can it first claim bad debt relief?",
      options: ["The quarter to 31 December 2025", "The quarter to 31 March 2026", "The quarter to 30 June 2026", "The quarter to 30 September 2026"],
      answer: 1,
      wrong: { 0: "The debt is not yet six months past its due date in that quarter.", 2: "The debt is six months overdue at the end of February 2026, so relief is available a quarter earlier.", 3: "There is no need to wait a year from the due date." },
      why: "Relief needs the debt to be over six months past its due date (after 28 February 2026) and written off, both of which are met in the quarter to 31 March 2026.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2d-05", o: "f2d", type: "num", marks: 2, diff: 2,
      stem: "Narvezzo Wholesale Ltd wrote off the three debts below in its accounts in March 2026. Each amount includes VAT at 20%, and output VAT was accounted for on each sale. How much bad debt relief can it claim in its return for the quarter to 31 March 2026? Give your answer to the nearest £.",
      table: { caption: "Narvezzo Wholesale Ltd: debts written off in March 2026", head: ["Debt", "Payment due", "£ incl. VAT"], rows: [["Customer A", "30 June 2025", "3,600"], ["Customer B", "31 December 2025", "2,400"], ["Customer C", "15 September 2025", "1,800"]] },
      answer: { value: 900, dp: 0, unit: "£" },
      steps: [
        "Customer A: over 6 months past due by 31 December 2025: £3,600 x 1/6 = £600.",
        "Customer B: only 3 months past due by 31 March 2026: no relief yet.",
        "Customer C: over 6 months past due from 15 March 2026: £1,800 x 1/6 = £300.",
        "Bad debt relief = £900."
      ],
      why: "Relief is the VAT in each debt that is more than six months past its due date and written off; the VAT in a VAT-inclusive debt is 1/6 of it.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2d-06", o: "f2d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are conditions for VAT bad debt relief?",
      options: [
        "The debt has been written off in the trader's VAT records",
        "The customer has been declared insolvent",
        "More than six months have passed since payment was due",
        "The debt is more than £1,000",
        "The customer has agreed that the debt is unpaid"
      ],
      answer: [0, 2],
      wrong: { 1: "Insolvency is not required.", 3: "There is no minimum size of debt.", 4: "The customer's agreement is not needed." },
      why: "Bad debt relief needs output VAT to have been accounted for, the debt to be over six months past its due date, and the debt to be written off.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2d-07", o: "f2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about reclaiming input VAT true or false?",
      rows: [
        "Input VAT on a party for the company's own staff is reclaimable.",
        "Input VAT on buying a car for an employee who also uses it privately is reclaimable.",
        "Input VAT on repairs to a car with some private use is reclaimable in full.",
        "Half the input VAT on leasing a car with some private use is irrecoverable."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Staff entertaining is reclaimable. Buying a car with private use is blocked. Repairs are reclaimable in full if there is business use. Leasing with private use loses 50%.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2d-08", o: "f2d", type: "mc", marks: 2, diff: 2,
      stem: "Pelzavia Motors Ltd pays for all fuel for its directors' cars, including private mileage. Which treatment of the fuel VAT is allowed?",
      options: [
        "Reclaim all fuel VAT, with no further charge",
        "Reclaim only the VAT on private fuel",
        "Reclaim 50% of the fuel VAT",
        "Reclaim all, with output VAT on scale charges"
      ],
      answer: 3,
      wrong: { 0: "Private fuel must be paid for through output VAT on the scale charge.", 1: "VAT on private fuel is the part that is not for the business.", 2: "The 50% rule applies to leasing cars, not to fuel." },
      why: "A business that pays for private fuel may reclaim all fuel VAT but must account for output VAT on the fuel scale charge (or reclaim no fuel VAT at all).",
      rev: ['solve', 'fact']
    },
    {
      id: "f2d-09", o: "f2d", type: "mc", marks: 2, diff: 1,
      stem: "Quorzella Interiors, a VAT-registered sole trader, buys a television for her own home through the business account. Can she reclaim the input VAT?",
      options: [
        "Yes, as it was paid from the business account",
        "Yes, half of it",
        "No, as it is not for business use",
        "No, but only if the television cost over £1,000"
      ],
      answer: 2,
      wrong: { 0: "How it was paid does not matter; it is for private use.", 1: "There is no business use to apportion.", 3: "Cost has nothing to do with it." },
      why: "Input VAT is reclaimable only on goods and services used for the business; a television for the owner's home is private.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2d-10", o: "f2d", type: "mc", marks: 2, diff: 1,
      stem: "Rovazzi Ltd finds a VAT invoice from two years ago on which it forgot to reclaim the input VAT. Which statement is correct?",
      options: [
        "It can no longer reclaim it",
        "It can reclaim it, as the limit is four years",
        "It can reclaim it only with HMRC's agreement after an inspection",
        "It can reclaim half of it"
      ],
      answer: 1,
      wrong: { 0: "The time limit is four years, so two years is within it.", 2: "No inspection is needed; the trader makes the claim.", 3: "The full amount is reclaimable within the time limit." },
      why: "Input VAT can be reclaimed within four years of the end of the period in which it should have been claimed.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2d-11", o: "f2d", type: "num", marks: 2, diff: 2,
      stem: "Sedvaro Design paid the costs below in its VAT quarter; each amount includes VAT at 20%. How much input VAT can it reclaim? Give your answer to the nearest £.",
      table: { caption: "Sedvaro Design: costs (VAT-inclusive)", head: ["Cost", "£"], rows: [["Staff summer lunch", "1,080"], ["Hospitality for a UK client", "1,440"], ["Repairs to a car owned by the business and used by an employee for business and private journeys", "720"], ["Laptop for the owner's children", "960"]] },
      answer: { value: 300, dp: 0, unit: "£" },
      steps: [
        "Staff lunch: reclaimable: £1,080 x 1/6 = £180.",
        "Client hospitality: business entertaining, blocked.",
        "Car repairs: the car has some business use, so the VAT is reclaimable in full: £720 x 1/6 = £120.",
        "Children's laptop: not for the business, blocked. Total £300."
      ],
      why: "Staff entertaining and car repairs with business use are reclaimable; customer entertaining and private purchases are not. The VAT is 1/6 of each inclusive amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2d-12", o: "f2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about VAT bad debt relief. (1) The relief is claimed by adding the VAT to input VAT on the trader's return. (2) The debt must be more than 12 months old. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the debt must be more than six months past its due date.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct." },
      why: "Bad debt relief is claimed as input VAT on the return once the debt is more than six months overdue and written off.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2d-13", o: "f2d", type: "mc", marks: 2, diff: 1,
      stem: "Trevazzo Ltd, which makes only standard-rated supplies, incurred the costs below. On which is the input VAT NOT reclaimable?",
      options: ["A dinner for UK customers", "A van for deliveries", "The staff Christmas party", "Fuel for business journeys"],
      answer: 0,
      wrong: { 1: "Vans used in the business carry reclaimable VAT.", 2: "Staff entertaining is reclaimable.", 3: "Fuel for business journeys is reclaimable." },
      why: "Input VAT on business entertaining of customers is blocked; the other costs are reclaimable business expenses.",
      rev: ['solve', 'fact']
    },
    // f2e: transfer of a going concern
    {
      id: "f2e-01", o: "f2e", type: "mc", marks: 2, diff: 1,
      stem: "Kira Lowe sells her bakery to Lucas Oyelaran, who is VAT-registered and runs it as a bakery from the next day. What VAT does Kira charge on the fixtures and inventory sold?",
      options: ["Standard-rated VAT at 20% on all the assets", "Zero-rated VAT at 0%", "None: the sale is outside the scope of VAT", "Exempt, so Kira loses her input VAT"],
      answer: 2,
      wrong: { 0: "A transfer of a going concern is not a supply, so no VAT is charged.", 1: "A TOGC is not a zero-rated supply; it is not a supply at all.", 3: "A TOGC is not an exempt supply." },
      why: "A business sold as a going concern to a VAT-registered buyer who carries on the same business is outside the scope of VAT.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2e-02", o: "f2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are conditions for the sale of a business to be a transfer of a going concern for VAT?",
      options: [
        "The buyer uses the assets to carry on the same kind of business",
        "The buyer pays the full price in cash",
        "The buyer is, or becomes, VAT-registered",
        "The seller has been registered for at least five years",
        "Every asset is sold at market value"
      ],
      answer: [0, 2],
      wrong: { 1: "How the price is paid is not a condition.", 3: "There is no minimum period of registration.", 4: "The value placed on assets does not decide whether it is a TOGC." },
      why: "A TOGC needs a business (or separate part) transferred, carried on in the same kind of business by a buyer who is or becomes VAT-registered, with no significant break.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2e-03", o: "f2e", type: "num", marks: 2, diff: 2,
      stem: "Amara Osei, who is VAT-registered, sells the fixtures and equipment of her hardware shop to Maeve North, who will use the premises to run a café. The fixtures are valued at £26,000 and the equipment at £9,000, both standard-rated and excluding VAT. What output VAT must Amara charge? Give your answer to the nearest £.",
      answer: { value: 7000, dp: 0, unit: "£" },
      steps: [
        "Maeve will not carry on the same kind of business, so this is not a TOGC.",
        "Amara must charge VAT on the standard-rated assets: (£26,000 + £9,000) x 20% = £7,000."
      ],
      why: "Without the same kind of business being carried on, the sale is an ordinary sale of assets, and output VAT is due on them.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2e-04", o: "f2e", type: "mc", marks: 2, diff: 2,
      stem: "Nico Rossi sells his VAT-registered printing business as a going concern to Opal Chaudhry, who is not registered and whose turnover from the business will be £150,000 a year. Which statement is correct?",
      options: [
        "It can be a TOGC: Opal must register as a result",
        "The sale cannot be a TOGC because Opal is not registered",
        "Nico must charge VAT because he is deregistering",
        "Opal must pay VAT on the assets and reclaim it later"
      ],
      answer: 0,
      wrong: { 1: "The buyer need only be registered or become liable to register as a result of the transfer.", 2: "No deregistration VAT arises on assets transferred as a TOGC.", 3: "If the conditions are met, no VAT is charged at all." },
      why: "Taking over a business with turnover above £90,000 makes Opal liable to register, which meets the TOGC condition, so no VAT is charged.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2e-05", o: "f2e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about transfers of going concerns true or false?",
      rows: [
        "The buyer may take over the seller's VAT registration number.",
        "The sale of a single delivery van can be a transfer of a going concern.",
        "A part of a business that can operate on its own can be transferred as a going concern.",
        "A transfer of a going concern is a zero-rated supply."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The registration may pass to the buyer. Odd assets are not a business. A separately operable part qualifies. A TOGC is outside the scope of VAT, not zero-rated.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2e-06", o: "f2e", type: "mc", marks: 2, diff: 2,
      stem: "Paszenta Ltd closes its café in June 2026 and sells the empty premises' fittings to a buyer who opens a café there in January 2027. Why is the sale unlikely to be a transfer of a going concern?",
      options: [
        "Cafés cannot be sold as going concerns",
        "There is a significant break in trading",
        "The buyer runs the same kind of business",
        "Fittings are zero-rated"
      ],
      answer: 1,
      wrong: { 0: "Any business can be transferred as a going concern.", 2: "Running the same kind of business supports a TOGC; it is not the problem.", 3: "Fittings are standard-rated, and their rate does not decide the question." },
      why: "A TOGC needs the business to be carried on with no significant break; a six-month closure means only assets, not a going concern, are sold.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2e-07", o: "f2e", type: "mc", marks: 2, diff: 2,
      stem: "Quinvessa Ltd sells its whole business as a going concern to a VAT-registered buyer who carries it on, and then deregisters. At the transfer it held inventory and equipment on which it had reclaimed VAT of £6,000. What output VAT arises on deregistration?",
      options: ["£6,000", "£1,000", "£5,000", "Nil"],
      answer: 3,
      wrong: { 0: "Deregistration VAT does not apply to assets transferred as a going concern.", 1: "£1,000 is the de minimis level, not a charge.", 2: "There is no deduction of the de minimis; nothing is due at all." },
      why: "On a TOGC the assets pass to the buyer, so there is no deregistration charge on them.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2e-08", o: "f2e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about a transfer of a going concern. (1) No VAT is charged on the assets transferred. (2) The seller must keep its own VAT registration open for a year after the sale. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the seller deregisters, or passes its registration to the buyer.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct." },
      why: "A TOGC is outside the scope of VAT, and the seller either deregisters or transfers its registration number to the buyer.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2e-09", o: "f2e", type: "mc", marks: 2, diff: 3,
      stem: "Redzavia Ltd runs a bakery and a separate, self-contained catering division. It sells the catering division, with its staff, contracts and equipment, to a VAT-registered caterer who carries it on without a break. What VAT is charged?",
      options: [
        "None: a self-contained part can be a TOGC",
        "VAT at 20% on the equipment only",
        "VAT at 20%, as only a whole business can be a going concern",
        "VAT at 0%, as the buyer is registered"
      ],
      answer: 0,
      wrong: { 1: "If the conditions are met, nothing is charged, even on the equipment.", 2: "A part capable of separate operation can be a TOGC.", 3: "A TOGC is not zero-rated; it is outside the scope." },
      why: "The transfer of a part of a business that can operate on its own, carried on by a registered buyer with no break, is a transfer of a going concern.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2e-10", o: "f2e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following sales by a VAT-registered trader is NOT a transfer of a going concern?",
      options: [
        "A shop sold to a registered buyer who runs the same shop",
        "A hair salon sold to a registered stylist who keeps it open",
        "A lorry sold to a haulier, with no customers or staff",
        "A dental laboratory sold with its contracts to a registered laboratory"
      ],
      answer: 2,
      wrong: { 0: "A whole business carried on by a registered buyer is a TOGC.", 1: "The salon continues as the same business under a registered owner.", 3: "A business with its contracts, carried on, is a TOGC." },
      why: "A single asset without the business that uses it is just a sale of an asset, so VAT is charged on the lorry.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2e-11", o: "f2e", type: "mc", marks: 2, diff: 2,
      stem: "Salvanto Ltd buys a business as a going concern from Tavorza Ltd, which charged no VAT. Salvanto later discovers Tavorza's VAT returns were late and underpaid. If Salvanto took over Tavorza's VAT registration number, which statement is correct?",
      options: [
        "Salvanto takes on Tavorza's VAT liabilities and rights",
        "Tavorza remains solely liable for its past VAT",
        "Salvanto must charge VAT on the assets after all",
        "HMRC must cancel the transfer and charge VAT on it"
      ],
      answer: 0,
      wrong: { 1: "Taking over the registration number carries with it the seller's VAT history.", 2: "The TOGC treatment of the assets does not change.", 3: "There is no rule cancelling the transfer." },
      why: "A buyer who takes over the seller's VAT registration also takes over its VAT liabilities and rights, so buyers often register with a new number instead.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2e-12", o: "f2e", type: "mc", marks: 2, diff: 1,
      stem: "A transfer of a business as a going concern that meets all the conditions is treated for VAT as ________. Which words correctly complete this sentence?",
      options: ["a zero-rated supply", "an exempt supply", "a supply at market value", "no supply at all"],
      answer: 3,
      wrong: { 0: "A zero-rated supply is still a supply; a TOGC is not.", 1: "An exempt supply is still a supply; a TOGC is not.", 2: "There is no supply to value." },
      why: "A TOGC is treated as neither a supply of goods nor a supply of services, so it is outside the scope of VAT.",
      rev: ['solve', 'fact']
    },
    // f2f: penalties and interest
    {
      id: "f2f-01", o: "f2f", type: "num", marks: 2, diff: 1,
      stem: "Mozavi Tiling Ltd's VAT of £30,000 was due on 7 February 2026. It paid nothing until it paid the full amount 20 days after the due date. What late payment penalty is charged? Give your answer to the nearest £.",
      answer: { value: 900, dp: 0, unit: "£" },
      steps: [
        "Paid between 16 and 30 days late: the first penalty only.",
        "VAT unpaid at day 15 = £30,000.",
        "Penalty = £30,000 x 3% = £900."
      ],
      why: "Payment 16 to 30 days late brings a penalty of 3% of the VAT still unpaid at day 15.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2f-02", o: "f2f", type: "mc", marks: 2, diff: 1,
      stem: "Nanvorra Joinery Ltd paid its VAT of £18,000 in full 12 days after the due date. What late payment penalty is charged?",
      options: ["£540", "£1,080", "Nil", "£200"],
      answer: 2,
      wrong: { 0: "3% applies only from day 16.", 1: "6% applies only over 30 days.", 3: "£200 is the late return penalty under the points system." },
      why: "No late payment penalty is charged if VAT is paid within 15 days of the due date, though late payment interest still runs.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2f-03", o: "f2f", type: "mc", marks: 2, diff: 2,
      stem: "Ormazzi Haulage Ltd's VAT of £30,000 was due on 7 August 2025. It paid nothing until it paid the full amount 40 days late. Apart from the daily penalty, what late payment penalties are charged?",
      options: ["£900", "£1,800", "£3,000", "Nil"],
      answer: 1,
      wrong: { 0: "This is the first 3% only; a second 3% applies as the VAT was still unpaid at day 30.", 2: "This applies 10%, which is the annual rate of the daily penalty.", 3: "Penalties apply after 15 days." },
      why: "3% of the VAT unpaid at day 15 plus 3% of the VAT unpaid at day 30: 6% x £30,000 = £1,800, with a daily penalty at 10% a year from day 31.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2f-04", o: "f2f", type: "num", marks: 2, diff: 2,
      stem: "Penzavia Ltd paid VAT of £24,000 exactly 73 days after it was due. Late payment interest is charged at 8.5% a year. What interest is charged? Give your answer to the nearest £.",
      answer: { value: 408, dp: 0, unit: "£" },
      steps: [
        "Interest runs from the due date to the date of payment: 73 days.",
        "Interest = £24,000 x 8.5% x 73/365 = £408."
      ],
      why: "Late payment interest runs on VAT paid late from the due date until it is paid, at the rate for underpaid tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2f-05", o: "f2f", type: "mc", marks: 2, diff: 1,
      stem: "Quovessa Ltd files quarterly VAT returns. Under the points-based system, after how many late returns does it first receive a financial penalty, if no points have expired?",
      options: ["2", "4", "5", "1"],
      answer: 1,
      wrong: { 0: "Two points is the threshold for annual returns.", 2: "Five points is the threshold for monthly returns.", 3: "A first late return earns a point, not a penalty." },
      why: "The penalty threshold for quarterly returns is four points, so the fourth late return brings a £200 penalty.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2f-06", o: "f2f", type: "mc", marks: 2, diff: 2,
      stem: "Ramzella Ltd files quarterly returns and has reached the threshold of 4 penalty points. What happens if its next return is also late?",
      options: [
        "It earns another point but no penalty",
        "It pays a further £200 penalty",
        "It pays a penalty of 3% of the VAT due",
        "Its points are reset to zero"
      ],
      answer: 1,
      wrong: { 0: "At the threshold, every further late return brings a £200 penalty.", 2: "Percentage penalties are for late payment, not late returns.", 3: "Points reset only after a period of compliance." },
      why: "Once at the threshold, each further late return brings another £200 penalty.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2f-07", o: "f2f", type: "num", marks: 2, diff: 3,
      stem: "Senvaro Ltd files quarterly VAT returns. Its returns for the quarters ended 31 March 2025, 30 June 2025, 31 December 2025, 31 March 2026 and 30 June 2026 were all filed late; all others were on time, and no points had been given before. What is the total of its late submission penalties for these returns? Give your answer to the nearest £.",
      answer: { value: 400, dp: 0, unit: "£" },
      steps: [
        "Each late return earns a point; none expires within 24 months here.",
        "The fourth late return (quarter to 31 March 2026) reaches 4 points: £200.",
        "The fifth late return (quarter to 30 June 2026) is at the threshold: a further £200.",
        "Total = £400."
      ],
      why: "With quarterly returns the threshold is 4 points; the return that reaches it, and each later late return, brings a £200 penalty.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2f-08", o: "f2f", type: "match", marks: 2, diff: 2,
      stem: "What is the penalty points threshold for each return frequency?",
      rows: ["Annual returns", "Quarterly returns", "Monthly returns"],
      cols: ["2 points", "4 points", "5 points"],
      answer: [0, 1, 2],
      why: "The thresholds are 2 points for annual, 4 for quarterly and 5 for monthly returns.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2f-09", o: "f2f", type: "mc", marks: 2, diff: 2,
      stem: "Tamzivo Ltd, which files quarterly, received one penalty point for a late return due in May 2025 and has filed every return on time since. When does the point expire?",
      options: ["After 12 months", "After 24 months", "After 6 months", "Never, until a penalty is charged"],
      answer: 1,
      wrong: { 0: "Twelve months of compliance is the rule for resetting points once the threshold is reached.", 2: "Points last longer than six months.", 3: "Points below the threshold expire." },
      why: "A point below the threshold expires 24 months after the month following the late return.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2f-10", o: "f2f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about VAT penalties and interest true or false?",
      rows: [
        "A first late VAT return brings a financial penalty.",
        "Paying VAT within 15 days of the due date avoids a late payment penalty.",
        "Late payment interest runs from the due date to the date of payment.",
        "HMRC pays interest on VAT repayments it makes late."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "A first late return earns a point only. No penalty is charged within 15 days. Interest runs from the due date. HMRC pays repayment interest on delayed repayments.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2f-11", o: "f2f", type: "mc", marks: 2, diff: 2,
      stem: "Ulvorra Ltd carelessly understated its VAT by £8,000. It disclosed the error only after HMRC announced a compliance check (a prompted disclosure). What is the minimum penalty?",
      options: ["Nil", "£2,400", "£1,200", "£2,800"],
      answer: 2,
      wrong: { 0: "A nil minimum applies to an unprompted disclosure of a careless error.", 1: "This is the maximum of 30% for a careless error.", 3: "35% is the minimum for a prompted deliberate error." },
      why: "For a careless error the minimum penalty with prompted disclosure is 15% of the VAT lost: £8,000 x 15% = £1,200.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2f-12", o: "f2f", type: "mc", marks: 2, diff: 2,
      stem: "Velzanto Ltd deliberately understated its VAT by £10,000 but did not try to conceal it, and told HMRC before any enquiry (an unprompted disclosure). What is the minimum penalty?",
      options: ["£3,500", "£7,000", "£3,000", "£2,000"],
      answer: 3,
      wrong: { 0: "35% is the minimum for a prompted disclosure.", 1: "70% is the maximum for a deliberate, not concealed error.", 2: "30% is the minimum for an unprompted deliberate and concealed error." },
      why: "For a deliberate but not concealed error, the minimum with unprompted disclosure is 20%: £10,000 x 20% = £2,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2f-13", o: "f2f", type: "num", marks: 2, diff: 3,
      stem: "Wenvazzo Ltd's VAT of £50,000 was due on 7 August 2025. It paid £30,000 ten days after the due date and the remaining £20,000 twenty-five days after the due date. What late payment penalty is charged? Give your answer to the nearest £.",
      answer: { value: 600, dp: 0, unit: "£" },
      steps: [
        "VAT unpaid at day 15 = £50,000 - £30,000 = £20,000.",
        "All was paid by day 25, so there is no second penalty.",
        "Penalty = £20,000 x 3% = £600."
      ],
      why: "The first penalty is 3% of the VAT still unpaid at day 15; paying in full before day 31 avoids the second penalty and the daily penalty.",
      rev: ['solve', 'fact']
    },
    // f2g: imports, exports and trade outside the UK
    {
      id: "f2g-01", o: "f2g", type: "mc", marks: 2, diff: 1,
      stem: "Axvela Ltd sells machinery to a customer in Japan and holds evidence that the goods left the UK within three months. How is the sale treated for UK VAT?",
      options: ["Standard-rated", "Exempt", "Zero-rated", "Outside the scope of VAT"],
      answer: 2,
      wrong: { 0: "Exports of goods with evidence of export are not charged at 20%.", 1: "Exports are zero-rated, which keeps input VAT reclaimable; exempt would not.", 3: "An export of goods is a zero-rated supply, not outside the scope." },
      why: "Exports of goods outside the UK are zero-rated, provided the exporter holds evidence of export.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2g-02", o: "f2g", type: "mc", marks: 2, diff: 2,
      stem: "Bamvorra Ltd, which makes only standard-rated supplies, imports goods and uses postponed VAT accounting. How is the import VAT dealt with?",
      options: [
        "Output and input VAT on the same return",
        "Paid at the border and reclaimed on the next return",
        "Not charged at all on imports",
        "Paid by the overseas supplier"
      ],
      answer: 0,
      wrong: { 1: "Postponed accounting is designed to avoid paying at the border.", 2: "Import VAT is due; it is simply accounted for on the return.", 3: "The importer accounts for import VAT, not the supplier." },
      why: "With postponed VAT accounting the importer declares the import VAT as output VAT and reclaims it as input VAT on the same return, so a fully taxable business pays nothing net.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2g-03", o: "f2g", type: "num", marks: 2, diff: 2,
      stem: "Nexvara Tools Ltd, which is fully taxable, made UK standard-rated sales of £100,000 in its quarter, imported goods valued at £40,000 using postponed VAT accounting, and bought £30,000 of standard-rated UK supplies. All figures exclude VAT. What VAT is payable for the quarter? Give your answer to the nearest £.",
      answer: { value: 14000, dp: 0, unit: "£" },
      steps: [
        "Output VAT = £100,000 x 20% + import VAT £40,000 x 20% = £20,000 + £8,000 = £28,000.",
        "Input VAT = £30,000 x 20% + import VAT £8,000 = £6,000 + £8,000 = £14,000.",
        "VAT payable = £28,000 - £14,000 = £14,000."
      ],
      why: "Under postponed accounting the import VAT appears as both output and input VAT, so it has no net effect for a fully taxable business.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2g-04", o: "f2g", type: "mc", marks: 2, diff: 2,
      stem: "Crezanta Analytics Ltd, a UK company, buys consultancy services from a business in the United States. Who accounts for any UK VAT on the services?",
      options: [
        "The US supplier, by registering for UK VAT",
        "No one, as services from abroad are outside UK VAT",
        "HMRC collects it from the US supplier on payment",
        "Crezanta, under the reverse charge"
      ],
      answer: 3,
      wrong: { 0: "For business-to-business services the UK customer accounts for the VAT.", 1: "The services are supplied in the UK, where the business customer belongs.", 2: "There is no collection from the supplier; the customer self-accounts." },
      why: "Business-to-business services are supplied where the customer belongs, and the UK customer accounts for VAT under the reverse charge, reclaiming it as input VAT.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2g-05", o: "f2g", type: "mc", marks: 2, diff: 2,
      stem: "Darvezza Design Ltd, a UK company, provides design services to a VAT-registered business customer in France. How is the supply treated for UK VAT?",
      options: ["Standard-rated at 20% in the UK", "Zero-rated", "Outside the scope of UK VAT", "Exempt"],
      answer: 2,
      wrong: { 0: "The place of supply of business-to-business services is where the customer belongs, France.", 1: "Zero-rating is for exports of goods; these are services supplied outside the UK.", 3: "Design services are not an exempt kind of supply." },
      why: "Services to a business customer overseas are supplied where the customer belongs, so they are outside the scope of UK VAT.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2g-06", o: "f2g", type: "match", marks: 2, diff: 2,
      stem: "How is each transaction of Eglovanza Ltd, a UK company, treated for UK VAT?",
      rows: [
        "Goods sold to a business customer in Germany, with evidence of export",
        "Consultancy bought from a business in Canada",
        "Software support supplied to a business customer in Australia",
        "Goods sold to a private customer in the USA, with evidence of export"
      ],
      cols: ["Zero-rated", "Reverse charge", "Outside the scope of UK VAT"],
      answer: [0, 1, 2, 0],
      why: "Exports of goods to the EU or elsewhere are zero-rated. Business services bought from abroad fall under the reverse charge. Business services supplied to an overseas business are outside the scope.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2g-07", o: "f2g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features of postponed VAT accounting on imports?",
      options: [
        "No import VAT is paid in cash when the goods arrive",
        "Import VAT is shown as output VAT and input VAT on the same return",
        "Import VAT becomes irrecoverable",
        "It applies only to goods from the EU",
        "The overseas supplier pays the import VAT"
      ],
      answer: [0, 1],
      wrong: { 2: "Import VAT stays reclaimable as input VAT, subject to the normal rules.", 3: "It applies to imports from anywhere outside the UK.", 4: "The importer accounts for it on its own return." },
      why: "Postponed accounting moves import VAT onto the importer's return, as output and input VAT, which saves the cash-flow cost of paying at the border.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2g-08", o: "f2g", type: "mc", marks: 2, diff: 1,
      stem: "Fovenza Exports Ltd zero-rates a sale of goods to a customer in Norway. What must it have to justify the zero-rating?",
      options: [
        "A VAT invoice from the customer",
        "The customer's UK VAT number",
        "Proof the goods left the UK in time",
        "HMRC's approval before each sale"
      ],
      answer: 2,
      wrong: { 0: "The customer does not issue an invoice for the sale.", 1: "An overseas customer need not have a UK VAT number.", 3: "No approval is needed for each sale." },
      why: "An exporter must hold evidence of export, normally within three months, to zero-rate a supply of goods.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2g-09", o: "f2g", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) Since the UK left the EU, goods sold to customers in the EU are treated as exports. (2) Goods imported into Great Britain from the EU are treated in the same way as goods imported from elsewhere. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: imports from the EU are ordinary imports.", 1: "Statement 1 is also correct: sales to the EU are exports.", 3: "Both statements are correct." },
      why: "Since Brexit, trade in goods between Great Britain and the EU is treated like trade with any other country: exports zero-rated, imports bearing import VAT.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2g-10", o: "f2g", type: "num", marks: 2, diff: 2,
      stem: "Gorzavia Ltd, a fully taxable UK company, buys marketing services of £15,000 from a business in Singapore. What output VAT must Gorzavia account for on the services under the reverse charge? Give your answer to the nearest £.",
      answer: { value: 3000, dp: 0, unit: "£" },
      steps: [
        "Under the reverse charge Gorzavia accounts for output VAT at 20%: £15,000 x 20% = £3,000.",
        "It reclaims the same £3,000 as input VAT, so the net cost is nil."
      ],
      why: "The UK business customer accounts for output VAT on services bought from abroad and reclaims it as input VAT if fully taxable.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2g-11", o: "f2g", type: "mc", marks: 2, diff: 2,
      stem: "Helvazzo Ltd imports goods but does not use postponed VAT accounting. What is the main effect compared with using it?",
      options: [
        "The import VAT can never be reclaimed",
        "The goods become zero-rated",
        "It must charge its customers less VAT",
        "It pays at the border, reclaiming later"
      ],
      answer: 3,
      wrong: { 0: "Import VAT paid is reclaimable as input VAT on the return.", 1: "The rate depends on the goods, not on the accounting method.", 2: "Its output VAT on sales is unaffected." },
      why: "Without postponed accounting the importer pays VAT at the border and waits until its return to reclaim it, which ties up cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2g-12", o: "f2g", type: "mc", marks: 2, diff: 1,
      stem: "Imports of goods into the UK bear VAT at ________. Which words correctly complete this sentence?",
      options: ["the UK rate for those goods", "0%, as imports are zero-rated", "20% in every case, whatever the goods", "the rate charged in the exporting country"],
      answer: 0,
      wrong: { 1: "Exports are zero-rated, not imports.", 2: "Goods that are zero-rated in the UK, such as books, bear 0% on import too.", 3: "UK VAT applies to imports into the UK." },
      why: "Import VAT is charged as if the goods were supplied in the UK, at the rate that applies to those goods.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-15",
      o: "f2a",
      type: "num",
      marks: 2,
      diff: 3,
      stem: "Bramwell Joinery Ltd is registered for VAT and prepares quarterly returns. In the quarter to 31 March 2026 it made standard-rated sales of £84,000 and zero-rated sales of £20,000, both excluding VAT. Its standard-rated purchases and expenses were £30,000 excluding VAT, including £1,500 for entertaining UK customers. It also bought a new car for its sales manager, who uses it privately, for £21,600, and a delivery van for £14,400, both including VAT. What is the VAT payable for the quarter? Give your answer to the nearest £.",
      answer: { value: 8700, dp: 0, unit: "£" },
      steps: [
        "Output VAT: £84,000 x 20% = £16,800; zero-rated sales carry no VAT.",
        "Input VAT on purchases: (£30,000 - £1,500) x 20% = £5,700; customer entertaining is blocked.",
        "Van: £14,400 x 1/6 = £2,400; the car has private use, so its VAT is blocked.",
        "Payable = £16,800 - £5,700 - £2,400 = £8,700."
      ],
      why: "VAT payable is output VAT less reclaimable input VAT; VAT on customer entertaining and on a car with private use cannot be reclaimed, while VAT on a van can.",
      rev: []
    },
    {
      id: "f2a-16",
      o: "f2a",
      type: "mc",
      marks: 2,
      diff: 1,
      stem: "Corran Signs Ltd is registered for VAT, prepares quarterly returns and files them through Making Tax Digital software. It has a VAT quarter ending on 30 September 2025, and the managing director wants to know the deadline for that quarter. The company's corporation tax year ends on 31 December. By what date must the return for the quarter be filed and the VAT paid?",
      options: ["7 November 2025", "31 October 2025", "30 November 2025", "31 January 2026"],
      answer: 0,
      wrong: {
        "1": "One month after the quarter is too early; the deadline is one month and seven days.",
        "2": "Two months is the deadline for an annual accounting return, not a quarterly one.",
        "3": "31 January is the self-assessment date for income tax."
      },
      why: "A VAT return is filed and paid one month and seven days after the end of the period: 7 November 2025.",
      rev: []
    },
    {
      id: "f2c-14",
      o: "f2c",
      type: "mc",
      marks: 2,
      diff: 3,
      stem: "Penrose Fabrics Ltd sells curtain fabric to a hotel chain at a list price of £6,000, excluding VAT. It gives the chain a 10% trade discount and offers a further 5% discount for payment within 14 days. The hotel chain pays within 14 days and takes the discount. Penrose Fabrics Ltd is registered for VAT and does not use any special scheme. What output VAT is due on the sale?",
      options: ["£1,080", "£1,200", "£1,026", "£1,140"],
      answer: 2,
      wrong: {
        "0": "This ignores the prompt payment discount, which was taken, so VAT follows the amount actually paid.",
        "1": "This uses the list price, ignoring both discounts.",
        "3": "This ignores the trade discount, which always reduces the value of the supply."
      },
      why: "Trade discount: £6,000 x 90% = £5,400. The prompt payment discount was taken: £5,400 x 95% = £5,130. Output VAT = £5,130 x 20% = £1,026.",
      rev: []
    }
  ],
  mtq: [
    {
      id: "mtq-f2-01", area: "f", o: ["f2a", "f2b", "f2c", "f2d"],
      scenario: "Wexavella Ltd makes standard-rated supplies and prepares quarterly VAT returns. For the quarter ended 30 September 2025 it invoiced standard-rated sales of £120,000, excluding VAT. One of these sales, for £8,000, offered a 2.5% discount for payment within 10 days, and the customer paid within 10 days; no other discounts were offered. On 28 September 2025 it received a deposit of £2,400, including VAT, for goods to be delivered on 10 October 2025. Its expenses for the quarter, all excluding VAT, are below.",
      table: { caption: "Wexavella Ltd: expenses, quarter ended 30 September 2025 (VAT-exclusive)", head: ["Expense", "£"], rows: [["Materials", "46,000"], ["Entertaining UK customers", "1,800"], ["New car for the managing director, used privately too", "26,000"], ["Lease of a car for a sales representative, with private use (3 months)", "1,800"]] },
      items: [
        {
          id: "mtq-f2-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is Wexavella's output VAT on its invoiced sales of £120,000 for the quarter? Give your answer to the nearest £.",
          answer: { value: 23960, dp: 0, unit: "£" },
          steps: [
            "Sales without discount = £120,000 - £8,000 = £112,000: VAT £22,400.",
            "Discounted sale: amount paid £8,000 x 97.5% = £7,800: VAT £1,560.",
            "Output VAT = £22,400 + £1,560 = £23,960."
          ],
          why: "VAT on a supply with a prompt payment discount follows the amount actually paid.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f2-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What output VAT on the deposit belongs to the quarter ended 30 September 2025?",
          options: ["£480", "£400", "Nil", "£2,000"],
          answer: 1,
          wrong: { 0: "This takes 20% of a VAT-inclusive amount; the VAT is 1/6.", 2: "A deposit has its own tax point when received, which is in this quarter.", 3: "This is the deposit less its VAT, not the VAT." },
          why: "A deposit's tax point is the date it is received, 28 September, so its VAT of £2,400 x 1/6 = £400 goes in this quarter.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f2-01-3", type: "num", marks: 2, diff: 2,
          stem: "What input VAT can Wexavella reclaim on the expenses for the quarter? Give your answer to the nearest £.",
          answer: { value: 9380, dp: 0, unit: "£" },
          steps: [
            "Materials: £46,000 x 20% = £9,200.",
            "Customer entertaining and the new car with private use: blocked.",
            "Leased car with private use: £1,800 x 20% x 50% = £180.",
            "Total = £9,380."
          ],
          why: "Customer entertaining and cars bought with private use are blocked; leasing a car with private use loses half its VAT.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f2-01-4", type: "mc", marks: 2, diff: 1,
          stem: "By what date must Wexavella file its return and pay the VAT for the quarter?",
          options: ["31 October 2025", "7 November 2025", "30 November 2025", "7 October 2025"],
          answer: 1,
          wrong: { 0: "This allows one month; the deadline is one month and seven days.", 2: "This allows two months.", 3: "This allows seven days only." },
          why: "Returns and payment are due one month and seven days after the end of the quarter.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f2-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Wexavella's VAT true or false?",
          rows: [
            "Wexavella must keep its VAT records, including copies of its invoices, for six years.",
            "The goods for which the deposit was paid have a full price of £12,000 including VAT, and no further VAT is due when they are delivered.",
            "Wexavella's VAT invoices must show its customers' VAT numbers.",
            "Repairs to the managing director's car would carry reclaimable VAT."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 1, 0],
          why: "VAT records are kept for six years. The deposit covers only £2,400 of the £12,000 price: the balance of £9,600, with VAT of £1,600, has its own tax point on delivery or invoice. Invoices show the supplier's VAT number. Repairs to a car with business use are reclaimable.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-f2-02", area: "f", o: ["f2e", "f2f", "f2g"],
      scenario: "Ravenzia Ltd, a fully taxable UK company filing quarterly VAT returns, imports components from China and sells finished goods in the UK and to customers in the EU and the USA. In the quarter ended 31 December 2025 it imported components valued at £35,000, excluding VAT, using postponed VAT accounting. Its VAT of £36,000 for that quarter was due on 7 February 2026; it paid £20,000 on 10 February 2026 and the remaining £16,000 on 3 March 2026. Its returns for the two previous quarters were filed late, but every earlier return was on time. Ravenzia is also negotiating to buy the business of a competitor, Selvorra Ltd, which it would carry on without a break.",
      items: [
        {
          id: "mtq-f2-02-1", type: "mc", marks: 2, diff: 1,
          stem: "How are Ravenzia's sales of goods to customers in the EU and the USA treated for VAT, assuming it holds evidence of export?",
          options: ["Standard-rated", "Exempt", "Outside the scope of UK VAT", "Zero-rated"],
          answer: 3,
          wrong: { 0: "Exports of goods with evidence are not charged at 20%.", 1: "Exports are taxable at 0%, not exempt.", 2: "Exports of goods are zero-rated supplies, not outside the scope." },
          why: "Exports of goods outside the UK, to the EU or elsewhere, are zero-rated.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f2-02-2", type: "num", marks: 2, diff: 2,
          stem: "What output VAT must Ravenzia show on its return for the quarter on the imported components? Give your answer to the nearest £.",
          answer: { value: 7000, dp: 0, unit: "£" },
          steps: [
            "Under postponed accounting import VAT is shown as output VAT: £35,000 x 20% = £7,000.",
            "The same £7,000 is reclaimed as input VAT on the same return."
          ],
          why: "Postponed VAT accounting puts import VAT on the return as output VAT and input VAT, so it costs a fully taxable importer nothing net.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f2-02-3", type: "num", marks: 2, diff: 3,
          stem: "What late payment penalty is charged on Ravenzia's VAT for the quarter? Give your answer to the nearest £.",
          answer: { value: 480, dp: 0, unit: "£" },
          steps: [
            "Due 7 February 2026. By day 15 (22 February) £16,000 is still unpaid.",
            "The balance was paid on 3 March, day 24, before day 31: no second penalty.",
            "Penalty = £16,000 x 3% = £480."
          ],
          why: "The first penalty is 3% of the VAT still unpaid 15 days after the due date; full payment within 30 days avoids the rest.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f2-02-4", type: "mc", marks: 2, diff: 2,
          stem: "If Ravenzia's return for the quarter ended 31 December 2025 was also filed late, what late submission penalty would it bring?",
          options: ["£200", "£400", "Nil", "3% of the VAT due"],
          answer: 2,
          wrong: { 0: "A £200 penalty arises at the fourth point for quarterly returns; this would be the third.", 1: "No penalty has been reached yet.", 3: "Percentage penalties are for late payment, not late returns." },
          why: "It would be Ravenzia's third point; the threshold for quarterly returns is 4, so no penalty yet.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f2-02-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about the purchase of Selvorra's business true or false?",
          rows: [
            "If it is a transfer of a going concern, Selvorra charges no VAT on the assets.",
            "It can be a transfer of a going concern only if Ravenzia pays in cash.",
            "If Ravenzia used Selvorra's assets for a different kind of business, Selvorra would charge VAT on them.",
            "Ravenzia must take over Selvorra's VAT registration number."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "A TOGC is outside the scope of VAT. Payment method is irrelevant. The same kind of business must be carried on. Taking over the number is optional.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-f2-03",
      area: "f",
      o: ["f2a", "f2d", "f2c", "f2f"],
      scenario: "Kellbrook Ltd, which makes garden machinery, has been registered for VAT since 2012 and prepares quarterly VAT returns; it does not use any special scheme. Its figures for the quarter to 31 March 2026 are in the table, all excluding VAT unless stated. The standard-rated purchases and expenses include £2,400 for entertaining UK customers. The new car is used by the managing director, partly for private journeys; the leased car is used by a sales manager who also uses it privately. On 12 February 2026 the company sold a machine for £10,000, offering a 3% discount for payment within 14 days; the customer paid within 14 days, and this sale is not in the sales figures. Two debts were written off in the company's records in March 2026: an invoice for £3,600 including VAT, due for payment on 15 August 2025, and one for £1,440 including VAT, due on 30 November 2025. No relief has been claimed for either. The company's turnover is about £680,000 a year. The finance director is worried that the return may be filed or paid late, as the accounts team is short-staffed, and asks what would happen in that case and whether an error found in this return could be put right later.",
      table: {
        caption: "Kellbrook Ltd: quarter to 31 March 2026 (£, excluding VAT)",
        head: ["Item", "£"],
        rows: [
          ["Standard-rated sales", "148,000"],
          ["Zero-rated sales", "22,000"],
          ["Standard-rated purchases and expenses", "64,000"],
          ["Staff party", "1,800"],
          ["New car for the managing director", "28,000"],
          ["Lease of the sales manager's car (quarterly rent)", "900"],
          ["New delivery van", "30,000"]
        ]
      },
      items: [
        {
          id: "mtq-f2-03-1",
          type: "num",
          marks: 2,
          diff: 2,
          stem: "What is Kellbrook Ltd's output VAT for the quarter to 31 March 2026? Give your answer to the nearest £.",
          answer: { value: 31540, dp: 0, unit: "£" },
          steps: [
            "Standard-rated sales: £148,000 x 20% = £29,600; zero-rated sales carry no VAT.",
            "Machine: the discount was taken, so VAT is on £10,000 x 97% = £9,700: £1,940.",
            "Output VAT = £29,600 + £1,940 = £31,540."
          ],
          why: "Output VAT is charged on the consideration actually received: when a prompt payment discount is taken, VAT is on the discounted amount.",
          rev: []
        },
        {
          id: "mtq-f2-03-2",
          type: "num",
          marks: 2,
          diff: 3,
          stem: "What input VAT can Kellbrook Ltd reclaim for the quarter, before any bad debt relief? Give your answer to the nearest £.",
          answer: { value: 18770, dp: 0, unit: "£" },
          steps: [
            "Purchases and expenses: (£64,000 - £2,400) x 20% = £12,320; customer entertaining is blocked.",
            "Staff party: £1,800 x 20% = £360. Van: £30,000 x 20% = £6,000.",
            "New car with private use: blocked. Leased car with private use: 50% of £180 = £90.",
            "Total = £12,320 + £360 + £6,000 + £90 = £18,770."
          ],
          why: "VAT on customer entertaining and on buying a car with private use is blocked; staff entertaining and vans are reclaimable; 50% of VAT on leasing a car with private use is blocked.",
          rev: []
        },
        {
          id: "mtq-f2-03-3",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "How much bad debt relief can Kellbrook Ltd claim in its return for the quarter to 31 March 2026?",
          options: ["£840", "£0", "£3,600", "£600"],
          answer: 3,
          wrong: {
            "0": "The £1,440 debt was due on 30 November 2025, so it is not yet 6 months overdue.",
            "1": "The £3,600 debt is over 6 months past its due date and written off, so relief is available.",
            "2": "Relief is for the output VAT on the debt (1/6 of £3,600), not the whole debt."
          },
          why: "Relief needs a debt over 6 months past its due date and written off: only the debt due on 15 August 2025 qualifies, giving £3,600 x 1/6 = £600.",
          rev: []
        },
        {
          id: "mtq-f2-03-4",
          type: "mc",
          marks: 2,
          diff: 1,
          stem: "By what date must Kellbrook Ltd file its return for the quarter to 31 March 2026 and pay the VAT?",
          options: ["30 April 2026", "7 April 2026", "7 May 2026", "31 May 2026"],
          answer: 2,
          wrong: {
            "0": "One month after the quarter is too early; the deadline is one month and seven days.",
            "1": "Seven days after the quarter end leaves out the month.",
            "3": "The deadline is one month and seven days after the quarter, not two months."
          },
          why: "Returns and payment are due one month and seven days after the end of the quarter: 7 May 2026.",
          rev: []
        },
        {
          id: "mtq-f2-03-5",
          type: "match",
          marks: 2,
          diff: 2,
          stem: "Are the following statements about Kellbrook Ltd's return for the quarter to 31 March 2026 true or false?",
          rows: [
            "If the VAT is paid 20 days late, a late payment penalty of 3% of the VAT then unpaid is charged",
            "If the VAT is paid 10 days late, there is no late payment penalty, but interest is charged",
            "The zero-rated sales must be left out of the VAT return",
            "A careless net error of £8,000 found later can be corrected on the next return"
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 0],
          why: "No penalty up to 15 days late, 3% from 16 to 30 days; interest runs from the due date. Zero-rated sales are taxable supplies and appear on the return. An error up to the greater of £10,000 and 1% of turnover, not deliberate, can be corrected on the next return.",
          rev: []
        }
      ],
      rev: []
    }
  ],
  cr: [
    {
      id: "cr-f2-01", area: "f", o: ["f2a", "f2c", "f2d", "f3a"],
      scenario: "Fenzarro Ltd makes and sells shop fittings, most of them standard-rated, to retailers across the UK, together with some zero-rated items. It has been registered for VAT for many years, files quarterly returns, and does not use any special scheme. Its taxable turnover is about £420,000 a year, excluding VAT, and is expected to stay at that level. Many of its customers are small retailers who take two or three months to pay, and in the last year Fenzarro has had to write off several debts. Its customers are all VAT-registered retailers, and it buys its materials from UK suppliers, whom it pays within 30 days. During the quarter it bought a new delivery van and a new car for the sales manager, who also uses the car privately, and it leases a second car that a sales representative uses privately as well. The staff party was for employees only; the entertaining was of UK retail customers. The finance manager is preparing the VAT return for the quarter ended 31 March 2026 from the figures below, which exclude VAT unless stated. One standard-rated sale of £10,000 offered a 5% discount for payment within 14 days, and the customer paid within 14 days; it is shown separately and is not included in the other standard-rated sales. Fenzarro pays for all the fuel used in the managing director's car, including private motoring, and for fuel for business journeys only in its other cars; the fuel scale charge for the quarter for the managing director's car is £468, including VAT. The managing director has asked whether a VAT special scheme would help the company.",
      table: {
        caption: "Fenzarro Ltd: quarter ended 31 March 2026 (£, excluding VAT unless stated)",
        head: ["Item", "£"],
        rows: [
          ["Standard-rated sales (other than the discounted sale)", "74,000"],
          ["Standard-rated sale with a 5% prompt payment discount, taken", "10,000"],
          ["Zero-rated sales", "18,000"],
          ["Materials (standard-rated)", "31,500"],
          ["Entertaining UK customers", "1,200"],
          ["Staff party", "900"],
          ["New car for the sales manager, also used privately", "18,000"],
          ["New delivery van", "15,000"],
          ["Lease of a car with private use, for the quarter", "600"],
          ["Fuel for all cars", "1,400"],
          ["Debt written off in March 2026, payment due 31 July 2025 (incl. VAT)", "2,400"],
          ["Debt written off in March 2026, payment due 31 December 2025 (incl. VAT)", "1,800"]
        ]
      },
      items: [
        {
          id: "cr-f2-01-1", type: "fill", marks: 7, diff: 2, unit: "£",
          stem: "Complete Fenzarro's VAT computation for the quarter ended 31 March 2026. Enter 0 where no VAT arises.",
          lines: [
            { t: "Output VAT", head: true },
            { t: "Standard-rated sales", gap: { value: 14800, dp: 0 } },
            { t: "Sale with prompt payment discount", gap: { value: 1900, dp: 0 } },
            { t: "Zero-rated sales", gap: { value: 0, dp: 0 } },
            { t: "Fuel scale charge", gap: { value: 78, dp: 0 } },
            { t: "Input VAT", head: true },
            { t: "Materials", v: 6300 },
            { t: "Entertaining UK customers", gap: { value: 0, dp: 0 } },
            { t: "Staff party", gap: { value: 180, dp: 0 } },
            { t: "Sales manager's car", gap: { value: 0, dp: 0 } },
            { t: "Delivery van", gap: { value: 3000, dp: 0 } },
            { t: "Leased car", gap: { value: 60, dp: 0 } },
            { t: "Fuel", gap: { value: 280, dp: 0 } },
            { t: "Bad debt relief", gap: { value: 400, dp: 0 } },
            { t: "VAT payable", gap: { value: 6558, dp: 0 }, total: true }
          ],
          steps: [
            "Standard-rated sales: £74,000 x 20% = £14,800.",
            "Discounted sale: VAT on the amount paid, £10,000 x 95% = £9,500: £1,900.",
            "Zero-rated sales: nil. Fuel scale charge: £468 x 1/6 = £78. Output VAT = £16,778.",
            "Materials £6,300. Customer entertaining blocked: nil. Staff party £900 x 20% = £180.",
            "Car with private use: blocked. Van £15,000 x 20% = £3,000. Leased car £600 x 20% x 50% = £60.",
            "Fuel £1,400 x 20% = £280, reclaimable in full because the scale charge is paid.",
            "Bad debts: due 31 July 2025, over 6 months overdue by 31 January 2026: £2,400 x 1/6 = £400. Due 31 December 2025: only 3 months, no relief yet.",
            "Input VAT = £6,300 + £180 + £3,000 + £60 + £280 + £400 = £10,220. VAT payable = £16,778 - £10,220 = £6,558."
          ],
          why: "Output VAT includes VAT on the amount actually paid after a prompt payment discount and on the fuel scale charge; blocked input VAT is left out, and VAT on debts over six months overdue and written off is reclaimed.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-f2-01-2", type: "mc", marks: 1, diff: 1,
          stem: "By what date must Fenzarro file the return and pay the VAT for the quarter ended 31 March 2026?",
          options: ["30 April 2026", "7 May 2026", "31 May 2026"],
          answer: 1,
          wrong: { 0: "This allows one month; the deadline is one month and seven days.", 2: "This allows two months." },
          why: "VAT returns and payments are due one month and seven days after the end of the quarter.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-f2-01-3", type: "write", marks: 2, diff: 2,
          stem: "Advise the managing director whether the cash accounting scheme or the flat rate scheme would suit Fenzarro, giving reasons.",
          guide: [
            { p: "Fenzarro can join the cash accounting scheme, as its taxable turnover of about £420,000 is below the £1,350,000 limit.", m: 1 },
            { p: "Under cash accounting output VAT is paid only when customers pay; as customers take two or three months, this helps cash flow.", m: 1 },
            { p: "Cash accounting gives automatic bad debt relief: no output VAT is ever paid on debts that are never received, so the six-month wait is avoided.", m: 1 },
            { p: "Input VAT would be reclaimed only when Fenzarro pays its suppliers; as it pays within 30 days, the delay is small.", m: 1 },
            { p: "The flat rate scheme is not available: expected taxable turnover must be no more than £150,000.", m: 1 },
            { p: "Recommendation: cash accounting; the customers are VAT-registered, so a flat rate scheme would bring no pricing advantage even if it were open.", m: 1 }
          ],
          model: "The cash accounting scheme would suit Fenzarro. It is available because taxable turnover of about £420,000 is well below the £1,350,000 limit. Fenzarro would account for output VAT only when its customers pay, which helps its cash flow because many retailers take two or three months to pay, and it gives automatic relief for bad debts, since VAT is never paid on sales that are never received. Input VAT would be reclaimed only when Fenzarro pays its own suppliers, which costs little as it pays them within 30 days. The flat rate scheme is not open to Fenzarro, because it is limited to businesses with expected taxable turnover of no more than £150,000.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
