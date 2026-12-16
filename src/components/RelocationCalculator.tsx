"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeftRight,
  BarChart3,
  Building2,
  CheckCircle2,
  Home,
  Info,
  TableProperties,
  TrendingUp,
} from "lucide-react";
import type { FilingStatus } from "@/data/federal2026";
import { STATES_2026, getStateByCode } from "@/data/states";
import {
  compareRelocation,
  type HousingMode,
  type RelocationInput,
  type StateFinancialSnapshot,
} from "@/lib/taxEngine";
import {
  formatCurrency,
  formatPercent,
  formatSignedCurrency,
} from "@/lib/format";
import { DisclaimerBanner } from "./DisclaimerBanner";

interface RelocationCalculatorProps {
  initialOriginCode?: string;
  initialDestinationCode?: string;
  initialSalary?: number;
  initialBonusRsu?: number;
  initialHousingMode?: HousingMode;
  initialOriginNycTax?: boolean;
  initialDestNycTax?: boolean;
}

const PRESET_PAIRS = [
  { label: "CA → TX", origin: "CA", dest: "TX" },
  { label: "NY → FL", origin: "NY", dest: "FL" },
  { label: "CA → WA", origin: "CA", dest: "WA" },
  { label: "NY → NJ", origin: "NY", dest: "NJ" },
  { label: "IL → TX", origin: "IL", dest: "TX" },
  { label: "CA → NV", origin: "CA", dest: "NV" },
];

function MonthlyAllocationBar({
  snap,
  label,
}: {
  snap: StateFinancialSnapshot;
  label: string;
}) {
  const monthlyGross = Math.max(1, snap.totalGrossIncome / 12);
  const monthlyTax = snap.totalAllTaxes / 12;
  const monthlyHousing = snap.monthlyHousingTotal;
  const monthlyLiving = snap.monthlyNonHousingLiving;
  const isDeficit = snap.monthlyCashSurplus < 0;
  const monthlyWealth = Math.max(0, snap.monthlyTotalWealthBuilt);

  const totalParts = monthlyTax + monthlyHousing + monthlyLiving + monthlyWealth;
  const denom = Math.max(monthlyGross, totalParts, 1);

  const pctTax = (monthlyTax / denom) * 100;
  const pctHousing = (monthlyHousing / denom) * 100;
  const pctLiving = (monthlyLiving / denom) * 100;
  const pctWealth = (monthlyWealth / denom) * 100;

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
        <span className="font-bold text-slate-800">{label}</span>
        {isDeficit ? (
          <span className="rounded bg-rose-100 px-2 py-0.5 font-bold tabular-nums text-rose-800">
            Monthly Deficit: {formatCurrency(snap.monthlyCashSurplus)}/mo
          </span>
        ) : (
          <span className="font-semibold tabular-nums text-emerald-700">
            Net Surplus: {formatCurrency(snap.monthlyCashSurplus)}/mo
          </span>
        )}
      </div>
      <div
        className={`flex h-6 w-full overflow-hidden rounded-lg bg-slate-100 ring-1 ${
          isDeficit ? "ring-rose-300" : "ring-slate-200/80"
        }`}
      >
        <div
          style={{ width: `${pctTax}%` }}
          title={`All Taxes: ${formatCurrency(monthlyTax)}/mo`}
          className="flex items-center justify-center bg-slate-700 text-[10px] font-bold text-white transition-all duration-300"
        >
          {pctTax >= 14 ? `${Math.round(pctTax)}%` : ""}
        </div>
        <div
          style={{ width: `${pctHousing}%` }}
          title={`Housing (incl. Prop Tax & Ins): ${formatCurrency(monthlyHousing)}/mo`}
          className="flex items-center justify-center bg-amber-500 text-[10px] font-bold text-white transition-all duration-300"
        >
          {pctHousing >= 14 ? `${Math.round(pctHousing)}%` : ""}
        </div>
        <div
          style={{ width: `${pctLiving}%` }}
          title={`Non-Housing Living: ${formatCurrency(monthlyLiving)}/mo`}
          className="flex items-center justify-center bg-sky-500 text-[10px] font-bold text-white transition-all duration-300"
        >
          {pctLiving >= 14 ? `${Math.round(pctLiving)}%` : ""}
        </div>
        <div
          style={{ width: `${pctWealth}%` }}
          title={`Cash Surplus + 401k: ${formatCurrency(monthlyWealth)}/mo`}
          className="flex items-center justify-center bg-emerald-600 text-[10px] font-bold text-white transition-all duration-300"
        >
          {pctWealth >= 14 ? `${Math.round(pctWealth)}%` : ""}
        </div>
      </div>
    </div>
  );
}

