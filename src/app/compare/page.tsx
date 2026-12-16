import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COMPARISONS_2026 } from "@/data/comparisons";
import { compareRelocation } from "@/lib/taxEngine";
import { formatSignedCurrency } from "@/lib/format";
import { canonicalUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  title: "2026 State-to-State Relocation Comparisons (Top 12 U.S. Moves)",
  description:
    "Side-by-side 2026 relocation analyses comparing California vs. Texas, NYC vs. Florida, California vs. Washington, NYC vs. New Jersey, and more with Rent vs. Buy net savings.",
  alternates: { canonical: canonicalUrl("/compare") },
};

export default function CompareHubPage() {
  const cards = COMPARISONS_2026.map((m) => {
    const base = {
      filingStatus: "single" as const,
      baseSalary: 150000,
      annualBonusRsu: 0,
      preTax401k: 15000,
      downPaymentPercent: 20,
      mortgageRatePercent: 6.5,
      baselineNonHousingMonthly: 2000,
    };

    const rent = compareRelocation(
      { ...base, stateCode: m.originCode, includeLocalCityTax: Boolean(m.includeOriginNyc), housingMode: "rent" },
      { ...base, stateCode: m.destCode, includeLocalCityTax: false, housingMode: "rent" },
    );
    const buy = compareRelocation(
      { ...base, stateCode: m.originCode, includeLocalCityTax: Boolean(m.includeOriginNyc), housingMode: "buy" },
      { ...base, stateCode: m.destCode, includeLocalCityTax: false, housingMode: "buy" },
    );

    return {
      matchup: m,
      annualTaxSavings: rent.annualTaxSavings,
      rentDelta: rent.monthlyCashSurplusDelta,
      buyDelta: buy.monthlyCashSurplusDelta,
    };
  });

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
          2026 Verified State Matchups
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          Popular U.S. State Relocation Comparisons
        </h1>
        <p className="max-w-3xl text-sm text-slate-600 sm:text-base">
          Pre-computed at $150,000 Single ($15,000 401k) using 2026 statutory
          tax rates, Census ACS housing medians, effective property taxes, and
          state homeowners insurance benchmarks.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {cards.map(({ matchup, annualTaxSavings, rentDelta, buyDelta }) => (
          <Link
            key={matchup.slug}
            href={`/compare/${matchup.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-emerald-300 hover:shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-slate-900 group-hover:text-emerald-800">
                  {matchup.shortTitle}
                </h2>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold tabular-nums text-emerald-800">
                  {formatSignedCurrency(annualTaxSavings)}/yr tax
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {matchup.headlineInsight}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs tabular-nums">
              <div className="flex gap-3">
                <span className="font-semibold text-slate-700">
                  Rent:{" "}
                  <strong className="text-emerald-700">
                    {formatSignedCurrency(rentDelta)}/mo
                  </strong>
                </span>
                <span className="font-semibold text-slate-700">
                  Buy:{" "}
                  <strong className="text-slate-900">
                    {formatSignedCurrency(buyDelta)}/mo
                  </strong>
                </span>
              </div>
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                Full Comparison
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
