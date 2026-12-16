export interface RelocationMatchup {
  slug: string;
  originCode: string;
  destCode: string;
  title: string;
  shortTitle: string;
  includeOriginNyc?: boolean;
  headlineInsight: string;
  renterTakeaway: string;
  buyerTakeaway: string;
  keyDifferences: string[];
  faqs: { question: string; answer: string }[];
}

export const COMPARISONS_2026: RelocationMatchup[] = [
  {
    slug: "california-vs-texas",
    originCode: "CA",
    destCode: "TX",
    title: "California vs. Texas (2026): True Monthly Net Savings & Tax Reality",
    shortTitle: "California vs. Texas",
    headlineInsight:
      "Moving from California to Texas eliminates up to 13.3% state income tax plus CA's uncapped 1.3% SDI tax—but Texas's ~1.40% effective property tax (often 2%+ in suburbs) and ~$5,100 average homeowners insurance dramatically change the math for homebuyers versus renters.",
    renterTakeaway:
      "Renters capture the cleanest financial win: 0% state income tax, no uncapped CA SDI, and substantially lower Census ACS median gross rent ($1,325 vs. $2,104/mo).",
    buyerTakeaway:
      "Homebuyers still save strongly on lower median home prices ($313,200 vs. $759,500), but buying a $600k+ suburban Texas home with MUD property taxes and $5,000+ hail insurance can narrow your advantage sharply at moderate incomes.",
    keyDifferences: [
      "California charges 1%–12.3% (+1% over $1M) income tax plus an uncapped 1.3% SDI payroll tax in 2026; Texas charges 0%.",
      "Texas's effective property tax rate (~1.40% statewide) is roughly double California's Prop 13 effective average (~0.70%), though new California buyers pay ~1.1%–1.25% on purchase price.",
      "Texas homeowners insurance averages ~$5,100/yr due to hail and convective storm risk versus California's ~$1,750 statewide average (excluding high-wildfire FAIR Plan zones).",
    ],
    faqs: [
      {
        question: "How much more do you keep moving from California to Texas on a $150,000 salary?",
        answer:
          "At $150,000 (Single, $15k 401k), moving from California to Texas saves over $11,000 per year in state income and CA SDI payroll taxes alone—before factoring in lower median housing and BEA Regional Price Parity costs.",
      },
      {
        question: "Does California still tax my RSUs if I move to Texas before they vest?",
        answer:
          "California generally claims state income tax on the portion of RSUs earned while you worked inside California (prorated by workdays between grant and vest date). Consult a CPA for multi-state equity sourcing.",
      },
    ],
  },
  {
    slug: "new-york-vs-florida",
    originCode: "NY",
    destCode: "FL",
    includeOriginNyc: true,
    title: "New York (NYC) vs. Florida (2026): Income Tax Savings vs. Insurance Shock",
    shortTitle: "New York (NYC) vs. Florida",
    headlineInsight:
      "Leaving New York City for Florida eliminates both NY State income tax (3.9%–10.9%) and NYC's 3.078%–3.876% local resident tax—but Florida's surging hurricane-driven homeowners insurance ($5,700–$10,000+/yr) and HOA fees eat heavily into homeowner savings.",
    renterTakeaway:
      "Renters earning $150,000+ see massive take-home pay increases immediately by shedding NY + NYC dual income taxes, though South Florida rents rival outer-borough NYC.",
    buyerTakeaway:
      "Homeowners must compare NY's ~1.30% property tax against Florida's ~0.78% property tax PLUS $6,800+/yr average homeowners insurance and Year-2 post-sale reassessment.",
    keyDifferences: [
      "NYC residents face combined state + city marginal rates exceeding 9%–14.7% on earned income; Florida charges 0%.",
      "Florida homeowners insurance averages ~$6,800/yr statewide (and far higher in Miami-Dade, Broward, and Tampa coastal ZIPs) versus ~$1,500/yr in New York.",
      "Going car-free in NYC can save $700–$1,000/month compared to owning, insuring, and fueling a vehicle in car-dependent Florida metros.",
    ],
    faqs: [
      {
        question: "Does New York tax remote workers who move to Florida?",
        answer:
          "If your employer is based in New York and you work remotely in Florida for your own convenience rather than employer necessity, New York's 'convenience of the employer' rule can still assert NY state income tax. Confirm your remote office status with HR and a CPA.",
      },
    ],
  },
  {
    slug: "california-vs-washington",
    originCode: "CA",
    destCode: "WA",
    title: "California vs. Washington (2026): Tech Paychecks, CA SDI vs. WA Cares",
    shortTitle: "California vs. Washington",
    headlineInsight:
      "Washington offers 0% state income tax on W-2 salaries and RSUs—saving high-earning tech workers tens of thousands annually versus California—though Seattle-area home prices ($602k statewide median) and BEA RPP (108.4) remain high.",
    renterTakeaway:
      "Renters save dramatically on state taxes while paying slightly lower median gross rent ($1,873 vs. $2,104/mo) and lower mandatory payroll withholding (0.58% WA Cares vs. 1.3% CA SDI).",
    buyerTakeaway:
      "Washington's effective property tax (~0.93%) is slightly higher than California's statewide effective average (~0.70%), but lower home prices and zero wage tax keep Washington ahead at almost every six-figure salary.",
    keyDifferences: [
      "California taxes W-2 wages and RSUs up to 13.3% plus 1.3% uncapped SDI; Washington charges 0% wage tax plus 0.58% uncapped WA Cares.",
      "Washington levies a 7% excise tax on long-term capital gains above the statutory annual exemption (excluding real estate and retirement accounts), whereas California taxes all capital gains as ordinary income.",
      "Seattle's combined sales tax (~10.35%) is comparable to major California metros, and BEA price parity (108.4 vs. 111.3) keeps everyday living costs close.",
    ],
    faqs: [
      {
        question: "Why do tech workers move from Silicon Valley to Seattle or Bellevue?",
        answer:
          "Eliminating California's 9.3%–13.3% marginal income tax and 1.3% SDI on a $250,000–$400,000 salary+RSU package saves $20,000 to $45,000+ every year while keeping access to major West Coast tech hubs.",
      },
    ],
  },
  {
    slug: "california-vs-nevada",
    originCode: "CA",
    destCode: "NV",
    title: "California vs. Nevada (2026): Maximum Tax Efficiency Without TX Property Taxes",
    shortTitle: "California vs. Nevada",
    headlineInsight:
      "Nevada is one of the strongest net-savings moves from California: 0% state income tax, one of America's lowest effective property tax rates (~0.44%), and moderate homeowners insurance (~$1,550/yr).",
    renterTakeaway:
      "Renters cut both state taxes (to $0) and median rent ($1,575 vs. $2,104/mo) while staying a short drive or flight from California.",
    buyerTakeaway:
      "Unlike Texas or Florida, Nevada homeowners keep almost the entire 0% income tax benefit because property taxes (~0.44%) and insurance (~$1,550/yr) stay remarkably low.",
    keyDifferences: [
      "Nevada has 0% state income tax and 0% mandatory disability/long-term care payroll tax.",
      "Nevada's 3% annual cap on owner-occupied property tax bill increases protects homeowners from runaway assessments.",
      "Las Vegas (Clark County) auto insurance rates and vehicle registration fees run above national averages and should be budgeted separately.",
    ],
    faqs: [
      {
        question: "Is Nevada better financially than Texas when leaving California?",
        answer:
          "For homeowners buying a similarly priced house, Nevada frequently outperforms Texas because Nevada's effective property tax (~0.44%) and homeowners insurance (~$1,550/yr) cost thousands less annually than Texas (~1.40% and ~$5,100/yr).",
      },
    ],
  },
  {
    slug: "california-vs-arizona",
    originCode: "CA",
    destCode: "AZ",
    title: "California vs. Arizona (2026): Low 2.5% Flat Tax & Low Property Taxes",
    shortTitle: "California vs. Arizona",
    headlineInsight:
      "Arizona's nation-low 2.5% flat income tax paired with a ~0.45% effective property tax rate makes Phoenix and Scottsdale surprisingly competitive—even against 0%-tax states.",
    renterTakeaway:
      "Cutting California's progressive brackets + 1.3% SDI down to Arizona's 2.5% flat tax while reducing rent (~$1,672 vs. $2,104) yields substantial monthly savings.",
    buyerTakeaway:
      "Lower home prices ($427,600 vs. $759,500) plus ~0.45% property taxes and Prop 117's 5% valuation cap keep monthly mortgage escrow far lower than California.",
    keyDifferences: [
      "Arizona levies a flat 2.5% income tax with full conformity to the 2026 federal standard deduction ($16,100 Single / $32,200 Married).",
      "Arizona's effective property tax rate (~0.45%) is among the lowest in the United States.",
      "Summer air-conditioning electricity bills in Phoenix can run $250–$450/mo during peak heat months.",
    ],
    faqs: [
      {
        question: "How much tax do you save moving from California to Arizona?",
        answer:
          "A Single earner at $150,000 ($15k 401k) cuts combined state income and payroll taxes by roughly $8,000+ per year moving from California to Arizona.",
      },
    ],
  },
  {
    slug: "new-york-vs-texas",
    originCode: "NY",
    destCode: "TX",
    includeOriginNyc: true,
    title: "New York (NYC) vs. Texas (2026): Dual Tax Relief vs. Suburban Property Tax",
    shortTitle: "New York (NYC) vs. Texas",
    headlineInsight:
      "Moving from NYC to Texas removes both NY State and NYC local income taxes—delivering huge paycheck gains—while trading high rents for Texas's property tax and storm insurance structure.",
    renterTakeaway:
      "Renters gain immediately from 0% income tax, lower BEA RPP (97.1 vs. 108.8), and lower median gross rent ($1,325 vs. $1,704 statewide; far larger savings vs. Manhattan/Brooklyn).",
    buyerTakeaway:
      "Texas and New York have similar statewide effective property tax rates (~1.40% vs. ~1.30%), so Texas's lower home prices and 0% income tax win clearly—though Texas insurance (~$5,100) is over 3x NY's (~$1,500).",
    keyDifferences: [
      "Eliminating NY State + NYC local tax saves $12,000–$20,000+/yr for six-figure households.",
      "Texas homeowners insurance (~$5,100/yr) is dramatically steeper than New York's (~$1,500/yr).",
      "Transportation shifts from NYC transit (~$132/mo MetroCard) to car ownership, insurance, and fuel in Texas metros.",
    ],
    faqs: [
      {
        question: "Are property taxes higher in Texas or New York?",
        answer:
          "Statewide effective rates are close (Texas ~1.40% vs. New York ~1.30%), though suburban NYC counties (Westchester, Nassau) often exceed Texas dollar bills because NY home values are higher.",
      },
    ],
  },
  {
    slug: "illinois-vs-texas",
    originCode: "IL",
    destCode: "TX",
    title: "Illinois vs. Texas (2026): Flat 4.95% Tax & Highest Property Taxes vs. 0% Tax",
    shortTitle: "Illinois vs. Texas",
    headlineInsight:
      "Both Illinois and Texas carry heavy property taxes, but Texas eliminates Illinois's 4.95% flat income tax—making Texas cheaper on taxes while charging significantly higher homeowners insurance.",
    renterTakeaway:
      "Because median rents are nearly identical ($1,322 IL vs. $1,325 TX), renters save almost purely the 4.95% Illinois state income tax (~$6,500+/yr at $150k).",
    buyerTakeaway:
      "Illinois's effective property tax (~1.88%) is even higher than Texas (~1.40%), though Texas's $5,100 insurance vs. Illinois's $2,050 offsets part of the difference.",
    keyDifferences: [
      "Illinois charges a flat 4.95% tax on earned income; Texas charges 0%.",
      "Illinois exempts 401(k), IRA, and pension distributions from state tax—a critical exception for retirees.",
      "Texas homeowners insurance (~$5,100/yr) runs roughly $3,000/yr higher than Illinois (~$2,050/yr).",
    ],
    faqs: [
      {
        question: "Which state has higher property taxes, Illinois or Texas?",
        answer:
          "Illinois averages a higher statewide effective property tax rate (~1.88%) than Texas (~1.40%), especially in Chicago collar counties.",
      },
    ],
  },
  {
    slug: "illinois-vs-florida",
    originCode: "IL",
    destCode: "FL",
    title: "Illinois vs. Florida (2026): Income & Property Tax Relief vs. Florida Insurance",
    shortTitle: "Illinois vs. Florida",
    headlineInsight:
      "Moving from Illinois to Florida drops Illinois's 4.95% income tax and 1.88% effective property tax—but higher Florida home prices ($396.9k vs. $280.7k) and ~$6,800/yr insurance narrow homeowner gains.",
    renterTakeaway:
      "Florida renters pay higher median rent ($1,812 vs. $1,322), meaning households below ~$110k may actually see smaller net cash gains renting in Florida than expected.",
    buyerTakeaway:
      "Lower property tax rates (0.78% vs. 1.88%) help offset Florida's higher home prices, while hurricane insurance (~$6,800 vs. ~$2,050) becomes the swing factor.",
    keyDifferences: [
      "Illinois taxes earned wages at 4.95%; Florida taxes wages at 0%.",
      "Illinois's 1.88% effective property tax rate is more than double Florida's 0.78% effective rate.",
      "Florida's homeowners insurance (~$6,800/yr) and higher BEA RPP (102.1 vs. 98.8) raise baseline monthly carrying costs.",
    ],
    faqs: [
      {
        question: "Is Florida cheaper than Illinois for retirees?",
        answer:
          "Because Illinois already exempts 401(k), IRA, and pension income from state income tax, retirees moving from Illinois to Florida do not gain income-tax relief on retirement withdrawals—making property tax vs. insurance the main financial comparison.",
      },
    ],
  },
  {
    slug: "new-york-vs-new-jersey",
    originCode: "NY",
    destCode: "NJ",
    includeOriginNyc: true,
    title: "New York (NYC) vs. New Jersey (2026): Dropping NYC Tax vs. NJ Property Taxes",
    shortTitle: "NYC vs. New Jersey",
    headlineInsight:
      "Crossing the Hudson from NYC to Hoboken or Jersey City immediately eliminates NYC's 3.078%–3.876% resident local income tax—a huge win for renters—while buying in suburban NJ introduces America's highest dollar property taxes.",
    renterTakeaway:
      "Renters earning $150k–$300k save $4,500–$10,000+/yr simply by dropping the NYC local tax, even after factoring in NJ's ~$909 max FLI/TDI/SUI payroll cap.",
    buyerTakeaway:
      "Suburban New Jersey's ~1.88% effective property tax on a $496,000+ median home (often $12,000–$20,000/yr in North Jersey towns) can easily absorb the NYC income tax savings.",
    keyDifferences: [
      "Moving from NYC to NJ eliminates the 3.078%–3.876% NYC resident income tax.",
      "NJ has no standard deduction ($1,000 Single exemption) and charges capped employee FLI/TDI/SUI taxes ($909.02 max in 2026).",
      "If you live in NJ and commute to NY, you file both NY non-resident and NJ resident returns with a credit to avoid double taxation.",
    ],
    faqs: [
      {
        question: "If I live in New Jersey and work in Manhattan, do I still pay NYC local tax?",
        answer:
          "No. NYC local resident income tax applies only to residents of the five boroughs. You pay NY State tax on NY-sourced wages and receive a resident tax credit on your New Jersey return.",
      },
    ],
  },
  {
    slug: "washington-vs-oregon",
    originCode: "WA",
    destCode: "OR",
    title: "Washington vs. Oregon (2026): 0% Income Tax vs. 0% Sales Tax Showdown",
    shortTitle: "Washington vs. Oregon",
    headlineInsight:
      "Living in Washington (0% wage tax, ~10% sales tax) versus Oregon (8.75%–9.9% income tax, 0% sales tax) is one of America's clearest tax math tests—and Washington wins overwhelmingly for six-figure earners.",
    renterTakeaway:
      "Even with higher Washington median rent ($1,873 vs. $1,530), avoiding Oregon's 8.75%–9.9% income tax puts $8,000–$15,000+/yr more into take-home pay at $150k+.",
    buyerTakeaway:
      "Oregon's lower median home price ($497.5k vs. $602.2k) helps close the gap for modest earners, but Portland-area high earners face extra Multnomah/Metro local income surtaxes above $125k/$200k.",
    keyDifferences: [
      "Oregon hits an 8.75% income tax bracket at just $11,401 (Single) and 9.9% above $125,000; Washington charges 0% on wages (plus 0.58% WA Cares).",
      "Oregon levies 0% general sales tax; Washington combines state + local sales tax up to ~10.35% in Seattle.",
      "Working in Portland while living across the river in Vancouver, WA still triggers Oregon non-resident tax on work physically performed in Oregon.",
    ],
    faqs: [
      {
        question: "Does Oregon's 0% sales tax offset its 9.9% income tax?",
        answer:
          "Rarely. Most households spend only a fraction of gross income on taxable retail goods (rent, mortgages, groceries, and investments are untaxed), so an 8.75%–9.9% income tax takes far more than a ~9%–10% sales tax.",
      },
    ],
  },
  {
    slug: "california-vs-colorado",
    originCode: "CA",
    destCode: "CO",
    title: "California vs. Colorado (2026): Flat 4.0% Tax & 0.45% Property Tax vs. Hail Insurance",
    shortTitle: "California vs. Colorado",
    headlineInsight:
      "Colorado drops your state income tax to a flat 4.0% (applied to federal taxable income) and cuts effective property taxes to ~0.45%, though Denver/Front Range hail and wildfire insurance averages $3,350+/yr.",
    renterTakeaway:
      "Lower income tax, zero CA SDI (1.3%), and lower BEA RPP (101.9 vs. 111.3) create strong net monthly savings for California movers.",
    buyerTakeaway:
      "Colorado's ultra-low ~0.45% effective property tax rate offsets its ~$3,350/yr average homeowners insurance and $574,600 median home value.",
    keyDifferences: [
      "Colorado charges a flat 4.0% state income tax in 2026 with full federal standard deduction conformity.",
      "Effective property tax in Colorado (~0.45%) is among the lowest in the nation.",
      "Front Range hailstorms make Colorado homeowners insurance roughly double California's statewide average (~$3,350 vs. ~$1,750).",
    ],
    faqs: [
      {
        question: "What is Colorado's income tax rate in 2026?",
        answer:
          "Colorado's flat individual income tax rate is 4.0% for 2026, applied to federal taxable income.",
      },
    ],
  },
  {
    slug: "california-vs-tennessee",
    originCode: "CA",
    destCode: "TN",
    title: "California vs. Tennessee (2026): 0% Income Tax, Low Property Tax & Low RPP",
    shortTitle: "California vs. Tennessee",
    headlineInsight:
      "Tennessee pairs 0% state income tax with ~0.60% effective property taxes, ~$1,950 homeowners insurance, and a 90.5 BEA price parity—producing some of the largest net monthly savings available from California.",
    renterTakeaway:
      "Renters cut state taxes to $0 and slash median gross rent nearly in half ($1,210 vs. $2,104 statewide), though Nashville urban rents sit well above the state median.",
    buyerTakeaway:
      "Unlike Texas or Florida, Tennessee homeowners avoid extreme property taxes and hurricane insurance, preserving nearly the entire paycheck advantage.",
    keyDifferences: [
      "Tennessee levies 0% tax on W-2 wages, RSUs, dividends, interest, and capital gains.",
      "Tennessee's combined sales tax (up to ~9.75%) is among the highest in the U.S., including a reduced tax on groceries.",
      "BEA Regional Price Parity (90.5 vs. 111.3) gives everyday spending roughly 19% more purchasing power than California.",
    ],
    faqs: [
      {
        question: "Does Tennessee tax investment income or RSUs?",
        answer:
          "No. Tennessee fully repealed the Hall Income Tax and imposes 0% state tax on wages, RSUs, dividends, interest, and capital gains.",
      },
    ],
  },
];

export function getComparisonBySlug(slug: string): RelocationMatchup | undefined {
  return COMPARISONS_2026.find((c) => c.slug === slug.toLowerCase());
}

export function getComparisonsForState(stateCode: string): RelocationMatchup[] {
  const code = stateCode.toUpperCase();
  return COMPARISONS_2026.filter(
    (c) => c.originCode === code || c.destCode === code,
  );
}
