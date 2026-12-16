import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { RelocationCalculator } from "@/components/RelocationCalculator";
import { compareRelocation } from "@/lib/taxEngine";
import { formatSignedCurrency } from "@/lib/format";

const BENCHMARK_MOVES = [
  { origin: "CA", dest: "TX", label: "California → Texas", originNyc: false },
  { origin: "NY", dest: "FL", label: "New York (NYC) → Florida", originNyc: true },
  { origin: "CA", dest: "WA", label: "California → Washington", originNyc: false },
  { origin: "CA", dest: "NV", label: "California → Nevada", originNyc: false },
  { origin: "IL", dest: "TX", label: "Illinois → Texas", originNyc: false },
  { origin: "NY", dest: "NJ", label: "New York (NYC) → New Jersey", originNyc: true },
  { origin: "CA", dest: "TN", label: "California → Tennessee", originNyc: false },
  { origin: "CA", dest: "AZ", label: "California → Arizona", originNyc: false },
];

export default function HomePage() {
  const benchmarkRows = BENCHMARK_MOVES.map((m) => {
    const base = {
      filingStatus: "single" as const,
      baseSalary: 150000,
      annualBonusRsu: 0,
      preTax401k: 15000,
      downPaymentPercent: 20,
      mortgageRatePercent: 6.5,
      baselineNonHousingMonthly: 2000,
    };

    const rentComp = compareRelocation(
      { ...base, stateCode: m.origin, includeLocalCityTax: m.originNyc, housingMode: "rent" },
      { ...base, stateCode: m.dest, includeLocalCityTax: false, housingMode: "rent" },
    );

    const buyComp = compareRelocation(
      { ...base, stateCode: m.origin, includeLocalCityTax: m.originNyc, housingMode: "buy" },
      { ...base, stateCode: m.dest, includeLocalCityTax: false, housingMode: "buy" },
    );

    return {
      ...m,
      annualTaxSavings: rentComp.annualTaxSavings,
      rentMonthlyDelta: rentComp.monthlyCashSurplusDelta,
      buyMonthlyDelta: buyComp.monthlyCashSurplusDelta,
      buyHiddenDelta: buyComp.monthlyHiddenHomeCostSavings,
    };
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ReloTally True Relocation Net Savings Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description:
      "2026 U.S. state relocation calculator comparing true monthly net savings after federal, state, local payroll taxes, property taxes, homeowners insurance, and BEA Regional Price Parities.",
  };

  return (
    <div className="space-y-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
          <ShieldCheck className="h-3.5 w-3.5" />
          Updated for Tax Year 2026 (IRS Rev. Proc. 2025-32 &middot; SSA $184,500 Cap &middot; BEA RPP)
        </div>
        <h1 className="max-w-4xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          How Much Do You <span className="text-emerald-700">Actually Keep</span>{" "}
          After Moving States?
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-slate-600">
          Standard cost-of-living calculators multiply your entire salary by a
          generic index and ignore property tax and homeowners insurance shocks.
          ReloTally computes your <strong>true monthly net cash surplus</strong>{" "}
          across 20 major U.S. states—separating Rent vs. Buy, keeping 401(k)
          savings unscaled, and capturing mandatory local payroll taxes like CA
          SDI (1.3%), NYC resident tax, and WA Cares (0.58%).
        </p>
      </section>

      {/* Flagship Interactive Calculator */}
      <RelocationCalculator />

      {/* Pre-computed Server-Rendered Benchmark Table (High E-E-A-T + Indexable Data) */}
      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            2026 Relocation Reality Benchmark ($150,000 Single, $15,000 401k)
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Side-by-side comparison using 2026 IRS &amp; state tax schedules,
            U.S. Census ACS median rents and home values, effective property tax
            rates, state homeowners insurance benchmarks, and BEA Regional Price
            Parities.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3">Relocation Route</th>
                <th className="px-4 py-3 text-right">Annual Tax Savings</th>
                <th className="px-4 py-3 text-right">
                  Renting: Net Surplus Delta
                </th>
                <th className="px-4 py-3 text-right">
                  Buying: Net Surplus Delta
                </th>
                <th className="px-4 py-3 text-right">
                  Prop. Tax + Ins. Delta (Buy)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              {benchmarkRows.map((row) => (
                <tr key={row.label} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    {row.label}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-emerald-700">
                    {formatSignedCurrency(row.annualTaxSavings)}/yr
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-900">
                    {formatSignedCurrency(row.rentMonthlyDelta)}/mo
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-900">
                    {formatSignedCurrency(row.buyMonthlyDelta)}/mo
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-medium ${
                      row.buyHiddenDelta >= 0
                        ? "text-emerald-700"
                        : "text-rose-700"
                    }`}
                  >
                    {formatSignedCurrency(row.buyHiddenDelta)}/mo
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500">
          Note: Negative values in &ldquo;Prop. Tax + Ins. Delta&rdquo; mean the
          destination state carries higher monthly property taxes and
          homeowners insurance than the origin state—a major factor when buying
          in Texas or Florida.
        </p>
      </section>

      {/* Editorial Deep Dive (Why ReloTally Exists — High AdSense Content Value) */}
      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            1. Fixing the &ldquo;Basket-of-Goods&rdquo; Fallacy
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Most legacy cost-of-living calculators take your entire gross income
            and multiply it by a city index—implying that if groceries and
            housing cost 30% more, you must earn 30% more on every single
            dollar. In reality, your 401(k) contributions, IRA savings, federal
            student loans, and nationwide online purchases do not scale with
            local rent. ReloTally isolates local non-housing spending via
            official U.S. Bureau of Economic Analysis (BEA) Regional Price
            Parities while keeping retirement and savings unscaled.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            2. Exposing the &ldquo;0% Income Tax&rdquo; Homeowner Trap
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Moving from California or New York to Texas or Florida eliminates
            state income tax—but states still have to fund schools, roads, and
            emergency infrastructure. Texas homeowners face an effective
            property tax average of 1.40% (often exceeding 2.0% in newer
            suburban MUD districts) plus severe storm insurance averaging
            $4,300–$6,850/year. Florida&apos;s hurricane-driven homeowners
            insurance frequently adds $500–$850/month to escrow payments.
            ReloTally puts those numbers directly inside your monthly math.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            3. Capturing Mandatory State &amp; Local Payroll Taxes
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Simple state tax bracket tables miss billions in mandatory employee
            withholdings. In 2026, California&apos;s State Disability Insurance
            (SDI) increased to <strong>1.3% with no wage cap</strong>,
            Washington levies an uncapped <strong>0.58% WA Cares</strong>{" "}
            long-term care tax, New Jersey deducts capped FLI/TDI/SUI payroll
            contributions, and New York City residents pay an additional{" "}
            <strong>3.078%–3.876%</strong> municipal income tax.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            4. Flagging the RSU &amp; Bonus 22% Withholding Gap
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Under IRS Publication 15, employers typically withhold a flat 22%
            federal rate on supplemental wages (RSUs and bonuses) up to $1
            million. If your combined compensation places you in the 24%, 32%,
            35%, or 37% marginal federal bracket, default withholding can leave
            a surprise five-figure tax bill in April.{" "}
            <Link
              href="/rsu-tax-gap-calculator"
              className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline"
            >
              Open dedicated RSU 22% Tax Gap Calculator
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </p>
        </article>
      </section>

      {/* Related Specialized Tools */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">
          Explore Specialized 2026 Tools &amp; Transparent Data
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Link
            href="/rsu-tax-gap-calculator"
            className="group rounded-xl border border-slate-200 p-4 transition-colors hover:border-emerald-300 hover:bg-emerald-50/40"
          >
            <p className="font-bold text-slate-900 group-hover:text-emerald-800">
              RSU 22% Withholding Gap Calculator &rarr;
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Calculate your exact federal under-withholding shortfall and state
              tax impact on vesting RSUs or annual bonuses.
            </p>
          </Link>

          <Link
            href="/no-income-tax-states-reality"
            className="group rounded-xl border border-slate-200 p-4 transition-colors hover:border-emerald-300 hover:bg-emerald-50/40"
          >
            <p className="font-bold text-slate-900 group-hover:text-emerald-800">
              0% Income Tax States Reality Index &rarr;
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Compare Texas, Florida, Washington, Nevada, and Tennessee against
              low-property-tax states like Arizona and Colorado.
            </p>
          </Link>

          <Link
            href="/data-sources"
            className="group rounded-xl border border-slate-200 p-4 transition-colors hover:border-emerald-300 hover:bg-emerald-50/40"
          >
            <p className="font-bold text-slate-900 group-hover:text-emerald-800">
              Public Domain Data Sources &amp; Audits &rarr;
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Inspect every official IRS, SSA, U.S. Census Bureau, BEA, and
              state revenue agency citation powering ReloTally.
            </p>
          </Link>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            100% Client-Side Computation (Zero Server PII)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            Public Domain Government Benchmarks Only
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            Automated Tax Math Unit-Tested for 2026
          </span>
        </div>
      </section>
    </div>
  );
}
