import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ShieldCheck,
  X,
} from "lucide-react";
import { RelocationCalculator } from "@/components/RelocationCalculator";
import { compareRelocation } from "@/lib/taxEngine";
import { formatSignedCurrency } from "@/lib/format";
import { canonicalUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/") },
};

const BENCHMARK_MOVES = [
  { origin: "CA", dest: "TX", label: "California → Texas", slug: "california-vs-texas", originNyc: false },
  { origin: "NY", dest: "FL", label: "NYC → Florida", slug: "new-york-vs-florida", originNyc: true },
  { origin: "CA", dest: "WA", label: "California → Washington", slug: "california-vs-washington", originNyc: false },
  { origin: "CA", dest: "NV", label: "California → Nevada", slug: "california-vs-nevada", originNyc: false },
  { origin: "IL", dest: "TX", label: "Illinois → Texas", slug: "illinois-vs-texas", originNyc: false },
  { origin: "NY", dest: "NJ", label: "NYC → New Jersey", slug: "new-york-vs-new-jersey", originNyc: true },
  { origin: "CA", dest: "TN", label: "California → Tennessee", slug: "california-vs-tennessee", originNyc: false },
  { origin: "CA", dest: "AZ", label: "California → Arizona", slug: "california-vs-arizona", originNyc: false },
];

const MYTH_VS_REALITY = [
  {
    badge: "COL Multiplier Error",
    stat: "401(k) ≠ Rent",
    oldWay: "Multiplies your entire salary—including retirement savings—by one city index.",
    reloWay: "Scales only local non-housing spending (BEA RPP) and leaves 401(k) & savings untouched.",
  },
  {
    badge: "0% Tax Homeowner Trap",
    stat: "$10k+/yr Hidden",
    oldWay: "Celebrates 0% state income tax in TX & FL while hiding property tax and insurance.",
    reloWay: "Separates Rent vs. Buy and models effective property tax + state homeowners insurance.",
  },
  {
    badge: "Missing Payroll Taxes",
    stat: "1.3% CA SDI",
    oldWay: "Uses basic income brackets and misses mandatory employee payroll withholdings.",
    reloWay: "Includes 2026 uncapped CA SDI (1.3%), WA Cares (0.58%), NJ FLI/TDI/SUI, and NYC tax.",
  },
  {
    badge: "RSU 22% Withholding Gap",
    stat: "22% vs. 35%",
    oldWay: "Ignores how flat 22% federal bonus/RSU withholding triggers surprise April tax bills.",
    reloWay: "Flags your exact federal under-withholding shortfall plus state tax hit on RSUs.",
  },
];

