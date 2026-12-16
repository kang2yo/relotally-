import Link from "next/link";
import { Calculator } from "lucide-react";

const navItems = [
  { href: "/", label: "Relocation Calculator" },
  { href: "/rsu-tax-gap-calculator", label: "RSU 22% Tax Gap" },
  { href: "/no-income-tax-states-reality", label: "0% Tax States Reality" },
  { href: "/methodology", label: "Methodology" },
  { href: "/data-sources", label: "Data Sources" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold tracking-tight text-slate-900"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-700 text-white">
            <Calculator className="h-4 w-4" />
          </span>
          <span className="text-lg">
            Relo<span className="text-emerald-700">Tally</span>
          </span>
          <span className="hidden rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-600 sm:inline-block">
            2026 Data
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-1 overflow-x-auto text-sm font-medium text-slate-600 sm:gap-5"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-md px-2 py-1 transition-colors hover:bg-slate-100 hover:text-slate-950 sm:px-0 sm:hover:bg-transparent"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
