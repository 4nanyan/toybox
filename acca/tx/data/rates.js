// ACCA TX-UK: the tax rates and allowances the exam gives (Finance Act 2025, tax year 2025/26; exams from June 2026 to
// March 2027 and June 2027), as facts laid out in rows; sources in `sources` and in each section. Shown by
// acca/shared/formulae.js on TX's pages. Read 2026-11-24, UTC.
window.ACCA_TX_RATES = {
 "paper": "TX",
 "title": "Tax rates and allowances",
 "exams": "2026-06/2027-03 and 2027-06",
 "financeAct": "Finance Act 2025",
 "taxYear": "2025/26",
 "about": "The supplementary instructions and tax rates and allowances ACCA reproduces in every TX-UK exam from 1 June 2026 to 31 March 2027 and in June 2027, as published by ACCA (tax tables, J26-J27, PDF dated 2025-10-17; the same table is printed in the examinable documents for that period). Facts only, laid out as rows [label, value]; read 2026-11-24, UTC. Not in the table, so not given in the exam: trading and property allowances (excluded from the syllabus), class 2 NIC (excluded) and cash basis limits.",
 "sources": {
  "taxTables": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
  "examinableDocuments": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/tx_uk_j26_j27_examinable_docs_fa2025_final.pdf"
 },
 "intro": "The following tax rates and allowances are to be used in answering the questions.",
 "sections": [
  {
   "title": "Supplementary instructions",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/tx_uk_j26_j27_examinable_docs_fa2025_final.pdf",
   "rows": [
    [
     "1",
     "Calculations and workings need only be made to the nearest £."
    ],
    [
     "2",
     "All apportionments should be made to the nearest month."
    ],
    [
     "3",
     "All workings should be shown in Section C."
    ]
   ]
  },
  {
   "title": "Income tax",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "notes": [
    "A starting rate of 0% applies to savings income where it falls within the first £5,000 of taxable income."
   ],
   "rows": [
    [
     "",
     "Normal rates | Dividend rates"
    ],
    [
     "Basic rate: £1 – £37,700",
     "20% | 8.75%"
    ],
    [
     "Higher rate: £37,701 – £125,140",
     "40% | 33.75%"
    ],
    [
     "Additional rate: £125,141 and over",
     "45% | 39.35%"
    ],
    [
     "Savings income nil rate band – Basic rate taxpayers",
     "£1,000"
    ],
    [
     "Savings income nil rate band – Higher rate taxpayers",
     "£500"
    ],
    [
     "Dividend nil rate band",
     "£500"
    ]
   ]
  },
  {
   "title": "Personal allowance",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "notes": [
    "Where adjusted net income is £125,140 or more, the personal allowance is reduced to zero."
   ],
   "rows": [
    [
     "Personal allowance",
     "£12,570"
    ],
    [
     "Transferable amount",
     "£1,260"
    ],
    [
     "Income limit",
     "£100,000"
    ]
   ]
  },
  {
   "title": "Residence status",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "rows": [
    [
     "Days in UK",
     "Previously resident | Not previously resident"
    ],
    [
     "Less than 16",
     "Automatically not resident | Automatically not resident"
    ],
    [
     "16 to 45",
     "Resident if 4 UK ties (or more) | Automatically not resident"
    ],
    [
     "46 to 90",
     "Resident if 3 UK ties (or more) | Resident if 4 UK ties"
    ],
    [
     "91 to 120",
     "Resident if 2 UK ties (or more) | Resident if 3 UK ties (or more)"
    ],
    [
     "121 to 182",
     "Resident if 1 UK tie (or more) | Resident if 2 UK ties (or more)"
    ],
    [
     "183 or more",
     "Automatically resident | Automatically resident"
    ]
   ]
  },
  {
   "title": "Child benefit income tax charge",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "notes": [
    "Where income is between £60,000 and £80,000, the charge is 1% of the amount of child benefit received for every £200 of income over £60,000."
   ],
   "rows": [
    [
     "Income range",
     "£60,000 – £80,000"
    ],
    [
     "Charge",
     "1% of the child benefit received for every £200 of income over £60,000"
    ]
   ]
  },
  {
   "title": "Car benefit percentage",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "notes": [
    "The percentage rates for 51 to 55 g/km apply to petrol cars (and diesel cars meeting the RDE2 standard) with CO2 emissions up to the base level.",
    "For hybrid-electric cars with CO2 emissions between 1 and 50 grams per kilometre, the electric range of the car is relevant."
   ],
   "rows": [
    [
     "Base level of CO2 emissions",
     "55 grams per kilometre"
    ],
    [
     "51 grams to 54 grams per kilometre",
     "16%"
    ],
    [
     "55 grams per kilometre",
     "17%"
    ],
    [
     "Electric cars with zero CO2 emissions",
     "3%"
    ],
    [
     "Hybrid-electric, 1-50 g/km, electric range 130 miles or more",
     "3%"
    ],
    [
     "Hybrid-electric, 1-50 g/km, electric range 70 to 129 miles",
     "6%"
    ],
    [
     "Hybrid-electric, 1-50 g/km, electric range 40 to 69 miles",
     "9%"
    ],
    [
     "Hybrid-electric, 1-50 g/km, electric range 30 to 39 miles",
     "13%"
    ],
    [
     "Hybrid-electric, 1-50 g/km, electric range less than 30 miles",
     "15%"
    ]
   ]
  },
  {
   "title": "Car fuel benefit",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "rows": [
    [
     "Base figure for calculating the car fuel benefit",
     "£28,200"
    ]
   ]
  },
  {
   "title": "Company van benefits",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "rows": [
    [
     "Company van benefit scale charge",
     "£4,020"
    ],
    [
     "Van fuel benefit",
     "£769"
    ],
    [
     "Vans producing zero CO2 emissions",
     "0%"
    ]
   ]
  },
  {
   "title": "Individual savings accounts (ISAs)",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "rows": [
    [
     "Overall investment limit",
     "£20,000"
    ]
   ]
  },
  {
   "title": "Rent-a-room relief",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "rows": [
    [
     "Rent-a-room relief limit",
     "£7,500"
    ]
   ]
  },
  {
   "title": "Pension scheme limits",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "rows": [
    [
     "Annual allowance – 2022–23",
     "£40,000"
    ],
    [
     "Annual allowance – 2023–24 to 2025–26",
     "£60,000"
    ],
    [
     "Minimum allowance",
     "£10,000"
    ],
    [
     "Income limit",
     "£260,000"
    ],
    [
     "Maximum contribution qualifying for tax relief without any earnings",
     "£3,600"
    ]
   ]
  },
  {
   "title": "Approved mileage allowances: cars",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "rows": [
    [
     "Up to 10,000 miles",
     "45p"
    ],
    [
     "Over 10,000 miles",
     "25p"
    ]
   ]
  },
  {
   "title": "Capital allowances: rates of allowance",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "rows": [
    [
     "Plant and machinery: main pool",
     "18%"
    ],
    [
     "Plant and machinery: special rate pool",
     "6%"
    ],
    [
     "Cars: new cars with zero CO2 emissions",
     "100%"
    ],
    [
     "Cars: second-hand cars with zero CO2 emissions",
     "18%"
    ],
    [
     "Cars: CO2 emissions between 1 and 50 grams per kilometre",
     "18%"
    ],
    [
     "Cars: CO2 emissions over 50 grams per kilometre",
     "6%"
    ],
    [
     "Annual investment allowance: rate of allowance",
     "100%"
    ],
    [
     "Annual investment allowance: expenditure limit",
     "£1,000,000"
    ],
    [
     "Enhanced capital allowances for companies: main pool first year allowance",
     "100%"
    ],
    [
     "Enhanced capital allowances for companies: special rate pool first year allowance",
     "50%"
    ],
    [
     "Structures and buildings allowance: straight-line allowance",
     "3%"
    ]
   ]
  },
  {
   "title": "Cap on income tax reliefs",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "notes": [
    "Unless otherwise restricted, reliefs are capped at the higher of £50,000 or 25% of income."
   ],
   "rows": [
    [
     "Cap",
     "The higher of £50,000 or 25% of income"
    ]
   ]
  },
  {
   "title": "Corporation tax",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "rows": [
    [
     "Financial year",
     "2023 | 2024 | 2025"
    ],
    [
     "Small profits rate",
     "19% | 19% | 19%"
    ],
    [
     "Main rate",
     "25% | 25% | 25%"
    ],
    [
     "Lower limit",
     "£50,000 | £50,000 | £50,000"
    ],
    [
     "Upper limit",
     "£250,000 | £250,000 | £250,000"
    ],
    [
     "Standard fraction",
     "3/200 | 3/200 | 3/200"
    ]
   ]
  },
  {
   "title": "Marginal relief",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "rows": [
    [
     "Marginal relief",
     "(Upper limit – Augmented profits) x Standard fraction x Taxable total profits / Augmented profits"
    ]
   ]
  },
  {
   "title": "Quarterly instalments",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "rows": [
    [
     "Profit threshold",
     "£1,500,000"
    ]
   ]
  },
  {
   "title": "Value added tax (VAT)",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "rows": [
    [
     "Standard rate",
     "20%"
    ],
    [
     "Registration limit",
     "£90,000"
    ],
    [
     "Deregistration limit",
     "£88,000"
    ]
   ]
  },
  {
   "title": "Penalties for late VAT payments",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "rows": [
    [
     "Up to 15 days late",
     "None"
    ],
    [
     "16 to 30 days late",
     "3%"
    ],
    [
     "More than 30 days late",
     "6% plus a daily penalty at an annual rate of 10%"
    ]
   ]
  },
  {
   "title": "Inheritance tax: tax rates",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "rows": [
    [
     "Nil rate band",
     "£325,000"
    ],
    [
     "Residence nil rate band",
     "£175,000"
    ],
    [
     "Rate of tax on excess – Lifetime rate",
     "20%"
    ],
    [
     "Rate of tax on excess – Death rate",
     "40%"
    ]
   ]
  },
  {
   "title": "Inheritance tax: taper relief",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "notes": [
    "Percentage reduction by years before death."
   ],
   "rows": [
    [
     "More than 3 but less than 4 years before death",
     "20%"
    ],
    [
     "More than 4 but less than 5 years before death",
     "40%"
    ],
    [
     "More than 5 but less than 6 years before death",
     "60%"
    ],
    [
     "More than 6 but less than 7 years before death",
     "80%"
    ]
   ]
  },
  {
   "title": "Capital gains tax: tax rates",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "rows": [
    [
     "Lower rate",
     "18%"
    ],
    [
     "Higher rate",
     "24%"
    ],
    [
     "Annual exempt amount",
     "£3,000"
    ]
   ]
  },
  {
   "title": "Capital gains tax: business asset disposal relief and investors’ relief",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "rows": [
    [
     "Lifetime limit – business asset disposal relief",
     "£1,000,000"
    ],
    [
     "Lifetime limit – investors’ relief",
     "£1,000,000"
    ],
    [
     "Rate of tax",
     "14%"
    ]
   ]
  },
  {
   "title": "National insurance contributions",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "rows": [
    [
     "Class 1 Employee: £1 – £12,570 per year",
     "Nil"
    ],
    [
     "Class 1 Employee: £12,571 – £50,270 per year",
     "8%"
    ],
    [
     "Class 1 Employee: £50,271 and above per year",
     "2%"
    ],
    [
     "Class 1 Employer: £1 – £5,000 per year",
     "Nil"
    ],
    [
     "Class 1 Employer: £5,001 and above per year",
     "15%"
    ],
    [
     "Class 1 Employer: employment allowance",
     "£10,500"
    ],
    [
     "Class 1A",
     "15%"
    ],
    [
     "Class 4: £1 – £12,570 per year",
     "Nil"
    ],
    [
     "Class 4: £12,571 – £50,270 per year",
     "6%"
    ],
    [
     "Class 4: £50,271 and above per year",
     "2%"
    ]
   ]
  },
  {
   "title": "Rates of interest (assumed)",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "rows": [
    [
     "Official rate of interest",
     "3.75%"
    ],
    [
     "Rate of interest on underpaid tax",
     "8.50%"
    ],
    [
     "Rate of interest on overpaid tax",
     "3.50%"
    ]
   ]
  },
  {
   "title": "Standard penalties for errors",
   "source": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f6/examdocs/uk_tax_fa2025_tax_tables_j26_j27.pdf",
   "rows": [
    [
     "Taxpayer behaviour",
     "Maximum penalty | Minimum penalty – unprompted disclosure | Minimum penalty – prompted disclosure"
    ],
    [
     "Deliberate and concealed",
     "100% | 30% | 50%"
    ],
    [
     "Deliberate but not concealed",
     "70% | 20% | 35%"
    ],
    [
     "Careless",
     "30% | 0% | 15%"
    ]
   ]
  }
 ]
};
