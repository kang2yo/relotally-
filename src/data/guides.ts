export interface GuideSection {
  heading: string;
  body: string[];
  callout?: string;
}

export interface EditorialGuide {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  readMinutes: number;
  updatedLabel: string;
  summary: string;
  keyTakeaways: string[];
  sections: GuideSection[];
  relatedToolHref: string;
  relatedToolLabel: string;
  faqs: { question: string; answer: string }[];
}

export const GUIDES_2026: EditorialGuide[] = [
  {
    slug: "why-cost-of-living-calculators-lie",
    title: "Why Standard Cost-of-Living Calculators Mislead Movers (The Basket-of-Goods Fallacy)",
    shortTitle: "Why COL Calculators Mislead Movers",
    category: "Relocation Math",
    readMinutes: 5,
    updatedLabel: "Updated for 2026",
    summary:
      "Most legacy cost-of-living tools multiply your entire gross salary by a single city index—wildly distorting how much you actually need to earn after a move. Here is how to model real monthly net savings instead.",
    keyTakeaways: [
      "Legacy COL tools scale 100% of your gross income, falsely assuming 401(k) contributions, IRA savings, and federal student loans get 40% more expensive in high-cost cities.",
      "Taxes, Rent vs. Buy housing, and local everyday living expenses must be modeled as three separate buckets.",
      "Comparing True Monthly Net Cash Surplus (and Total Wealth Built) reveals whether a lower-paying job in a cheaper state actually leaves you ahead—or behind.",
    ],
    sections: [
      {
        heading: "1. The Single-Multiplier Trap",
        body: [
          "Suppose you earn $180,000 in San Francisco, contribute $24,500 to your 401(k), save $2,500/month in cash, and spend $4,500/month on rent and local living. A traditional cost-of-living calculator sees that San Francisco's composite index is roughly 45% higher than Dallas and tells you that $124,000 in Dallas equals $180,000 in San Francisco.",
          "That math is broken. Your $24,500 401(k) contribution does not shrink to $16,800 just because groceries cost less in Texas, and a $500 student loan payment or $1,000 flight costs the exact same dollar amount in both cities. Scaling your savings rate by a local rent index dramatically exaggerates the cost of high-COL metros—and exaggerates how much of a pay cut you can afford when moving away.",
        ],
        callout:
          "Rule of thumb: Only local housing and local everyday goods/services scale by geography. Federal taxes, retirement contributions, debt payments, and invested surplus do not.",
      },
      {
        heading: "2. Why Crowdsourced Indices Drift From Reality",
        body: [
          "Many free relocation websites rely on volunteer-submitted price surveys or outdated metro-wide averages. During periods of rapid rent or insurance inflation, legacy leases and stale submissions understate what a newcomer will actually pay on today's market.",
          "ReloTally anchors default estimates in official U.S. government releases—U.S. Census Bureau ACS Table B25064 (Median Gross Rent), Table B25077 (Median Home Value), and U.S. Bureau of Economic Analysis (BEA) Regional Price Parities—while letting you override rent or home purchase price with real listings from your target neighborhood.",
        ],
      },
      {
        heading: "3. The Better Metric: True Monthly Net Surplus",
        body: [
          "Instead of asking 'What salary is equivalent?', ask two concrete questions: (1) After 2026 federal, FICA, state, and mandatory local payroll taxes, how much cash hits my checking account? (2) After actual rent or mortgage + property tax + homeowners insurance + RPP-adjusted living spend, how much cash surplus + 401(k) wealth do I build each month?",
          "When you compare two cities on monthly wealth built, job offers with 10%–20% geo-adjusted pay cuts become crystal clear in seconds.",
        ],
      },
    ],
    relatedToolHref: "/",
    relatedToolLabel: "Run the True Relocation Net Savings Calculator",
    faqs: [
      {
        question: "What is BEA Regional Price Parity (RPP)?",
        answer:
          "Published annually by the U.S. Bureau of Economic Analysis, RPP measures differences in price levels of goods and services across states relative to the U.S. national average (set at 100).",
      },
    ],
  },
  {
    slug: "no-income-tax-states-property-tax-insurance-trap",
    title: "The '0% State Income Tax' Myth: How Property Taxes & Insurance Eat Homeowner Savings",
    shortTitle: "The 0% Income Tax Homeowner Trap",
    category: "Taxes & Housing",
    readMinutes: 6,
    updatedLabel: "Updated for 2026",
    summary:
      "States with 0% individual income tax still fund public schools, highways, and infrastructure. For homebuyers in Texas and Florida, property taxes and storm-driven homeowners insurance can add $10,000+ per year.",
    keyTakeaways: [
      "Texas averages ~1.40% in effective property taxes statewide (often 2.0%–2.5% in new suburban MUD districts) plus ~$5,100/yr in hail-exposed homeowners insurance.",
      "Florida averages ~$6,800+/yr in hurricane-exposed homeowners insurance—often exceeding $8,000–$10,000/yr in coastal counties—plus Year-2 post-sale tax reassessments.",
      "Nevada (~0.44% property tax) and Tennessee (~0.60% property tax) preserve far more of the 0% income tax advantage for homeowners, and low-flat-tax Arizona (2.5%) often beats TX and FL for mid-six-figure buyers.",
    ],
    sections: [
      {
        heading: "1. Renters vs. Homeowners Experience Two Different States",
        body: [
          "When you rent an apartment in Austin or Tampa, you feel the immediate relief of 0% state income tax while landlords absorb direct property tax and hazard insurance volatility (passed through only gradually via market rents). When you buy a $450,000–$650,000 home, however, property tax and insurance land directly inside your monthly mortgage escrow payment from Day 1.",
        ],
      },
      {
        heading: "2. The Year-2 Escrow Shock Explained",
        body: [
          "Online real estate portals typically display what the previous owner paid in property taxes—or, for new construction, the tax on an unimproved vacant lot. In states with homestead assessment caps (such as Florida's 3% Save Our Homes cap, California's Prop 13, or Michigan's Proposal A), a sale resets the taxable value near the new purchase price.",
          "In Year 2, the county reassesses the home and your mortgage servicer recalculates escrow, sometimes adding $400–$900/month to cover both the higher ongoing bill and the prior year's escrow shortage.",
        ],
        callout:
          "Never trust a listing portal's historical property tax estimate. Always multiply your actual purchase price by the local county millage/effective rate and request a live address-specific homeowners insurance quote before making an offer.",
      },
      {
        heading: "3. Where 0% Income Tax Still Wins Easily",
        body: [
          "Because state income tax scales indefinitely with income while property taxes and insurance scale only with the house you buy, high-earning households ($250,000–$500,000+) still come out dramatically ahead in Texas, Florida, Washington, Nevada, and Tennessee—especially when renting or buying conservatively relative to income.",
        ],
      },
    ],
    relatedToolHref: "/no-income-tax-states-reality",
    relatedToolLabel: "Inspect the 20-State Visual Homeowner Burden Chart",
    faqs: [
      {
        question: "Which 0% income tax state has the lowest combined property tax and insurance?",
        answer:
          "Among major destination states tracked by ReloTally, Nevada (~0.44% effective property tax, ~$1,550 average insurance) and Tennessee (~0.60% property tax, ~$1,950 average insurance) carry the lowest combined homeowner carrying costs.",
      },
    ],
  },
  {
    slug: "rsu-22-percent-withholding-trap-2026",
    title: "The RSU 22% Withholding Trap Explained (2026 IRS Brackets & Safe Harbor)",
    shortTitle: "RSU 22% Withholding Trap (2026)",
    category: "Equity & High Earners",
    readMinutes: 5,
    updatedLabel: "Updated for 2026",
    summary:
      "Employers routinely withhold a flat 22% federal rate when RSUs vest or bonuses pay out. Here is why high earners face surprise five-figure April tax bills—and how IRS Safe Harbor rules work.",
    keyTakeaways: [
      "IRS Publication 15 allows employers to withhold a flat 22% federal rate on supplemental wages up to $1 million (37% above $1M).",
      "For 2026 (IRS Rev. Proc. 2025-32), Single filers hit the 32% bracket above $201,775 and 35% above $256,225—creating a 10%–13% federal under-withholding gap on every vested dollar.",
      "California residents also face an uncapped 1.3% CA SDI payroll tax on vested RSUs in 2026, on top of 9.3%–12.3% state brackets.",
    ],
    sections: [
      {
        heading: "1. Why Payroll Withholds Only 22%",
        body: [
          "RSU vesting income is taxed as ordinary W-2 supplemental wages at the fair market value on the vest date. Rather than recalculating your full-year marginal bracket on each vest event, most payroll providers apply the IRS optional flat supplemental withholding rate of 22% (up to $1 million of cumulative supplemental wages per year).",
          "If your base salary already places you in the 24%, 32%, or 35% federal bracket, a 22% sell-to-cover withholding automatically underpays the IRS. For example, a Single filer with a $220,000 base salary, $24,500 401(k), and $100,000 in 2026 RSUs owes $30,905 in incremental federal tax on those RSUs—$8,905 more than the $22,000 withheld.",
        ],
      },
      {
        heading: "2. State & Payroll Taxes Compound the Surprise",
        body: [
          "State supplemental withholding rates can also lag your true marginal bracket. In California, supplemental wages are often withheld at 10.23% while high earners sit in the 11.3%–13.3% brackets plus 1.3% uncapped SDI. Meanwhile, moving to a 0% income tax state does not automatically erase state tax on RSUs granted while you worked in California or New York—those states generally tax a workday-prorated share.",
        ],
      },
      {
        heading: "3. Managing Underpayment Penalties (Safe Harbor Overview)",
        body: [
          "Under IRS rules, taxpayers generally avoid federal underpayment penalties if total withholding and timely estimated payments cover at least 90% of the current year's tax OR 100% of the prior year's total tax (110% if prior-year AGI exceeded $150,000). High earners typically close the gap by increasing W-4 Line 4(c) extra withholding, raising brokerage RSU sell-to-cover percentages if supported, or paying quarterly estimates via Form 1040-ES. Always confirm your plan with a licensed CPA.",
        ],
      },
    ],
    relatedToolHref: "/rsu-tax-gap-calculator",
    relatedToolLabel: "Calculate Your Exact 2026 RSU Withholding Gap",
    faqs: [
      {
        question: "Are RSUs taxed twice—once at vesting and again when I sell?",
        answer:
          "No. You pay ordinary income tax on the fair market value at vesting, which establishes your cost basis. When you later sell the shares, you pay capital gains tax only on any gain (or deduct a loss) above that vesting cost basis.",
      },
    ],
  },
  {
    slug: "mid-year-state-relocation-tax-checklist",
    title: "Mid-Year State Relocation Tax Checklist: Avoiding Payroll Lag & Double Withholding",
    shortTitle: "Mid-Year Relocation Tax Checklist",
    category: "Relocation Tax",
    readMinutes: 5,
    updatedLabel: "Updated for 2026",
    summary:
      "Moving between states in the middle of the calendar year creates part-year residency returns, payroll withholding lag, and taxable relocation gross-up surprises. Use this factual checklist before and after your move.",
    keyTakeaways: [
      "Audit your very first 1–2 paystubs after moving to verify HR switched your state tax ID and stopped withholding for your former state.",
      "Employer relocation packages (moving stipends, temporary housing, lump sums) are taxable W-2 income—and 22% 'gross-up' calculations often under-withhold for high brackets.",
      "Document your exact move-out date (lease termination, driver's license, voter registration, utility shutoff) to establish clear domicile if leaving high-audit states like CA or NY.",
    ],
    sections: [
      {
        heading: "1. The Payroll Lag Trap",
        body: [
          "One of the most common relocation headaches reported by U.S. employees is updating their home address in an HR portal—only to discover months later that payroll continued withholding California or New York state income tax after they moved to Texas or Florida.",
          "Recovering erroneously withheld state taxes requires filing a part-year or non-resident return the following spring and waiting months for a state refund. Always inspect your very first paycheck after your official transfer date.",
        ],
      },
      {
        heading: "2. Part-Year Resident Tax Returns",
        body: [
          "When you change legal domicile mid-year from State A to State B (where both have income tax), you typically file two part-year resident returns—reporting income earned while domiciled in State A to State A, and income earned after establishing domicile in State B to State B. Moving to a 0%-tax state still requires filing a final part-year return for your departure state.",
        ],
      },
      {
        heading: "3. Watch Out for Relocation Package Gross-Ups",
        body: [
          "Under current federal law, employer-paid moving reimbursements and lump-sum relocation bonuses are taxable W-2 wages for civilian employees. Even when a company 'grosses up' the payout to help cover taxes, payroll frequently computes the gross-up using the flat 22% federal supplemental rate—leaving high earners with a residual tax bill.",
        ],
        callout:
          "Keep a clean paper trail of your exact move date: closing statement or new lease, new state driver's license, vehicle registration, and voter registration.",
      },
    ],
    relatedToolHref: "/",
    relatedToolLabel: "Compare Your Origin & Destination States",
    faqs: [
      {
        question: "Do I pay double state tax if I move mid-year?",
        answer:
          "Generally no. Part-year returns allocate wages by where you lived and worked during each portion of the year, and resident tax credits prevent double taxation when two states overlap on the same income stream.",
      },
    ],
  },
  {
    slug: "mandatory-state-local-payroll-taxes-2026",
    title: "Hidden Paycheck Deductions: Mandatory State & Local Payroll Taxes in 2026",
    shortTitle: "Hidden State & Local Payroll Taxes (2026)",
    category: "Paycheck Math",
    readMinutes: 4,
    updatedLabel: "Updated for 2026",
    summary:
      "Headline state income tax brackets tell only part of the story. Several major states deduct mandatory disability, paid family leave, long-term care, or city income taxes directly from W-2 wages.",
    keyTakeaways: [
      "California SDI increased to 1.3% in 2026 with NO taxable wage cap—costing $3,900/yr on $300,000 of gross compensation.",
      "Washington deducts an uncapped 0.58% WA Cares long-term care tax from gross wages despite having 0% state income tax.",
      "New York City residents pay an extra 3.078%–3.876% city income tax, while New Jersey deducts capped FLI (0.23%), TDI (0.19%), and SUI/Workforce (0.425%) withholdings.",
    ],
    sections: [
      {
        heading: "1. California's Uncapped 1.3% SDI Tax",
        body: [
          "Prior to 2024, California State Disability Insurance (SDI) had a taxable wage ceiling. Following California SB 951, the wage cap was permanently eliminated—and for 2026, the California EDD employee rate rose to 1.3% on all gross W-2 wages, including bonuses and RSUs. Effectively, high earners in California pay an extra 1.3% flat payroll tax above statutory income tax brackets.",
        ],
      },
      {
        heading: "2. Washington WA Cares & PFML",
        body: [
          "Although Washington imposes 0% state income tax on wages, non-exempt employees pay 0.58% of all gross wages (uncapped) into the WA Cares Fund for long-term care, alongside Washington Paid Family & Medical Leave (PFML) employee premiums.",
        ],
      },
      {
        heading: "3. Municipal Income Taxes (NYC, Philadelphia, Ohio Cities, Detroit)",
        body: [
          "Local city taxes can rival state income taxes. Living inside New York City's five boroughs adds 3.078%–3.876% on taxable income. Philadelphia levies ~3.75% on resident wages, Detroit levies 2.4%, and major Ohio cities (Columbus, Cleveland, Cincinnati) charge 2.0%–2.5% municipal income taxes—making city boundaries a major factor in net take-home pay.",
        ],
      },
    ],
    relatedToolHref: "/",
    relatedToolLabel: "Test Mandatory Payroll Taxes in ReloTally",
    faqs: [
      {
        question: "Do pre-tax 401(k) contributions reduce CA SDI or FICA taxes?",
        answer:
          "No. Employee pre-tax 401(k) deferrals reduce federal and most state income taxes (except Pennsylvania), but Social Security, Medicare, CA SDI, and WA Cares are calculated on gross wages before 401(k) deferrals.",
      },
    ],
  },
  {
    slug: "renting-vs-buying-after-moving-to-texas-or-florida",
    title: "Renting vs. Buying After Moving to Texas or Florida: When Does Buying Make Sense?",
    shortTitle: "Rent vs. Buy in Texas & Florida",
    category: "Housing Strategy",
    readMinutes: 5,
    updatedLabel: "Updated for 2026",
    summary:
      "Many newcomers from California or New York rush to buy a house immediately upon moving to Texas or Florida—only to get blindsided by property taxes, insurance, and neighborhood fit. Here is the 2026 math.",
    keyTakeaways: [
      "Renting for your first 12 months lets you capture 100% of the 0% state income tax windfall while learning county tax districts and flood/hail zones.",
      "In Texas suburbs, effective property taxes can vary from 1.5% to 2.8%+ depending on school district and Municipal Utility District (MUD) overlays.",
      "In Florida, checking wind mitigation, roof age, and flood-zone insurance quotes BEFORE making an offer can prevent $3,000–$6,000/yr surprises.",
    ],
    sections: [
      {
        heading: "1. Why Year-1 Renting Protects Your Balance Sheet",
        body: [
          "Buying and selling a home typically costs 7%–10% in combined closing costs, agent commissions, and moving friction. When relocating to an unfamiliar Sun Belt metro, renting for 12 months locks in immediate 0% income tax savings, preserves liquidity, and prevents rushing into a high-MUD Texas suburb or flood-prone Florida ZIP code.",
        ],
      },
      {
        heading: "2. Comparing Carrying Costs Beyond Principal & Interest",
        body: [
          "On a $450,000 home at 6.5% (20% down), mortgage principal and interest is roughly $2,275/month anywhere in America. In Texas, adding ~1.40% effective property tax ($525/mo) and ~$5,100/yr homeowners insurance ($425/mo) brings unrecoverable monthly carrying costs to ~$950/month before HOA or maintenance. In Florida, ~$6,800/yr insurance ($567/mo) plus property tax ($293/mo) adds ~$860/month—and coastal policies run much higher.",
        ],
      },
      {
        heading: "3. Filing Your Homestead Exemption Immediately After Buying",
        body: [
          "If you do buy a primary residence in Texas or Florida, filing your Homestead Exemption with the county appraisal/property appraiser office is critical. Texas provides a $100,000 school-district homestead exemption plus a 10% annual appraisal cap, while Florida's Save Our Homes cap limits future annual assessed value increases to 3% or CPI.",
        ],
      },
    ],
    relatedToolHref: "/compare/california-vs-texas",
    relatedToolLabel: "Compare CA vs. TX Renting & Buying Live",
    faqs: [
      {
        question: "When should I apply for a Texas or Florida homestead exemption?",
        answer:
          "Generally, you qualify once you own and occupy the home as your primary residence as of January 1 of the tax year (with Texas also allowing prorated mid-year applications under recent statutory updates). Check your county appraisal district deadline.",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): EditorialGuide | undefined {
  return GUIDES_2026.find((g) => g.slug === slug.toLowerCase());
}
