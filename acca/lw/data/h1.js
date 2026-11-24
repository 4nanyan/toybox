// ACCA LW part H1: Fraudulent and criminal behaviour. Original content (see acca/tools/FORMAT.md).
(window.ACCA_LW_DATA = window.ACCA_LW_DATA || {}).h1 = {
  lessons: {
    h1a: {
      cap: "Insider dealing",
      tldr: "Insider dealing is the crime of dealing, encouraging others to deal, or disclosing, using unpublished price-sensitive information.",
      icon: "lock",
      points: [
        { h: "Why it is banned", t: "Markets work only if investors trust that prices are fair. An insider who trades on secret news takes profit from, or passes loss to, investors who could not know. The law makes it a **crime**." },
        { h: "Inside information", t: "Information is **inside information** when it relates to particular securities or issuers, is **specific or precise**, has **not been made public**, and would be likely to have a **significant effect on the price** if it were." },
        { h: "Who is an insider", t: "A **primary insider** has the information through being a **director, employee or shareholder** of the issuer, or through access from their **job, office or profession**. A **secondary insider** knowingly got it from such a person." },
        { h: "Three offences", t: "Under the **Criminal Justice Act 1993** (s.52) an insider commits an offence by **dealing**, by **encouraging** another to deal (whether or not they do), or by **disclosing** the information other than in the proper course of their job." },
        { h: "Knowledge needed", t: "The person must **know** that the information is inside information and that it came from an inside source. A vague rumour from a stranger differs from a tip from the finance director." },
        { h: "Defences", t: "An insider has a defence if they **did not expect to profit** because of the information, **believed on reasonable grounds** it had been made public widely enough, or **would have dealt anyway** without it." },
        { h: "Selling counts too", t: "**Dealing** means **buying or selling**. An insider who sells to **avoid a loss** deals just as much as one who buys to make a profit." },
        { h: "Penalties", t: "As a crime, insider dealing is punished by **fines, imprisonment or both**, after proof **beyond reasonable doubt**. In the UK the **Financial Conduct Authority** (FCA) can prosecute it." }
      ],
      visual: {
        kind: "flow", title: "Is it insider dealing?",
        steps: [
          { h: "Inside information?", t: "Specific, unpublished, likely to move the price significantly" },
          { h: "An insider?", t: "Knows it is inside information from an inside source" },
          { h: "One of three acts?", t: "Deals, encourages another to deal, or discloses it" },
          { h: "Any defence?", t: "No profit expected, believed public, or would have dealt anyway" },
          { h: "Offence", t: "A crime: fine, prison or both" }
        ]
      },
      terms: [
        { t: "Insider dealing", d: "The crime of dealing in securities, encouraging another to deal, or disclosing information, using inside information." },
        { t: "Inside information", d: "Specific or precise information about particular securities or issuers that is not public and would be likely to move their price significantly." },
        { t: "Price-sensitive information", d: "Information that would be likely to have a significant effect on the price of securities if it were made public." },
        { t: "Insider", d: "A person who has inside information, knowing it is inside information and that it comes from an inside source." },
        { t: "Primary insider", d: "A director, employee or shareholder of the issuer, or a person with access to its information through their job, office or profession." },
        { t: "Secondary insider", d: "A person whose direct or indirect source of inside information is a primary insider." }
      ],
      example: {
        scenario: "Olwen Prys, an engineer at Brackwater Mining plc, learns at work that a test drill has found a large seam of copper. The news will be announced next week. She tells her neighbour, Gethin, that he should buy Brackwater shares 'before the price jumps', and he does.",
        steps: [
          "Information: the find is specific, not yet public and likely to raise the share price significantly, so it is inside information.",
          "Olwen: she has it through her job, so she is a primary insider.",
          "Her acts: telling Gethin to buy is encouraging dealing, and passing on the news is disclosing it outside her job.",
          "Gethin: he knows the tip came from a Brackwater employee, so he is a secondary insider, and buying the shares is dealing.",
          "Defences: neither believed the news was public, and Gethin bought because of it, so no defence fits."
        ],
        answer: "Olwen commits the offences of encouraging and disclosing, and Gethin commits the offence of dealing."
      },
      traps: [
        { wrong: "Only dealing itself is a crime.", right: "Encouraging another to deal and disclosing the information are offences too." },
        { wrong: "Only directors can be insiders.", right: "Employees, shareholders, professional advisers and those they tip off can all be insiders." },
        { wrong: "Encouraging is an offence only if the other person deals.", right: "The offence is complete when the encouragement is given, whether or not any dealing follows." },
        { wrong: "Selling to avoid a loss is not dealing.", right: "Selling is dealing just as buying is; avoiding a loss is a benefit too." }
      ],
      check: {
        q: "Which of these is information that has already been announced to the market?",
        options: ["Inside information", "Public information", "Price-sensitive tip"],
        answer: 1,
        why: "Inside information must not have been made public. Once it has been properly announced, dealing on it is not insider dealing."
      }
    },
    h1b: {
      cap: "Market abuse",
      tldr: "Market abuse, meaning insider dealing, unlawful disclosure or manipulation, distorts markets and is punished mainly by civil penalties.",
      icon: "chart",
      points: [
        { h: "A wider net", t: "**Market abuse** covers behaviour that damages the **fairness and integrity** of financial markets. It reaches further than the crime of insider dealing and is controlled mainly by **civil and regulatory** measures." },
        { h: "Three kinds", t: "Market abuse covers **insider dealing**, the **unlawful disclosure** of inside information, and **market manipulation**." },
        { h: "Manipulation", t: "**Market manipulation** includes trades or orders that give **false or misleading signals** about supply, demand or price, that keep a price at an **artificial level**, that use **fictitious devices or deception**, or **spreading false information**." },
        { h: "Anyone can commit it", t: "Market abuse can be committed by **any person**, including a **company**, not only by individuals who are insiders." },
        { h: "No intent needed", t: "Market abuse is judged by the **effect** of the behaviour on the market. The regulator need not prove dishonest intent or meet the criminal standard of proof." },
        { h: "Regulator's powers", t: "In the UK the **FCA** enforces the **UK Market Abuse Regulation**. It can impose **fines**, issue a **public statement** of censure, seek **injunctions** to stop the behaviour and order **restitution** to those who lost." },
        { h: "Prevention duties", t: "Issuers must **announce inside information** as soon as possible and keep **insider lists**; firms must have systems to **detect and report suspicious orders and trades**." }
      ],
      visual: {
        kind: "compare", title: "Insider dealing and market abuse",
        cols: ["Insider dealing", "Market abuse"],
        rows: [
          { h: "Kind of law", cells: ["Criminal", "Mainly civil and regulatory"] },
          { h: "Proof", cells: ["Beyond reasonable doubt", "Balance of probabilities"] },
          { h: "Mental element", cells: ["Knowledge must be shown", "Effect on the market is enough"] },
          { h: "Sanctions", cells: ["Fine, prison or both", "Fines, censure, injunction, restitution"] }
        ]
      },
      terms: [
        { t: "Market abuse", d: "Behaviour such as insider dealing, unlawful disclosure or market manipulation that damages the fairness and integrity of a market." },
        { t: "Market manipulation", d: "Trades, orders or statements that give a false or misleading impression of supply, demand or price, or fix a price at an artificial level." },
        { t: "Unlawful disclosure", d: "Passing on inside information other than in the normal course of a person's work, profession or duties." },
        { t: "Restitution order", d: "An order requiring a person to pay back to others what they lost because of the abuse." },
        { t: "Insider list", d: "A record an issuer keeps of everyone who has access to its inside information." }
      ],
      example: {
        scenario: "Velloran Capital Ltd, a fund, places large buy orders for shares in Kestrel Foods plc just before the market closes each day and cancels them the next morning. Kestrel's closing price rises steadily and Velloran's holding looks more valuable.",
        steps: [
          "Behaviour: orders are placed and then cancelled with no real wish to buy.",
          "Effect: they give a false signal of demand and push the closing price to an artificial level.",
          "Kind of abuse: this is market manipulation.",
          "Who: Velloran is a company, which the market abuse regime can reach.",
          "Response: the regulator can fine Velloran, censure it publicly and order restitution."
        ],
        answer: "Velloran has engaged in market manipulation, a form of market abuse, and faces civil sanctions from the regulator."
      },
      traps: [
        { wrong: "Market abuse needs proof of intent to deceive.", right: "The regime looks at the effect on the market; dishonest intent need not be proved." },
        { wrong: "Only individuals can commit market abuse.", right: "Any person, including a company, can commit it." },
        { wrong: "Market abuse means insider dealing only.", right: "It also covers unlawful disclosure and market manipulation." },
        { wrong: "Market abuse is punished mainly by prison.", right: "It is mainly a civil regime: fines, censure, injunctions and restitution." }
      ],
      check: {
        q: "Spreading a false rumour to push a share price down is an example of which form of market abuse?",
        options: ["Unlawful disclosure", "Insider dealing", "Market manipulation"],
        answer: 2,
        why: "Spreading false or misleading information that is likely to move a price is market manipulation."
      }
    },
    h1c: {
      cap: "Money laundering",
      tldr: "Laundering makes crime money look clean by placement, layering and integration; laundering, not reporting and tipping off are crimes.",
      icon: "money",
      points: [
        { h: "What it is", t: "**Money laundering** is the process of making money or property that came from **crime** appear to come from a **legitimate** source, so that criminals can use it without suspicion." },
        { h: "Any crime", t: "The proceeds of **any crime** can be laundered: drug dealing, fraud, theft, bribery, and **tax evasion** too." },
        { h: "Placement", t: "**Placement** is the first stage: the criminal cash is put into the financial system, for example paid into bank accounts in small sums or mixed with the takings of a cash business." },
        { h: "Layering", t: "**Layering** hides the trail: the funds are moved through many **transactions**, accounts, companies and countries so that their source becomes hard to trace." },
        { h: "Integration", t: "**Integration** is the last stage: the funds come back into the **legitimate economy** looking clean, for example as the purchase of property, a business or luxury goods, or as a 'loan'." },
        { h: "Laundering offences", t: "The **Proceeds of Crime Act 2002**: to **conceal, convert or transfer** criminal property (s.327), to **enter into an arrangement** helping another to (s.328), or to **acquire, use or possess** it (s.329), knowing or suspecting what it is." },
        { h: "Failure to report", t: "A person in the **regulated sector** (such as accountancy) commits an offence by **failing to disclose** (s.330) a known or suspected case, or one they had reasonable grounds to suspect, to the **nominated officer** or the **NCA**." },
        { h: "Tipping off", t: "**Tipping off** (s.333A) is telling someone, usually the suspect, that a report has been made or an investigation is under way, in a way likely to **prejudice** it. An **authorised disclosure** before acting is a defence to laundering." }
      ],
      visual: {
        kind: "flow", title: "The three stages of laundering",
        steps: [
          { h: "Crime", t: "Proceeds of fraud, theft, drugs or tax evasion" },
          { h: "Placement", t: "Cash enters the financial system" },
          { h: "Layering", t: "Many transactions hide where it came from" },
          { h: "Integration", t: "Funds return looking legitimate" }
        ]
      },
      terms: [
        { t: "Money laundering", d: "The process of making the proceeds of crime appear to come from a legitimate source." },
        { t: "Criminal property", d: "Money or other property that is, or represents, a benefit from criminal conduct, known or suspected to be so." },
        { t: "Placement", d: "The stage of laundering in which criminal proceeds are first put into the financial system." },
        { t: "Layering", d: "The stage of laundering in which funds pass through many transactions to hide their source." },
        { t: "Integration", d: "The stage of laundering in which funds re-enter the legitimate economy looking clean." },
        { t: "Tipping off", d: "Telling someone that a suspicion has been reported or an investigation is under way, in a way likely to prejudice it." },
        { t: "Nominated officer", d: "The person in a firm who receives staff reports of suspected money laundering and decides whether to report them to the authorities; also called the MLRO." }
      ],
      example: {
        scenario: "Corvin Ashby runs a car wash that takes cash. A gang gives him stolen money each week, which he adds to the takings and banks. The money is then paid to an overseas company 'for equipment' and returned to the gang as a 'loan' to buy a flat. Corvin's accountant, Isla Merrow, notices takings far above what the site could earn.",
        steps: [
          "Placement: the stolen cash enters the bank mixed with real takings.",
          "Layering: the payment to the overseas company hides where the funds came from.",
          "Integration: the 'loan' and the flat bring the funds back looking legitimate.",
          "Corvin: he converts and transfers criminal property, so he commits a laundering offence.",
          "Isla: as an accountant she must report her suspicion to her firm's nominated officer, and must not warn Corvin."
        ],
        answer: "All three stages are present; Corvin commits a laundering offence, and Isla commits an offence if she fails to report or tips Corvin off."
      },
      traps: [
        { wrong: "Only drug money can be laundered.", right: "The proceeds of any crime count, including fraud and tax evasion." },
        { wrong: "Laundering needs large sums.", right: "There is no minimum amount; small sums are criminal property too." },
        { wrong: "An accountant should first warn the client.", right: "Warning the client can be tipping off, itself a crime." },
        { wrong: "Layering comes first.", right: "The order is placement, then layering, then integration." }
      ],
      check: {
        q: "Which stage of money laundering is the purchase of a house with funds that now look clean?",
        options: ["Placement", "Integration", "Layering"],
        answer: 1,
        why: "Integration is the final stage, when laundered funds return to the legitimate economy, for example through buying property."
      }
    },
    h1d: {
      cap: "Controls on laundering",
      tldr: "A firm fights laundering with a risk-based approach: assess risks, set controls, name an officer, train and screen staff.",
      icon: "shield",
      points: [
        { h: "Risk-based approach", t: "The **Money Laundering Regulations 2017** require a business to **identify and assess** the money laundering risks it faces and match its controls to them: **more effort where the risk is higher**, less where it is lower." },
        { h: "Risk assessment", t: "The firm's **risk assessment** looks at its **customers**, the **countries** it deals with, its **products and services**, its **transactions** and its **delivery channels**, such as clients it never meets. It is **written down** and kept up to date." },
        { h: "Policies and controls", t: "The firm sets **written policies, controls and procedures** covering customer checks, reporting, record keeping, monitoring and communication, in proportion to its size and risks, and **approved by senior management**." },
        { h: "Nominated officer", t: "A **nominated officer** (MLRO) receives staff **suspicion reports** and decides whether to send a **suspicious activity report** to the **National Crime Agency** (NCA), which houses the UK's financial intelligence unit." },
        { h: "Senior responsibility", t: "A member of **senior management** or the board is responsible for compliance. The tone set at the top decides whether staff take the rules seriously." },
        { h: "People", t: "Staff are **screened** on joining and in sensitive roles, and **trained** regularly to spot warning signs and to know how to report. Staff must know that reporting protects them." },
        { h: "Independent review", t: "Where its size and nature call for it, the firm has an **independent audit** of its controls, which tests whether policies are followed and work, and reports weaknesses to management." }
      ],
      visual: {
        kind: "cycle", title: "An anti-laundering framework",
        steps: [
          { h: "Assess risk", t: "Customers, countries, products, channels" },
          { h: "Set controls", t: "Written policies approved by senior management" },
          { h: "Train and screen", t: "Staff know the signs and how to report" },
          { h: "Report", t: "Suspicions to the nominated officer" },
          { h: "Review", t: "Independent audit, then update the assessment" }
        ]
      },
      terms: [
        { t: "Risk-based approach", d: "Matching the strength of anti-money-laundering controls to the level of risk each customer, product or area presents." },
        { t: "Risk assessment", d: "A firm's written review of the money laundering risks it faces from its customers, countries, products, transactions and channels." },
        { t: "MLRO", d: "The money laundering reporting officer, the nominated officer who receives internal reports and decides whether to report them outside the firm." },
        { t: "Financial intelligence unit", d: "The national body that receives and analyses suspicious activity reports." },
        { t: "Suspicious activity report", d: "A report of known or suspected money laundering made to the national financial intelligence unit." }
      ],
      example: {
        scenario: "Harrowgate Tax Advisers has just opened an office that will serve clients online in several countries. Its partner in charge, Nadia Fenwick, must update the firm's anti-money-laundering controls.",
        steps: [
          "Assess: clients the firm never meets, and those in higher-risk countries, raise the risk.",
          "Respond: apply stronger identity checks to those clients and lighter ones where the risk is low.",
          "Write it down: update the policies and have senior management approve them.",
          "People: train the new staff on the warning signs and on reporting to the MLRO.",
          "Review: plan an independent check of whether the new controls are working."
        ],
        answer: "Nadia should follow the risk-based approach: assess the new risks, fit the controls to them, train staff and review the result."
      },
      traps: [
        { wrong: "Every customer gets the same checks.", right: "A risk-based approach applies more checks where the risk is higher." },
        { wrong: "The MLRO reports every staff concern outside the firm.", right: "The MLRO decides whether each internal report should go to the financial intelligence unit." },
        { wrong: "A risk assessment is done once.", right: "It is kept up to date as the business, its customers and the risks change." },
        { wrong: "Compliance is the MLRO's job alone.", right: "Senior management is responsible, and every member of staff must report suspicions." }
      ],
      check: {
        q: "Under a risk-based approach, how should a firm treat a customer that presents a higher risk?",
        options: ["Apply lighter checks", "Apply stronger checks", "Apply the same checks"],
        answer: 1,
        why: "The risk-based approach matches controls to risk, so higher-risk customers receive stronger checks."
      }
    },
    h1e: {
      cap: "Know your customer",
      tldr: "Firms identify and verify customers and owners, monitor them, keep records five years, and check and share how well the rules are kept.",
      icon: "search",
      points: [
        { h: "What CDD is", t: "**Customer due diligence (CDD)** means **identifying** the customer and **verifying** that identity from reliable, independent documents or data, identifying the **beneficial owner**, and understanding the **purpose and nature** of the relationship." },
        { h: "When it is done", t: "CDD is done when a **business relationship** starts, for an **occasional transaction** above a set amount, whenever money laundering is **suspected**, and when the firm **doubts** identity information it already holds." },
        { h: "Ongoing monitoring", t: "CDD does not stop at the start: the firm **monitors** the relationship, checks that transactions fit what it knows of the customer, and keeps the information **up to date**." },
        { h: "Simplified and enhanced", t: "**Simplified** due diligence may be used where the risk is shown to be **low**. **Enhanced** checks are needed where it is **high**: politically exposed persons and their families and associates, high-risk countries, and unusual transactions with no clear purpose." },
        { h: "If CDD fails", t: "A firm that **cannot complete** CDD must **not** start the relationship or carry out the transaction, must **end** an existing relationship, and must consider whether to make a **suspicion report**." },
        { h: "Relying on others", t: "A firm may **rely on another regulated firm** to carry out CDD, but it stays **responsible** for any failure. It must obtain the information at once and be able to get copies of the evidence **without delay**." },
        { h: "Record keeping", t: "Under the **Money Laundering Regulations 2017**, CDD evidence and transaction records are kept for **five years** after the relationship ends or the occasional transaction is completed, so that the authorities can follow the trail." },
        { h: "Monitor and communicate", t: "The **MLRO reports** to senior management on how the rules are kept, an **independent review** tests controls, and policies are **communicated** to all staff, branches and subsidiaries through training and written guidance." }
      ],
      visual: {
        kind: "scale", title: "How much due diligence?",
        left: { h: "Simplified", t: "Shown to be low risk" },
        right: { h: "Enhanced", t: "High risk, such as politically exposed persons" },
        marks: [
          { at: 15, h: "Listed company in a low-risk country" },
          { at: 50, h: "Standard CDD for most customers" },
          { at: 85, h: "Overseas minister's family trust" }
        ]
      },
      terms: [
        { t: "Customer due diligence", d: "Identifying and verifying a customer and its beneficial owner, understanding the relationship, and monitoring it over time." },
        { t: "Beneficial owner", d: "The individual who ultimately owns or controls a customer, or on whose behalf a transaction is carried out." },
        { t: "Enhanced due diligence", d: "Extra checks applied to customers or transactions that present a higher risk of money laundering." },
        { t: "Simplified due diligence", d: "Lighter checks allowed where a customer or product is shown to present a low risk." },
        { t: "Politically exposed person", d: "A person who holds or has held a prominent public function. Their family members and close associates are not PEPs themselves but receive the same enhanced checks." },
        { t: "Reliance", d: "Using CDD carried out by another regulated firm, while staying responsible for it." }
      ],
      example: {
        scenario: "Pellinor Accountants is asked to act for Strathcairn Holdings Ltd, a new client owned through two overseas companies. The client's director, Rosalind Veitch, says the real owner wants to stay unnamed. Strathcairn's bank has already checked the company's identity.",
        steps: [
          "Identify and verify: Pellinor must check Strathcairn's identity from reliable, independent sources.",
          "Beneficial owner: it must find out who ultimately owns or controls Strathcairn; a wish to stay unnamed is no answer.",
          "Risk: an owner hidden behind overseas companies raises the risk, so enhanced checks are needed.",
          "Reliance: Pellinor may rely on the bank's checks, if the bank agrees, but remains responsible and must get the evidence promptly.",
          "Failure: if the owner cannot be identified, Pellinor must not take the client on and should consider a report to its MLRO."
        ],
        answer: "Pellinor cannot accept Strathcairn until it has identified the beneficial owner; if it cannot, it must decline and consider reporting."
      },
      traps: [
        { wrong: "CDD is done once, when the client joins.", right: "The relationship is monitored and information kept up to date." },
        { wrong: "Relying on another firm moves the responsibility to it.", right: "The firm that relies stays responsible for any failure." },
        { wrong: "Records may be destroyed when the client leaves.", right: "They are kept for at least five years after the relationship ends." },
        { wrong: "If CDD cannot be finished, carry on and finish it later.", right: "The firm must not proceed, must end the relationship and should consider reporting." }
      ],
      check: {
        q: "Who is the beneficial owner of a company customer?",
        options: ["Its company secretary", "The individual who ultimately owns or controls it", "Its main bank"],
        answer: 1,
        why: "CDD looks behind the company to the individual who ultimately owns or controls it: the beneficial owner."
      }
    },
    h1f: {
      cap: "Bribery",
      tldr: "Offering or taking an advantage to make a function be performed improperly is bribery; a company is liable if it fails to prevent it.",
      icon: "handshake",
      points: [
        { h: "Giving a bribe", t: "Under the **Bribery Act 2010 s.1** a person **bribes** another by **offering, promising or giving** a financial or other **advantage**, intending to bring about or **reward** the **improper performance** of a function." },
        { h: "Taking a bribe", t: "Under **s.2** a person is **bribed** when they **request, agree to receive or accept** an advantage intending that a function should be performed improperly, or as a reward for performing it improperly." },
        { h: "Improper performance", t: "A function is performed improperly when it breaks the expectation that it will be done in **good faith**, **impartially** or in line with a **position of trust**, judged by what a **reasonable person** would expect." },
        { h: "Public and private", t: "Bribery covers **public functions** and **private business** alike: an advantage given to a buyer at another company is a bribe as much as one given to a tax inspector." },
        { h: "Foreign officials", t: "**Bribing a foreign public official** is a separate offence (**s.6**): an advantage meant to **influence** the official in that role, in order to **obtain or keep business** or a business advantage." },
        { h: "Failing to prevent", t: "Under **s.7** a **commercial organisation** commits an offence if a person **associated** with it (an employee, agent or anyone performing services for it) bribes another to obtain or keep business or an advantage **for it**." },
        { h: "Adequate procedures", t: "The organisation's only **defence** is that it had **adequate procedures** to prevent bribery, such as top-level commitment, risk assessment, due diligence on agents, training, and monitoring and review." },
        { h: "Hospitality and penalties", t: "Reasonable, proportionate **hospitality** is not in itself a bribe; lavish gifts meant to sway a decision can be. Individuals face up to **ten years' imprisonment** and an unlimited fine; organisations an **unlimited fine**." }
      ],
      visual: {
        kind: "compare", title: "The bribery offences",
        cols: ["Who commits it", "Key element"],
        rows: [
          { h: "Giving a bribe", cells: ["The person offering the advantage", "Intends improper performance or rewards it"] },
          { h: "Taking a bribe", cells: ["The person asking or accepting", "Function to be performed improperly"] },
          { h: "Foreign official", cells: ["The person paying the official", "To obtain or keep business"] },
          { h: "Failing to prevent", cells: ["The commercial organisation", "Associated person bribes for its benefit"] }
        ]
      },
      terms: [
        { t: "Bribery", d: "Offering, giving, requesting or accepting an advantage so that a function is performed improperly, or as a reward for it." },
        { t: "Advantage", d: "Anything of value, financial or not, such as money, gifts, jobs, trips or favours." },
        { t: "Improper performance", d: "Performing a function in breach of an expectation of good faith, impartiality or trust." },
        { t: "Associated person", d: "A person who performs services for or on behalf of an organisation, such as an employee, agent or subsidiary." },
        { t: "Adequate procedures", d: "The anti-bribery controls whose existence is a defence for an organisation charged with failing to prevent bribery." },
        { t: "Foreign public official", d: "A person who holds a public office or performs a public function for a country other than the organisation's own." }
      ],
      example: {
        scenario: "Tamsin Hollis, a sales agent for Orrinby Valves Ltd, pays a purchasing manager at a client company to choose Orrinby's bid. Orrinby's directors did not know. Orrinby had no anti-bribery policy and gave its agents no training.",
        steps: [
          "Tamsin: she gives an advantage intending the manager to choose bids improperly, so she commits the offence of giving a bribe.",
          "The manager: he accepts an advantage to perform his job improperly, so he commits the offence of taking a bribe.",
          "Orrinby: Tamsin is an associated person who bribed to win business for Orrinby.",
          "Knowledge: Orrinby's liability does not depend on its directors knowing.",
          "Defence: with no policy or training, Orrinby cannot show adequate procedures."
        ],
        answer: "Tamsin and the manager commit bribery offences, and Orrinby is liable for failing to prevent bribery."
      },
      traps: [
        { wrong: "Bribery only involves public officials.", right: "Bribes in private business are offences too." },
        { wrong: "A bribe has to be money.", right: "Any financial or other advantage counts: gifts, trips, jobs or favours." },
        { wrong: "A company is safe if its directors did not know.", right: "Failing to prevent needs no knowledge; only adequate procedures are a defence." },
        { wrong: "All hospitality is bribery.", right: "Reasonable and proportionate hospitality is normal business; it becomes a bribe if meant to induce improper conduct." }
      ],
      check: {
        q: "Which word describes a person who performs services for a company, such as its agent, in the corporate bribery offence?",
        options: ["Associated person", "Shadow director", "Beneficial owner"],
        answer: 0,
        why: "The failure-to-prevent offence is triggered when an associated person, one who performs services for the organisation, pays a bribe."
      }
    },
    h1g: {
      cap: "Corporate crime",
      tldr: "Fraud and false records are crimes; companies and partnerships also commit offences if they fail to prevent tax evasion or fraud.",
      icon: "warning",
      points: [
        { h: "Fraud", t: "**Fraud** is dishonest conduct, such as a **false representation**, a failure to disclose what one must, or **abuse of a position** of trust, intended to make a **gain** or cause a **loss** to another." },
        { h: "Running a company", t: "Officers commit offences by **falsifying or destroying accounting records**, **failing to keep** proper records, or making **false statements** to auditors or the authorities." },
        { h: "Winding up", t: "In a winding up, officers commit offences by **concealing or removing** company property, **destroying or falsifying** books, making **false statements** to the liquidator, or hiding assets in **anticipation** of the winding up." },
        { h: "Evasion and avoidance", t: "**Tax evasion** is illegal: hiding income or giving false information so as **not to pay tax that is due**. **Tax avoidance** uses the law to reduce tax and is not a crime, though it may be challenged." },
        { h: "Failing to prevent tax evasion", t: "Under the **Criminal Finances Act 2017** a **relevant body** commits an offence when a person **associated** with it, acting in that role, **criminally facilitates** another's tax evasion and the body failed to prevent it." },
        { h: "Failing to prevent fraud", t: "Under the **Economic Crime and Corporate Transparency Act 2023** (in force 1 September 2025), a body commits an offence when an associated person commits **fraud intending to benefit** it or its clients. Fraud **against** the body is excluded." },
        { h: "To whom it applies", t: "Both apply to **companies and partnerships**, not individuals. Failure to prevent fraud catches only **large** ones, meeting two of: **over 250 employees**, **over £36m turnover**, **over £18m total assets** in the previous year." },
        { h: "The defence", t: "The body has a defence if it had **reasonable prevention procedures** in place, or if it was not reasonable to expect any. It need not have known of the offence to be liable." }
      ],
      visual: {
        kind: "flow", title: "Failure to prevent tax evasion",
        steps: [
          { h: "Taxpayer evades", t: "A criminal evasion of tax by a taxpayer" },
          { h: "Associate facilitates", t: "An employee or agent knowingly helps, acting in that role" },
          { h: "Body failed to prevent", t: "No reasonable prevention procedures" },
          { h: "Body liable", t: "The company or partnership commits an offence" }
        ]
      },
      terms: [
        { t: "Fraud", d: "Dishonest conduct, such as a false representation or abuse of position, intended to make a gain or cause a loss." },
        { t: "Tax evasion", d: "Illegally escaping tax that is due, for example by hiding income or giving false information." },
        { t: "Tax avoidance", d: "Arranging affairs within the law to reduce the tax payable." },
        { t: "Relevant body", d: "A company or partnership, to which the offences of failing to prevent tax evasion and fraud apply." },
        { t: "Reasonable prevention procedures", d: "The controls whose existence is a defence for a relevant body charged with failing to prevent tax evasion or fraud." },
        { t: "Facilitation of tax evasion", d: "Knowingly helping another person to evade tax." }
      ],
      example: {
        scenario: "Dorian Kale, a manager at Lantry Wealth Partners, a partnership, helps a client hide investment income in an overseas account so that it is not declared to the tax authority. Lantry's partners did not know. Lantry has no procedures to stop staff helping clients evade tax.",
        steps: [
          "Taxpayer: the client hides income that is taxable, which is criminal tax evasion.",
          "Associated person: Dorian, acting as Lantry's manager, knowingly helps the client, so he criminally facilitates the evasion.",
          "Relevant body: Lantry is a partnership, so the offence can apply to it.",
          "Knowledge: the partners' ignorance does not matter.",
          "Defence: Lantry has no reasonable prevention procedures, so it has no defence."
        ],
        answer: "The client and Dorian commit offences, and Lantry commits the offence of failing to prevent the facilitation of tax evasion."
      },
      traps: [
        { wrong: "Tax avoidance is a crime.", right: "Avoidance is within the law; evasion is the crime." },
        { wrong: "Failure to prevent applies to sole traders.", right: "It applies to relevant bodies: companies and partnerships." },
        { wrong: "The body must know of the offence.", right: "It is liable without knowledge unless it had reasonable prevention procedures." },
        { wrong: "Destroying the books is only a breach of duty.", right: "Falsifying or destroying records, above all near a winding up, is a crime." }
      ],
      check: {
        q: "Which of these is a crime?",
        options: ["Tax planning", "Tax avoidance", "Tax evasion"],
        answer: 2,
        why: "Tax evasion, illegally escaping tax that is due, is a crime. Avoidance and planning use the law to reduce tax."
      }
    },
    h1h: {
      cap: "Fraudulent trading",
      tldr: "Fraudulent trading needs dishonesty and is also a crime; wrongful trading is directors trading on when insolvency is unavoidable.",
      icon: "scale",
      points: [
        { h: "Fraudulent trading", t: "**Fraudulent trading** (**Insolvency Act 1986 s.213**) is carrying on a company's business with **intent to defraud creditors** or for any **fraudulent purpose**, such as taking customers' money for goods it knows it will never supply." },
        { h: "Dishonesty needed", t: "Fraudulent trading needs **actual dishonesty**. In **Re Patrick and Lyon (1933)** the court held that it requires real moral blame, not mere carelessness or bad judgement." },
        { h: "Anyone knowingly a party", t: "Liability is not limited to directors: **any person knowingly a party** to the fraud, such as a manager or an outside lender, can be liable." },
        { h: "Civil and criminal", t: "In a **winding up** the court, on the **liquidator's** application, may order those responsible to **contribute** to the company's assets. It is also a **crime** (**Companies Act 2006 s.993**), whether or not the company is wound up." },
        { h: "Wrongful trading", t: "**Wrongful trading** (**s.214**) is a **civil** matter only. A **director** is liable if, before the company went into **insolvent liquidation**, they knew or **ought to have concluded** that there was **no reasonable prospect** of avoiding it, and carried on." },
        { h: "The standard", t: "A director is judged against a **reasonably diligent person** with both the knowledge, skill and experience **expected** of someone in their role and the knowledge, skill and experience they **actually have**. The higher standard applies." },
        { h: "The defence", t: "A director escapes liability by showing that, once they knew or ought to have known, they **took every step** to minimise the potential loss to **creditors**. In **Re Produce Marketing Consortium (1989)** the directors failed and had to contribute." },
        { h: "The result", t: "Money ordered to be paid goes to the **company's assets** for the creditors. Directors who traded fraudulently or wrongfully may also be **disqualified** under the **Company Directors Disqualification Act 1986** (s.10)." }
      ],
      visual: {
        kind: "compare", title: "Fraudulent and wrongful trading",
        cols: ["Fraudulent trading", "Wrongful trading"],
        rows: [
          { h: "Mental element", cells: ["Intent to defraud: dishonesty", "Knew or ought to have concluded"] },
          { h: "Who is liable", cells: ["Anyone knowingly a party", "Directors, shadow directors included"] },
          { h: "Kind of liability", cells: ["Civil and criminal", "Civil only"] },
          { h: "Needs a winding up", cells: ["For civil liability; crime at any time", "Yes, insolvent liquidation"] },
          { h: "Defence", cells: ["None once dishonesty is proved", "Took every step to minimise loss"] }
        ]
      },
      terms: [
        { t: "Fraudulent trading", d: "Carrying on a company's business with intent to defraud creditors or for any fraudulent purpose." },
        { t: "Wrongful trading", d: "A director allowing a company to keep trading after they knew, or ought to have concluded, that insolvent liquidation could not reasonably be avoided." },
        { t: "Insolvent liquidation", d: "A winding up in which the company's assets are not enough to pay its debts and the costs of the winding up." },
        { t: "Shadow director", d: "A person on whose directions or instructions the directors of a company are used to act, though not appointed as a director." },
        { t: "Contribution order", d: "A court order that a person pay a sum into the company's assets for the benefit of its creditors." }
      ],
      example: {
        scenario: "The accounts of Fenmoor Print Ltd showed heavy losses for two years, and by March its bank had refused further credit. Its directors, Callum Breck and Aileen Drury, honestly hoped for a large new contract and kept trading and buying on credit until November, when Fenmoor went into insolvent liquidation owing far more.",
        steps: [
          "Fraudulent trading: there is no sign of intent to defraud; the directors honestly hoped to recover, so this does not fit.",
          "Wrongful trading: by March, a reasonably diligent director would have concluded that there was no reasonable prospect of avoiding insolvent liquidation.",
          "Standard: honest hope is not enough; the test asks what they ought to have concluded.",
          "Defence: they did not take every step to minimise creditors' loss; they ran up more debt.",
          "Result: the liquidator can ask the court to order them to contribute to Fenmoor's assets."
        ],
        answer: "Callum and Aileen are liable for wrongful trading, not fraudulent trading, and may be ordered to contribute to Fenmoor's assets."
      },
      traps: [
        { wrong: "Wrongful trading needs dishonesty.", right: "It is judged by what a reasonably diligent director ought to have concluded; honesty is no defence." },
        { wrong: "Only directors can be liable for fraudulent trading.", right: "Anyone knowingly a party to it can be liable." },
        { wrong: "Wrongful trading is a crime.", right: "It is civil only; fraudulent trading is both civil and criminal." },
        { wrong: "A director with little experience is judged on their own skill alone.", right: "The minimum is what is reasonably expected of someone in that role; more is expected if they have more." }
      ],
      check: {
        q: "Which of these can lead to a criminal prosecution?",
        options: ["Wrongful trading", "Fraudulent trading", "Breach of the duty of care"],
        answer: 1,
        why: "Fraudulent trading is a criminal offence as well as a ground for civil liability. Wrongful trading is civil only."
      }
    }
  },
  questions: [
    {
      id: "h1a-01", o: "h1a", type: "mc", marks: 1, diff: 1,
      stem: "Information can be inside information only if it has not been ________.\nWhich word(s) correctly complete this sentence?",
      options: ["written down", "made public", "approved by the board"],
      answer: 1,
      wrong: { 0: "Inside information may be spoken or written; its form does not matter.", 2: "Board approval has nothing to do with it; the test is whether the information is public." },
      why: "One element of inside information is that it has not been made public. Once properly announced, the information is available to all investors.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1a-02", o: "h1a", type: "mc", marks: 1, diff: 2,
      stem: "When is the offence of encouraging another person to deal in securities on inside information complete?",
      options: [
        "When the encouragement is given",
        "When the other person deals",
        "When the other person makes a profit"
      ],
      answer: 0,
      wrong: { 1: "No dealing needs to follow; encouraging is a separate offence from dealing.", 2: "Profit is irrelevant; the offence is the encouragement itself." },
      why: "Encouraging another to deal is a separate offence from dealing. It is committed by the encouragement itself, whether or not any dealing takes place.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1a-03", o: "h1a", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT an offence under the law on insider dealing?",
      options: [
        "Dealing in securities on the basis of inside information",
        "Disclosing inside information other than in the proper course of a job",
        "Failing to report a suspicion that someone else has dealt"
      ],
      answer: 2,
      wrong: { 0: "Dealing on inside information is the main insider dealing offence.", 1: "Improper disclosure of inside information is one of the three insider dealing offences." },
      why: "A duty to report suspicions belongs to the money laundering rules. The insider dealing offences are dealing, encouraging another to deal and disclosing inside information improperly.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1a-04", o: "h1a", type: "mc", marks: 1, diff: 1,
      stem: "A person who knowingly receives inside information from a company's director is a ________ insider.\nWhich word(s) correctly complete this sentence?",
      options: ["secondary", "corporate", "primary"],
      answer: 0,
      wrong: { 1: "Insiders are classed as primary or secondary; there is no category of corporate insider.", 2: "Primary insiders get the information through their own link with the issuer, as director, employee, shareholder or adviser." },
      why: "A secondary insider is a person whose direct or indirect source of inside information is a primary insider, such as a director.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1a-05", o: "h1a", type: "match", marks: 1, diff: 2,
      stem: "Classify each person in relation to information about Dunlevy Brewing plc.",
      rows: [
        "A friend told of an unannounced takeover by Dunlevy's director, knowing where it came from",
        "Dunlevy's finance director, who learns of the takeover at a board meeting",
        "An investor who reads Dunlevy's published annual report"
      ],
      cols: ["Primary insider", "Secondary insider", "Not an insider"],
      answer: [1, 0, 2],
      why: "A director has inside information through office: a primary insider. A person knowingly tipped off by a primary insider is a secondary insider. Published information is not inside information, so the investor is not an insider.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1a-06", o: "h1a", type: "mc", marks: 1, diff: 2,
      stem: "Emrys Talbot overhears a stranger in a café say that a listed company might be taken over one day. He has no idea where the rumour came from, but he buys some of its shares.\nWhat is Emrys's position?",
      options: [
        "He is not an insider: the rumour is not inside information",
        "He is an insider, as he dealt on a rumour",
        "He is an insider only if the takeover happens"
      ],
      answer: 0,
      wrong: { 1: "Dealing on a rumour is not enough: the information must be inside information from an inside source.", 2: "What happens later does not turn a vague rumour into inside information." },
      why: "An insider must have inside information, specific or precise and unpublished, knowing that it is inside information from an inside source. A vague rumour from an unknown stranger meets neither test.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1a-07", o: "h1a", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is a defence to a charge of insider dealing?",
      options: ["The insider made only a small profit from the deal", "The insider gave the profit back later", "The insider would have dealt the same way anyway"],
      answer: 2,
      wrong: { 0: "There is no minimum profit; the size of the gain is no defence.", 1: "Returning the profit afterwards does not undo an offence already committed." },
      why: "An insider has a defence if they would have done what they did even without the information, for example selling to meet a debt fixed before they learned the news.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1a-08", o: "h1a", type: "mc", marks: 2, diff: 2,
      stem: "Henrik Solvang, an external auditor, learns while auditing Tallis Shipping plc that Tallis is about to lose its largest contract. Before the news is announced, he sells the Tallis shares he owns.\nWhich statement is correct?",
      options: [
        "He is not an insider because he is not employed by Tallis",
        "He commits no offence because he sold rather than bought",
        "He commits only the offence of encouraging another to deal",
        "He is an insider and commits the offence of dealing"
      ],
      answer: 3,
      wrong: { 0: "Access through a profession, such as auditing, makes a person a primary insider.", 1: "Selling to avoid a loss is dealing just as buying to make a profit is.", 2: "He dealt himself; he did not encourage anyone else." },
      why: "Henrik gained unpublished, price-sensitive information through his profession, so he is an insider. Selling the shares before the announcement is the offence of dealing.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1a-09", o: "h1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about inside information true or false?",
      rows: [
        "It must relate to particular securities or to particular issuers",
        "It may be information already announced to the market",
        "It must be specific or precise",
        "It must be contained in a written company document"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Inside information relates to particular securities or issuers, is specific or precise, has not been made public and is likely to move the price significantly. Its form does not matter, and announced information is no longer inside information.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1a-10", o: "h1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about disclosing inside information.\n1. An insider who passes inside information to a colleague as a proper part of their job commits an offence.\n2. An insider who passes inside information to a friend over dinner commits an offence.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Disclosure in the proper performance of a job is not an offence; statement 1 is wrong.", 2: "Statement 1 is wrong: proper disclosure at work is allowed.", 3: "Statement 2 is right: telling a friend is not part of anyone's job." },
      why: "The disclosing offence covers passing on inside information other than in the proper performance of employment, office or profession. Work-related disclosure is allowed; social disclosure is not.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1a-11", o: "h1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features of inside information?",
      options: [
        "It would be likely to have a significant effect on the price if made public",
        "It has been reported in a national newspaper",
        "It is general news about the economy as a whole",
        "It has not been made public",
        "It is any rumour about a company, however vague"
      ],
      answer: [0, 3],
      wrong: { 1: "Information reported widely in the press has been made public.", 2: "Inside information relates to particular securities or issuers, not the economy in general.", 4: "Inside information must be specific or precise; a vague rumour is not." },
      why: "Inside information is specific or precise, relates to particular securities or issuers, is not public and would be likely to have a significant effect on price if it were made public.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1a-12", o: "h1a", type: "mc", marks: 2, diff: 2,
      stem: "Mairi Lennox, a manager at Corbett Cables plc, knows that Corbett is about to announce a record order. Without saying why, she urges her brother to buy Corbett shares. He decides not to.\nWhich offence has Mairi committed?",
      options: ["Dealing", "Encouraging another to deal", "Tipping off", "None, as no shares were bought"],
      answer: 1,
      wrong: { 0: "Mairi has not bought or sold any securities herself.", 2: "Tipping off is an offence linked to money laundering investigations.", 3: "The encouraging offence does not need any dealing to follow." },
      why: "Urging another person to deal, knowing they have inside information, is the offence of encouraging. It is complete when the encouragement is given, whether or not the brother buys.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1a-13", o: "h1a", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is NOT a defence available to an individual charged with insider dealing?",
      options: [
        "They believed on reasonable grounds that the information had been widely disclosed",
        "They did not expect the dealing to result in a profit because of the information",
        "They would have done what they did even without the information",
        "They planned to give the profit to charity"
      ],
      answer: 3,
      wrong: { 0: "This is a recognised defence: belief on reasonable grounds that the information was public.", 1: "This is a recognised defence: no expectation of profit because of the information.", 2: "This is a recognised defence: they would have acted the same way anyway." },
      why: "The general defences are: no expected profit because of the information, a reasonable belief that it had been widely disclosed, or that they would have acted the same way without it. What is done with the profit is irrelevant.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1a-14", o: "h1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are primary insiders in relation to unpublished news about Quillon Pharma plc?",
      options: [
        "A Quillon scientist who learns at work that a drug trial has failed",
        "A journalist who reads Quillon's published annual report",
        "A lawyer who learns of a planned takeover while advising Quillon on it",
        "A neighbour told about the failed trial by the scientist"
      ],
      answer: [0, 2],
      wrong: { 1: "The annual report is published, so it is not inside information.", 3: "A person tipped off by a primary insider is a secondary insider." },
      why: "Primary insiders have the information through being a director, employee or shareholder of the issuer, or through access from their job, office or profession, as a professional adviser does.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1a-15", o: "h1a", type: "match", marks: 2, diff: 2,
      stem: "Each person below has inside information and knows it. Match each to the offence committed.",
      rows: [
        "Tobias Renwick urges his cousin to buy shares in a takeover target, without saying why",
        "Ines Carvalho tells a journalist friend about an unannounced merger her firm is advising on",
        "Bryony Achterberg sells her shares in her employer before an unannounced profit warning"
      ],
      cols: ["Dealing", "Encouraging another to deal", "Disclosing"],
      answer: [1, 2, 0],
      why: "Urging someone to buy is encouraging; passing on the news outside the proper course of a job is disclosing; selling the shares oneself is dealing.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1b-01", o: "h1b", type: "mc", marks: 1, diff: 1,
      stem: "Placing large orders with no intention of carrying them out, to give a false signal of demand, is ________.\nWhich word(s) correctly complete this sentence?",
      options: ["insider dealing", "unlawful disclosure", "market manipulation"],
      answer: 2,
      wrong: { 0: "Insider dealing uses inside information; these orders are about creating a false impression.", 1: "Nothing is disclosed; the orders themselves mislead." },
      why: "Orders that give a false or misleading signal about supply, demand or price are market manipulation, one of the forms of market abuse.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1b-02", o: "h1b", type: "mc", marks: 1, diff: 1,
      stem: "Who can be liable under the market abuse regime?",
      options: ["Any person, including a company", "Individual insiders only", "Companies whose shares are listed, only"],
      answer: 0,
      wrong: { 1: "Market abuse reaches further than insider dealing; it is not limited to insiders.", 2: "Individuals can be liable as well as companies." },
      why: "The market abuse regime applies to any person, so companies can be liable as well as individuals.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1b-03", o: "h1b", type: "mc", marks: 1, diff: 2,
      stem: "Market abuse is judged mainly by ________.\nWhich words correctly complete this sentence?",
      options: [
        "the effect of the behaviour on the market",
        "the person's dishonest intent",
        "whether a criminal court has convicted"
      ],
      answer: 0,
      wrong: { 1: "Dishonest intent need not be proved for market abuse.", 2: "The regime is civil; no criminal conviction is needed." },
      why: "The market abuse regime looks at the effect of behaviour on the market. It is civil, so the regulator need not prove intent or meet the criminal standard of proof.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1b-04", o: "h1b", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a form of market abuse?",
      options: ["Unlawful disclosure of inside information", "Market manipulation", "Wrongful trading"],
      answer: 2,
      wrong: { 0: "Unlawful disclosure of inside information is one of the three kinds of market abuse.", 1: "Market manipulation is one of the three kinds of market abuse." },
      why: "Wrongful trading is a director's civil liability in an insolvency. Market abuse covers insider dealing, unlawful disclosure of inside information and market manipulation.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1b-05", o: "h1b", type: "mc", marks: 1, diff: 1,
      stem: "The market abuse regime is mainly a ________ regime rather than a criminal one.\nWhich word(s) correctly complete this sentence?",
      options: ["contractual", "civil", "voluntary"],
      answer: 1,
      wrong: { 0: "The rules are imposed by law and enforced by a regulator, not agreed by contract.", 2: "Compliance is compulsory and backed by penalties." },
      why: "Market abuse is controlled mainly by civil and regulatory measures, such as fines and public censure, decided on the civil standard of proof.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1b-06", o: "h1b", type: "match", marks: 1, diff: 2,
      stem: "Is each of the following market manipulation?",
      rows: [
        "Spreading a false rumour of a takeover online to lift a share price",
        "Buying shares after studying a company's published accounts",
        "Two traders buying and selling the same shares between themselves to fake activity"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0],
      why: "Spreading false information and trading with no real change of ownership to fake activity both mislead the market. Investing on published information is ordinary trading.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1b-07", o: "h1b", type: "mc", marks: 1, diff: 1,
      stem: "Which body normally enforces the market abuse regime?",
      options: ["The market regulator", "The company's shareholders", "The company's auditor"],
      answer: 0,
      wrong: { 1: "Shareholders have no power to penalise market abuse.", 2: "An auditor reports on financial statements; it does not enforce market rules." },
      why: "Market abuse is enforced by the market regulator, which can impose fines, publish censure, seek injunctions and order restitution.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1b-08", o: "h1b", type: "mc", marks: 2, diff: 2,
      stem: "Fiorella Grassi, finance director of Mendip Ceramics plc, tells her tennis partner over coffee that Mendip will soon issue a profit warning. The partner does not trade.\nWhich form of market abuse has Fiorella committed?",
      options: ["Market manipulation", "None, as no trading took place", "Insider dealing by the partner", "Unlawful disclosure"],
      answer: 3,
      wrong: { 0: "She has not given a false signal or set an artificial price.", 1: "Disclosure is abuse in itself; no trading needs to follow.", 2: "The partner did not deal, so there is no dealing by the partner." },
      why: "Passing on inside information other than in the normal course of work is unlawful disclosure, a form of market abuse, whether or not anyone trades on it.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1b-09", o: "h1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about market abuse true or false?",
      rows: [
        "The only sanction for market abuse is imprisonment",
        "Market abuse cases are decided on the balance of probabilities",
        "Market abuse covers only dealing in shares by insiders",
        "A regulator can order restitution to those who lost"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Market abuse is mainly civil: it is decided on the balance of probabilities and punished by fines, censure, injunctions and restitution. It covers manipulation and unlawful disclosure as well as insider dealing.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1b-10", o: "h1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following sanctions can a market regulator impose for market abuse under its civil powers?",
      options: [
        "A financial penalty",
        "Imprisonment",
        "A public statement censuring the person",
        "Striking the company off the register",
        "Cancelling every contract made on the market that day"
      ],
      answer: [0, 2],
      wrong: { 1: "Imprisonment needs a criminal conviction in court; it is not a civil sanction.", 3: "Removing a company from the register is not a market abuse sanction.", 4: "Market contracts are not cancelled wholesale; restitution is ordered instead." },
      why: "Under the civil regime the regulator can impose fines, publish a statement of censure, seek injunctions and order restitution.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1b-11", o: "h1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about preventing market abuse.\n1. An issuer must make inside information about itself public as soon as possible.\n2. An issuer must keep a list of the people who have access to its inside information.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: issuers keep insider lists.", 1: "Statement 1 is also right: prompt announcement removes the advantage insiders would have.", 3: "Both statements describe duties placed on issuers." },
      why: "Prompt announcement shrinks the time in which inside information can be misused, and insider lists show who knew what, which helps detect and deter abuse.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1b-12", o: "h1b", type: "mc", marks: 2, diff: 2,
      stem: "Corriemuir Investments Ltd buys large numbers of shares in Drysdale plc in the last minutes of trading on the day a fund it manages is valued, so that Drysdale's closing price is pushed up artificially.\nWhich statement is correct?",
      options: [
        "This is lawful, as the shares were genuinely bought",
        "This is insider dealing, a crime by Corriemuir",
        "This is unlawful disclosure of inside information",
        "This is market manipulation, which can be penalised"
      ],
      answer: 3,
      wrong: { 0: "Genuine trades are still manipulation if they secure a price at an artificial level.", 1: "No inside information is used, so this is not insider dealing.", 2: "Nothing is disclosed to anyone." },
      why: "Trading to fix a price at an artificial level is market manipulation. The market abuse regime reaches companies, so the regulator can penalise Corriemuir.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1b-13", o: "h1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT market manipulation?",
      options: [
        "Issuing a misleading press release to push up a share price",
        "Placing and quickly cancelling large orders to mislead others",
        "Buying shares at a price set by genuine supply and demand",
        "Spreading false reports that a company faces a lawsuit"
      ],
      answer: 2,
      wrong: { 0: "A misleading release spreads false information that moves the price.", 1: "Orders never meant to be carried out give a false signal of demand.", 3: "False reports are dissemination of misleading information." },
      why: "Market manipulation gives false or misleading signals, fixes an artificial price or spreads false information. Trading at a price formed by real supply and demand is none of these.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1b-14", o: "h1b", type: "mc", marks: 2, diff: 3,
      stem: "Market abuse differs from the crime of insider dealing because market abuse ________.\nWhich word(s) correctly complete this sentence?",
      options: [
        "can be committed only by individuals",
        "must be proved beyond reasonable doubt",
        "can be shown without proof of intent",
        "applies only to the directors of the issuer"
      ],
      answer: 2,
      wrong: { 0: "Market abuse can be committed by any person, companies included.", 1: "That is the criminal standard; market abuse is civil.", 3: "Any person can commit market abuse." },
      why: "Market abuse is a civil regime judged on the effect of behaviour on the market, on the balance of probabilities, and it applies to any person, including companies.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1b-15", o: "h1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following help to prevent and detect market abuse?",
      options: [
        "Firms having systems to spot and report suspicious orders and trades",
        "Investors getting the regulator's approval before every trade",
        "Issuers keeping lists of those with access to inside information",
        "Directors being banned from owning any shares in their company"
      ],
      answer: [0, 2],
      wrong: { 1: "No regime requires approval of every trade; markets could not work that way.", 3: "Directors may own shares; they must not misuse inside information." },
      why: "Reporting of suspicious orders and trades and insider lists help regulators detect abuse and show who knew what.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1c-01", o: "h1c", type: "mc", marks: 1, diff: 1,
      stem: "The stage of money laundering in which criminal cash is first put into the financial system is ________.\nWhich word(s) correctly complete this sentence?",
      options: ["placement", "layering", "integration"],
      answer: 0,
      wrong: { 1: "Layering comes next: it moves funds already in the system to hide their source.", 2: "Integration is the last stage, when funds return looking clean." },
      why: "Placement is the first stage: the proceeds of crime enter the financial system, for example as many small cash deposits.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1c-02", o: "h1c", type: "mc", marks: 1, diff: 1,
      stem: "The proceeds of which crimes can be the subject of money laundering?",
      options: ["Drug dealing only", "Crimes involving more than a set sum", "Any crime, tax evasion included"],
      answer: 2,
      wrong: { 0: "Money laundering is not limited to drug money.", 1: "There is no minimum amount; small sums are criminal property too." },
      why: "Money laundering covers the proceeds of any criminal conduct, including fraud, theft and tax evasion.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1c-03", o: "h1c", type: "mc", marks: 1, diff: 1,
      stem: "Moving funds through a chain of companies in several countries to hide where they came from is which stage of money laundering?",
      options: ["Layering", "Integration", "Placement"],
      answer: 0,
      wrong: { 1: "Integration is when the funds come back into the legitimate economy.", 2: "Placement is putting the cash into the system in the first place." },
      why: "Layering moves funds through many transactions, accounts, companies and countries so that the trail back to the crime becomes hard to follow.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1c-04", o: "h1c", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT an offence under anti-money-laundering law?",
      options: [
        "Acquiring property known to be criminal property",
        "Telling a suspect that a report about them has been made",
        "Refusing a large cash payment from a customer"
      ],
      answer: 2,
      wrong: { 0: "Acquiring, using or possessing criminal property is a laundering offence.", 1: "Telling a suspect about a report in a way likely to prejudice an investigation is tipping off." },
      why: "Refusing a payment is not an offence; it may be a sensible response to a suspicion. Acquiring criminal property and tipping off are offences.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1c-05", o: "h1c", type: "mc", marks: 1, diff: 1,
      stem: "Telling a client that a suspicion about them has been reported to the authorities may be the offence of ________.\nWhich word(s) correctly complete this sentence?",
      options: ["failure to report", "market abuse", "tipping off"],
      answer: 2,
      wrong: { 0: "Failure to report is not making a report at all; here a report has been made.", 1: "Market abuse concerns behaviour in financial markets." },
      why: "Tipping off is disclosing that a report has been made or an investigation is under way, in a way likely to prejudice it.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1c-06", o: "h1c", type: "match", marks: 1, diff: 1,
      stem: "Match each step to the stage of money laundering it shows.",
      rows: [
        "Buying a hotel with funds that now appear clean",
        "Paying cash from robberies into many bank accounts in small amounts",
        "Sending funds through accounts in several countries"
      ],
      cols: ["Placement", "Layering", "Integration"],
      answer: [2, 0, 1],
      why: "Cash first entering banks is placement; moving it around to hide its source is layering; buying assets with clean-looking funds is integration.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1c-07", o: "h1c", type: "mc", marks: 1, diff: 2,
      stem: "An accountant has reported a suspicion of money laundering about a client. The client asks whether anything is wrong.\nWhat should the accountant do?",
      options: [
        "Tell the client, as a matter of courtesy",
        "Tell the client, as the report is already made",
        "Not reveal the report, as that may be tipping off"
      ],
      answer: 2,
      wrong: { 0: "Courtesy is no defence; revealing the report could prejudice an investigation.", 1: "Once a report is made, revealing it is exactly what tipping off covers." },
      why: "Disclosing that a report has been made, in a way likely to prejudice an investigation, is tipping off. The accountant must not alert the client.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1c-08", o: "h1c", type: "mc", marks: 2, diff: 2,
      stem: "Marisol Okafor, a bookkeeper at Hendry & Vane, an accountancy firm, notices that a client often receives large cash sums with no invoices. She suspects money laundering but says nothing, because she is not certain.\nWhich statement is correct?",
      options: [
        "She commits no offence, because she is not certain",
        "She commits the offence of tipping off",
        "She must first ask the client to explain the payments",
        "She may commit the offence of failing to report"
      ],
      answer: 3,
      wrong: { 0: "Certainty is not needed: suspicion, or reasonable grounds to suspect, is enough.", 1: "She has told no one, so she has not tipped anyone off.", 2: "Questioning the client is not required and could alert them." },
      why: "In a regulated business such as accountancy, a person who knows or suspects, or has reasonable grounds to suspect, laundering must report it. Doing nothing may be the offence of failing to report.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1c-09", o: "h1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about money laundering true or false?",
      rows: [
        "There is a minimum amount below which money cannot be laundered",
        "The proceeds of tax evasion can be laundered",
        "The three stages are placement, layering and integration",
        "Integration is the stage at which criminal cash first enters a bank"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "There is no minimum amount, and the proceeds of any crime, tax evasion included, can be laundered. The stages are placement, layering and integration; cash first enters a bank at placement.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1c-10", o: "h1c", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements about the money laundering offences.\n1. A person commits an offence by entering into an arrangement that they suspect helps another person keep criminal property.\n2. A person commits an offence by using criminal property only if they know for certain where it came from.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: suspicion that property is criminal is enough.", 2: "Statement 2 is wrong: certainty is not needed.", 3: "Statement 1 is right: helping another through an arrangement is an offence." },
      why: "The laundering offences include concealing or transferring criminal property, entering into arrangements that help another, and acquiring, using or possessing it. Each needs knowledge or suspicion, not certainty.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1c-11", o: "h1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about the offence of failing to report money laundering are correct?",
      options: [
        "It applies to people working in regulated businesses such as accountancy",
        "It is committed only if the laundering succeeds",
        "Suspicion, or reasonable grounds to suspect, can be enough",
        "It is a defence that the sum involved was small",
        "It applies only to a firm's directors"
      ],
      answer: [0, 2],
      wrong: { 1: "The offence is about failing to report the knowledge or suspicion, whatever happens to the funds.", 3: "There is no minimum sum.", 4: "Every person working in the regulated business who has the suspicion must report it." },
      why: "Those working in regulated businesses must report known or suspected laundering, and the duty can arise where there are reasonable grounds to suspect it, whatever the amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1c-12", o: "h1c", type: "mc", marks: 2, diff: 2,
      stem: "Barnaby Lisle lets his brother pay $40,000 into Barnaby's bank account and then transfers it, as asked, to an overseas company. Barnaby suspects that the money came from a fraud his brother committed.\nWhich statement is correct?",
      options: [
        "Barnaby commits a laundering offence by transferring criminal property",
        "Barnaby commits no offence, because the fraud was his brother's",
        "Barnaby commits no offence unless he knew for certain the money was criminal",
        "Barnaby commits only the offence of tipping off"
      ],
      answer: 0,
      wrong: { 1: "Laundering the proceeds of another person's crime is itself an offence.", 2: "Suspicion is enough; certainty is not needed.", 3: "He has not told anyone about a report or investigation." },
      why: "Transferring property one suspects is criminal property is a laundering offence. Barnaby also entered into an arrangement that helped his brother keep it.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1c-13", o: "h1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT be criminal property for the purposes of money laundering?",
      options: [
        "Profits from selling stolen goods",
        "Money taken from customers by fraud",
        "A payment received as a bribe",
        "Wages earned in a lawful job"
      ],
      answer: 3,
      wrong: { 0: "Profits from selling stolen goods are a benefit from crime.", 1: "Money obtained by fraud is the proceeds of crime.", 2: "A bribe is a benefit from the crime of bribery." },
      why: "Criminal property is a benefit from criminal conduct. Wages from lawful work come from no crime, so they are not criminal property.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1c-14", o: "h1c", type: "mc", marks: 2, diff: 3,
      stem: "A person who suspects that property is criminal property can protect themselves from a laundering charge by making an authorised disclosure ________.\nWhich word(s) correctly complete this sentence?",
      options: [
        "after the money has been spent",
        "only if the client agrees to it",
        "before dealing with the property",
        "only once a court has ordered it"
      ],
      answer: 2,
      wrong: { 0: "Reporting long after the event does not protect someone who dealt with the property knowingly.", 1: "The client's agreement is not needed, and asking for it could be tipping off.", 3: "No court order is needed to make a report." },
      why: "An authorised disclosure made before dealing with suspected criminal property, and consent to proceed where required, gives a defence to the main laundering offences.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1c-15", o: "h1c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following acts are laundering offences when the person suspects the property is criminal property?",
      options: [
        "Concealing it",
        "Reporting it to the nominated officer",
        "Refusing to handle it",
        "Converting it into another form"
      ],
      answer: [0, 3],
      wrong: { 1: "Reporting is what the law requires; it is a defence, not an offence.", 2: "Refusing to handle criminal property commits no offence." },
      why: "It is an offence to conceal, disguise, convert, transfer or remove criminal property, knowing or suspecting what it is.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1d-01", o: "h1d", type: "mc", marks: 1, diff: 1,
      stem: "Matching the strength of anti-money-laundering controls to the level of risk is called the ________ approach.\nWhich word(s) correctly complete this sentence?",
      options: ["rules-based", "risk-based", "zero-tolerance"],
      answer: 1,
      wrong: { 0: "A rules-based approach applies the same fixed rules whatever the risk.", 2: "Zero tolerance describes an attitude to wrongdoing, not how controls are scaled." },
      why: "The risk-based approach puts more effort where the risk of laundering is higher and less where it is lower.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1d-02", o: "h1d", type: "mc", marks: 1, diff: 1,
      stem: "Who should approve a firm's anti-money-laundering policies and controls?",
      options: ["The firm's senior management", "Each member of staff who handles client money", "The firm's clients"],
      answer: 0,
      wrong: { 1: "Staff must follow and be trained in the policies, but approval belongs to senior management.", 2: "Clients have no role in approving a firm's controls." },
      why: "Senior management approval shows commitment at the top and makes a named senior person responsible for the firm's compliance.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1d-03", o: "h1d", type: "mc", marks: 1, diff: 1,
      stem: "When should a firm update its written money laundering risk assessment?",
      options: [
        "Never, once it has been written",
        "Only when a regulator asks it to",
        "Whenever its business or risks change"
      ],
      answer: 2,
      wrong: { 0: "Risks change with new customers, products and countries, so the assessment must be kept up to date.", 1: "Keeping the assessment current is the firm's own duty, not only a response to the regulator." },
      why: "A risk assessment is reviewed and updated whenever the business or the risks it faces change.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1d-04", o: "h1d", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a factor a firm should consider in its money laundering risk assessment?",
      options: [
        "The countries its customers are based in",
        "The products and services it offers",
        "Its competitors' fee levels"
      ],
      answer: 2,
      wrong: { 0: "Countries are a key risk factor.", 1: "Products and services are a key risk factor." },
      why: "What competitors charge says nothing about the firm's exposure to laundering. A risk assessment considers customers, countries, products and services, transactions and delivery channels.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1d-05", o: "h1d", type: "mc", marks: 1, diff: 1,
      stem: "Staff who suspect money laundering should report it to the firm's ________.\nWhich word(s) correctly complete this sentence?",
      options: ["nominated officer", "external auditor", "largest client"],
      answer: 0,
      wrong: { 1: "The external auditor is not the channel for staff suspicion reports.", 2: "Telling a client could be tipping off." },
      why: "Internal reports go to the nominated officer (MLRO), who decides whether to report to the financial intelligence unit.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1d-06", o: "h1d", type: "match", marks: 1, diff: 1,
      stem: "Does each practice help a firm prevent money laundering?",
      rows: [
        "Regular staff training on the warning signs",
        "Letting staff skip checks on customers they like",
        "Screening staff who join sensitive roles"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0],
      why: "Training helps staff spot and report laundering and screening keeps unsuitable people out of sensitive roles. Skipping checks on favoured customers weakens the controls.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1d-07", o: "h1d", type: "mc", marks: 1, diff: 1,
      stem: "Who is ultimately responsible for a firm's compliance with anti-money-laundering rules?",
      options: ["Its customers", "Its junior staff", "Its senior management"],
      answer: 2,
      wrong: { 0: "Customers are checked by the firm; they are not responsible for its controls.", 1: "Junior staff must report suspicions, but responsibility for compliance lies higher up." },
      why: "A member of senior management or the board is responsible for compliance, and senior management approves the policies and controls.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1d-08", o: "h1d", type: "mc", marks: 2, diff: 2,
      stem: "Belvedere Exchange Ltd is launching an online currency service for customers it never meets, many in countries with weak anti-laundering laws. Its compliance manager, Ignatius Rowe, proposes using the same checks as for local walk-in customers.\nWhich response best follows the risk-based approach?",
      options: [
        "Use the same checks, because every customer must be treated alike",
        "Ask each customer to assess its own level of risk",
        "Drop checks for online customers to keep costs down",
        "Apply stronger checks to the new, higher-risk customers"
      ],
      answer: 3,
      wrong: { 0: "A risk-based approach does not treat every customer alike; it scales checks to risk.", 1: "The firm must assess the risk itself.", 2: "Higher risk calls for more checks, not fewer." },
      why: "Customers never met in person, and those in higher-risk countries, raise the risk, so the risk-based approach calls for stronger checks on them.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1d-09", o: "h1d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about anti-money-laundering controls true or false?",
      rows: [
        "A small firm needs no controls at all",
        "Controls should be proportionate to the size and nature of the business",
        "Senior management cannot be held responsible for compliance",
        "The firm's risk assessment should be written down"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Every firm in the regulated sector needs controls, scaled to its size and risks. Senior management is responsible, and the risk assessment is recorded in writing.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1d-10", o: "h1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are roles of a firm's money laundering reporting officer (MLRO)?",
      options: [
        "Receiving staff reports of suspected laundering",
        "Approving the firm's annual financial statements",
        "Telling clients when a report about them is made",
        "Deciding whether to report to the financial intelligence unit",
        "Setting the salaries of the firm's staff"
      ],
      answer: [0, 3],
      wrong: { 1: "Approving financial statements is the directors' job, not the MLRO's.", 2: "Telling clients could be tipping off.", 4: "Pay is not part of the MLRO's role." },
      why: "The MLRO receives internal suspicion reports, considers them and decides whether to pass them to the national financial intelligence unit.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1d-11", o: "h1d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about a firm's anti-money-laundering controls.\n1. Staff screening checks the suitability of people joining sensitive roles.\n2. Once a nominated officer has been appointed, other staff no longer need training.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: all relevant staff need training to spot and report suspicions.", 2: "Statement 2 is wrong.", 3: "Statement 1 is right: screening is a standard control." },
      why: "Screening keeps unsuitable people out of sensitive roles. Training is still needed for all relevant staff, because the nominated officer depends on them to spot and report suspicions.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1d-12", o: "h1d", type: "mc", marks: 2, diff: 2,
      stem: "Esme Tolland, a junior at Corrie & Pask, tells her manager she suspects a client of laundering money. The manager tells her to forget it, as the client pays high fees.\nWhich statement is correct?",
      options: [
        "The manager is right, as the client is valuable",
        "Esme should warn the client so it can explain",
        "Nothing need be done until the client is convicted",
        "The suspicion should go to the nominated officer"
      ],
      answer: 3,
      wrong: { 0: "Fee income never overrides the duty to report a suspicion.", 1: "Warning the client could be tipping off.", 2: "A report is based on suspicion; no conviction is needed." },
      why: "The firm's controls require suspicions to go to the nominated officer, who decides whether to report outside. A manager's wish to keep a client cannot stop that.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1d-13", o: "h1d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT part of a sound anti-money-laundering framework?",
      options: [
        "A written assessment of the firm's risks",
        "Identical checks for every customer, whatever the risk",
        "Regular training for relevant staff",
        "Independent review of whether controls work"
      ],
      answer: 1,
      wrong: { 0: "A written risk assessment is the starting point of the framework.", 2: "Training helps staff spot and report suspicions.", 3: "Independent review tests the controls." },
      why: "A sound framework is risk-based: checks are scaled to the risk, not applied identically to every customer.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1d-14", o: "h1d", type: "mc", marks: 2, diff: 2,
      stem: "Under the risk-based approach, a firm that finds a customer presents a low risk ________.\nWhich word(s) correctly complete this sentence?",
      options: [
        "must refuse to act for it",
        "need keep no records about it",
        "may apply lighter checks where the rules allow",
        "must report it to the financial intelligence unit"
      ],
      answer: 2,
      wrong: { 0: "Low risk is no reason to refuse a customer.", 1: "Records must still be kept for every customer.", 3: "Reports are made where laundering is suspected, not where risk is low." },
      why: "The risk-based approach allows lighter, simplified checks where a customer is shown to be low risk, while records are still kept.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1d-15", o: "h1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following raise a customer's money laundering risk?",
      options: [
        "The firm never meets the customer face to face",
        "The customer is a long-established listed company in a low-risk country",
        "The customer pays by transfer from its own account",
        "The customer is based in a country with weak anti-laundering laws"
      ],
      answer: [0, 3],
      wrong: { 1: "A listed company in a low-risk country is usually seen as lower risk.", 2: "Paying from its own account is normal and leaves a clear trail." },
      why: "Dealing with customers the firm never meets and those in countries with weak controls are recognised higher-risk factors.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1e-01", o: "h1e", type: "mc", marks: 1, diff: 1,
      stem: "Checking a customer's identity against reliable, independent documents or data is called ________ that identity.\nWhich word(s) correctly complete this sentence?",
      options: ["declaring", "verifying", "publishing"],
      answer: 1,
      wrong: { 0: "A customer declares who it is; the firm then has to check it.", 2: "Customer information is kept confidential, not published." },
      why: "CDD has two steps for identity: identifying the customer, then verifying that identity from reliable, independent sources.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1e-02", o: "h1e", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following best describes when customer due diligence is needed?",
      options: [
        "Only when a business relationship starts",
        "At the start of a relationship and at later points, such as when laundering is suspected",
        "Only for customers based abroad"
      ],
      answer: 1,
      wrong: { 0: "CDD is also needed on suspicion of laundering, on doubts about information held and for some occasional transactions, and the relationship is monitored throughout.", 2: "CDD applies to all customers; enhanced checks apply to high-risk ones." },
      why: "Under the Money Laundering Regulations 2017 (reg 27), CDD is done when a relationship starts, for occasional transactions above a set amount, whenever laundering is suspected, when the firm doubts identity information it holds, and at other times on a risk basis, with ongoing monitoring throughout.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1e-03", o: "h1e", type: "mc", marks: 1, diff: 1,
      stem: "Customer due diligence records must be kept for at least ________ after the business relationship ends.\nWhich word(s) correctly complete this sentence?",
      options: ["five years", "one year", "three months"],
      answer: 0,
      wrong: { 1: "One year falls short of the international standard.", 2: "Three months is far too short for the authorities to follow a trail." },
      why: "The international standard is that CDD and transaction records are kept for at least five years after the relationship ends or the occasional transaction is completed.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1e-04", o: "h1e", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT part of customer due diligence?",
      options: [
        "Identifying the beneficial owner",
        "Agreeing the fee with the customer",
        "Understanding the purpose of the business relationship"
      ],
      answer: 1,
      wrong: { 0: "Identifying the beneficial owner is part of CDD.", 2: "Understanding the purpose and nature of the relationship is part of CDD." },
      why: "Fees are a commercial matter. CDD covers identifying and verifying the customer, identifying the beneficial owner, understanding the relationship, and ongoing monitoring.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1e-05", o: "h1e", type: "mc", marks: 1, diff: 2,
      stem: "A firm relies on customer due diligence carried out by another regulated firm, and the checks prove faulty.\nWho remains responsible for meeting the rules?",
      options: ["Only the firm that did the checks", "The firm that relied on the checks", "The customer whose identity was checked"],
      answer: 1,
      wrong: { 0: "Reliance does not pass responsibility to the other firm.", 2: "The rules bind the firm, not its customer." },
      why: "A firm may rely on another regulated firm's CDD, but it keeps responsibility for any failure in it.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1e-06", o: "h1e", type: "match", marks: 1, diff: 2,
      stem: "Which level of due diligence does each case call for?",
      rows: [
        "A senior government minister from another country opens an account",
        "A local customer with an ordinary risk profile opens an account",
        "An existing customer makes a complex transfer of unusual size with no clear purpose"
      ],
      cols: ["Enhanced due diligence", "Standard due diligence"],
      answer: [0, 1, 0],
      why: "Politically exposed persons and complex, unusually large transactions with no clear purpose call for enhanced due diligence. An ordinary customer receives standard checks.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1e-07", o: "h1e", type: "mc", marks: 1, diff: 2,
      stem: "What must a firm do if it cannot complete customer due diligence on a new customer?",
      options: ["Take the customer on and finish the checks later", "Accept a signed promise from the customer instead", "Not take the customer on, and consider a report"],
      answer: 2,
      wrong: { 0: "The firm must not start the relationship until CDD is done.", 1: "A promise is not reliable, independent evidence." },
      why: "A firm that cannot complete CDD must not start the relationship or carry out the transaction, and must consider whether a suspicion report is needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1e-08", o: "h1e", type: "mc", marks: 2, diff: 2,
      stem: "Kilbride Accountants agrees to act for Ambergate Lettings Ltd. Kilbride checks that Ambergate is registered and confirms the identity of its director, Thaddeus Wrenfield, but does not find out who owns Ambergate, which is held through a company in another country.\nWhat has Kilbride failed to do?",
      options: [
        "Report Ambergate to the authorities at once",
        "Identify Ambergate's beneficial owner",
        "Check Ambergate's credit rating",
        "Verify Ambergate's registered name"
      ],
      answer: 1,
      wrong: { 0: "Overseas ownership alone is not a suspicion of laundering that must be reported.", 2: "A credit rating is a commercial check, not part of CDD.", 3: "Kilbride has checked the registration already." },
      why: "CDD requires the firm to identify the beneficial owner, the individual who ultimately owns or controls the customer, and to take reasonable steps to verify that identity.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1e-09", o: "h1e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about customer due diligence true or false?",
      rows: [
        "Ongoing monitoring checks that transactions fit what is known of the customer",
        "Simplified due diligence may be used for any customer the firm trusts",
        "Enhanced due diligence applies to politically exposed persons",
        "Transaction records may be destroyed as soon as each transaction is complete"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Monitoring checks transactions against what the firm knows. Simplified checks are allowed only where low risk is shown, not on trust. Politically exposed persons need enhanced checks, and records are kept for at least five years.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1e-10", o: "h1e", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements about customer due diligence.\n1. A firm need not repeat CDD on an existing customer, even when it suspects that customer of laundering.\n2. Relying on another firm's CDD passes responsibility for it to that other firm.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is wrong: a suspicion of laundering triggers CDD, even for an existing customer.", 1: "Statement 2 is wrong: the firm that relies stays responsible.", 2: "Both statements are wrong." },
      why: "CDD must be applied whenever laundering is suspected, and a firm that relies on another firm's checks keeps responsibility for them.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1e-11", o: "h1e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are occasions on which customer due diligence must be carried out?",
      options: [
        "When a suspicion of money laundering arises",
        "Only when the customer asks for it",
        "Only when the customer pays in cash",
        "When the firm doubts identity information it already holds",
        "Only once a year on a fixed date"
      ],
      answer: [0, 3],
      wrong: { 1: "CDD is a legal duty of the firm, not a service the customer requests.", 2: "The method of payment is not the trigger.", 4: "CDD is triggered by events and risk, not a fixed date." },
      why: "CDD is carried out when a business relationship starts, for large occasional transactions, whenever laundering is suspected and when the firm doubts information it holds.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1e-12", o: "h1e", type: "mc", marks: 2, diff: 2,
      stem: "Gwendolyn Saye, a partner at Ravelston LLP, is asked to act for the wife of a defence minister in another country, who wants to buy a large house.\nWhat level of due diligence should Ravelston apply?",
      options: [
        "Simplified, as she holds no public office herself",
        "Standard only, as buying a house is an ordinary purchase",
        "None, as property purchases are exempt",
        "Enhanced, as she is a PEP's family member"
      ],
      answer: 3,
      wrong: { 0: "Family members of a politically exposed person receive the same enhanced checks as the person.", 1: "Her status raises the risk above standard.", 2: "Property purchases are not exempt; they are a common way to integrate laundered funds." },
      why: "The minister is a politically exposed person (PEP). His wife is not a PEP herself, but a PEP's family members and close associates call for enhanced due diligence too, such as checking the source of funds.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1e-13", o: "h1e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a way for a firm to monitor and communicate its compliance with anti-money-laundering rules?",
      options: [
        "Regular reports from the MLRO to senior management",
        "Keeping the policies known only to the board",
        "Training staff on the firm's policies",
        "Independent review of how the controls work"
      ],
      answer: 1,
      wrong: { 0: "MLRO reports keep senior management informed of compliance.", 2: "Training communicates the policies to staff.", 3: "Independent review monitors whether controls are followed." },
      why: "Policies only work if staff know them, so they are communicated through training and guidance. Compliance is monitored by MLRO reports and independent review.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1e-14", o: "h1e", type: "mc", marks: 2, diff: 2,
      stem: "A firm that relies on another firm's customer due diligence must be able to obtain copies of the identity evidence ________.\nWhich word(s) correctly complete this sentence?",
      options: [
        "only with a court order",
        "without delay, on request",
        "only after five years",
        "never, as the other firm keeps it"
      ],
      answer: 1,
      wrong: { 0: "No court order is needed; the firms arrange access between themselves.", 2: "Five years is how long records are kept, not when they may be seen.", 3: "The relying firm must be able to get the evidence." },
      why: "The relying firm must obtain the CDD information at once and be able to get copies of the underlying evidence without delay when it asks.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1e-15", o: "h1e", type: "mr", marks: 2, diff: 2,
      stem: "Ellery & Moss ended its relationship with a client two years ago. Which TWO statements about its records for that client are correct?",
      options: [
        "It must still keep the client's CDD records",
        "It may destroy all records once the client leaves",
        "It must still keep records of the client's transactions",
        "It must hand all the records back to the client"
      ],
      answer: [0, 2],
      wrong: { 1: "Records are kept for at least five years after the relationship ends.", 3: "The firm keeps the records so the authorities can follow any trail." },
      why: "CDD evidence and transaction records are kept for at least five years after the relationship ends, so two years on both must still be held.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-01", o: "h1f", type: "mc", marks: 1, diff: 1,
      stem: "Offering a financial or other advantage, intending it to bring about the improper performance of a function, is the offence of ________.\nWhich word(s) correctly complete this sentence?",
      options: ["taking a bribe", "bribing another person", "tipping off"],
      answer: 1,
      wrong: { 0: "Taking a bribe is requesting or accepting an advantage, not offering one.", 2: "Tipping off concerns money laundering investigations." },
      why: "Offering, promising or giving an advantage intending to bring about or reward improper performance is the offence of bribing another person.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-02", o: "h1f", type: "mc", marks: 1, diff: 1,
      stem: "To which activities do the bribery offences apply?",
      options: ["Only the work of public officials and bodies", "Private business only", "Both public functions and private business"],
      answer: 2,
      wrong: { 0: "Bribery also covers private business, such as a payment to another company's buyer.", 1: "Bribery also covers public functions, such as those of officials." },
      why: "The Bribery Act 2010 covers public functions and private business activity alike.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-03", o: "h1f", type: "mc", marks: 1, diff: 2,
      stem: "When can a company be liable for failing to prevent a bribe paid by its agent?",
      options: [
        "Only if its directors knew of the bribe",
        "Without knowledge, unless it had adequate procedures",
        "Only if the bribe came out of the company's own funds"
      ],
      answer: 1,
      wrong: { 0: "The corporate offence needs no knowledge by the directors.", 2: "Whose money paid the bribe does not matter." },
      why: "Under the Bribery Act 2010 s.7, a commercial organisation is liable when an associated person bribes to win or keep business for it, unless it had adequate procedures to prevent bribery.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-04", o: "h1f", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT an advantage for the purposes of bribery?",
      options: ["A cash payment", "A copy of a published price list", "A free luxury holiday"],
      answer: 1,
      wrong: { 0: "Cash is a financial advantage.", 2: "A free holiday is an advantage of another kind." },
      why: "A published price list, available to all, gives no advantage. An advantage may be financial or of any other kind: money, gifts, trips, jobs or favours.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-05", o: "h1f", type: "mc", marks: 1, diff: 1,
      stem: "A commercial organisation charged with failing to prevent bribery has a defence if it had ________ procedures to prevent bribery.\nWhich word(s) correctly complete this sentence?",
      options: ["adequate", "informal", "optional"],
      answer: 0,
      wrong: { 1: "Informal procedures fall short; the test is whether they are adequate.", 2: "Optional procedures that staff may ignore do not prevent bribery." },
      why: "The only defence to the corporate offence is that the organisation had adequate procedures designed to prevent associated persons from bribing.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-06", o: "h1f", type: "match", marks: 1, diff: 1,
      stem: "Which offence does each person commit?",
      rows: [
        "A supplier who offers a buyer a cash gift to win an order",
        "A buyer who asks a supplier for a payment to choose its bid",
        "A licensing officer who accepts a holiday in return for granting a licence"
      ],
      cols: ["Giving a bribe", "Taking a bribe"],
      answer: [0, 1, 1],
      why: "Offering an advantage is giving a bribe. Requesting or accepting an advantage for performing a function improperly is taking a bribe.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-07", o: "h1f", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is most likely to be a bribe?",
      options: ["A modest working lunch with a client to discuss an order", "A luxury holiday for a buyer days before an award", "A company calendar sent to every customer at New Year"],
      answer: 1,
      wrong: { 0: "Reasonable, proportionate hospitality is normal business.", 2: "A small gift sent to all customers is not aimed at any decision." },
      why: "A lavish benefit given to a decision-maker just before a decision is likely to be meant to influence it improperly.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-08", o: "h1f", type: "mc", marks: 2, diff: 2,
      stem: "Leopold Haverty, an agent abroad for Sutherfield Pumps Ltd, pays a government official there to award Sutherfield a water contract. Sutherfield's board knew nothing of it.\nWhich statement is correct?",
      options: [
        "Only Leopold can be liable, as the board knew nothing",
        "Sutherfield is liable only if it paid the money itself",
        "Leopold bribes a foreign official; Sutherfield may be liable",
        "No offence is committed, as the official works for another state"
      ],
      answer: 2,
      wrong: { 0: "The corporate offence needs no knowledge by the board.", 1: "The offence covers bribes paid by associated persons such as agents.", 3: "Bribing a foreign public official is an offence in its own right." },
      why: "Paying an official to win business is bribery of a foreign public official. Leopold is an associated person, so Sutherfield is liable for failing to prevent it unless it had adequate procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-09", o: "h1f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about bribery true or false?",
      rows: [
        "Bribery can take place between two private companies",
        "An advantage must be money to count as a bribe",
        "Reasonable and proportionate hospitality is not in itself a bribe",
        "The corporate offence requires proof that the board approved the bribe"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Bribery reaches private business and any advantage, not only money. Proportionate hospitality is normal business. The corporate offence needs no board approval or knowledge.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-10", o: "h1f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about bribery.\n1. Requesting a bribe is an offence even if nothing is ever paid.\n2. Promising a bribe is an offence even if the promise is never kept.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: promising is enough.", 1: "Statement 1 is also right: requesting is enough.", 3: "Both statements are right." },
      why: "The offences cover offering, promising and giving, and requesting, agreeing to receive and accepting. Nothing has to change hands.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-11", o: "h1f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are procedures that help a company prevent bribery?",
      options: [
        "Leaving each agent to set their own rules",
        "Commitment to anti-bribery from the board",
        "Paying agents in cash to keep costs down",
        "Checking agents' background before hiring them",
        "Keeping the anti-bribery policy known only to directors"
      ],
      answer: [1, 3],
      wrong: { 0: "Agents need clear rules from the company.", 2: "Cash payments are hard to trace and raise the risk.", 4: "Staff and agents must know the policy for it to work." },
      why: "Adequate procedures include top-level commitment, risk assessment, due diligence on those acting for the company, communication and training, and monitoring and review.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-12", o: "h1f", type: "mc", marks: 2, diff: 2,
      stem: "Clementine Ashworth, a buyer for Morvane Hotels Ltd, tells a linen supplier she will choose its tender if it pays her daughter's school fees. The supplier refuses.\nWhich statement is correct?",
      options: [
        "Clementine commits an offence by requesting a bribe",
        "Clementine commits no offence, as nothing was ever paid",
        "Only the supplier could ever commit an offence here",
        "Morvane is liable for failing to prevent bribery"
      ],
      answer: 0,
      wrong: { 1: "Requesting an advantage is enough; nothing needs to be paid.", 2: "The person who asks for a bribe commits an offence too.", 3: "The corporate offence concerns bribes paid by associated persons to win business for the company, not bribes they ask for." },
      why: "Requesting an advantage, intending that a function be performed improperly, is the offence of being bribed, even if the request is refused.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-13", o: "h1f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an associated person of a company for the corporate offence of failing to prevent bribery?",
      options: [
        "An employee of the company",
        "An agent acting for the company",
        "A subsidiary performing services for it",
        "A rival company bidding against it"
      ],
      answer: 3,
      wrong: { 0: "Employees are associated persons.", 1: "Agents perform services on the company's behalf.", 2: "A subsidiary performing services for the company is an associated person." },
      why: "An associated person is one who performs services for or on behalf of the organisation. A rival bidder acts for itself, not for the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-14", o: "h1f", type: "mc", marks: 2, diff: 3,
      stem: "For bribery, whether a function was performed improperly is judged by ________.\nWhich word(s) correctly complete this sentence?",
      options: [
        "the briber's own view of it",
        "whether the payment was recorded in the accounts",
        "what a reasonable person would expect",
        "the size of the payment made"
      ],
      answer: 2,
      wrong: { 0: "The test is objective; the briber's opinion does not decide it.", 1: "Recording a payment does not make it proper.", 3: "There is no minimum size; small advantages can be bribes." },
      why: "Improper performance breaks an expectation of good faith, impartiality or trust, and the expectation is what a reasonable person would have.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-15", o: "h1f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about the offence of bribing a foreign public official are correct?",
      options: [
        "The briber must intend to influence the official in that role",
        "It applies only to payments above a set amount",
        "It applies only if the official changes a decision",
        "The briber must intend to obtain or keep business or an advantage"
      ],
      answer: [0, 3],
      wrong: { 1: "There is no minimum amount.", 2: "The offence is complete when the bribe is offered, promised or given, whatever the official then does." },
      why: "The offence needs an intention to influence the official in that capacity, and an intention to obtain or keep business or a business advantage.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1g-01", o: "h1g", type: "mc", marks: 1, diff: 1,
      stem: "Arranging affairs within the law to reduce the tax payable is tax ________.\nWhich word(s) correctly complete this sentence?",
      options: ["evasion", "avoidance", "facilitation"],
      answer: 1,
      wrong: { 0: "Evasion is illegally escaping tax that is due.", 2: "Facilitation means helping someone else evade tax, a crime." },
      why: "Tax avoidance uses the law to reduce tax and is not a crime. Tax evasion, which breaks the law, is.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1g-02", o: "h1g", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is a criminal offence?",
      options: ["Tax evasion", "Tax avoidance", "Tax planning"],
      answer: 0,
      wrong: { 1: "Avoidance uses the law to reduce tax; it is not a crime, though it may be challenged.", 2: "Arranging affairs lawfully to pay less tax is not a crime." },
      why: "Tax evasion is dishonestly escaping tax that is due, and it is a crime. Tax avoidance, within the law, is not.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1g-03", o: "h1g", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT a relevant body for the offence of failing to prevent the facilitation of tax evasion?",
      options: ["A limited company", "A partnership", "A sole trader"],
      answer: 2,
      wrong: { 0: "A company is a relevant body.", 1: "A partnership is a relevant body." },
      why: "Relevant bodies under the Criminal Finances Act 2017 are organisations: companies and partnerships. A sole trader is an individual, liable for their own offence if they help another evade tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1g-04", o: "h1g", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is an offence an officer can commit in connection with a winding up?",
      options: [
        "Concealing company property from the liquidator",
        "Submitting a genuine claim as a creditor",
        "Voting, as a creditor, at a meeting of all creditors"
      ],
      answer: 0,
      wrong: { 1: "Making a genuine claim in the liquidation is lawful.", 2: "Voting as a creditor is a lawful right." },
      why: "Officers commit offences by concealing or removing company property, or by destroying or falsifying the books, in or before a winding up.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1g-05", o: "h1g", type: "mc", marks: 1, diff: 1,
      stem: "A relevant body charged with failing to prevent the facilitation of tax evasion has a defence if it had reasonable ________ procedures.\nWhich word(s) correctly complete this sentence?",
      options: ["prevention", "accounting", "recruitment"],
      answer: 0,
      wrong: { 1: "Good accounting does not itself stop staff helping clients evade tax.", 2: "Recruitment checks are only one possible part of prevention." },
      why: "The defence is that the body had reasonable prevention procedures in place, or that it was not reasonable to expect it to have any.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1g-06", o: "h1g", type: "match", marks: 1, diff: 1,
      stem: "Is each of the following a crime?",
      rows: [
        "Hiding sales from the tax authority to pay less tax",
        "Claiming a tax relief that the law offers for research spending",
        "Destroying the company's books just before it is wound up"
      ],
      cols: ["Crime", "Not a crime"],
      answer: [0, 1, 0],
      why: "Hiding income is tax evasion and destroying books near a winding up is an offence by officers. Claiming a relief the law offers is lawful.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1g-07", o: "h1g", type: "mc", marks: 1, diff: 2,
      stem: "To whom do the offences of failing to prevent the facilitation of tax evasion and failing to prevent fraud apply?",
      options: ["Individuals only", "Government departments only", "Companies and partnerships"],
      answer: 2,
      wrong: { 0: "Individuals are liable for their own offences; the failure-to-prevent offences target organisations.", 1: "The offences are aimed at businesses, not only the state." },
      why: "Both offences apply to relevant bodies: companies and partnerships. Failing to prevent fraud (Economic Crime and Corporate Transparency Act 2023) applies only to large ones.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1g-08", o: "h1g", type: "mc", marks: 2, diff: 3,
      stem: "Wilhelmina Strake, an adviser employed by Thornbury Financial Ltd, knowingly sets up a hidden account so a client can keep income from the tax authority. Thornbury had trained staff and had strong procedures against this, which Wilhelmina deliberately got round.\nWhich statement is correct?",
      options: [
        "Thornbury is liable, as procedures are never a defence",
        "Wilhelmina commits no offence, as the tax was the client's",
        "The client commits no offence, as the adviser set up the account",
        "Thornbury may rely on its reasonable prevention procedures"
      ],
      answer: 3,
      wrong: { 0: "Reasonable prevention procedures are the defence the law provides.", 1: "Knowingly helping another to evade tax is itself a crime.", 2: "The client who keeps income from the tax authority commits evasion." },
      why: "The client evades tax and Wilhelmina criminally facilitates it. Thornbury commits the corporate offence only if it lacked reasonable prevention procedures, and here it had strong ones.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1g-09", o: "h1g", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about tax and the failure-to-prevent offences true or false?",
      rows: [
        "Tax avoidance is a criminal offence",
        "A relevant body can be liable without knowing of the facilitation",
        "A relevant body has a defence if it had reasonable prevention procedures",
        "A relevant body is liable only if its directors approved the offence"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Avoidance is lawful. The body needs no knowledge to be liable, and so no approval by its directors either. Its defence is to show reasonable prevention procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1g-10", o: "h1g", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. An officer who falsifies a company's books commits no crime unless the company is later wound up.\n2. Tax avoidance is a form of fraud.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is wrong: falsifying records is a crime in itself.", 1: "Statement 2 is wrong: avoidance is within the law.", 2: "Both statements are wrong." },
      why: "Falsifying accounting records is an offence whether or not a winding up follows. Tax avoidance uses the law to reduce tax and is not fraud.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1g-11", o: "h1g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are elements of the offence of failing to prevent the facilitation of tax evasion?",
      options: [
        "The body's directors approved the evasion",
        "A taxpayer criminally evades tax",
        "The body itself gained from the evasion",
        "A person associated with the body criminally facilitates the evasion while acting for it",
        "The tax evaded is above a set sum"
      ],
      answer: [1, 3],
      wrong: { 0: "No approval or knowledge by the directors is needed.", 2: "The body need not gain; the offence is failing to prevent its associate's facilitation.", 4: "There is no minimum sum." },
      why: "The offence has three stages: criminal evasion by a taxpayer, criminal facilitation by an associated person acting in that role, and the body's failure to prevent it.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1g-12", o: "h1g", type: "mc", marks: 2, diff: 2,
      stem: "Raffaella Quint, a sales manager at Dunmore Solar plc, knowingly tells customers that its panels qualify for a government grant when they do not, to boost Dunmore's sales. Dunmore has no anti-fraud procedures. Assume that the offence of failing to prevent fraud applies to Dunmore.\nWhich statement is correct?",
      options: [
        "Only Raffaella can be liable, as Dunmore did not authorise her",
        "Dunmore is not liable, as its directors did not know",
        "No offence is committed, as the customers chose to buy",
        "Dunmore may be liable for failing to prevent the fraud"
      ],
      answer: 3,
      wrong: { 0: "The corporate offence needs no authorisation by the company.", 1: "The corporate offence needs no knowledge by the directors.", 2: "Customers who buy because of a false statement are deceived; their choice is no defence." },
      why: "Raffaella, an associated person, commits fraud by a false representation intended to benefit Dunmore. With no reasonable prevention procedures, Dunmore has no defence and may be liable for failing to prevent it.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1g-13", o: "h1g", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a crime an officer can commit in running or winding up a company?",
      options: [
        "Making a false statement to the liquidator",
        "Destroying accounting records",
        "Voting against a proposal at a board meeting",
        "Removing company property before a winding up"
      ],
      answer: 2,
      wrong: { 0: "False statements to the liquidator are an offence.", 1: "Destroying records is an offence.", 3: "Removing property in anticipation of a winding up is an offence." },
      why: "Voting at a board meeting is a director's normal role. Lying to the liquidator, destroying records and moving property before a winding up are crimes.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1g-14", o: "h1g", type: "mc", marks: 2, diff: 3,
      stem: "The offences of failing to prevent the facilitation of tax evasion and failing to prevent fraud make a relevant body liable ________.\nWhich word(s) correctly complete this sentence?",
      options: [
        "only if one of its directors knew of the offence",
        "only for offences that its own directors commit",
        "only if the body itself had evaded the tax that was due",
        "without knowing, unless it had reasonable procedures"
      ],
      answer: 3,
      wrong: { 0: "No knowledge is needed by anyone in the body other than the associate.", 1: "They cover offences by any associated person, employees and agents included.", 2: "The body is liable for failing to prevent another's evasion, not for its own." },
      why: "These offences are committed without any knowledge by the body's managers. The defence is reasonable prevention procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1g-15", o: "h1g", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following can be associated persons of a relevant body?",
      options: [
        "A customer buying its products",
        "An employee acting in that role",
        "A competitor in the same market",
        "An agent providing services on its behalf"
      ],
      answer: [1, 3],
      wrong: { 0: "A customer does not act for the body.", 2: "A competitor acts for itself." },
      why: "An associated person is someone who performs services for or on behalf of the body, such as an employee or an agent.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-01", o: "h1h", type: "mc", marks: 1, diff: 1,
      stem: "Carrying on a company's business with intent to defraud creditors is ________ trading.\nWhich word(s) correctly complete this sentence?",
      options: ["wrongful", "insolvent", "fraudulent"],
      answer: 2,
      wrong: { 0: "Wrongful trading is carrying on when insolvency could not reasonably be avoided; it needs no intent to defraud.", 1: "Insolvent trading is not the name of this wrong." },
      why: "Fraudulent trading is carrying on business with intent to defraud creditors or for any fraudulent purpose.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-02", o: "h1h", type: "mc", marks: 1, diff: 1,
      stem: "What kind of liability does wrongful trading give rise to?",
      options: ["Criminal only", "Civil only", "Both civil and criminal"],
      answer: 1,
      wrong: { 0: "Wrongful trading is not a crime.", 2: "Fraudulent trading is both civil and criminal; wrongful trading is civil only." },
      why: "Wrongful trading (Insolvency Act 1986 s.214) leads to a civil order to contribute to the company's assets. Fraudulent trading is both civil and criminal.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-03", o: "h1h", type: "mc", marks: 1, diff: 2,
      stem: "Who can be liable for fraudulent trading?",
      options: ["Directors only", "Any person knowingly a party to it", "Directors and shadow directors only"],
      answer: 1,
      wrong: { 0: "Liability is not limited to directors.", 2: "Shadow directors can be liable, but so can anyone else knowingly a party." },
      why: "Liability for fraudulent trading extends to anyone knowingly a party to it, such as a manager or an outside lender.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-04", o: "h1h", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT true of wrongful trading?",
      options: [
        "It requires proof of dishonesty",
        "It applies to directors, including shadow directors",
        "It is judged by what a director ought to have concluded"
      ],
      answer: 0,
      wrong: { 1: "Wrongful trading applies to directors, shadow directors included.", 2: "It is judged by what the director knew or ought to have concluded." },
      why: "Dishonesty is needed for fraudulent trading, not wrongful trading, which applies to directors who knew or ought to have concluded that insolvent liquidation could not reasonably be avoided.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-05", o: "h1h", type: "mc", marks: 1, diff: 2,
      stem: "In Re Patrick and Lyon (1933), the court held that fraudulent trading requires ________.\nWhich word(s) correctly complete this sentence?",
      options: ["mere carelessness", "real dishonesty", "a written contract"],
      answer: 1,
      wrong: { 0: "Carelessness may support wrongful trading, but not fraudulent trading.", 2: "No written contract is needed." },
      why: "Re Patrick and Lyon decided that intent to defraud means actual dishonesty involving real moral blame.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-06", o: "h1h", type: "match", marks: 1, diff: 2,
      stem: "Match each feature to the kind of trading it belongs to.",
      rows: [
        "Can lead to a criminal conviction",
        "A defence that the director took every step to minimise creditors' loss",
        "Liability limited to directors and shadow directors"
      ],
      cols: ["Fraudulent trading", "Wrongful trading"],
      answer: [0, 1, 1],
      why: "Fraudulent trading is also a crime. Wrongful trading is civil, applies only to directors and shadow directors, and has the every-step defence.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-07", o: "h1h", type: "mc", marks: 1, diff: 1,
      stem: "Who applies to the court for an order that a director contribute to the company's assets for wrongful trading?",
      options: ["The liquidator", "The company's auditor", "The shareholders"],
      answer: 0,
      wrong: { 1: "The auditor has no role in bringing the claim.", 2: "Shareholders do not bring this claim." },
      why: "The liquidator applies to the court, and any contribution goes to the company's assets for the benefit of the creditors.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-08", o: "h1h", type: "mc", marks: 2, diff: 2,
      stem: "Marguerite Lowry, director of Sandown Joinery Ltd, takes deposits from customers for kitchens she knows the company will never fit, then puts the company into liquidation.\nWhich statement is correct?",
      options: [
        "This is wrongful trading only, as she was careless",
        "There is no liability, as the company is a separate person",
        "This is wrongful trading, which is a crime",
        "This is fraudulent trading, both civil and criminal"
      ],
      answer: 3,
      wrong: { 0: "Taking money for work she knew would never be done is dishonest, not careless.", 1: "Separate personality does not protect those knowingly party to fraudulent trading.", 2: "Wrongful trading is civil only." },
      why: "Taking customers' money for goods the company will never supply is trading with intent to defraud. Fraudulent trading leads to civil contribution and is also a crime.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-09", o: "h1h", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about fraudulent and wrongful trading true or false?",
      rows: [
        "Wrongful trading is judged partly by an objective standard",
        "An honest belief that things will improve is a complete defence to wrongful trading",
        "A contribution order adds money to the company's assets for its creditors",
        "Only directors can ever be liable for fraudulent trading"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Wrongful trading asks what a reasonably diligent director ought to have concluded, so honest hope is no defence. Contributions go to the company's assets. Anyone knowingly party can be liable for fraudulent trading.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-10", o: "h1h", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements about the standard applied in wrongful trading.\n1. A director with special financial skill is judged by the higher standard that skill sets.\n2. A director who lacks the skill expected of the role is judged only by their own lower skill.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the minimum is what is expected of someone in that role.", 2: "Statement 2 is wrong.", 3: "Statement 1 is right: actual skill raises the standard." },
      why: "A director is judged against a reasonably diligent person with the skill expected of the role and the skill the director actually has, whichever is higher. Lack of skill never lowers the standard.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-11", o: "h1h", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO must a liquidator show to obtain a wrongful trading order against a director?",
      options: [
        "The company has gone into insolvent liquidation",
        "The director intended to defraud creditors",
        "The director personally guaranteed the company's debts",
        "Earlier, the director knew or ought to have concluded it could not reasonably be avoided",
        "The shareholders voted to carry on trading"
      ],
      answer: [0, 3],
      wrong: { 1: "Intent to defraud is the test for fraudulent trading.", 2: "A personal guarantee is a separate matter between the director and a lender.", 4: "A shareholder vote is not an element of the claim." },
      why: "Wrongful trading needs an insolvent liquidation and a time before it when the director knew or ought to have concluded that there was no reasonable prospect of avoiding it.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-12", o: "h1h", type: "mc", marks: 2, diff: 2,
      stem: "Ferdinand Oake and Petra Lund, directors of Glenrock Fruit Ltd, realised in June that Glenrock could not avoid insolvent liquidation. They kept trading and buying on credit, hoping to pay creditors, and its debts grew until it was wound up in December.\nWhich statement is correct?",
      options: [
        "They are not liable, as they acted honestly",
        "They are liable for fraudulent trading, as the debts grew",
        "They are liable only to creditors who sue them personally",
        "They may be liable for wrongful trading"
      ],
      answer: 3,
      wrong: { 0: "Honesty is no defence to wrongful trading.", 1: "Nothing shows intent to defraud, which fraudulent trading needs.", 2: "The claim is brought by the liquidator for the company's assets, not by single creditors." },
      why: "Once the directors knew insolvent liquidation was unavoidable, they had to take every step to minimise creditors' loss. Running up more debt fails that test, as in Re Produce Marketing Consortium.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-13", o: "h1h", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT true of fraudulent trading?",
      options: [
        "It needs intent to defraud or a fraudulent purpose",
        "It is judged by what a reasonable director ought to have known",
        "It can lead to a criminal conviction",
        "Outsiders knowingly party to it may be liable"
      ],
      answer: 1,
      wrong: { 0: "Intent to defraud is the core of fraudulent trading.", 2: "Fraudulent trading is a crime as well as a civil wrong.", 3: "Anyone knowingly a party can be liable." },
      why: "The 'ought to have known' standard belongs to wrongful trading. Fraudulent trading needs actual dishonesty.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-14", o: "h1h", type: "mc", marks: 2, diff: 2,
      stem: "The defence to a claim for wrongful trading is that the director ________.\nWhich word(s) correctly complete this sentence?",
      options: [
        "did not intend to defraud any of the creditors",
        "took every step to minimise creditors' loss",
        "was not paid a salary by the company",
        "relied on the bank to stop lending when needed"
      ],
      answer: 1,
      wrong: { 0: "Wrongful trading needs no intent to defraud, so its absence is no defence.", 2: "Unpaid directors owe the same duty.", 3: "Directors cannot pass their judgement to the bank." },
      why: "A director escapes liability by showing that, from the time they knew or ought to have concluded insolvent liquidation was unavoidable, they took every step to minimise creditors' potential loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-15", o: "h1h", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO may follow for a director found liable for wrongful trading?",
      options: [
        "An order to contribute to the company's assets",
        "Imprisonment for the wrongful trading",
        "Disqualification from acting as a director",
        "Payment of the contribution to one creditor of their choice"
      ],
      answer: [0, 2],
      wrong: { 1: "Wrongful trading is civil; prison is not available for it.", 3: "Contributions go to the company's assets for all creditors." },
      why: "The court can order the director to contribute to the company's assets, and a director who has traded wrongfully may also be disqualified.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1a-16", o: "h1a", type: "mc", marks: 1, diff: 1,
      stem: "In the UK, insider dealing is a criminal offence under the ________.\nWhich words correctly complete this sentence?",
      options: ["Criminal Justice Act 1993", "Proceeds of Crime Act 2002", "Bribery Act 2010"],
      answer: 0,
      wrong: { 1: "The Proceeds of Crime Act 2002 sets the money laundering offences.", 2: "The Bribery Act 2010 sets the bribery offences." },
      why: "Part V of the Criminal Justice Act 1993 (s.52) makes dealing, encouraging another to deal and disclosing inside information offences.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1b-16", o: "h1b", type: "mc", marks: 1, diff: 1,
      stem: "In the UK, the civil market abuse regime is enforced by ________.\nWhich words correctly complete this sentence?",
      options: ["the Financial Conduct Authority", "the Registrar of Companies", "the National Crime Agency"],
      answer: 0,
      wrong: { 1: "The Registrar keeps the register of companies and does not police markets.", 2: "The NCA receives suspicious activity reports about money laundering." },
      why: "The FCA enforces the UK Market Abuse Regulation and can fine, censure publicly, seek injunctions and order restitution.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1c-16", o: "h1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT one of the principal money laundering offences in the Proceeds of Crime Act 2002, ss.327-329?",
      options: [
        "Concealing, converting or transferring criminal property",
        "Entering into an arrangement that helps another keep criminal property",
        "Acquiring, using or possessing criminal property",
        "Making an authorised disclosure before dealing with the property"
      ],
      answer: 3,
      wrong: { 0: "Concealing, converting or transferring criminal property is the s.327 offence.", 1: "Entering into such an arrangement is the s.328 offence.", 2: "Acquiring, using or possessing criminal property is the s.329 offence." },
      why: "An authorised disclosure, made before the act, is a defence to the principal offences, not an offence. The three principal offences are in ss.327, 328 and 329.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1c-17", o: "h1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about money laundering law in the UK:\n1. A person in the regulated sector commits an offence by failing to disclose a suspicion of laundering.\n2. Tipping off is an offence only if the suspect then moves the money.\n3. The proceeds of tax evasion can be criminal property.\nWhich statements are correct?",
      options: ["1 and 2 only", "1 and 3 only", "2 and 3 only", "1, 2 and 3"],
      answer: 1,
      wrong: { 0: "Statement 2 is wrong: tipping off needs only a disclosure likely to prejudice an investigation.", 2: "Statement 2 is wrong, and statement 1 is correct.", 3: "Statement 2 is wrong, so not all three are correct." },
      why: "Failure to disclose (s.330) is an offence in the regulated sector, and any crime, tax evasion included, produces criminal property. Tipping off (s.333A) is complete once the disclosure is likely to prejudice an investigation.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1d-16", o: "h1d", type: "mc", marks: 1, diff: 1,
      stem: "In the UK, a nominated officer who decides that a suspicion should be reported sends a suspicious activity report to ________.\nWhich words correctly complete this sentence?",
      options: ["the Registrar of Companies", "the National Crime Agency", "the Secretary of State"],
      answer: 1,
      wrong: { 0: "The Registrar keeps the register of companies and does not receive suspicion reports.", 2: "Reports go to the UK's financial intelligence unit, not to a minister." },
      why: "The National Crime Agency houses the UK Financial Intelligence Unit, which receives and analyses suspicious activity reports.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1e-16", o: "h1e", type: "mc", marks: 2, diff: 2,
      stem: "Under the Money Laundering Regulations 2017, which of the following is NOT required of an accountancy firm?",
      options: [
        "A written risk assessment of its money laundering risks",
        "Customer due diligence before a business relationship starts",
        "Keeping CDD records for five years after the relationship ends",
        "Reporting every client's cash payment to the NCA"
      ],
      answer: 3,
      wrong: { 0: "A written, up-to-date risk assessment is required.", 1: "CDD must be carried out when a business relationship is established.", 2: "CDD records must be kept for five years after the relationship ends." },
      why: "Reports are made when there is knowledge or suspicion of laundering, not for every cash payment. The Regulations require a risk assessment, CDD and record keeping.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-16", o: "h1f", type: "mc", marks: 1, diff: 2,
      stem: "A commercial organisation's offence of failing to prevent bribery is in section ________ of the Bribery Act 2010.\nWhich number correctly completes this sentence?",
      options: ["1", "6", "7"],
      answer: 2,
      wrong: { 0: "Section 1 is the offence of bribing another person.", 1: "Section 6 is the offence of bribing a foreign public official." },
      why: "Section 7 makes a commercial organisation liable when an associated person bribes to obtain or keep business for it, subject to the adequate procedures defence.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-17", o: "h1f", type: "match", marks: 2, diff: 2,
      stem: "Under the Bribery Act 2010, which offence may each person commit?",
      rows: [
        "Imogen offers a customer's buyer a holiday to place an order",
        "Dmitri, a buyer, asks a supplier for cash to renew its contract",
        "Lucia, a manager, accepts a car meant to make her favour a bidder",
        "Ansel promises a job to an inspector's son to pass a site"
      ],
      cols: ["Bribing another (s.1)", "Being bribed (s.2)"],
      answer: [0, 1, 1, 0],
      why: "Offering or promising an advantage to bring about improper performance is bribing (s.1). Requesting or accepting one is being bribed (s.2), whether or not anything is then done.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-18", o: "h1f", type: "mc", marks: 2, diff: 2,
      stem: "What is the maximum term of imprisonment for an individual convicted on indictment of bribing another person under the Bribery Act 2010?",
      options: ["Two years", "Seven years", "Ten years", "Fourteen years"],
      answer: 2,
      wrong: { 0: "Two years is the maximum for tipping off, not for bribery.", 1: "Seven years understates the Act's maximum.", 3: "Fourteen years is the maximum for the principal money laundering offences, not for bribery." },
      why: "Under the Bribery Act 2010 s.11, an individual convicted on indictment faces up to ten years' imprisonment, an unlimited fine or both. An organisation faces an unlimited fine.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1g-16", o: "h1g", type: "mc", marks: 1, diff: 1,
      stem: "The offence of failing to prevent fraud in the Economic Crime and Corporate Transparency Act 2023 applies only to ________ organisations.\nWhich word correctly completes this sentence?",
      options: ["listed", "large", "regulated"],
      answer: 1,
      wrong: { 0: "A listing is not the test; private companies can be caught.", 2: "Being regulated is not the test; the Act uses a size test." },
      why: "The offence applies to large organisations: those meeting two of the three tests of more than 250 employees, more than £36m turnover and more than £18m total assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1g-17", o: "h1g", type: "mc", marks: 2, diff: 3,
      stem: "For the offence of failing to prevent fraud, an organisation is large if it met at least two of three conditions in the previous financial year.\nWhich set states those conditions?",
      options: [
        "Over 250 employees; turnover over £36m; total assets over £18m",
        "Over 50 employees; turnover over £10.2m; total assets over £5.1m",
        "Over 250 employees; turnover over £18m; total assets over £36m",
        "Over 500 employees; turnover over £500m; total assets over £100m"
      ],
      answer: 0,
      wrong: { 1: "These are the old small-company limits in company law, not the 2023 Act's test.", 2: "The turnover and total assets figures are the wrong way round.", 3: "These figures are far too high; the Act catches much smaller organisations." },
      why: "Under the Economic Crime and Corporate Transparency Act 2023, a large organisation meets two or more of: more than 250 employees, more than £36m turnover and more than £18m total assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1g-18", o: "h1g", type: "match", marks: 2, diff: 3,
      stem: "Spindlewood Retail Ltd had 310 employees, turnover of £30m and total assets of £20m last year. A sales manager, acting for it, lies to customers to boost its sales. Spindlewood has no fraud prevention procedures.\nIs each statement correct?",
      rows: [
        "Spindlewood is a large organisation for the failure-to-prevent-fraud offence",
        "Spindlewood can be liable only if a director knew of the fraud",
        "Reasonable fraud prevention procedures would have been a defence",
        "The offence would also cover a fraud aimed against Spindlewood itself"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Spindlewood meets two tests (over 250 employees, over £18m assets), so it is large. No knowledge is needed; reasonable procedures are the defence. The offence covers fraud meant to benefit the body, not fraud against it.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-16", o: "h1h", type: "mc", marks: 1, diff: 2,
      stem: "Wrongful trading is dealt with in section ________ of the Insolvency Act 1986.\nWhich number correctly completes this sentence?",
      options: ["213", "214", "122"],
      answer: 1,
      wrong: { 0: "Section 213 deals with fraudulent trading.", 2: "Section 122 sets the grounds for compulsory winding up." },
      why: "Section 214 lets the court order a director to contribute where they knew or ought to have concluded that insolvent liquidation could not reasonably be avoided.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-17", o: "h1h", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. Under the Insolvency Act 1986 s.213, only directors can be ordered to contribute for fraudulent trading.\n2. Under s.214, a director has a defence if they took every step to minimise the potential loss to creditors.\n3. Fraudulent trading is also a crime under the Companies Act 2006, whether or not the company is wound up.\nWhich statements are correct?",
      options: ["1 and 2 only", "1 and 3 only", "2 and 3 only", "1, 2 and 3"],
      answer: 2,
      wrong: { 0: "Statement 1 is wrong: s.213 reaches anyone knowingly a party.", 1: "Statement 1 is wrong, and statement 2 is correct.", 3: "Statement 1 is wrong, so not all three are correct." },
      why: "Section 213 covers any person knowingly a party to the fraud. The every-step defence belongs to s.214. Companies Act 2006 s.993 makes fraudulent trading a crime in or outside a winding up.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-18", o: "h1h", type: "match", marks: 2, diff: 2,
      stem: "Match each provision to what it deals with.",
      rows: ["Insolvency Act 1986 s.213", "Insolvency Act 1986 s.214", "Companies Act 2006 s.993"],
      cols: ["Wrongful trading", "The crime of fraudulent trading", "Civil liability for fraudulent trading"],
      answer: [2, 0, 1],
      why: "Section 213 lets the liquidator seek a contribution for fraudulent trading; s.214 covers wrongful trading; s.993 of the Companies Act 2006 makes fraudulent trading a criminal offence.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-19", o: "h1f", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT an offence under the Bribery Act 2010?",
      options: [
        "Being bribed",
        "A commercial organisation failing to prevent bribery",
        "Failing to report a bribe one has heard of"
      ],
      answer: 2,
      wrong: { 0: "Being bribed is the offence in s.2.", 1: "Failing to prevent bribery is the corporate offence in s.7." },
      why: "The Act's offences are bribing (s.1), being bribed (s.2), bribing a foreign public official (s.6) and a commercial organisation's failure to prevent bribery (s.7). It sets no duty to report.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-19", o: "h1h", type: "mc", marks: 2, diff: 3,
      stem: "Under the Insolvency Act 1986 s.214, which of the following is NOT needed for a wrongful trading order against a director?",
      options: [
        "The company has gone into insolvent liquidation",
        "The person was a director at the relevant time",
        "The director knew or ought to have concluded that insolvent liquidation could not be avoided",
        "The director intended to defraud the company's creditors"
      ],
      answer: 3,
      wrong: { 0: "Wrongful trading under s.214 applies once the company is in insolvent liquidation.", 1: "Section 214 applies to directors, shadow directors included.", 2: "This is the heart of the s.214 test." },
      why: "Intent to defraud belongs to fraudulent trading under s.213. Wrongful trading needs only that the director knew or ought to have concluded there was no reasonable prospect of avoiding insolvent liquidation.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24 (audit against the specimen and examiner's reports)
    {
      id: "h1a-17", o: "h1a", type: "mc", marks: 1, diff: 2,
      stem: "Ewan's sister is a director of Fyfe plc. Over dinner she tells him that Fyfe will announce a takeover bid for Gorse plc next week, and that the news is not yet public. Ewan has no link with either company, but the next morning he buys shares in Gorse. Is Ewan an insider?",
      options: [
        "No: he is not a director or employee of either company",
        "Yes: his source, his sister, is an insider",
        "No: he dealt in Gorse's shares, not in Fyfe's"
      ],
      answer: 1,
      wrong: { 0: "A person who knowingly gets inside information from an inside source is an insider too.", 2: "Inside information about a bid affects the target's shares, so dealing in Gorse's shares is covered." },
      why: "A person has information as an insider if they know it is inside information and got it, directly or indirectly, from an inside source such as a director. Dealing in price-affected shares on it is insider dealing.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1c-18", o: "h1c", type: "mc", marks: 2, diff: 1,
      stem: "Hallam runs a car wash. He mixes cash from drug sales with the day's takings and pays it into the business account. He then moves the money through accounts held by companies in three countries, and finally uses it to buy a hotel, which he runs as an ordinary business. Which stage of money laundering is the purchase of the hotel?",
      options: ["Placement", "Layering", "Integration", "Tipping off"],
      answer: 2,
      wrong: { 0: "Placement is putting the cash into the financial system: mixing it with the takings.", 1: "Layering is moving the funds about to hide their source: the transfers between countries.", 3: "Tipping off is the offence of alerting a suspect to a report or investigation, not a stage of laundering." },
      why: "Integration is the last stage: the funds return to the legitimate economy looking clean, for example as the purchase of property or a business.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1e-17", o: "h1e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about customer due diligence under the Money Laundering Regulations 2017 true or false?",
      rows: [
        "Customer due diligence is needed only for customers who pay in cash",
        "A firm that relies on another regulated firm's checks passes its legal responsibility to that firm",
        "Records of customer due diligence may be destroyed as soon as the business relationship ends",
        "Enhanced due diligence is not needed for a politically exposed person"
      ],
      cols: ["True","False"],
      answer: [1, 1, 1, 1],
      why: "All four are false. Due diligence applies however a customer pays; a firm that relies on another stays responsible; records are kept for five years after the relationship ends; and politically exposed persons need enhanced checks.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1f-20", o: "h1f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about the offence of failing to prevent bribery under s.7 of the Bribery Act 2010 are correct?",
      options: [
        "It can be committed by a commercial organisation",
        "It can be committed by an individual employee",
        "Having adequate procedures to prevent bribery is a defence",
        "It is committed only if the directors knew of the bribe"
      ],
      answer: [0, 2],
      wrong: { 1: "An employee who pays a bribe commits the s.1 offence; s.7 is the organisation's offence.", 3: "The organisation is liable without any director knowing; its defence is adequate procedures." },
      why: "Section 7 makes a commercial organisation liable when a person associated with it bribes to win or keep business for it, unless it had adequate procedures to prevent bribery.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1g-19", o: "h1g", type: "mc", marks: 2, diff: 3,
      stem: "Jowett, a sales manager at Ingleby Group plc, which has 4,000 employees and a turnover of £600 million, knowingly misstates how well a product performs in order to win a contract for Ingleby. No director knew. Under the Economic Crime and Corporate Transparency Act 2023, which statement about Ingleby is correct?",
      options: [
        "Ingleby may be guilty only if a senior manager knew of the fraud",
        "Ingleby may be guilty unless it had adequate procedures to prevent bribery",
        "Ingleby cannot be guilty, as the fraud was Jowett's alone",
        "Ingleby may be guilty unless it had reasonable procedures to prevent fraud"
      ],
      answer: 3,
      wrong: { 0: "The body need not have known of the fraud to be liable.", 1: "Adequate procedures to prevent bribery is the Bribery Act defence; this offence needs reasonable procedures to prevent fraud.", 2: "The offence makes a large body liable for fraud by an associated person intended to benefit it." },
      why: "A large organisation commits the failure-to-prevent-fraud offence when an associated person, such as an employee, commits fraud intending to benefit it, unless it had reasonable prevention procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "h1h-20", o: "h1h", type: "match", marks: 2, diff: 2,
      stem: "A liquidator is reviewing how the directors ran a failed company. Is each statement on fraudulent and wrongful trading true or false?",
      rows: [
        "Fraudulent trading can be a crime as well as a ground for an order to contribute",
        "Wrongful trading needs no intent to defraud",
        "Anyone knowingly a party to fraudulent trading, not only a director, can be liable",
        "A director may be disqualified after being found liable for wrongful trading"
      ],
      cols: ["True","False"],
      answer: [0, 0, 0, 0],
      why: "All four are true: fraudulent trading is also a crime (Companies Act 2006 s.993); wrongful trading is judged without dishonesty; any knowing party may be liable for fraudulent trading; and either may lead to disqualification.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-h1-01", area: "h", o: ["h1a", "h1c", "h1h"],
      scenario: "Ingrid Vessey is finance director of Quarrington Medical plc, a listed company. In May she learns at a board meeting that Quarrington will lose its main hospital contract; the news will be announced in two weeks. The next day she sells her own Quarrington shares and tells her brother, Rupert, over dinner that the contract is lost; he sells his shares the next morning. Quarrington then makes the announcement. Its results worsen, and by October the board accepts that the company cannot avoid insolvent liquidation, but it keeps ordering stock on credit in the hope of a rescue. Meanwhile a new customer, Alcott Trading, offers to pay for equipment in cash, well above the list price, and asks for the overpayment to be refunded to an account overseas.",
      items: [
        {
          id: "mtq-h1-01-1", type: "match", marks: 2, diff: 2,
          stem: "Match each act to the insider dealing offence, if any, that it shows.",
          rows: [
            "Ingrid selling her shares the day after the board meeting",
            "Ingrid telling Rupert that the contract is lost",
            "Rupert selling his shares",
            "Quarrington announcing the loss of the contract"
          ],
          cols: ["Dealing", "Disclosing", "No offence"],
          answer: [0, 1, 0, 2],
          why: "Ingrid, a primary insider, deals and discloses the news outside the proper course of her job. Rupert, knowing it came from her, is a secondary insider who deals. Announcing the news is how inside information should be made public.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-h1-01-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements about the board's decision to keep trading from October are correct?",
          options: [
            "The directors risk liability for wrongful trading",
            "They are guilty of fraudulent trading because the company is insolvent",
            "Their hope of a rescue is not in itself a defence",
            "Only Ingrid can be liable, as finance director",
            "Any liability for wrongful trading would be criminal"
          ],
          answer: [0, 2],
          wrong: { 1: "Insolvency alone does not show intent to defraud.", 3: "Every director, shadow directors included, can be liable.", 4: "Wrongful trading is civil only." },
          why: "Once the directors knew insolvent liquidation was unavoidable, carrying on and adding debt risks wrongful trading. Hope is no defence; only taking every step to minimise creditors' loss is.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-h1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "Which is the correct response to Alcott Trading's offer?",
          options: [
            "Accept it, as cash is a lawful means of payment",
            "Treat it as a bribe, as the price offered is above list",
            "Report it to the nominated officer; do not alert Alcott",
            "Ask Alcott whether the money is criminal before deciding"
          ],
          answer: 2,
          wrong: { 0: "Cash is lawful, but an overpayment in cash refunded abroad is a classic sign of laundering.", 1: "Nothing suggests Alcott wants anyone to act improperly in return.", 3: "Questioning Alcott about a suspicion could alert it and prejudice an investigation." },
          why: "An overpayment in cash with a refund to an overseas account is a warning sign of placement and layering. Staff should report to the nominated officer and avoid tipping Alcott off.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-h1-02", area: "h", o: ["h1f", "h1g"],
      scenario: "Corvane Systems Ltd, a UK company, had 280 employees, turnover of £40m and total assets of £15m last year. Idris Fenwick, a sales agent working for Corvane, paid £20,000 to a procurement manager at a private customer company to win a contract for Corvane. Separately, Mara Ellison, a sales director, told customers that a Corvane product held a safety certificate it did not have, to increase Corvane's sales. Corvane's board knew of neither act, and Corvane had no procedures against bribery or fraud.",
      items: [
        {
          id: "mtq-h1-02-1", type: "match", marks: 2, diff: 3,
          stem: "For the offence of failing to prevent fraud under the Economic Crime and Corporate Transparency Act 2023, is each statement correct?",
          rows: [
            "Corvane is a large organisation",
            "Corvane would be outside the offence if its turnover had been £30m",
            "Corvane can be liable only if its board ordered Mara's statements",
            "Mara's fraud must have been meant to benefit Corvane or its clients"
          ],
          cols: ["Yes", "No"],
          answer: [0, 0, 1, 0],
          why: "Corvane meets two tests (over 250 employees, over £36m turnover). With £30m turnover it would meet only one. No board knowledge is needed, and the fraud must be meant to benefit the body or its clients.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-h1-02-2", type: "mc", marks: 2, diff: 2,
          stem: "Which offence under the Bribery Act 2010 may Corvane itself have committed because of Idris's payment?",
          options: [
            "Section 1, bribing another person",
            "Section 2, being bribed",
            "Section 7, failing to prevent bribery",
            "Section 6, bribing a foreign public official"
          ],
          answer: 2,
          wrong: { 0: "Idris made the payment; Corvane's own liability for an agent's bribe is under s.7.", 1: "Being bribed is the offence of the person who receives the advantage.", 3: "The procurement manager works for a private company, not a foreign state." },
          why: "Idris is an associated person who bribed to obtain business for Corvane, so Corvane may be liable under s.7 unless it had adequate procedures, which it did not.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-h1-02-3", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following statements are correct?",
          options: [
            "Adequate procedures to prevent bribery would have given Corvane a defence",
            "Corvane can be liable for the bribe only if a director approved it",
            "The procurement manager may commit an offence under the Bribery Act 2010 s.2",
            "The payment is outside the Act because the customer is a private company",
            "Corvane faces up to ten years' imprisonment for the bribery offence"
          ],
          answer: [0, 2],
          wrong: { 1: "The s.7 offence needs no knowledge or approval by the directors.", 3: "The Act covers private business as well as public functions.", 4: "A company cannot be imprisoned; it faces an unlimited fine." },
          why: "The only defence to s.7 is adequate procedures. Accepting an advantage to perform a function improperly is being bribed under s.2.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