const HOME_FAQS = [
  {
    q: "Why does ReloTally show different results than NerdWallet or SmartAsset?",
    a: "Legacy cost-of-living calculators scale your entire gross salary by a single index. ReloTally separates federal/state/local taxes, actual Rent vs. Buy housing costs (including property tax and homeowners insurance), and scales only non-housing living expenses using official U.S. BEA Regional Price Parities.",
  },
  {
    q: "Does moving to Texas or Florida always save money if I buy a home?",
    a: "Not always. While both states have 0% state income tax, Texas averages ~1.40% in effective property taxes (often 2%+ in new suburbs) plus ~$5,100/yr in homeowners insurance, and Florida averages ~$6,800+/yr in hurricane-exposed insurance. Renters and high earners ($200k+) capture the largest net savings.",
  },
  {
    q: "Where do ReloTally's 2026 numbers come from?",
    a: "Every benchmark comes from official U.S. public-domain publications: IRS Rev. Proc. 2025-32 (2026 federal brackets), SSA 2026 Wage Base ($184,500), state revenue agencies, U.S. Census Bureau ACS (B25064 rent & B25077 home values), and U.S. BEA Regional Price Parities.",
  },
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

  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ReloTally True Relocation Net Savings Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className="space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Compact Above-the-Fold Hero */}
      <section className="space-y-2">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
          <ShieldCheck className="h-3.5 w-3.5" />
          2026 IRS &middot; SSA &middot; Census ACS &middot; BEA RPP Data
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          How Much Do You{" "}
          <span className="text-emerald-700">Actually Keep</span> After Moving?
        </h1>
        <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
          Compare <strong>true monthly net savings</strong> across U.S. states—including
          property tax, homeowners insurance, mandatory payroll taxes, and RSU 22% tax gaps.
        </p>
      </section>

      {/* Flagship Interactive Calculator (Immediately Visible) */}
      <RelocationCalculator />

      {/* Visual "Old Calculators vs ReloTally" Cards (Scannable in 3 Seconds) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              Why Most Cost-of-Living Calculators Get It Wrong
            </h2>
            <p className="text-sm text-slate-500">
              Four real-world math gaps ReloTally fixes automatically.
            </p>
          </div>
          <Link
            href="/methodology"
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
          >
            See full formulas <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {MYTH_VS_REALITY.map((card) => (
            <div
              key={card.badge}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-800">
                  {card.badge}
                </span>
                <span className="font-mono text-sm font-extrabold text-emerald-700">
                  {card.stat}
                </span>
              </div>
              <div className="mt-4 space-y-2.5 text-xs leading-relaxed">
                <div className="flex items-start gap-2 text-slate-500">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                  <p>
                    <strong className="text-slate-700">Legacy Tools:</strong>{" "}
                    {card.oldWay}
                  </p>
                </div>
                <div className="flex items-start gap-2 text-slate-800">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <p>
                    <strong className="text-emerald-800">ReloTally:</strong>{" "}
                    {card.reloWay}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Color-Badged Benchmark Table */}
      <section className="space-y-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            2026 Popular Moves at a Glance ($150k Single &middot; $15k 401k)
          </h2>
          <p className="text-sm text-slate-500">
            Compare renting vs. buying (at Census ACS state medians) side by side.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500">
                <th className="px-4 py-3">Route</th>
                <th className="px-4 py-3 text-right">Tax Savings</th>
                <th className="px-4 py-3 text-right">Rent: Net Surplus</th>
                <th className="px-4 py-3 text-right">Buy: Net Surplus</th>
                <th className="px-4 py-3 text-right">PropTax + Ins. (Buy)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              {benchmarkRows.map((row) => (
                <tr key={row.label} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    <Link
                      href={`/compare/${row.slug}`}
                      className="hover:text-emerald-700 hover:underline"
                    >
                      {row.label}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-emerald-700">
                    {formatSignedCurrency(row.annualTaxSavings)}/yr
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                      {formatSignedCurrency(row.rentMonthlyDelta)}/mo
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-900">
                      {formatSignedCurrency(row.buyMonthlyDelta)}/mo
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        row.buyHiddenDelta >= 0
                          ? "bg-emerald-50 text-emerald-800"
                          : "bg-rose-50 text-rose-700"
                      }`}
                    >
                      {formatSignedCurrency(row.buyHiddenDelta)}/mo
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Compact Tools Strip + Scannable Accordion FAQs */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <h2 className="text-lg font-bold text-slate-900">More 2026 Tools</h2>
          <Link
            href="/rsu-tax-gap-calculator"
            className="block rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-colors hover:border-emerald-300 hover:bg-emerald-50/40"
          >
            <p className="font-bold text-slate-900">
              RSU 22% Withholding Gap Calculator &rarr;
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Check your federal shortfall + state tax on vesting RSUs or bonuses.
            </p>
          </Link>
          <Link
            href="/no-income-tax-states-reality"
            className="block rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-colors hover:border-emerald-300 hover:bg-emerald-50/40"
          >
            <p className="font-bold text-slate-900">
              0% Income Tax States Reality Index &rarr;
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Visual 20-state homeowner ranking: income tax + property tax + insurance.
            </p>
          </Link>
          <div className="flex flex-wrap gap-3 pt-1 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              Zero Server PII
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              Official .gov Data
            </span>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-7">
          <h2 className="text-lg font-bold text-slate-900">Quick FAQs</h2>
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-xs">
            {HOME_FAQS.map((faq) => (
              <details key={faq.q} className="group p-4" open={faq.q.startsWith("Why")}>
                <summary className="cursor-pointer list-none font-semibold text-sm text-slate-900 flex items-center justify-between gap-2">
                  <span>{faq.q}</span>
                  <span className="text-slate-400 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
