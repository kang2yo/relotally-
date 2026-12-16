import { describe, expect, it } from "vitest";
import {
  calculateMonthlyMortgagePI,
  calculateStateSnapshot,
  compareRelocation,
  type RelocationInput,
} from "./taxEngine";

const baseInput: RelocationInput = {
  stateCode: "CA",
  filingStatus: "single",
  baseSalary: 150000,
  annualBonusRsu: 0,
  preTax401k: 15000,
  includeLocalCityTax: false,
  housingMode: "rent",
  downPaymentPercent: 20,
  mortgageRatePercent: 6.5,
  baselineNonHousingMonthly: 2000,
};

describe("ReloTally 2026 Deterministic Tax & Relocation Engine", () => {
  it("computes exact 2026 IRS Federal Tax and FICA for Single $150k with $15k 401(k)", () => {
    const snap = calculateStateSnapshot({ ...baseInput, stateCode: "TX" });
    // Taxable income: 150,000 - 15,000 - 16,100 = 118,900
    expect(snap.federalTaxableIncome).toBe(118900);
    // 12,400*0.10 + (50,400-12,400)*0.12 + (105,700-50,400)*0.22 + (118,900-105,700)*0.24
    // = 1,240 + 4,560 + 12,166 + 3,168 = 21,134
    expect(Math.round(snap.federalIncomeTax)).toBe(21134);
    // FICA applies to full $150,000 (not reduced by 401k)
    expect(Math.round(snap.socialSecurityTax)).toBe(9300); // 6.2% of 150,000
    expect(Math.round(snap.medicareTax)).toBe(2175); // 1.45% of 150,000
    expect(snap.additionalMedicareTax).toBe(0);
    expect(snap.stateIncomeTax).toBe(0);
  });

  it("caps 2026 Social Security at $184,500 and triggers Additional Medicare above $200k Single", () => {
    const snap = calculateStateSnapshot({
      ...baseInput,
      stateCode: "TX",
      baseSalary: 250000,
      preTax401k: 24500,
    });
    expect(Math.round(snap.socialSecurityTax)).toBe(Math.round(184500 * 0.062));
    expect(Math.round(snap.additionalMedicareTax)).toBe(
      Math.round(50000 * 0.009),
    );
  });

  it("includes uncapped 1.3% California SDI in 2026", () => {
    const snap = calculateStateSnapshot({
      ...baseInput,
      stateCode: "CA",
      baseSalary: 200000,
      annualBonusRsu: 100000,
    });
    expect(Math.round(snap.totalMandatoryPayrollTax)).toBe(
      Math.round(300000 * 0.013),
    );
  });

  it("includes uncapped 0.58% WA Cares tax in Washington despite 0% income tax", () => {
    const snap = calculateStateSnapshot({
      ...baseInput,
      stateCode: "WA",
      baseSalary: 200000,
    });
    expect(snap.stateIncomeTax).toBe(0);
    expect(Math.round(snap.totalMandatoryPayrollTax)).toBe(
      Math.round(200000 * 0.0058),
    );
  });

  it("caps NJ employee FLI/TDI ($171,100) and SUI ($44,800) properly", () => {
    const snap = calculateStateSnapshot({
      ...baseInput,
      stateCode: "NJ",
      baseSalary: 300000,
    });
    const expected = 171100 * 0.0042 + 44800 * 0.00425; // $718.62 + $190.40 = $909.02
    expect(snap.totalMandatoryPayrollTax).toBeCloseTo(expected, 2);
  });

  it("applies NYC local resident income tax only when toggled on", () => {
    const nyNoCity = calculateStateSnapshot({
      ...baseInput,
      stateCode: "NY",
      includeLocalCityTax: false,
    });
    const nyWithCity = calculateStateSnapshot({
      ...baseInput,
      stateCode: "NY",
      includeLocalCityTax: true,
    });
    expect(nyNoCity.localCityTax).toBe(0);
    expect(nyWithCity.localCityTax).toBeGreaterThan(4500);
    expect(nyWithCity.totalAllTaxes - nyNoCity.totalAllTaxes).toBeCloseTo(
      nyWithCity.localCityTax,
      2,
    );
  });

  it("respects Pennsylvania rule that employee 401(k) does not reduce PA state taxable income", () => {
    const paWith401k = calculateStateSnapshot({
      ...baseInput,
      stateCode: "PA",
      baseSalary: 100000,
      preTax401k: 20000,
    });
    expect(Math.round(paWith401k.stateIncomeTax)).toBe(3070); // 3.07% of full $100k
  });

  it("exposes the RSU 22% federal supplemental withholding gap for high earners", () => {
    const snap = calculateStateSnapshot({
      ...baseInput,
      stateCode: "CA",
      baseSalary: 220000,
      annualBonusRsu: 100000,
      preTax401k: 24500,
    });
    // Base taxable = 220,000 - 24,500 - 16,100 = 179,400
    // +100k RSU spans 24% ($22,375 = $5,370), 32% ($54,450 = $17,424), 35% ($23,175 = $8,111.25)
    // Total actual federal tax on $100k RSU = $30,905.25 vs. $22,000 withheld -> $8,905.25 gap
    expect(snap.rsuDefaultFederalWithheld).toBe(22000);
    expect(snap.rsuActualFederalTax).toBeCloseTo(30905.25, 2);
    expect(snap.rsuFederalWithholdingGap).toBeCloseTo(8905.25, 2);
  });

  it("shows Texas property tax + homeowners insurance burden when buying vs renting", () => {
    const txRent = calculateStateSnapshot({
      ...baseInput,
      stateCode: "TX",
      housingMode: "rent",
    });
    const txBuy = calculateStateSnapshot({
      ...baseInput,
      stateCode: "TX",
      housingMode: "buy",
      customHomePrice: 500000,
    });
    expect(txRent.monthlyPropertyTax).toBe(0);
    expect(txBuy.monthlyPropertyTax).toBeCloseTo((500000 * 0.014) / 12, 2);
    expect(txBuy.monthlyHomeInsurance).toBeCloseTo(5100 / 12, 2);
    expect(txBuy.monthlyHousingTotal).toBeGreaterThan(txRent.monthlyHousingTotal);
  });

  it("compares California vs Texas and keeps non-housing scaling strictly separate from 401(k)", () => {
    const comp = compareRelocation(
      { ...baseInput, stateCode: "CA", housingMode: "rent" },
      { ...baseInput, stateCode: "TX", housingMode: "rent" },
    );
    expect(comp.annualTaxSavings).toBeGreaterThan(9000);
    expect(comp.monthlyCashSurplusDelta).toBeGreaterThan(1500);
    // Non-housing delta reflects ONLY BEA RPP (111.3 vs 97.1) on baseline $2,000
    expect(comp.monthlyNonHousingSavings).toBeCloseTo(
      2000 * ((111.3 - 97.1) / 100),
      2,
    );
  });

  it("computes standard 30-year mortgage P&I accurately", () => {
    const pi = calculateMonthlyMortgagePI(400000, 6.5, 30);
    expect(Math.round(pi)).toBe(2528);
  });
});
