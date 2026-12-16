import type { FilingStatus, TaxBracket } from "./federal2026";

export type StateTaxType = "none" | "flat" | "progressive";

export interface MandatoryPayrollTax {
  name: string;
  rate: number;
  /** Wage cap in USD; Infinity means uncapped on all gross wages */
  wageCap: number;
  note: string;
}

export interface LocalCityTaxOption {
  id: string;
  label: string;
  brackets: Record<FilingStatus, TaxBracket[]>;
  note: string;
}

export interface StateFAQ {
  question: string;
  answer: string;
}

export interface StateProfile {
  code: string;
  slug: string;
  name: string;
  majorMetroLabel: string;
  taxYear: number;
  taxType: StateTaxType;
  /** Standard deduction or personal exemption for state income tax */
  standardDeduction: Record<FilingStatus, number>;
  /** Flat rate if taxType === 'flat'; omitted otherwise */
  flatRate?: number;
  /** Exempt income threshold before flat rate applies (e.g. Ohio $26,050) */
  flatTaxExemptThreshold?: number;
  /** Progressive brackets if taxType === 'progressive' */
  brackets?: Record<FilingStatus, TaxBracket[]>;
  /** Optional millionaire surcharge (e.g. CA 1% > $1M, MA 4% > $1M) */
  surcharge?: {
    threshold: number;
    rate: number;
    name: string;
  };
  /** Mandatory employee-paid state payroll/disability/long-term care taxes */
  mandatoryPayrollTaxes: MandatoryPayrollTax[];
  /** Optional local city income tax toggle (e.g., NYC) */
  localCityTax?: LocalCityTaxOption;
  /** US Census Bureau ACS effective residential property tax rate (decimal, e.g. 0.014 = 1.40%) */
  effectivePropertyTaxRate: number;
  /** US Census Bureau ACS 2024 1-Year Table B25064 Median Gross Rent ($/mo) */
  medianGrossRentMonthly: number;
  /** US Census Bureau ACS 2024 1-Year Table B25077 Median Home Value ($) */
  medianHomeValue: number;
  /** Estimated annual homeowners insurance benchmark (standard $300k dwelling profile, USD/yr) */
  avgHomeInsuranceAnnual: number;
  /** US BEA Regional Price Parity (All Items, U.S. = 100, 2024-2025 official releases) */
  beaRppIndex: number;
  /** Conditional warning flags used by ReloTally pSEO engine (anti-thin-content) */
  flags: {
    noIncomeTax: boolean;
    highPropertyTaxWarning: boolean;
    highInsuranceWarning: boolean;
    hasMandatoryPayrollTax: boolean;
    hasLocalCityTax: boolean;
    hasMillionaireSurtax: boolean;
  };
  /** State-specific factual highlights & statutory nuances */
  taxSummary: string;
  housingAndInsuranceReality: string;
  relocationWatchouts: string[];
  homesteadOrCapRule: string;
  officialTaxAgencyName: string;
  officialTaxAgencyUrl: string;
  faqs: StateFAQ[];
}

