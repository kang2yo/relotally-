import type { Metadata } from "next";
import { STATES_2026 } from "@/data/states";

export const metadata: Metadata = {
  title: "Official Public Domain Data Sources",
  description:
    "Complete directory of official IRS, SSA, U.S. Census Bureau, U.S. BEA, and state revenue agency sources powering ReloTally.",
};

export default function DataSourcesPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <header className="space-y-2 border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          Official Data Sources &amp; Citations
        </h1>
        <p className="text-base text-slate-600">
          ReloTally strictly uses official U.S. government public-domain
          publications and statutory tax schedules. We do not scrape private
          real-estate portals or crowdsourced cost-of-living aggregators.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">
          Federal &amp; Economic Benchmarks
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3">Dataset</th>
                <th className="px-4 py-3">Official Agency / Publication</th>
                <th className="px-4 py-3">Reference Year</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-900">
                  Federal Income Tax Brackets &amp; Standard Deduction
                </td>
                <td className="px-4 py-3">
                  <a
                    href="https://www.irs.gov/filing/federal-income-tax-rates-and-brackets"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 underline"
                  >
                    Internal Revenue Service (IRS) — Rev. Proc. 2025-32
                  </a>
                </td>
                <td className="px-4 py-3">Tax Year 2026</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-900">
                  Social Security Taxable Wage Base ($184,500)
                </td>
                <td className="px-4 py-3">
                  <a
                    href="https://www.ssa.gov/oact/cola/cbb.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 underline"
                  >
                    U.S. Social Security Administration (SSA)
                  </a>
                </td>
                <td className="px-4 py-3">2026</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-900">
                  401(k) Elective Deferral Limit ($24,500) &amp; Supplemental
                  Withholding (22% / 37%)
                </td>
                <td className="px-4 py-3">
                  <a
                    href="https://www.irs.gov/publications/p15"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 underline"
                  >
                    IRS Notice &amp; IRS Publication 15 (Circular E)
                  </a>
                </td>
                <td className="px-4 py-3">Tax Year 2026</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-900">
                  Median Gross Rent (B25064), Median Home Value (B25077) &amp;
                  Effective Property Taxes
                </td>
                <td className="px-4 py-3">
                  <a
                    href="https://data.census.gov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 underline"
                  >
                    U.S. Census Bureau — American Community Survey (ACS)
                  </a>
                </td>
                <td className="px-4 py-3">2024 ACS 1-Year</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-900">
                  Regional Price Parities (RPP — All Items by State)
                </td>
                <td className="px-4 py-3">
                  <a
                    href="https://www.bea.gov/data/prices-inflation/regional-price-parities-state-and-metro-area"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 underline"
                  >
                    U.S. Bureau of Economic Analysis (BEA)
                  </a>
                </td>
                <td className="px-4 py-3">2024–2025 Release</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">
          State Revenue Agencies (20 Covered States — Phase 1)
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {STATES_2026.map((s) => (
            <div
              key={s.code}
              className="rounded-xl border border-slate-200 bg-white p-4 text-sm"
            >
              <p className="font-bold text-slate-900">
                {s.name} ({s.code})
              </p>
              <a
                href={s.officialTaxAgencyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-xs text-emerald-700 underline"
              >
                {s.officialTaxAgencyName}
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
