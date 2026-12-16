import Link from "next/link";
import { FEDERAL_2026 } from "@/data/federal2026";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50 text-slate-600">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="text-base font-bold text-slate-900">
              Relo<span className="text-emerald-700">Tally</span>
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
              Independent U.S. relocation and take-home pay reference tools built
              exclusively on official public-domain federal and state statutory
              data. All calculations run 100% locally in your browser—we never
              collect or store your financial inputs.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Tax Year Reference: 2026 IRS Rev. Proc. 2025-32 &middot; SSA 2026
              Wage Base &middot; U.S. Census ACS &middot; U.S. BEA RPP.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Tools &amp; Directories
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-emerald-700">
                  Relocation Net Savings Calculator
                </Link>
              </li>
              <li>
                <Link href="/states" className="hover:text-emerald-700">
                  2026 State Tax &amp; Cost Directory
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-emerald-700">
                  State-to-State Relocation Comparisons
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-emerald-700">
                  Relocation &amp; Tax Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/rsu-tax-gap-calculator"
                  className="hover:text-emerald-700"
                >
                  RSU &amp; Bonus 22% Tax Gap
                </Link>
              </li>
              <li>
                <Link
                  href="/no-income-tax-states-reality"
                  className="hover:text-emerald-700"
                >
                  0% Income Tax Reality Chart
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Trust &amp; Legal
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-emerald-700">
                  About ReloTally
                </Link>
              </li>
              <li>
                <Link href="/methodology" className="hover:text-emerald-700">
                  Calculation Methodology
                </Link>
              </li>
              <li>
                <Link href="/data-sources" className="hover:text-emerald-700">
                  Official Data Sources
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-emerald-700">
                  Financial &amp; Tax Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-emerald-700">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-emerald-700">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-emerald-700">
                  Contact &amp; Corrections
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-xs text-slate-500">
          <p>
            &copy; {FEDERAL_2026.taxYear} ReloTally. All figures are
            informational estimates for educational planning only and do not
            constitute tax, legal, or financial advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