export const STATES_2026: StateProfile[] = [
  {
    code: "CA",
    slug: "california",
    name: "California",
    majorMetroLabel: "San Francisco / Los Angeles / San Diego",
    taxYear: 2026,
    taxType: "progressive",
    standardDeduction: { single: 5900, married: 11800 },
    brackets: {
      single: [
        { upTo: 11456, rate: 0.01 },
        { upTo: 27157, rate: 0.02 },
        { upTo: 42861, rate: 0.04 },
        { upTo: 59498, rate: 0.06 },
        { upTo: 75197, rate: 0.08 },
        { upTo: 384109, rate: 0.093 },
        { upTo: 460927, rate: 0.103 },
        { upTo: 768213, rate: 0.113 },
        { upTo: Infinity, rate: 0.123 },
      ],
      married: [
        { upTo: 22912, rate: 0.01 },
        { upTo: 54314, rate: 0.02 },
        { upTo: 85722, rate: 0.04 },
        { upTo: 118996, rate: 0.06 },
        { upTo: 150394, rate: 0.08 },
        { upTo: 768218, rate: 0.093 },
        { upTo: 921854, rate: 0.103 },
        { upTo: 1536426, rate: 0.113 },
        { upTo: Infinity, rate: 0.123 },
      ],
    },
    surcharge: {
      threshold: 1000000,
      rate: 0.01,
      name: "Behavioral Health Services Tax (1% over $1M)",
    },
    mandatoryPayrollTaxes: [
      {
        name: "California SDI (Disability & Paid Family Leave)",
        rate: 0.013,
        wageCap: Infinity,
        note: "For 2026, CA SDI rose to 1.3% with no wage cap—meaning high earners and RSU income pay 1.3% on all gross wages.",
      },
    ],
    effectivePropertyTaxRate: 0.007,
    medianGrossRentMonthly: 2104,
    medianHomeValue: 759500,
    avgHomeInsuranceAnnual: 1750,
    beaRppIndex: 111.3,
    flags: {
      noIncomeTax: false,
      highPropertyTaxWarning: false,
      highInsuranceWarning: true,
      hasMandatoryPayrollTax: true,
      hasLocalCityTax: false,
      hasMillionaireSurtax: true,
    },
    taxSummary:
      "California levies 9 progressive income tax brackets from 1% to 12.3%, plus a 1% surcharge above $1 million (13.3% top statutory rate) and an uncapped 1.3% California SDI payroll tax in 2026. Capital gains and RSUs are taxed as ordinary state income.",
    housingAndInsuranceReality:
      "While Proposition 13 keeps California's statewide effective property tax rate near 0.70%, new buyers are assessed at the purchase price (~1.1%–1.25% including local voter bonds and Mello-Roos in newer developments), and wildfire-exposed ZIP codes face significantly higher insurance premiums or California FAIR Plan reliance.",
    relocationWatchouts: [
      "California SDI (1.3% in 2026) has no wage ceiling and acts like an extra flat income tax on W-2 wages and vested RSUs.",
      "Capital gains receive no preferential lower rate under California state law—long-term gains are taxed at ordinary brackets.",
      "State median home values ($759,500 per Census ACS) and BEA price parity (111.3) remain the highest among mainland U.S. states.",
    ],
    homesteadOrCapRule:
      "Proposition 13 caps base property tax at 1% of assessed value at purchase and limits annual assessment increases to 2% until the property changes ownership.",
    officialTaxAgencyName: "California Franchise Tax Board (FTB)",
    officialTaxAgencyUrl: "https://www.ftb.ca.gov/",
    faqs: [
      {
        question: "What is the California SDI tax rate in 2026?",
        answer:
          "For 2026, the California State Disability Insurance (SDI) employee withholding rate is 1.3% on all gross wages with no taxable wage cap, per the California Employment Development Department (EDD).",
      },
      {
        question: "Why do online calculators underestimate California taxes on RSUs?",
        answer:
          "Many basic paycheck calculators omit California's uncapped 1.3% SDI tax and ignore how supplemental wages (RSUs/bonuses) withheld at 22% federally interact with California's 9.3%–12.3% marginal brackets.",
      },
    ],
  },
  {
    code: "TX",
    slug: "texas",
    name: "Texas",
    majorMetroLabel: "Austin / Dallas-Fort Worth / Houston",
    taxYear: 2026,
    taxType: "none",
    standardDeduction: { single: 0, married: 0 },
    mandatoryPayrollTaxes: [],
    effectivePropertyTaxRate: 0.014,
    medianGrossRentMonthly: 1325,
    medianHomeValue: 313200,
    avgHomeInsuranceAnnual: 5100,
    beaRppIndex: 97.1,
    flags: {
      noIncomeTax: true,
      highPropertyTaxWarning: true,
      highInsuranceWarning: true,
      hasMandatoryPayrollTax: false,
      hasLocalCityTax: false,
      hasMillionaireSurtax: false,
    },
    taxSummary:
      "Texas levies 0% state individual income tax—constitutionally prohibited—making W-2 salaries, RSUs, bonuses, and capital gains completely free of state income taxation.",
    housingAndInsuranceReality:
      "Texas funds schools and local infrastructure heavily through property taxes (1.40% statewide effective average, often 1.8%–2.5% in fast-growing Austin, Dallas, and Houston suburbs with MUD taxes) alongside severe hail and storm-driven homeowners insurance averaging roughly $4,300–$6,850/year.",
    relocationWatchouts: [
      "Renters capture the full benefit of 0% state income tax, while homeowners buying $500k–$700k+ properties can see high property taxes and insurance erase a large portion of the tax advantage.",
      "New-build suburbs often include Municipal Utility District (MUD) taxes that push total effective property tax rates above 2.2%.",
      "Severe convective storm and hail exposure has made Texas one of the nation's highest-cost states for homeowners insurance.",
    ],
    homesteadOrCapRule:
      "Texas offers a $100,000 school-district homestead exemption on a primary residence and caps annual appraised value increases at 10% for homesteaded properties.",
    officialTaxAgencyName: "Texas Comptroller of Public Accounts",
    officialTaxAgencyUrl: "https://comptroller.texas.gov/",
    faqs: [
      {
        question: "Does Texas really save money compared to California if I buy a house?",
        answer:
          "It depends on your income-to-home-price ratio. Higher earners ($150k+) still typically save significantly in Texas, but moderate earners buying an expensive home in a high-tax suburban MUD district with $5,000+ homeowners insurance can see net savings narrow sharply.",
      },
      {
        question: "Are RSUs and stock options taxed by Texas?",
        answer:
          "No. Texas has no state income tax on RSUs, bonuses, or capital gains. However, if your RSUs were granted while living in a high-tax state like California or New York, that former state may still claim a pro-rated portion upon vesting.",
      },
    ],
  },
  {
    code: "FL",
    slug: "florida",
    name: "Florida",
    majorMetroLabel: "Miami / Tampa / Orlando / Jacksonville",
    taxYear: 2026,
    taxType: "none",
    standardDeduction: { single: 0, married: 0 },
    mandatoryPayrollTaxes: [],
    effectivePropertyTaxRate: 0.0078,
    medianGrossRentMonthly: 1812,
    medianHomeValue: 396900,
    avgHomeInsuranceAnnual: 6800,
    beaRppIndex: 102.1,
    flags: {
      noIncomeTax: true,
      highPropertyTaxWarning: false,
      highInsuranceWarning: true,
      hasMandatoryPayrollTax: false,
      hasLocalCityTax: false,
      hasMillionaireSurtax: false,
    },
    taxSummary:
      "Florida imposes 0% state individual income tax on wages, RSUs, retirement distributions, and investment income.",
    housingAndInsuranceReality:
      "Florida's biggest hidden relocation cost is homeowners and flood insurance: statewide averages sit among the highest in the United States ($5,700–$10,000+ in hurricane-exposed coastal counties), and HOA/condo reserve assessments have climbed sharply.",
    relocationWatchouts: [
      "Homeowners insurance alone in coastal South Florida or Tampa Bay can add $500–$850/month to a mortgage escrow payment—an expense standard COL calculators miss.",
      "While Florida's statewide effective property tax averages 0.78%, new buyers lose the prior owner's Save Our Homes cap and are reassessed near purchase price in Year 2.",
      "BEA Regional Price Parity (102.1) puts Florida slightly above the U.S. national cost average, with South Florida metros running substantially higher.",
    ],
    homesteadOrCapRule:
      "Florida's Save Our Homes (SOH) amendment caps annual assessed value increases on homesteaded primary residences at 3% or CPI, whichever is lower, plus up to $50,000 in homestead exemptions.",
    officialTaxAgencyName: "Florida Department of Revenue",
    officialTaxAgencyUrl: "https://floridarevenue.com/",
    faqs: [
      {
        question: "Why do Florida homeowners get hit with a Year-2 escrow shock?",
        answer:
          "Existing Florida homeowners benefit from the 3% Save Our Homes cap, so their historical property tax bill looks low on listing portals. After a sale, the county reassesses the home near the new purchase price, and rising hurricane insurance compounds the monthly increase.",
      },
    ],
  },
  {
    code: "NY",
    slug: "new-york",
    name: "New York",
    majorMetroLabel: "New York City / Long Island / Albany",
    taxYear: 2026,
    taxType: "progressive",
    standardDeduction: { single: 8000, married: 16050 },
    brackets: {
      single: [
        { upTo: 8500, rate: 0.039 },
        { upTo: 11700, rate: 0.044 },
        { upTo: 13900, rate: 0.0515 },
        { upTo: 80650, rate: 0.054 },
        { upTo: 215400, rate: 0.059 },
        { upTo: 1077550, rate: 0.0685 },
        { upTo: 5000000, rate: 0.0965 },
        { upTo: 25000000, rate: 0.103 },
        { upTo: Infinity, rate: 0.109 },
      ],
      married: [
        { upTo: 17150, rate: 0.039 },
        { upTo: 23600, rate: 0.044 },
        { upTo: 27900, rate: 0.0515 },
        { upTo: 161550, rate: 0.054 },
        { upTo: 323200, rate: 0.059 },
        { upTo: 2155350, rate: 0.0685 },
        { upTo: 5000000, rate: 0.0965 },
        { upTo: 25000000, rate: 0.103 },
        { upTo: Infinity, rate: 0.109 },
      ],
    },
    mandatoryPayrollTaxes: [],
    localCityTax: {
      id: "nyc",
      label: "Include NYC Resident Local Income Tax (3.078%–3.876%)",
      brackets: {
        single: [
          { upTo: 12000, rate: 0.03078 },
          { upTo: 25000, rate: 0.03762 },
          { upTo: 50000, rate: 0.03819 },
          { upTo: Infinity, rate: 0.03876 },
        ],
        married: [
          { upTo: 21600, rate: 0.03078 },
          { upTo: 45000, rate: 0.03762 },
          { upTo: 90000, rate: 0.03819 },
          { upTo: Infinity, rate: 0.03876 },
        ],
      },
      note: "New York City residents pay an additional 3.078%–3.876% city income tax on top of New York State income tax.",
    },
    effectivePropertyTaxRate: 0.013,
    medianGrossRentMonthly: 1704,
    medianHomeValue: 449800,
    avgHomeInsuranceAnnual: 1500,
    beaRppIndex: 108.8,
    flags: {
      noIncomeTax: false,
      highPropertyTaxWarning: true,
      highInsuranceWarning: false,
      hasMandatoryPayrollTax: false,
      hasLocalCityTax: true,
      hasMillionaireSurtax: false,
    },
    taxSummary:
      "New York State taxes income across 9 brackets from 3.90% to 10.90% in 2026 (reflecting scheduled 0.1% middle-class bracket reductions), and New York City residents pay an extra 3.078%–3.876% local income tax.",
    housingAndInsuranceReality:
      "Suburban counties surrounding NYC (Westchester, Nassau, Suffolk) carry some of the nation's highest property tax bills, while NYC proper combines high rents with the extra ~3.88% city tax—though going car-free in NYC can save $700–$1,000/month compared to car-dependent metros.",
    relocationWatchouts: [
      "New York enforces a 'convenience of the employer' rule: remote workers employed by a New York office can still owe NY income tax unless working out of state by employer necessity.",
      "High earners above $107,650 NY AGI face New York's tax benefit recapture supplemental calculation.",
      "Living inside the five boroughs adds up to 3.876% in NYC resident income tax—moving just across the river or to suburbs eliminates NYC tax.",
    ],
    homesteadOrCapRule:
      "New York offers STAR (School Tax Relief) exemptions/credits for eligible primary residences, though suburban school tax rates remain substantial.",
    officialTaxAgencyName: "NY State Dept. of Taxation and Finance",
    officialTaxAgencyUrl: "https://www.tax.ny.gov/",
    faqs: [
      {
        question: "How much extra does the NYC resident tax cost on a $150,000 salary?",
        answer:
          "After the $8,000 standard deduction (Single), NYC resident local income tax adds roughly $5,300+ per year on top of New York State income tax.",
      },
    ],
  },
  {
    code: "WA",
    slug: "washington",
    name: "Washington",
    majorMetroLabel: "Seattle / Bellevue / Tacoma",
    taxYear: 2026,
    taxType: "none",
    standardDeduction: { single: 0, married: 0 },
    mandatoryPayrollTaxes: [
      {
        name: "WA Cares Fund (Long-Term Care Tax)",
        rate: 0.0058,
        wageCap: Infinity,
        note: "Mandatory 0.58% employee payroll tax on all gross wages with no cap unless holding an approved exemption.",
      },
    ],
    effectivePropertyTaxRate: 0.0093,
    medianGrossRentMonthly: 1873,
    medianHomeValue: 602200,
    avgHomeInsuranceAnnual: 1650,
    beaRppIndex: 108.4,
    flags: {
      noIncomeTax: true,
      highPropertyTaxWarning: false,
      highInsuranceWarning: false,
      hasMandatoryPayrollTax: true,
      hasLocalCityTax: false,
      hasMillionaireSurtax: false,
    },
    taxSummary:
      "Washington has 0% state tax on earned W-2 wages and RSUs, making it a prime destination for tech workers, though employees pay an uncapped 0.58% WA Cares payroll tax (and WA PFML) and high-gain investors face Washington's 7% capital gains excise tax above the annual exemption threshold.",
    housingAndInsuranceReality:
      "Seattle and Eastside (Bellevue/Redmond) home prices rival coastal California (statewide median $602,200; BEA RPP 108.4), and Washington's combined state + local sales taxes exceed 10% in parts of King County.",
    relocationWatchouts: [
      "Uncapped 0.58% WA Cares payroll tax applies to all gross wages, including vested RSUs, for non-exempt employees.",
      "High-net-worth sellers should factor in Washington's 7% excise tax on long-term capital gains above the statutory annual exemption (real estate and retirement accounts are excluded).",
      "Home prices and sales tax rates (up to ~10.35% in Seattle) make everyday living notably pricier than Texas or Tennessee.",
    ],
    homesteadOrCapRule:
      "Washington caps annual property tax revenue growth for local taxing districts at 1% plus new construction, though voter-approved levies still adjust bills.",
    officialTaxAgencyName: "Washington State Department of Revenue",
    officialTaxAgencyUrl: "https://dor.wa.gov/",
    faqs: [
      {
        question: "Does Washington tax RSU income?",
        answer:
          "No state income tax applies to RSU vesting income in Washington. However, W-2 RSU income is subject to federal taxes, FICA, and Washington's 0.58% WA Cares payroll assessment (if not exempt).",
      },
    ],
  },
  {
    code: "IL",
    slug: "illinois",
    name: "Illinois",
    majorMetroLabel: "Chicago / Naperville / Evanston",
    taxYear: 2026,
    taxType: "flat",
    standardDeduction: { single: 2775, married: 5550 },
    flatRate: 0.0495,
    mandatoryPayrollTaxes: [],
    effectivePropertyTaxRate: 0.0188,
    medianGrossRentMonthly: 1322,
    medianHomeValue: 280700,
    avgHomeInsuranceAnnual: 2050,
    beaRppIndex: 98.8,
    flags: {
      noIncomeTax: false,
      highPropertyTaxWarning: true,
      highInsuranceWarning: false,
      hasMandatoryPayrollTax: false,
      hasLocalCityTax: false,
      hasMillionaireSurtax: false,
    },
    taxSummary:
      "Illinois charges a flat 4.95% state income tax on earned income and investment gains, while notably exempting most federally taxed retirement income (401(k), IRA, pensions, Social Security).",
    housingAndInsuranceReality:
      "Illinois shares the highest effective property tax rate in the nation (~1.88% statewide, frequently 2.2%–3.0% in suburban Cook, Lake, and DuPage counties), though home purchase prices ($280,700 statewide median) are far lower than coastal metros.",
    relocationWatchouts: [
      "Property taxes in Chicago suburbs often exceed $10,000–$15,000/year even on mid-priced homes, heavily impacting monthly mortgage escrow.",
      "Chicago carries one of the highest combined local sales tax rates among major U.S. cities (10.25%).",
      "For retirees, Illinois's full exemption on 401(k), IRA, and pension distributions makes it far more tax-friendly than its headline 4.95% rate suggests.",
    ],
    homesteadOrCapRule:
      "General Homestead Exemption reduces equalized assessed value (up to $10,000 in Cook County and $8,000 in collar counties), but property tax rates remain among the highest nationwide.",
    officialTaxAgencyName: "Illinois Department of Revenue",
    officialTaxAgencyUrl: "https://tax.illinois.gov/",
    faqs: [
      {
        question: "Why is Illinois property tax so high compared to home prices?",
        answer:
          "Illinois relies on thousands of local taxing districts (school boards, parks, municipalities) funded primarily through local real estate taxes rather than state revenue transfers.",
      },
    ],
  },
  {
    code: "NC",
    slug: "north-carolina",
    name: "North Carolina",
    majorMetroLabel: "Charlotte / Raleigh-Durham",
    taxYear: 2026,
    taxType: "flat",
    standardDeduction: { single: 12750, married: 25500 },
    flatRate: 0.0399,
    mandatoryPayrollTaxes: [],
    effectivePropertyTaxRate: 0.0075,
    medianGrossRentMonthly: 1305,
    medianHomeValue: 333000,
    avgHomeInsuranceAnnual: 1850,
    beaRppIndex: 91.3,
    flags: {
      noIncomeTax: false,
      highPropertyTaxWarning: false,
      highInsuranceWarning: false,
      hasMandatoryPayrollTax: false,
      hasLocalCityTax: false,
      hasMillionaireSurtax: false,
    },
    taxSummary:
      "North Carolina reduced its flat individual income tax rate to 3.99% for 2026 under its statutory multi-year phase-down, paired with a generous standard deduction ($12,750 Single / $25,500 Married).",
    housingAndInsuranceReality:
      "With a 91.3 BEA Regional Price Parity and ~0.75% effective property tax rate, North Carolina combines low total tax friction with moderate housing costs, though Raleigh-Durham and Charlotte prices have climbed faster than the state median.",
    relocationWatchouts: [
      "Coastal North Carolina counties carry higher wind/hurricane homeowners insurance premiums than inland metros like Raleigh or Charlotte.",
      "North Carolina levies an annual vehicle property tax collected alongside car registration renewal.",
    ],
    homesteadOrCapRule:
      "Counties reappraise real property on a 4- to 8-year cycle rather than capping annual increases via a statewide Prop 13-style limit.",
    officialTaxAgencyName: "North Carolina Department of Revenue",
    officialTaxAgencyUrl: "https://www.ncdor.gov/",
    faqs: [
      {
        question: "What is North Carolina's income tax rate in 2026?",
        answer:
          "North Carolina's statutory flat individual income tax rate dropped to 3.99% for tax year 2026.",
      },
    ],
  },
  {
    code: "GA",
    slug: "georgia",
    name: "Georgia",
    majorMetroLabel: "Atlanta / Savannah",
    taxYear: 2026,
    taxType: "flat",
    standardDeduction: { single: 12000, married: 24000 },
    flatRate: 0.0519,
    mandatoryPayrollTaxes: [],
    effectivePropertyTaxRate: 0.0085,
    medianGrossRentMonthly: 1506,
    medianHomeValue: 343300,
    avgHomeInsuranceAnnual: 2200,
    beaRppIndex: 94.5,
    flags: {
      noIncomeTax: false,
      highPropertyTaxWarning: false,
      highInsuranceWarning: false,
      hasMandatoryPayrollTax: false,
      hasLocalCityTax: false,
      hasMillionaireSurtax: false,
    },
    taxSummary:
      "Georgia transitioned to a flat income tax system (5.19% statutory baseline under ongoing legislative reductions) with a $12,000 Single / $24,000 Married standard deduction.",
    housingAndInsuranceReality:
      "Georgia offers below-average overall living costs (94.5 BEA RPP) and moderate property taxes (~0.85%), though metro Atlanta homeowners insurance and auto insurance premiums have risen noticeably in recent years.",
    relocationWatchouts: [
      "Moving a vehicle into Georgia triggers a one-time Title Ad Valorem Tax (TAVT) based on the vehicle's fair market value.",
      "Auto insurance rates in metro Atlanta frequently run higher than national averages and should be budgeted alongside housing.",
    ],
    homesteadOrCapRule:
      "Georgia provides basic and local county homestead exemptions; several metro Atlanta counties also enforce homestead assessment freezes.",
    officialTaxAgencyName: "Georgia Department of Revenue",
    officialTaxAgencyUrl: "https://dor.georgia.gov/",
    faqs: [
      {
        question: "Does Georgia still have progressive income tax brackets?",
        answer:
          "No. Georgia replaced its prior graduated bracket system with a flat income tax rate structure.",
      },
    ],
  },
  {
    code: "CO",
    slug: "colorado",
    name: "Colorado",
    majorMetroLabel: "Denver / Boulder / Colorado Springs",
    taxYear: 2026,
    taxType: "flat",
    standardDeduction: { single: 16100, married: 32200 },
    flatRate: 0.04,
    mandatoryPayrollTaxes: [],
    effectivePropertyTaxRate: 0.0045,
    medianGrossRentMonthly: 1822,
    medianHomeValue: 574600,
    avgHomeInsuranceAnnual: 3350,
    beaRppIndex: 101.9,
    flags: {
      noIncomeTax: false,
      highPropertyTaxWarning: false,
      highInsuranceWarning: true,
      hasMandatoryPayrollTax: false,
      hasLocalCityTax: false,
      hasMillionaireSurtax: false,
    },
    taxSummary:
      "Colorado levies a flat 4.0% state income tax in 2026 applied directly to federal taxable income (meaning taxpayers automatically benefit from the full 2026 federal standard deduction).",
    housingAndInsuranceReality:
      "Colorado combines one of the lowest effective property tax rates in the nation (~0.45%) with high home prices ($574,600 statewide median) and elevated hail/wildfire homeowners insurance averaging $3,300+/year.",
    relocationWatchouts: [
      "Severe Front Range hailstorms and mountain wildfire exposure have pushed Colorado homeowners insurance sharply above the U.S. median.",
      "Colorado FAMLI paid family leave applies a small employee payroll premium (0.45% up to the Social Security wage base) for covered employers.",
    ],
    homesteadOrCapRule:
      "Colorado applies low residential assessment ratios statewide, keeping effective property tax rates near 0.45% despite high home values.",
    officialTaxAgencyName: "Colorado Department of Revenue",
    officialTaxAgencyUrl: "https://tax.colorado.gov/",
    faqs: [
      {
        question: "Why is Colorado's property tax rate so low compared to Texas?",
        answer:
          "Colorado assesses residential property at a small fraction of market value under state statutory assessment ratios, resulting in an effective rate near 0.45% versus Texas's ~1.40%.",
      },
    ],
  },
  {
    code: "AZ",
    slug: "arizona",
    name: "Arizona",
    majorMetroLabel: "Phoenix / Scottsdale / Tucson",
    taxYear: 2026,
    taxType: "flat",
    standardDeduction: { single: 16100, married: 32200 },
    flatRate: 0.025,
    mandatoryPayrollTaxes: [],
    effectivePropertyTaxRate: 0.0045,
    medianGrossRentMonthly: 1672,
    medianHomeValue: 427600,
    avgHomeInsuranceAnnual: 1950,
    beaRppIndex: 99.6,
    flags: {
      noIncomeTax: false,
      highPropertyTaxWarning: false,
      highInsuranceWarning: false,
      hasMandatoryPayrollTax: false,
      hasLocalCityTax: false,
      hasMillionaireSurtax: false,
    },
    taxSummary:
      "Arizona offers the lowest flat state income tax rate in the nation at 2.5% (using federal standard deduction conformity), making it one of the most tax-efficient states for both workers and homeowners.",
    housingAndInsuranceReality:
      "With an effective property tax rate near 0.45% and moderate insurance costs (~$1,950/yr), Arizona often beats Texas and Florida on total homeowner carrying costs despite having a 2.5% state income tax.",
    relocationWatchouts: [
      "Summer air-conditioning electricity bills in Phoenix and Tucson can spike $250–$450/month from June through September.",
      "Combined sales tax rates in Phoenix-area municipalities generally run 8.1%–8.6%.",
    ],
    homesteadOrCapRule:
      "Arizona Proposition 117 caps annual Limited Property Value (LPV) increases at 5% per year for primary property tax calculations.",
    officialTaxAgencyName: "Arizona Department of Revenue",
    officialTaxAgencyUrl: "https://azdor.gov/",
    faqs: [
      {
        question: "Can Arizona actually be cheaper overall than 0%-tax Texas for homeowners?",
        answer:
          "Yes—for moderate-to-upper-middle earners buying a $450k+ home, Arizona's ~0.45% property tax and ~$1,950 insurance often cost $6,000–$8,000 less per year than Texas's property tax and insurance, offsetting Arizona's 2.5% income tax.",
      },
    ],
  },
  {
    code: "VA",
    slug: "virginia",
    name: "Virginia",
    majorMetroLabel: "Northern Virginia (DC Metro) / Richmond",
    taxYear: 2026,
    taxType: "progressive",
    standardDeduction: { single: 8750, married: 17500 },
    brackets: {
      single: [
        { upTo: 3000, rate: 0.02 },
        { upTo: 5000, rate: 0.03 },
        { upTo: 17000, rate: 0.05 },
        { upTo: Infinity, rate: 0.0575 },
      ],
      married: [
        { upTo: 3000, rate: 0.02 },
        { upTo: 5000, rate: 0.03 },
        { upTo: 17000, rate: 0.05 },
        { upTo: Infinity, rate: 0.0575 },
      ],
    },
    mandatoryPayrollTaxes: [],
    effectivePropertyTaxRate: 0.0076,
    medianGrossRentMonthly: 1721,
    medianHomeValue: 403500,
    avgHomeInsuranceAnnual: 1650,
    beaRppIndex: 101.3,
    flags: {
      noIncomeTax: false,
      highPropertyTaxWarning: false,
      highInsuranceWarning: false,
      hasMandatoryPayrollTax: false,
      hasLocalCityTax: false,
      hasMillionaireSurtax: false,
    },
    taxSummary:
      "Virginia uses a compressed 4-bracket income tax topping out at 5.75% above $17,000 of taxable income, with a 2026 standard deduction of $8,750 (Single) / $17,500 (Married).",
    housingAndInsuranceReality:
      "Northern Virginia (Arlington, Fairfax, Loudoun) carries much higher housing costs than Richmond or Virginia Beach, while homeowners insurance (~$1,650/yr) and statewide property taxes (~0.76%) stay well-contained.",
    relocationWatchouts: [
      "Virginia counties levy an annual personal property tax ('car tax') on vehicles based on assessed value—often $500–$1,500+/year on newer vehicles in Northern Virginia.",
      "Because Virginia's top 5.75% bracket starts at just $17,000, it functions close to a flat tax for full-time earners.",
    ],
    homesteadOrCapRule:
      "Virginia assesses real estate at 100% of fair market value annually with no statewide assessment cap, though tax rates remain below 1% in most counties.",
    officialTaxAgencyName: "Virginia Department of Taxation",
    officialTaxAgencyUrl: "https://www.tax.virginia.gov/",
    faqs: [
      {
        question: "What hidden tax surprises newcomers moving to Virginia?",
        answer:
          "Virginia's local annual vehicle personal property tax ('car tax') is the most common surprise for newcomers, billed once or twice yearly by counties based on vehicle valuation.",
      },
    ],
  },
  {
    code: "MA",
    slug: "massachusetts",
    name: "Massachusetts",
    majorMetroLabel: "Boston / Cambridge / Worcester",
    taxYear: 2026,
    taxType: "flat",
    standardDeduction: { single: 4400, married: 8800 },
    flatRate: 0.05,
    surcharge: {
      threshold: 1000000,
      rate: 0.04,
      name: "Fair Share Amendment Surtax (4% over $1M)",
    },
    mandatoryPayrollTaxes: [],
    effectivePropertyTaxRate: 0.01,
    medianGrossRentMonthly: 1962,
    medianHomeValue: 607400,
    avgHomeInsuranceAnnual: 1450,
    beaRppIndex: 107.7,
    flags: {
      noIncomeTax: false,
      highPropertyTaxWarning: false,
      highInsuranceWarning: false,
      hasMandatoryPayrollTax: false,
      hasLocalCityTax: false,
      hasMillionaireSurtax: true,
    },
    taxSummary:
      "Massachusetts levies a flat 5.0% tax on standard earned income plus an additional 4% Fair Share surtax on annual taxable income over $1 million (adjusted for inflation) and higher rates (8.5%) on short-term capital gains.",
    housingAndInsuranceReality:
      "Greater Boston housing costs are among the steepest in the country ($607,400 statewide median home value; 107.7 BEA RPP), though homeowners insurance (~$1,450/yr) is far cheaper than Sun Belt disaster zones.",
    relocationWatchouts: [
      "Massachusetts taxes short-term capital gains at 8.5%, substantially higher than its 5% ordinary wage rate.",
      "Annual motor vehicle excise tax ($25 per $1,000 of valuation) applies to registered cars.",
      "Boston-area renters and commuters often compare Massachusetts against neighboring New Hampshire (0% income/sales tax, higher property tax).",
    ],
    homesteadOrCapRule:
      "Proposition 2½ limits total municipal property tax levy increases to 2.5% per year statewide unless voters approve an override.",
    officialTaxAgencyName: "Massachusetts Department of Revenue",
    officialTaxAgencyUrl: "https://www.mass.gov/orgs/massachusetts-department-of-revenue",
    faqs: [
      {
        question: "How does Massachusetts tax income over $1 million?",
        answer:
          "Under the Fair Share Amendment, Massachusetts applies an additional 4% surtax on taxable income exceeding the $1 million inflation-adjusted threshold, bringing the top marginal rate to 9%.",
      },
    ],
  },
  {
    code: "NJ",
    slug: "new-jersey",
    name: "New Jersey",
    majorMetroLabel: "Newark / Jersey City / Hoboken / Princeton",
    taxYear: 2026,
    taxType: "progressive",
    standardDeduction: { single: 1000, married: 2000 },
    brackets: {
      single: [
        { upTo: 20000, rate: 0.014 },
        { upTo: 35000, rate: 0.0175 },
        { upTo: 40000, rate: 0.035 },
        { upTo: 75000, rate: 0.05525 },
        { upTo: 500000, rate: 0.0637 },
        { upTo: 1000000, rate: 0.0897 },
        { upTo: Infinity, rate: 0.1075 },
      ],
      married: [
        { upTo: 20000, rate: 0.014 },
        { upTo: 50000, rate: 0.0175 },
        { upTo: 70000, rate: 0.0245 },
        { upTo: 80000, rate: 0.035 },
        { upTo: 150000, rate: 0.05525 },
        { upTo: 500000, rate: 0.0637 },
        { upTo: 1000000, rate: 0.0897 },
        { upTo: Infinity, rate: 0.1075 },
      ],
    },
    mandatoryPayrollTaxes: [
      {
        name: "NJ Family Leave & Temporary Disability (FLI + TDI)",
        rate: 0.0042,
        wageCap: 171100,
        note: "2026 NJ employee FLI (0.23%) + TDI (0.19%) = 0.42% up to $171,100 ($718.62 max).",
      },
      {
        name: "NJ Employee SUI / Workforce Development",
        rate: 0.00425,
        wageCap: 44800,
        note: "2026 NJ employee SUI (0.3825%) + Workforce (0.0425%) = 0.425% up to $44,800 ($190.40 max).",
      },
    ],
    effectivePropertyTaxRate: 0.0188,
    medianGrossRentMonthly: 1885,
    medianHomeValue: 496000,
    avgHomeInsuranceAnnual: 1250,
    beaRppIndex: 109.9,
    flags: {
      noIncomeTax: false,
      highPropertyTaxWarning: true,
      highInsuranceWarning: false,
      hasMandatoryPayrollTax: true,
      hasLocalCityTax: false,
      hasMillionaireSurtax: false,
    },
    taxSummary:
      "New Jersey uses progressive brackets from 1.4% to 10.75% (over $1M), provides small personal exemptions ($1,000 Single / $2,000 Married) instead of a federal-style standard deduction, and deducts employee FLI/TDI/SUI payroll taxes.",
    housingAndInsuranceReality:
      "New Jersey carries the highest dollar property tax bills in America (1.88% effective rate on a $496,000 median home) and ranks #2 in BEA price parity (109.9), though relocating from NYC to Hoboken or Jersey City eliminates NYC's ~3.88% resident city tax.",
    relocationWatchouts: [
      "NJ has no standard deduction; instead, homeowners can deduct up to $15,000 of property taxes on their NJ return.",
      "NJ employees pay capped FLI, TDI, and SUI withholdings totaling up to $909.02 in 2026.",
      "Commuting from New Jersey into New York requires filing both NY non-resident and NJ resident returns (with a resident credit to prevent double taxation).",
    ],
    homesteadOrCapRule:
      "New Jersey caps annual municipal/school tax levy growth at 2% with specific statutory exceptions, and offers ANCHOR property tax relief credits for eligible residents.",
    officialTaxAgencyName: "New Jersey Division of Taxation",
    officialTaxAgencyUrl: "https://www.nj.gov/treasury/taxation/",
    faqs: [
      {
        question: "Does moving from NYC to Jersey City really save taxes?",
        answer:
          "Yes—eliminating NYC's ~3.876% local resident income tax often saves $4,000–$10,000+ per year for renters, though buying a suburban NJ home introduces ~1.9%–2.5% property taxes.",
      },
    ],
  },
  {
    code: "PA",
    slug: "pennsylvania",
    name: "Pennsylvania",
    majorMetroLabel: "Philadelphia / Pittsburgh",
    taxYear: 2026,
    taxType: "flat",
    standardDeduction: { single: 0, married: 0 },
    flatRate: 0.0307,
    mandatoryPayrollTaxes: [],
    effectivePropertyTaxRate: 0.0126,
    medianGrossRentMonthly: 1220,
    medianHomeValue: 277600,
    avgHomeInsuranceAnnual: 1350,
    beaRppIndex: 97.7,
    flags: {
      noIncomeTax: false,
      highPropertyTaxWarning: true,
      highInsuranceWarning: false,
      hasMandatoryPayrollTax: false,
      hasLocalCityTax: false,
      hasMillionaireSurtax: false,
    },
    taxSummary:
      "Pennsylvania levies a flat 3.07% state income tax with no standard deduction (and does not allow 401(k) employee deferral deductions at the state level, though retirement distributions are exempt).",
    housingAndInsuranceReality:
      "Affordable median home values ($277,600) and low insurance (~$1,350/yr) keep Pennsylvania attractive, though local earned income taxes (including Philadelphia's ~3.75% city wage tax) and 1.26% property taxes matter.",
    relocationWatchouts: [
      "Pennsylvania does NOT exclude employee 401(k) contributions from state taxable income—though distributions in retirement are tax-free.",
      "Philadelphia levies a separate city wage tax (~3.75% for residents), and most PA municipalities charge a 1%–2% local Earned Income Tax (EIT).",
    ],
    homesteadOrCapRule:
      "Property assessments vary widely by county; several counties have not conducted countywide reassessments in decades, creating uneven effective tax bills.",
    officialTaxAgencyName: "Pennsylvania Department of Revenue",
    officialTaxAgencyUrl: "https://www.pa.gov/agencies/revenue.html",
    faqs: [
      {
        question: "Are 401(k) contributions deductible from Pennsylvania state income tax?",
        answer:
          "No. Pennsylvania taxes employee 401(k) contributions when earned at 3.07%, but exempts qualifying retirement plan distributions in retirement.",
      },
    ],
  },
  {
    code: "TN",
    slug: "tennessee",
    name: "Tennessee",
    majorMetroLabel: "Nashville / Knoxville / Memphis",
    taxYear: 2026,
    taxType: "none",
    standardDeduction: { single: 0, married: 0 },
    mandatoryPayrollTaxes: [],
    effectivePropertyTaxRate: 0.006,
    medianGrossRentMonthly: 1210,
    medianHomeValue: 307300,
    avgHomeInsuranceAnnual: 1950,
    beaRppIndex: 90.5,
    flags: {
      noIncomeTax: true,
      highPropertyTaxWarning: false,
      highInsuranceWarning: false,
      hasMandatoryPayrollTax: false,
      hasLocalCityTax: false,
      hasMillionaireSurtax: false,
    },
    taxSummary:
      "Tennessee imposes 0% state income tax on wages, RSUs, dividends, interest, and capital gains (the former Hall Income Tax was fully repealed).",
    housingAndInsuranceReality:
      "Unlike Texas and Florida, Tennessee pairs 0% state income tax with low effective property taxes (~0.60%), moderate homeowners insurance (~$1,950/yr), and the lowest BEA price parity (90.5) among our top 20 states.",
    relocationWatchouts: [
      "Tennessee compensates for 0% income tax with one of the highest combined state + local sales tax rates in the U.S. (up to 9.75%, including a reduced sales tax on groceries).",
      "Nashville metro home prices and rents sit substantially above the statewide median.",
    ],
    homesteadOrCapRule:
      "Residential property in Tennessee is assessed at 25% of appraised market value, keeping effective property tax burdens among the lowest in the country.",
    officialTaxAgencyName: "Tennessee Department of Revenue",
    officialTaxAgencyUrl: "https://www.tn.gov/revenue.html",
    faqs: [
      {
        question: "Why does Tennessee often beat Texas and Florida in ReloTally net savings comparisons?",
        answer:
          "Tennessee combines 0% state income tax with ~0.60% property taxes and ~$1,950 average homeowners insurance—avoiding both Texas's ~1.40%+ property taxes and Florida's $6,000+ insurance premiums.",
      },
    ],
  },
  {
    code: "NV",
    slug: "nevada",
    name: "Nevada",
    majorMetroLabel: "Las Vegas / Henderson / Reno",
    taxYear: 2026,
    taxType: "none",
    standardDeduction: { single: 0, married: 0 },
    mandatoryPayrollTaxes: [],
    effectivePropertyTaxRate: 0.0044,
    medianGrossRentMonthly: 1575,
    medianHomeValue: 455500,
    avgHomeInsuranceAnnual: 1550,
    beaRppIndex: 97.2,
    flags: {
      noIncomeTax: true,
      highPropertyTaxWarning: false,
      highInsuranceWarning: false,
      hasMandatoryPayrollTax: false,
      hasLocalCityTax: false,
      hasMillionaireSurtax: false,
    },
    taxSummary:
      "Nevada levies 0% state personal income tax on earned wages, RSUs, business pass-through income, and capital gains, funded largely by gaming, tourism, and sales taxes.",
    housingAndInsuranceReality:
      "Nevada pairs 0% income tax with one of America's lowest effective property tax rates (~0.44%) and moderate homeowners insurance (~$1,550/yr), making it a high-efficiency destination for California relocators.",
    relocationWatchouts: [
      "Vehicle registration fees (Governmental Services Tax) and auto insurance rates in Las Vegas (Clark County) are notably higher than the national average.",
      "Summer cooling costs and HOA fees in master-planned Las Vegas/Henderson communities should be factored into monthly budgets.",
    ],
    homesteadOrCapRule:
      "Nevada caps annual property tax bill increases on owner-occupied primary residences at 3% per year.",
    officialTaxAgencyName: "Nevada Department of Taxation",
    officialTaxAgencyUrl: "https://tax.nv.gov/",
    faqs: [
      {
        question: "How does Nevada compare to Texas for California movers?",
        answer:
          "Both have 0% state income tax, but Nevada's effective property tax (~0.44%) and homeowners insurance (~$1,550/yr) are dramatically lower than Texas's (~1.40% and ~$5,100/yr).",
      },
    ],
  },
  {
    code: "OR",
    slug: "oregon",
    name: "Oregon",
    majorMetroLabel: "Portland / Bend / Eugene",
    taxYear: 2026,
    taxType: "progressive",
    standardDeduction: { single: 2910, married: 5820 },
    brackets: {
      single: [
        { upTo: 4550, rate: 0.0475 },
        { upTo: 11400, rate: 0.0675 },
        { upTo: 125000, rate: 0.0875 },
        { upTo: Infinity, rate: 0.099 },
      ],
      married: [
        { upTo: 9100, rate: 0.0475 },
        { upTo: 22800, rate: 0.0675 },
        { upTo: 250000, rate: 0.0875 },
        { upTo: Infinity, rate: 0.099 },
      ],
    },
    mandatoryPayrollTaxes: [],
    effectivePropertyTaxRate: 0.0089,
    medianGrossRentMonthly: 1530,
    medianHomeValue: 497500,
    avgHomeInsuranceAnnual: 1450,
    beaRppIndex: 104.7,
    flags: {
      noIncomeTax: false,
      highPropertyTaxWarning: false,
      highInsuranceWarning: false,
      hasMandatoryPayrollTax: false,
      hasLocalCityTax: false,
      hasMillionaireSurtax: false,
    },
    taxSummary:
      "Oregon has 0% state sales tax but charges steep individual income tax rates—hitting 8.75% at just $11,401 (Single) and 9.9% above $125,000.",
    housingAndInsuranceReality:
      "Portland-area residents also face local Multnomah County / Metro high-earner surtaxes (Preschool for All & Supportive Housing Services above $125k Single / $200k Married), creating one of the highest marginal rates in the country for six-figure households.",
    relocationWatchouts: [
      "Oregon's 8.75% bracket kicks in almost immediately ($11,401 Single), making effective income tax higher than California for middle-income earners.",
      "High earners living in Portland (Multnomah County) face additional local income taxes above $125k (Single) / $200k (Married).",
      "Zero state sales tax helps offset everyday retail purchases, especially compared to neighboring Washington.",
    ],
    homesteadOrCapRule:
      "Oregon Measure 50 limits annual growth of a property's Maximum Assessed Value (MAV) to 3% per year.",
    officialTaxAgencyName: "Oregon Department of Revenue",
    officialTaxAgencyUrl: "https://www.oregon.gov/dor/",
    faqs: [
      {
        question: "Does Oregon's 0% sales tax outweigh its 9.9% income tax vs. Washington?",
        answer:
          "Almost never for six-figure earners. You would have to spend nearly all of your gross income on taxable retail goods to offset an 8.75%–9.9% income tax.",
      },
    ],
  },
  {
    code: "OH",
    slug: "ohio",
    name: "Ohio",
    majorMetroLabel: "Columbus / Cincinnati / Cleveland",
    taxYear: 2026,
    taxType: "flat",
    standardDeduction: { single: 2400, married: 4800 },
    flatRate: 0.0275,
    flatTaxExemptThreshold: 26050,
    mandatoryPayrollTaxes: [],
    effectivePropertyTaxRate: 0.0136,
    medianGrossRentMonthly: 1075,
    medianHomeValue: 239800,
    avgHomeInsuranceAnnual: 1400,
    beaRppIndex: 91.9,
    flags: {
      noIncomeTax: false,
      highPropertyTaxWarning: true,
      highInsuranceWarning: false,
      hasMandatoryPayrollTax: false,
      hasLocalCityTax: false,
      hasMillionaireSurtax: false,
    },
    taxSummary:
      "Ohio simplified to a flat 2.75% tax on nonbusiness income exceeding $26,050 in 2026 (income at or below $26,050 is untaxed at the state level).",
    housingAndInsuranceReality:
      "Ohio delivers the lowest median home value ($239,800) and lowest median rent ($1,075/mo) in our top 20 states, though municipal income taxes (typically 2.0%–2.5% in Columbus, Cleveland, and Cincinnati) and 1.36% property taxes should be factored in.",
    relocationWatchouts: [
      "Most Ohio cities levy a separate municipal income tax (e.g., 2.5% in Columbus and Cleveland) that standard state-only calculators overlook.",
      "Effective property tax rates (~1.36%) are relatively high as a percentage, though low home prices keep annual dollar bills manageable.",
    ],
    homesteadOrCapRule:
      "Ohio's House Bill 920 tax reduction factors prevent voted property tax levies from growing automatically with inflation-driven home reappraisals.",
    officialTaxAgencyName: "Ohio Department of Taxation",
    officialTaxAgencyUrl: "https://tax.ohio.gov/",
    faqs: [
      {
        question: "What is Ohio's state income tax rate in 2026?",
        answer:
          "Ohio taxes nonbusiness income above $26,050 at a flat 2.75% rate for 2026, with the first $26,050 exempt from state income tax.",
      },
    ],
  },
  {
    code: "MI",
    slug: "michigan",
    name: "Michigan",
    majorMetroLabel: "Detroit / Ann Arbor / Grand Rapids",
    taxYear: 2026,
    taxType: "flat",
    standardDeduction: { single: 5600, married: 11200 },
    flatRate: 0.0425,
    mandatoryPayrollTaxes: [],
    effectivePropertyTaxRate: 0.0119,
    medianGrossRentMonthly: 1125,
    medianHomeValue: 254200,
    avgHomeInsuranceAnnual: 1600,
    beaRppIndex: 94.4,
    flags: {
      noIncomeTax: false,
      highPropertyTaxWarning: false,
      highInsuranceWarning: false,
      hasMandatoryPayrollTax: false,
      hasLocalCityTax: false,
      hasMillionaireSurtax: false,
    },
    taxSummary:
      "Michigan charges a flat 4.25% individual income tax with personal exemptions ($5,600 per person baseline), while certain cities (including Detroit at 2.4% for residents) levy local income taxes.",
    housingAndInsuranceReality:
      "Very accessible home prices ($254,200 median) and rents ($1,125/mo) make Michigan strong on net savings, though Michigan's notoriously high auto insurance rates and winter heating costs are key local expenses.",
    relocationWatchouts: [
      "Michigan has historically had some of the highest auto insurance premiums in the U.S.—especially in metro Detroit.",
      "Upon purchasing a Michigan home, the taxable value 'uncaps' to 50% of market value in the year after sale (Year-2 property tax jump).",
    ],
    homesteadOrCapRule:
      "Michigan's Proposal A caps annual taxable value growth at 5% or CPI (whichever is lower) until the property transfers ownership, at which point it uncaps.",
    officialTaxAgencyName: "Michigan Department of Treasury",
    officialTaxAgencyUrl: "https://www.michigan.gov/treasury",
    faqs: [
      {
        question: "Does Michigan uncap property taxes when you buy a home?",
        answer:
          "Yes. Under Proposal A, a home's taxable value resets ('uncaps') to its State Equalized Value in the calendar year following a sale, often raising taxes significantly above what a long-term seller paid.",
      },
    ],
  },
  {
    code: "UT",
    slug: "utah",
    name: "Utah",
    majorMetroLabel: "Salt Lake City / Provo / Lehi (Silicon Slopes)",
    taxYear: 2026,
    taxType: "flat",
    standardDeduction: { single: 0, married: 0 },
    flatRate: 0.0455,
    mandatoryPayrollTaxes: [],
    effectivePropertyTaxRate: 0.005,
    medianGrossRentMonthly: 1375,
    medianHomeValue: 545200,
    avgHomeInsuranceAnnual: 1650,
    beaRppIndex: 95.3,
    flags: {
      noIncomeTax: false,
      highPropertyTaxWarning: false,
      highInsuranceWarning: false,
      hasMandatoryPayrollTax: false,
      hasLocalCityTax: false,
      hasMillionaireSurtax: false,
    },
    taxSummary:
      "Utah imposes a flat 4.55% income tax rate in 2026 (reduced through phased state cuts), using a taxpayer tax credit mechanism tied to federal deductions rather than a direct upfront deduction.",
    housingAndInsuranceReality:
      "Utah combines low effective property taxes (~0.50%) and moderate homeowners insurance (~$1,650/yr) with elevated Silicon Slopes / Wasatch Front home values ($545,200 statewide median).",
    relocationWatchouts: [
      "Utah's taxpayer tax credit phases out at higher incomes, making the effective state tax rate approach the full 4.55% flat rate for high earners.",
      "Primary residences receive a 45% residential property tax exemption in Utah, keeping effective property tax rates near 0.50%.",
    ],
    homesteadOrCapRule:
      "Utah exempts 45% of a primary residence's fair market value from property taxation, taxing only the remaining 55%.",
    officialTaxAgencyName: "Utah State Tax Commission",
    officialTaxAgencyUrl: "https://tax.utah.gov/",
    faqs: [
      {
        question: "Why is Utah's effective property tax rate so low despite high home prices?",
        answer:
          "Utah provides a 45% primary residential exemption, meaning homeowners only pay local millage rates on 55% of their primary home's assessed value.",
      },
    ],
  },
];

export const STATES_BY_CODE: Record<string, StateProfile> = Object.fromEntries(
  STATES_2026.map((s) => [s.code, s]),
);

export const STATES_BY_SLUG: Record<string, StateProfile> = Object.fromEntries(
  STATES_2026.map((s) => [s.slug, s]),
);

export function getStateByCode(code: string): StateProfile {
  return STATES_BY_CODE[code.toUpperCase()] ?? STATES_BY_CODE.CA;
}

export function getStateBySlug(slug: string): StateProfile | undefined {
  return STATES_BY_SLUG[slug.toLowerCase()];
}
