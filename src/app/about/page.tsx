import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About ReloTally",
  description:
    "Why ReloTally exists: transparent, public-domain U.S. relocation math built to fix legacy cost-of-living calculators and protect user privacy.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-2 border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          About ReloTally
        </h1>
        <p className="text-base text-slate-600">
          Transparent U.S. relocation and take-home pay modeling grounded in
          official public-domain data.
        </p>
      </header>

      <section className="space-y-4 text-sm leading-relaxed text-slate-700">
        <h2 className="text-xl font-bold text-slate-900">Why We Built ReloTally</h2>
        <p>
          Moving across state lines for a new job, remote work flexibility, or
          lower living costs is one of the largest financial decisions a
          household makes. Yet most online cost-of-living calculators rely on a
          flawed single-multiplier formula: they scale your entire gross salary
          by a city index—falsely assuming your 401(k) contributions, federal
          debt, and retirement savings magically inflate when local rent rises.
        </p>
        <p>
          Even worse, many popular tools highlight &ldquo;0% state income
          tax&rdquo; destinations without factoring in steep effective property
          taxes, storm-driven homeowners insurance premiums, or mandatory state
          payroll withholdings like California&apos;s uncapped 1.3% SDI tax and
          Washington&apos;s 0.58% WA Cares assessment.
        </p>
        <p>
          ReloTally was built to replace black-box multipliers with transparent,
          line-item financial math. Every tax bracket, wage cap, rent median,
          property tax benchmark, and regional price index is tied directly to
          official U.S. government publications.
        </p>

        <h2 className="pt-2 text-xl font-bold text-slate-900">
          Our Three Operating Principles
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Public-Domain Data Only:</strong> We rely strictly on
            official federal and state government releases (IRS, SSA, U.S.
            Census Bureau, U.S. Bureau of Economic Analysis, and state
            departments of revenue) and transparently cite every source on our{" "}
            <Link href="/data-sources" className="font-semibold text-emerald-700 underline">
              Data Sources page
            </Link>
            .
          </li>
          <li>
            <strong>100% Client-Side Privacy:</strong> Every salary, RSU,
            401(k), and housing number you type into ReloTally stays strictly in
            your browser. We never transmit or store your personal financial
            inputs on a backend server.
          </li>
          <li>
            <strong>Editorial Honesty:</strong> Every state involves trade-offs.
            We show both the headline tax savings and the hidden property tax,
            insurance, or local payroll costs that can offset them.
          </li>
        </ul>
      </section>
    </div>
  );
}