function MetricComparisonRow({
  title,
  originLabel,
  destLabel,
  originVal,
  destVal,
  lowerIsBetter = true,
  suffix = "/mo",
}: {
  title: string;
  originLabel: string;
  destLabel: string;
  originVal: number;
  destVal: number;
  lowerIsBetter?: boolean;
  suffix?: string;
}) {
  const maxVal = Math.max(Math.abs(originVal), Math.abs(destVal), 1);
  const originWidth = Math.min(100, (Math.max(0, originVal) / maxVal) * 100);
  const destWidth = Math.min(100, (Math.max(0, destVal) / maxVal) * 100);
  const destWins = lowerIsBetter ? destVal <= originVal : destVal >= originVal;

  return (
    <div className="space-y-2 rounded-xl border border-slate-100 bg-slate-50/60 p-3">
      <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs font-semibold text-slate-700">
        <span>{title}</span>
        <span
          className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
            destWins
              ? "bg-emerald-100 text-emerald-800"
              : "bg-rose-100 text-rose-800"
          }`}
        >
          {destLabel}{" "}
          {lowerIsBetter
            ? destVal <= originVal
              ? `saves ${formatCurrency(originVal - destVal)}${suffix}`
              : `+${formatCurrency(destVal - originVal)}${suffix}`
            : destVal >= originVal
              ? `+${formatCurrency(destVal - originVal)}${suffix}`
              : `-${formatCurrency(originVal - destVal)}${suffix}`}
        </span>
      </div>

      <div className="space-y-1.5 text-xs tabular-nums">
        <div className="grid grid-cols-[40px_1fr_82px] items-center gap-2">
          <span className="font-semibold text-slate-500">{originLabel}</span>
          <div className="h-2.5 overflow-hidden rounded-full bg-slate-200/70">
            <div
              style={{ width: `${originWidth}%` }}
              className="h-full rounded-full bg-slate-500 transition-all duration-300"
            />
          </div>
          <span className="text-right font-semibold text-slate-700">
            {formatCurrency(originVal)}
            {suffix}
          </span>
        </div>

        <div className="grid grid-cols-[40px_1fr_82px] items-center gap-2">
          <span className="font-semibold text-slate-900">{destLabel}</span>
          <div className="h-2.5 overflow-hidden rounded-full bg-slate-200/70">
            <div
              style={{ width: `${destWidth}%` }}
              className={`h-full rounded-full transition-all duration-300 ${
                destWins ? "bg-emerald-600" : "bg-amber-500"
              }`}
            />
          </div>
          <span className="text-right font-bold text-slate-900">
            {formatCurrency(destVal)}
            {suffix}
          </span>
        </div>
      </div>
    </div>
  );
}

export function RelocationCalculator({
  initialOriginCode = "CA",
  initialDestinationCode = "TX",
  initialSalary = 150000,
  initialBonusRsu = 0,
  initialHousingMode = "buy",
  initialOriginNycTax = true,
  initialDestNycTax = false,
}: RelocationCalculatorProps) {
  const [originCode, setOriginCode] = useState(initialOriginCode);
  const [destCode, setDestCode] = useState(initialDestinationCode);
  const [filingStatus, setFilingStatus] = useState<FilingStatus>("single");
  const [baseSalary, setBaseSalary] = useState(initialSalary);
  const [destSalarySame, setDestSalarySame] = useState(true);
  const [destBaseSalary, setDestBaseSalary] = useState(initialSalary);
  const [annualBonusRsu, setAnnualBonusRsu] = useState(initialBonusRsu);
  const [preTax401k, setPreTax401k] = useState(15000);
  const [housingMode, setHousingMode] = useState<HousingMode>(initialHousingMode);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [mortgageRatePercent, setMortgageRatePercent] = useState(6.5);
  const [baselineNonHousing, setBaselineNonHousing] = useState(2000);
  const [originNycTax, setOriginNycTax] = useState(initialOriginNycTax);
  const [destNycTax, setDestNycTax] = useState(initialDestNycTax);
  const [activeView, setActiveView] = useState<"visual" | "ledger">("visual");

  const [originCustomRent, setOriginCustomRent] = useState<string>("");
  const [destCustomRent, setDestCustomRent] = useState<string>("");
  const [originCustomHome, setOriginCustomHome] = useState<string>("");
  const [destCustomHome, setDestCustomHome] = useState<string>("");

  const originState = getStateByCode(originCode);
  const destState = getStateByCode(destCode);

  const comparison = useMemo(() => {
    const parseOpt = (val: string) => {
      const n = Number(val);
      return Number.isFinite(n) && n > 0 ? n : undefined;
    };

    const originInput: RelocationInput = {
      stateCode: originCode,
      filingStatus,
      baseSalary,
      annualBonusRsu,
      preTax401k,
      includeLocalCityTax: originCode === "NY" && originNycTax,
      housingMode,
      customMonthlyRent: parseOpt(originCustomRent),
      customHomePrice: parseOpt(originCustomHome),
      downPaymentPercent,
      mortgageRatePercent,
      baselineNonHousingMonthly: baselineNonHousing,
    };

    const destInput: RelocationInput = {
      stateCode: destCode,
      filingStatus,
      baseSalary: destSalarySame ? baseSalary : destBaseSalary,
      annualBonusRsu,
      preTax401k,
      includeLocalCityTax: destCode === "NY" && destNycTax,
      housingMode,
      customMonthlyRent: parseOpt(destCustomRent),
      customHomePrice: parseOpt(destCustomHome),
      downPaymentPercent,
      mortgageRatePercent,
      baselineNonHousingMonthly: baselineNonHousing,
    };

    return compareRelocation(originInput, destInput);
  }, [
    originCode,
    destCode,
    filingStatus,
    baseSalary,
    destSalarySame,
    destBaseSalary,
    annualBonusRsu,
    preTax401k,
    originNycTax,
    destNycTax,
    housingMode,
    originCustomRent,
    destCustomRent,
    originCustomHome,
    destCustomHome,
    downPaymentPercent,
    mortgageRatePercent,
    baselineNonHousing,
  ]);

  const handleSwap = () => {
    setOriginCode(destCode);
    setDestCode(originCode);
    setOriginCustomRent(destCustomRent);
    setDestCustomRent(originCustomRent);
    setOriginCustomHome(destCustomHome);
    setDestCustomHome(originCustomHome);
  };

  const destAhead = comparison.monthlyCashSurplusDelta >= 0;

  // Context-aware watchout copy so Rent mode never shows homeowner-only warnings
  const contextualWatchout =
    housingMode === "rent"
      ? destState.flags.hasMandatoryPayrollTax
        ? destState.relocationWatchouts[0]
        : destState.beaRppIndex > 100
          ? `${destState.name} has a BEA Regional Price Parity of ${destState.beaRppIndex} (above the U.S. average of 100) and a Census ACS median gross rent of ${formatCurrency(destState.medianGrossRentMonthly)}/mo. Renters avoid property taxes and homeowners insurance, but metro rents in ${destState.majorMetroLabel} often run higher than statewide medians.`
          : `Renters in ${destState.name} avoid homeowner property taxes and insurance spikes while benefiting from a BEA Regional Price Parity of ${destState.beaRppIndex}. Always verify local metro rents in ${destState.majorMetroLabel}.`
      : destState.relocationWatchouts[0];

  return (
    <div className="space-y-5">
      {/* Quick Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Popular Moves:
        </span>
        {PRESET_PAIRS.map((p) => {
          const active = originCode === p.origin && destCode === p.dest;
          return (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setOriginCode(p.origin);
                setDestCode(p.dest);
                setOriginCustomRent("");
                setDestCustomRent("");
                setOriginCustomHome("");
                setDestCustomHome("");
              }}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                active
                  ? "border-emerald-700 bg-emerald-700 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50"
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      {/* Main Split Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* LEFT: Compact Controls */}
        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-sm font-bold text-slate-900">
              Your Move &amp; Pay
            </h2>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
              100% Private (Local)
            </span>
          </div>

          {/* State Pair (fixed height select triggers for zero mobile misalignment) */}
          <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-2">
            <div className="min-w-0">
              <label
                htmlFor="origin-state"
                className="block text-xs font-semibold text-slate-600"
              >
                From
              </label>
              <select
                id="origin-state"
                value={originCode}
                onChange={(e) => {
                  setOriginCode(e.target.value);
                  setOriginCustomRent("");
                  setOriginCustomHome("");
                }}
                className="mt-1 h-10 w-full truncate rounded-lg border border-slate-300 bg-white px-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none"
              >
                {STATES_2026.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.name} ({s.code})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleSwap}
              title="Swap states"
              aria-label="Swap current and destination states"
              className="flex h-10 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <ArrowLeftRight className="h-4 w-4" />
            </button>

            <div className="min-w-0">
              <label
                htmlFor="dest-state"
                className="block text-xs font-semibold text-slate-600"
              >
                To
              </label>
              <select
                id="dest-state"
                value={destCode}
                onChange={(e) => {
                  setDestCode(e.target.value);
                  setDestCustomRent("");
                  setDestCustomHome("");
                }}
                className="mt-1 h-10 w-full truncate rounded-lg border border-slate-300 bg-white px-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none"
              >
                {STATES_2026.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.name} ({s.code})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {(originCode === "NY" || destCode === "NY") && (
            <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs">
              {originCode === "NY" && (
                <label className="flex cursor-pointer items-center gap-2 font-medium text-slate-800">
                  <input
                    type="checkbox"
                    checked={originNycTax}
                    onChange={(e) => setOriginNycTax(e.target.checked)}
                    className="h-4 w-4 accent-emerald-700"
                  />
                  Include NYC Local Tax (3.08%–3.88%) for Current NY
                </label>
              )}
              {destCode === "NY" && (
                <label className="flex cursor-pointer items-center gap-2 font-medium text-slate-800">
                  <input
                    type="checkbox"
                    checked={destNycTax}
                    onChange={(e) => setDestNycTax(e.target.checked)}
                    className="h-4 w-4 accent-emerald-700"
                  />
                  Include NYC Local Tax (3.08%–3.88%) for Target NY
                </label>
              )}
            </div>
          )}

          {/* Filing & Rent/Buy */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <span className="block text-xs font-semibold text-slate-600">
                Filing Status
              </span>
              <div className="mt-1 grid grid-cols-2 rounded-lg border border-slate-200 bg-slate-100/80 p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setFilingStatus("single")}
                  className={`rounded-md py-1.5 transition-colors ${
                    filingStatus === "single"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600"
                  }`}
                >
                  Single
                </button>
                <button
                  type="button"
                  onClick={() => setFilingStatus("married")}
                  className={`rounded-md py-1.5 transition-colors ${
                    filingStatus === "married"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600"
                  }`}
                >
                  Married
                </button>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-600">
                Housing
              </span>
              <div className="mt-1 grid grid-cols-2 rounded-lg border border-slate-200 bg-slate-100/80 p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setHousingMode("rent")}
                  className={`flex items-center justify-center gap-1 rounded-md py-1.5 transition-colors ${
                    housingMode === "rent"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600"
                  }`}
                >
                  <Building2 className="h-3.5 w-3.5" />
                  Rent
                </button>
                <button
                  type="button"
                  onClick={() => setHousingMode("buy")}
                  className={`flex items-center justify-center gap-1 rounded-md py-1.5 transition-colors ${
                    housingMode === "buy"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600"
                  }`}
                >
                  <Home className="h-3.5 w-3.5" />
                  Buy
                </button>
              </div>
            </div>
          </div>

          {/* Salary & RSU */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="base-salary"
                className="block text-xs font-semibold text-slate-600"
              >
                Base Salary ($/yr)
              </label>
              <input
                id="base-salary"
                type="number"
                min={0}
                step={5000}
                value={baseSalary}
                onChange={(e) =>
                  setBaseSalary(Math.max(0, Number(e.target.value)))
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold tabular-nums text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="rsu-bonus"
                className="block text-xs font-semibold text-slate-600"
              >
                RSU / Bonus ($/yr)
              </label>
              <input
                id="rsu-bonus"
                type="number"
                min={0}
                step={5000}
                value={annualBonusRsu}
                onChange={(e) =>
                  setAnnualBonusRsu(Math.max(0, Number(e.target.value)))
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold tabular-nums text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-600">
              <input
                type="checkbox"
                checked={!destSalarySame}
                onChange={(e) => {
                  const different = e.target.checked;
                  setDestSalarySame(!different);
                  if (different) setDestBaseSalary(baseSalary);
                }}
                className="h-3.5 w-3.5 accent-emerald-700"
              />
              Different salary offer in {destState.name}?
            </label>
            {!destSalarySame && (
              <input
                aria-label={`Target salary in ${destState.name}`}
                type="number"
                min={0}
                step={5000}
                value={destBaseSalary}
                onChange={(e) =>
                  setDestBaseSalary(Math.max(0, Number(e.target.value)))
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold tabular-nums text-slate-900"
              />
            )}
          </div>

          {/* 401k & Living */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="pretax-401k"
                className="block text-xs font-semibold text-slate-600"
              >
                Pre-Tax 401(k) ($/yr)
              </label>
              <input
                id="pretax-401k"
                type="number"
                min={0}
                max={32500}
                step={1000}
                value={preTax401k}
                onChange={(e) =>
                  setPreTax401k(
                    Math.min(32500, Math.max(0, Number(e.target.value))),
                  )
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold tabular-nums text-slate-900"
              />
            </div>
            <div>
              <label
                htmlFor="non-housing"
                className="block text-xs font-semibold text-slate-600"
              >
                Living Spend ($/mo)
              </label>
              <input
                id="non-housing"
                type="number"
                min={0}
                step={100}
                value={baselineNonHousing}
                onChange={(e) =>
                  setBaselineNonHousing(Math.max(0, Number(e.target.value)))
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold tabular-nums text-slate-900"
              />
            </div>
          </div>

          {/* Housing Overrides */}
          {housingMode === "rent" ? (
            <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3">
              <div>
                <label
                  htmlFor="origin-rent"
                  className="block text-xs font-semibold text-slate-600"
                >
                  {originState.code} Rent ($/mo)
                </label>
                <input
                  id="origin-rent"
                  type="number"
                  placeholder={`$${originState.medianGrossRentMonthly}`}
                  value={originCustomRent}
                  onChange={(e) => setOriginCustomRent(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm tabular-nums text-slate-900"
                />
              </div>
              <div>
                <label
                  htmlFor="dest-rent"
                  className="block text-xs font-semibold text-slate-600"
                >
                  {destState.code} Rent ($/mo)
                </label>
                <input
                  id="dest-rent"
                  type="number"
                  placeholder={`$${destState.medianGrossRentMonthly}`}
                  value={destCustomRent}
                  onChange={(e) => setDestCustomRent(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm tabular-nums text-slate-900"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/80 p-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="origin-home"
                    className="block text-xs font-semibold text-slate-600"
                  >
                    {originState.code} Home ($)
                  </label>
                  <input
                    id="origin-home"
                    type="number"
                    placeholder={`$${originState.medianHomeValue.toLocaleString()}`}
                    value={originCustomHome}
                    onChange={(e) => setOriginCustomHome(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm tabular-nums text-slate-900"
                  />
                </div>
                <div>
                  <label
                    htmlFor="dest-home"
                    className="block text-xs font-semibold text-slate-600"
                  >
                    {destState.code} Home ($)
                  </label>
                  <input
                    id="dest-home"
                    type="number"
                    placeholder={`$${destState.medianHomeValue.toLocaleString()}`}
                    value={destCustomHome}
                    onChange={(e) => setDestCustomHome(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm tabular-nums text-slate-900"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="down-pct"
                    className="block text-xs font-semibold text-slate-600"
                  >
                    Down Payment (%)
                  </label>
                  <input
                    id="down-pct"
                    type="number"
                    min={0}
                    max={100}
                    value={downPaymentPercent}
                    onChange={(e) =>
                      setDownPaymentPercent(
                        Math.min(100, Math.max(0, Number(e.target.value))),
                      )
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm tabular-nums text-slate-900"
                  />
                </div>
                <div>
                  <label
                    htmlFor="mortgage-rate"
                    className="block text-xs font-semibold text-slate-600"
                  >
                    30-Yr Rate (%)
                  </label>
                  <input
                    id="mortgage-rate"
                    type="number"
                    min={0}
                    max={15}
                    step={0.125}
                    value={mortgageRatePercent}
                    onChange={(e) =>
                      setMortgageRatePercent(
                        Math.max(0, Number(e.target.value)),
                      )
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm tabular-nums text-slate-900"
                  />
                </div>
              </div>
            </div>
          )}
        </section>

        {/* RIGHT: Visual-First Results */}
        <section className="space-y-4 lg:col-span-7">
          {/* Hero Verdict Banner */}
          <div
            className={`rounded-2xl border p-5 shadow-sm ${
              destAhead
                ? "border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-white"
                : "border-rose-200 bg-gradient-to-br from-rose-50 via-white to-white"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-800 shadow-xs ring-1 ring-slate-200">
                <TrendingUp className="h-3.5 w-3.5 text-emerald-700" />
                {originState.code} &rarr; {destState.code} &middot;{" "}
                {housingMode === "buy" ? "Homeowner" : "Renter"}
              </span>
              <span className="text-xs font-medium text-slate-500">
                2026 Taxes + Housing + Insurance
              </span>
            </div>

            <div className="mt-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                True Monthly Cash Surplus Difference
              </p>
              <div className="mt-0.5 flex flex-wrap items-baseline gap-2.5">
                <span
                  className={`text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl ${
                    destAhead ? "text-emerald-700" : "text-rose-700"
                  }`}
                >
                  {formatSignedCurrency(comparison.monthlyCashSurplusDelta)}
                  <span className="text-base font-semibold sm:text-lg">/mo</span>
                </span>
                <span className="rounded-md bg-slate-900/5 px-2 py-0.5 text-xs font-bold tabular-nums text-slate-700">
                  {formatSignedCurrency(comparison.annualCashSurplusDelta)}/yr
                </span>
              </div>
            </div>

            {/* 3 Responsive KPI Pills (Stacks cleanly on narrow mobile screens — zero text clipping) */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white p-3 sm:block">
                <p className="text-xs font-semibold text-slate-500 sm:text-[11px]">
                  Tax Savings
                </p>
                <p
                  className={`text-base font-extrabold tabular-nums sm:mt-0.5 sm:text-lg ${
                    comparison.annualTaxSavings >= 0
                      ? "text-emerald-700"
                      : "text-rose-700"
                  }`}
                >
                  {formatSignedCurrency(comparison.annualTaxSavings / 12)}/mo
                </p>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white p-3 sm:block">
                <p className="text-xs font-semibold text-slate-500 sm:text-[11px]">
                  Housing Delta
                </p>
                <p
                  className={`text-base font-extrabold tabular-nums sm:mt-0.5 sm:text-lg ${
                    comparison.monthlyHousingSavings >= 0
                      ? "text-emerald-700"
                      : "text-rose-700"
                  }`}
                >
                  {formatSignedCurrency(comparison.monthlyHousingSavings)}/mo
                </p>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white p-3 sm:block">
                <p className="text-xs font-semibold text-slate-500 sm:text-[11px]">
                  {housingMode === "buy" ? "PropTax + Ins." : "Living (BEA RPP)"}
                </p>
                <p
                  className={`text-base font-extrabold tabular-nums sm:mt-0.5 sm:text-lg ${
                    (housingMode === "buy"
                      ? comparison.monthlyHiddenHomeCostSavings
                      : comparison.monthlyNonHousingSavings) >= 0
                      ? "text-emerald-700"
                      : "text-rose-700"
                  }`}
                >
                  {formatSignedCurrency(
                    housingMode === "buy"
                      ? comparison.monthlyHiddenHomeCostSavings
                      : comparison.monthlyNonHousingSavings,
                  )}
                  /mo
                </p>
              </div>
            </div>
          </div>

          {/* RSU 22% Alert */}
          {annualBonusRsu > 0 && (
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/80 p-3.5 text-xs text-indigo-950">
              <div className="flex items-start gap-2">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700" />
                <div className="w-full">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-bold">
                      RSU 22% Withholding Trap ({formatCurrency(annualBonusRsu)})
                    </p>
                    <span className="rounded bg-white px-2 py-0.5 font-bold tabular-nums text-rose-700 ring-1 ring-indigo-200">
                      Fed Shortfall:{" "}
                      {formatSignedCurrency(
                        comparison.destination.rsuFederalWithholdingGap,
                      )}
                    </span>
                  </div>
                  <p className="mt-1 tabular-nums text-indigo-900/90">
                    State/Local Tax on RSU: {originState.code}{" "}
                    <strong>
                      {formatCurrency(
                        comparison.origin.rsuActualStateAndLocalTax,
                      )}
                    </strong>{" "}
                    vs. {destState.code}{" "}
                    <strong>
                      {formatCurrency(
                        comparison.destination.rsuActualStateAndLocalTax,
                      )}
                    </strong>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* View Switcher: Visual Breakdown vs Full Ledger */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-2.5">
              <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setActiveView("visual")}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors ${
                    activeView === "visual"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <BarChart3 className="h-3.5 w-3.5 text-emerald-700" />
                  Visual Breakdown
                </button>
                <button
                  type="button"
                  onClick={() => setActiveView("ledger")}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors ${
                    activeView === "ledger"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <TableProperties className="h-3.5 w-3.5 text-slate-600" />
                  Full Line-by-Line Ledger
                </button>
              </div>
            </div>

            {activeView === "visual" ? (
              <div className="space-y-5 p-5">
                {/* Stacked Bar Chart */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Where Your Monthly Paycheck Goes
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2.5 w-2.5 rounded-xs bg-slate-700" />
                        Taxes
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2.5 w-2.5 rounded-xs bg-amber-500" />
                        Housing
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2.5 w-2.5 rounded-xs bg-sky-500" />
                        Living
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600" />
                        Saved / 401k
                      </span>
                    </div>
                  </div>

                  <MonthlyAllocationBar
                    snap={comparison.origin}
                    label={`${originState.name} (${originState.code})`}
                  />
                  <MonthlyAllocationBar
                    snap={comparison.destination}
                    label={`${destState.name} (${destState.code})`}
                  />
                </div>

                {/* Always-balanced 2x2 Comparison Bars (4 cards in BOTH Rent and Buy modes) */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <MetricComparisonRow
                    title="All Taxes (Fed + State + FICA)"
                    originLabel={originState.code}
                    destLabel={destState.code}
                    originVal={comparison.origin.totalAllTaxes / 12}
                    destVal={comparison.destination.totalAllTaxes / 12}
                  />
                  <MetricComparisonRow
                    title={
                      housingMode === "buy"
                        ? "Total Housing (P&I + Tax + Ins)"
                        : "Monthly Rent"
                    }
                    originLabel={originState.code}
                    destLabel={destState.code}
                    originVal={comparison.origin.monthlyHousingTotal}
                    destVal={comparison.destination.monthlyHousingTotal}
                  />
                  {housingMode === "buy" ? (
                    <MetricComparisonRow
                      title="Hidden Home Costs (PropTax + Ins)"
                      originLabel={originState.code}
                      destLabel={destState.code}
                      originVal={
                        comparison.origin.monthlyPropertyTax +
                        comparison.origin.monthlyHomeInsurance
                      }
                      destVal={
                        comparison.destination.monthlyPropertyTax +
                        comparison.destination.monthlyHomeInsurance
                      }
                    />
                  ) : (
                    <MetricComparisonRow
                      title="Non-Housing Living (BEA RPP)"
                      originLabel={originState.code}
                      destLabel={destState.code}
                      originVal={comparison.origin.monthlyNonHousingLiving}
                      destVal={comparison.destination.monthlyNonHousingLiving}
                    />
                  )}
                  <MetricComparisonRow
                    title="Total Wealth Built (Cash + 401k)"
                    originLabel={originState.code}
                    destLabel={destState.code}
                    originVal={comparison.origin.monthlyTotalWealthBuilt}
                    destVal={comparison.destination.monthlyTotalWealthBuilt}
                    lowerIsBetter={false}
                  />
                </div>

                {/* Context-Aware State Watchout */}
                <div className="flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/50 p-3 text-xs leading-relaxed text-amber-950">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <p>
                    <strong>
                      {destState.name}{" "}
                      {housingMode === "rent" ? "Renter" : "Homeowner"} Watchout:
                    </strong>{" "}
                    {contextualWatchout}
                  </p>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/50 text-xs font-semibold text-slate-500">
                      <th className="px-4 py-2.5">Line Item</th>
                      <th className="px-4 py-2.5 text-right">
                        {originState.name} ({originState.code})
                      </th>
                      <th className="px-4 py-2.5 text-right">
                        {destState.name} ({destState.code})
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    <tr>
                      <td className="px-4 py-2 font-medium text-slate-700">
                        Total Gross Income (Annual)
                      </td>
                      <td className="px-4 py-2 text-right text-slate-900">
                        {formatCurrency(comparison.origin.totalGrossIncome)}
                      </td>
                      <td className="px-4 py-2 text-right text-slate-900">
                        {formatCurrency(
                          comparison.destination.totalGrossIncome,
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-slate-600">
                        Pre-Tax 401(k)
                      </td>
                      <td className="px-4 py-2 text-right text-slate-700">
                        -{formatCurrency(comparison.origin.preTax401k)}
                      </td>
                      <td className="px-4 py-2 text-right text-slate-700">
                        -{formatCurrency(comparison.destination.preTax401k)}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-slate-600">
                        Federal Tax (2026 IRS)
                      </td>
                      <td className="px-4 py-2 text-right text-slate-700">
                        -{formatCurrency(comparison.origin.federalIncomeTax)}
                      </td>
                      <td className="px-4 py-2 text-right text-slate-700">
                        -
                        {formatCurrency(
                          comparison.destination.federalIncomeTax,
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-slate-600">
                        FICA (SS + Medicare)
                      </td>
                      <td className="px-4 py-2 text-right text-slate-700">
                        -{formatCurrency(comparison.origin.totalFicaTax)}
                      </td>
                      <td className="px-4 py-2 text-right text-slate-700">
                        -{formatCurrency(comparison.destination.totalFicaTax)}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-slate-600">
                        State Income Tax (+ Surtax)
                      </td>
                      <td className="px-4 py-2 text-right text-slate-700">
                        -
                        {formatCurrency(
                          comparison.origin.stateIncomeTax +
                            comparison.origin.stateSurchargeTax,
                        )}
                      </td>
                      <td className="px-4 py-2 text-right text-slate-700">
                        -
                        {formatCurrency(
                          comparison.destination.stateIncomeTax +
                            comparison.destination.stateSurchargeTax,
                        )}
                      </td>
                    </tr>
                    {(comparison.origin.localCityTax > 0 ||
                      comparison.destination.localCityTax > 0 ||
                      comparison.origin.totalMandatoryPayrollTax > 0 ||
                      comparison.destination.totalMandatoryPayrollTax > 0) && (
                      <tr>
                        <td className="px-4 py-2 text-slate-600">
                          Local &amp; Mandatory Payroll (SDI / Cares / FLI / NYC)
                        </td>
                        <td className="px-4 py-2 text-right text-slate-700">
                          -
                          {formatCurrency(
                            comparison.origin.localCityTax +
                              comparison.origin.totalMandatoryPayrollTax,
                          )}
                        </td>
                        <td className="px-4 py-2 text-right text-slate-700">
                          -
                          {formatCurrency(
                            comparison.destination.localCityTax +
                              comparison.destination.totalMandatoryPayrollTax,
                          )}
                        </td>
                      </tr>
                    )}
                    <tr className="bg-slate-50 font-semibold">
                      <td className="px-4 py-2 text-slate-900">
                        Monthly Take-Home (Eff. Tax:{" "}
                        {formatPercent(comparison.origin.effectiveTotalTaxRate)}{" "}
                        vs.{" "}
                        {formatPercent(
                          comparison.destination.effectiveTotalTaxRate,
                        )}
                        )
                      </td>
                      <td className="px-4 py-2 text-right text-slate-900">
                        {formatCurrency(comparison.origin.monthlyTakeHomeCash)}
                        /mo
                      </td>
                      <td className="px-4 py-2 text-right text-slate-900">
                        {formatCurrency(
                          comparison.destination.monthlyTakeHomeCash,
                        )}
                        /mo
                      </td>
                    </tr>
                    {housingMode === "rent" ? (
                      <tr>
                        <td className="px-4 py-2 text-slate-600">
                          Monthly Rent
                        </td>
                        <td className="px-4 py-2 text-right text-slate-700">
                          -
                          {formatCurrency(comparison.origin.monthlyHousingTotal)}
                          /mo
                        </td>
                        <td className="px-4 py-2 text-right text-slate-700">
                          -
                          {formatCurrency(
                            comparison.destination.monthlyHousingTotal,
                          )}
                          /mo
                        </td>
                      </tr>
                    ) : (
                      <>
                        <tr>
                          <td className="px-4 py-2 text-slate-600">
                            Mortgage P&amp;I
                          </td>
                          <td className="px-4 py-2 text-right text-slate-700">
                            -
                            {formatCurrency(
                              comparison.origin.monthlyMortgagePI,
                            )}
                            /mo
                          </td>
                          <td className="px-4 py-2 text-right text-slate-700">
                            -
                            {formatCurrency(
                              comparison.destination.monthlyMortgagePI,
                            )}
                            /mo
                          </td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2 text-slate-600">
                            Effective Property Tax (
                            {formatPercent(
                              originState.effectivePropertyTaxRate,
                              2,
                            )}{" "}
                            vs.{" "}
                            {formatPercent(
                              destState.effectivePropertyTaxRate,
                              2,
                            )}
                            )
                          </td>
                          <td className="px-4 py-2 text-right text-amber-800">
                            -
                            {formatCurrency(
                              comparison.origin.monthlyPropertyTax,
                            )}
                            /mo
                          </td>
                          <td className="px-4 py-2 text-right text-amber-800">
                            -
                            {formatCurrency(
                              comparison.destination.monthlyPropertyTax,
                            )}
                            /mo
                          </td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2 text-slate-600">
                            Homeowners Insurance
                          </td>
                          <td className="px-4 py-2 text-right text-amber-800">
                            -
                            {formatCurrency(
                              comparison.origin.monthlyHomeInsurance,
                            )}
                            /mo
                          </td>
                          <td className="px-4 py-2 text-right text-amber-800">
                            -
                            {formatCurrency(
                              comparison.destination.monthlyHomeInsurance,
                            )}
                            /mo
                          </td>
                        </tr>
                      </>
                    )}
                    <tr>
                      <td className="px-4 py-2 text-slate-600">
                        Non-Housing Living (BEA RPP: {originState.beaRppIndex}{" "}
                        vs. {destState.beaRppIndex})
                      </td>
                      <td className="px-4 py-2 text-right text-slate-700">
                        -
                        {formatCurrency(
                          comparison.origin.monthlyNonHousingLiving,
                        )}
                        /mo
                      </td>
                      <td className="px-4 py-2 text-right text-slate-700">
                        -
                        {formatCurrency(
                          comparison.destination.monthlyNonHousingLiving,
                        )}
                        /mo
                      </td>
                    </tr>
                    <tr className="bg-emerald-50 font-bold">
                      <td className="px-4 py-2.5 text-slate-900">
                        True Monthly Cash Surplus
                      </td>
                      <td className="px-4 py-2.5 text-right text-slate-900">
                        {formatCurrency(comparison.origin.monthlyCashSurplus)}
                        /mo
                      </td>
                      <td className="px-4 py-2.5 text-right text-emerald-800">
                        {formatCurrency(
                          comparison.destination.monthlyCashSurplus,
                        )}
                        /mo
                      </td>
                    </tr>
                    <tr className="bg-slate-50/50 text-xs text-slate-600">
                      <td className="px-4 py-2 font-medium">
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                          Total Monthly Wealth Built (Cash + 401k)
                        </span>
                      </td>
                      <td className="px-4 py-2 text-right font-semibold text-slate-800">
                        {formatCurrency(
                          comparison.origin.monthlyTotalWealthBuilt,
                        )}
                        /mo
                      </td>
                      <td className="px-4 py-2 text-right font-semibold text-slate-800">
                        {formatCurrency(
                          comparison.destination.monthlyTotalWealthBuilt,
                        )}
                        /mo
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </div>

      <DisclaimerBanner />
    </div>
  );
}
