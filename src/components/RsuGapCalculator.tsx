"use client";

import { useMemo, useState } from "react";
import { AlertCircle } from "lucide-react";
import type { FilingStatus } from "@/data/federal2026";
import { STATES_2026 } from "@/data/states";
import { calculateStateSnapshot } from "@/lib/taxEngine";
import {
  formatCurrency,
  formatPercent,
  formatSignedCurrency,
} from "@/lib/format";
import { DisclaimerBanner } from "./DisclaimerBanner";

export function RsuGapCalculator() {
  const [stateCode, setStateCode] = useState("CA");
  const [filingStatus, setFilingStatus] = useState<FilingStatus>("single");
  const [baseSalary, setBaseSalary] = useState(210000);
  const [rsuValue, setRsuValue] = useState(80000);
  const [preTax401k, setPreTax401k] = useState(24500);
  const [includeNyc, setIncludeNyc] = useState(false);

  const snapshot = useMemo(
    () =>
      calculateStateSnapshot({
        stateCode,
        filingStatus,
        baseSalary,
        annualBonusRsu: rsuValue,
        preTax401k,
        includeLocalCityTax: stateCode === "NY" && includeNyc,
        housingMode: "rent",
        downPaymentPercent: 20,
        mortgageRatePercent: 6.5,
        baselineNonHousingMonthly: 2000,
      }),
    [stateCode, filingStatus, baseSalary, rsuValue, preTax401k, includeNyc],
  );

  const effectiveFedRateOnRsu =
    rsuValue > 0 ? snapshot.rsuActualFederalTax / rsuValue : 0;
  const effectiveStateRateOnRsu =
    rsuValue > 0 ? snapshot.rsuActualStateAndLocalTax / rsuValue : 0;
  const netCashFromRsu = Math.max(
    0,
    rsuValue -
      snapshot.rsuActualFederalTax -
      snapshot.rsuActualStateAndLocalTax,
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
          <h2 className="text-base font-bold text-slate-900">
            2026 Compensation Details
          </h2>

          <div>
            <label
              htmlFor="rsu-state"
              className="block text-xs font-semibold text-slate-700"
            >
              State of Residence
            </label>
            <select
              id="rsu-state"
              value={stateCode}
              onChange={(e) => setStateCode(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900"
            >
              {STATES_2026.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name} ({s.code})
                </option>
              ))}
            </select>
          </div>

          {stateCode === "NY" && (
            <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={includeNyc}
                onChange={(e) => setIncludeNyc(e.target.checked)}
                className="h-4 w-4 accent-emerald-700"
              />
              Include NYC Resident Income Tax (3.078%–3.876%)
            </label>
          )}

          <div>
            <span className="block text-xs font-semibold text-slate-700">
              Filing Status
            </span>
            <div className="mt-1 grid grid-cols-2 rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setFilingStatus("single")}
                className={`rounded-md py-1.5 ${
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
                className={`rounded-md py-1.5 ${
                  filingStatus === "married"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600"
                }`}
              >
                Married Filing Jointly
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="rsu-base"
                className="block text-xs font-semibold text-slate-700"
              >
                Base Salary ($)
              </label>
              <input
                id="rsu-base"
                type="number"
                min={0}
                step={5000}
                value={baseSalary}
                onChange={(e) =>
                  setBaseSalary(Math.max(0, Number(e.target.value)))
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tabular-nums text-slate-900"
              />
            </div>
            <div>
              <label
                htmlFor="rsu-vest"
                className="block text-xs font-semibold text-slate-700"
              >
                Annual RSU / Bonus ($)
              </label>
              <input
                id="rsu-vest"
                type="number"
                min={0}
                step={5000}
                value={rsuValue}
                onChange={(e) =>
                  setRsuValue(Math.max(0, Number(e.target.value)))
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tabular-nums text-slate-900"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="rsu-401k"
              className="block text-xs font-semibold text-slate-700"
            >
              Pre-Tax 401(k) Contribution ($)
            </label>
            <input
              id="rsu-401k"
              type="number"
              min={0}
              max={32500}
              step={500}
              value={preTax401k}
              onChange={(e) =>
                setPreTax401k(Math.min(32500, Math.max(0, Number(e.target.value))))
              }
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tabular-nums text-slate-900"
            />
          </div>
        </section>

        <section className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50 via-white to-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Estimated Federal Under-Withholding Gap (vs. 22% Default)
            </p>
            <p className="mt-1 text-4xl font-extrabold tabular-nums text-rose-700">
              {formatSignedCurrency(snapshot.rsuFederalWithholdingGap)}
            </p>
            <p className="mt-2 text-xs text-slate-600">
              {snapshot.rsuFederalWithholdingGap > 0
                ? "Positive gap means the standard 22% supplemental withholding falls short of your actual 2026 marginal federal tax on this vesting/bonus—consider setting cash aside or adjusting Form W-4."
                : "At your current income level, the 22% default federal supplemental withholding covers or exceeds your marginal federal bracket."}
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <p className="text-[11px] font-semibold uppercase text-slate-500">
                  Default 22% Withheld
                </p>
                <p className="mt-1 text-lg font-bold tabular-nums text-slate-900">
                  {formatCurrency(snapshot.rsuDefaultFederalWithheld)}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <p className="text-[11px] font-semibold uppercase text-slate-500">
                  Actual Federal Tax on RSU
                </p>
                <p className="mt-1 text-lg font-bold tabular-nums text-slate-900">
                  {formatCurrency(snapshot.rsuActualFederalTax)}{" "}
                  <span className="text-xs font-normal text-slate-500">
                    ({formatPercent(effectiveFedRateOnRsu)})
                  </span>
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <p className="text-[11px] font-semibold uppercase text-slate-500">
                  {snapshot.state.code} State + Mandatory Tax
                </p>
                <p className="mt-1 text-lg font-bold tabular-nums text-slate-900">
                  {formatCurrency(snapshot.rsuActualStateAndLocalTax)}{" "}
                  <span className="text-xs font-normal text-slate-500">
                    ({formatPercent(effectiveStateRateOnRsu)})
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <div className="space-y-1">
                <p className="font-bold text-slate-900">
                  Estimated Net Value After Federal &amp; {snapshot.state.name}{" "}
                  Income/Payroll Taxes (Excl. FICA)
                </p>
                <p className="tabular-nums">
                  Out of <strong>{formatCurrency(rsuValue)}</strong> vested,
                  roughly{" "}
                  <strong className="text-emerald-700">
                    {formatCurrency(netCashFromRsu)}
                  </strong>{" "}
                  remains after federal income tax and {snapshot.state.name}{" "}
                  state/mandatory payroll taxes (before Medicare/Social Security
                  adjustments).
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <DisclaimerBanner />
    </div>
  );
}
