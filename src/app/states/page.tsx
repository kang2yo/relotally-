import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { STATES_2026 } from "@/data/states";
import { formatCurrency, formatPercent } from "@/lib/format";
import { canonicalUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  title: "2026 U.S. State Tax, Property Tax & Relocation Guides (20 States)",
  description:
    "Explore 2026 income tax brackets, mandatory payroll taxes, Census ACS effective property taxes, homeowners insurance benchmarks, and BEA Regional Price Parities across 20 major U.S. states.",
  alternates: { canonical: canonicalUrl("/states") },
};

export default function StatesHubPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
          Phase 1 Coverage &middot; 20 Major Relocation States
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          2026 U.S. State Tax &amp; Cost Reality Directory
        </h1>
        <p className="max-w-3xl text-sm text-slate-600 sm:text-base">
          Select any state for its live take-home calculator, 2026 statutory tax
          schedule, property tax &amp; homeowners insurance reality check, and
          income-tier breakdown.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STATES_2026.map((s) => {
          const taxBadge =
            s.taxType === "none"
              ? "0% Income Tax"
              : s.taxType === "flat" && s.flatRate
                ? `${formatPercent(s.flatRate, 2)} Flat`
                : "Progressive";

          return (
            <Link
              key={s.slug}
              href={`/states/${s.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-emerald-300 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-slate-900 group-hover:text-emerald-800">
                    {s.name} ({s.code})
                  </h2>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      s.flags.noIncomeTax
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {taxBadge}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  {s.majorMetroLabel}
                </p>

                <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-xs tabular-nums">
                  <div>
                    <dt className="text-slate-500">Prop. Tax (Eff.)</dt>
                    <dd className="font-bold text-slate-900">
                      {formatPercent(s.effectivePropertyTaxRate, 2)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Home Ins. Avg.</dt>
                    <dd className="font-bold text-slate-900">
                      {formatCurrency(s.avgHomeInsuranceAnnual)}/yr
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Median Rent</dt>
                    <dd className="font-bold text-slate-900">
                      {formatCurrency(s.medianGrossRentMonthly)}/mo
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">BEA RPP Index</dt>
                    <dd className="font-bold text-slate-900">{s.beaRppIndex}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                Inspect 2026 {s.name} Breakdown
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
