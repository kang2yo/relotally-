import { FEDERAL_2026, type FilingStatus, type TaxBracket } from "@/data/federal2026";
import { getStateByCode, type StateProfile } from "@/data/states";

export type HousingMode = "rent" | "buy";

export interface RelocationInput {
  stateCode: string;
  filingStatus: FilingStatus;
  baseSalary: number;
  annualBonusRsu: number;
  preTax401k: number;
  includeLocalCityTax: boolean;
  housingMode: HousingMode;
  /** Optional custom monthly rent override; falls back to state Census ACS median gross rent */
  customMonthlyRent?: number;
  /** Optional custom home purchase price override; falls back to state Census ACS median home value */
  customHomePrice?: number;
  downPaymentPercent: number;
  mortgageRatePercent: number;
  /** Non-housing monthly spending at U.S. national average (BEA RPP = 100), scaled only by state RPP */
  baselineNonHousingMonthly: number;
}

export interface MandatoryPayrollLine {
  name: string;
  amount: number;
}

export interface StateFinancialSnapshot {
  state: StateProfile;
  totalGrossIncome: number;
  preTax401k: number;
  federalTaxableIncome: number;
  federalIncomeTax: number;
  federalMarginalRate: number;
  socialSecurityTax: number;
  medicareTax: number;
  additionalMedicareTax: number;
  totalFicaTax: number;
  stateTaxableIncome: number;
  stateIncomeTax: number;
  stateSurchargeTax: number;
  localCityTax: number;
  mandatoryPayrollLines: MandatoryPayrollLine[];
  totalMandatoryPayrollTax: number;
  totalAllTaxes: number;
  effectiveTotalTaxRate: number;
  annualTakeHomeCash: number;
  monthlyTakeHomeCash: number;
  // Housing breakdown
  housingMode: HousingMode;
  homePriceUsed: number;
  monthlyRentUsed: number;
  monthlyMortgagePI: number;
  monthlyPropertyTax: number;
  monthlyHomeInsurance: number;
  monthlyHousingTotal: number;
  // Local non-housing living cost (BEA RPP scaled; 401k & savings are NOT scaled)
  monthlyNonHousingLiving: number;
  // Bottom line: True Monthly Net Savings
  monthlyCashSurplus: number;
  annualCashSurplus: number;
  monthlyTotalWealthBuilt: number;
  // RSU / Bonus 22% withholding trap metrics
  rsuActualFederalTax: number;
  rsuDefaultFederalWithheld: number;
  rsuFederalWithholdingGap: number;
  rsuActualStateAndLocalTax: number;
}

export interface RelocationComparison {
  origin: StateFinancialSnapshot;
  destination: StateFinancialSnapshot;
  /** Positive means destination leaves MORE monthly cash surplus in your pocket */
  monthlyCashSurplusDelta: number;
  annualCashSurplusDelta: number;
  /** Positive means destination has LOWER total annual taxes (you save tax dollars) */
  annualTaxSavings: number;
  /** Positive means destination has LOWER monthly housing (including property tax & insurance) */
  monthlyHousingSavings: number;
  /** Positive means destination has LOWER monthly property tax + insurance */
  monthlyHiddenHomeCostSavings: number;
  monthlyNonHousingSavings: number;
}

export function calculateProgressiveTax(
  taxableIncome: number,
  brackets: TaxBracket[],
): { tax: number; marginalRate: number } {
  if (taxableIncome <= 0 || brackets.length === 0) {
    return { tax: 0, marginalRate: brackets[0]?.rate ?? 0 };
  }

  let tax = 0;
  let prevCap = 0;
  let marginalRate = brackets[0].rate;

  for (const bracket of brackets) {
    if (taxableIncome <= prevCap) break;
    const upper = Math.min(taxableIncome, bracket.upTo);
    const slice = Math.max(0, upper - prevCap);
    tax += slice * bracket.rate;
    marginalRate = bracket.rate;
    prevCap = bracket.upTo;
  }

  return { tax, marginalRate };
}

export function calculateMonthlyMortgagePI(
  principal: number,
  annualRatePercent: number,
  termYears = 30,
): number {
  if (principal <= 0) return 0;
  const n = termYears * 12;
  const monthlyRate = annualRatePercent / 100 / 12;
  if (monthlyRate <= 0) return principal / n;
  const factor = Math.pow(1 + monthlyRate, n);
  return (principal * (monthlyRate * factor)) / (factor - 1);
}

function computeStateAndLocalIncomeTax(
  state: StateProfile,
  totalGrossIncome: number,
  preTax401k: number,
  filingStatus: FilingStatus,
  includeLocalCityTax: boolean,
): {
  stateTaxableIncome: number;
  stateIncomeTax: number;
  stateSurchargeTax: number;
  localCityTax: number;
} {
  if (state.taxType === "none") {
    return {
      stateTaxableIncome: 0,
      stateIncomeTax: 0,
      stateSurchargeTax: 0,
      localCityTax: 0,
    };
  }

  // Pennsylvania statutory rule: employee 401(k) contributions are NOT deductible from PA state taxable income
  const stateAgi =
    state.code === "PA"
      ? Math.max(0, totalGrossIncome)
      : Math.max(0, totalGrossIncome - preTax401k);

  const stateStdDed = state.standardDeduction[filingStatus];
  const stateTaxableIncome = Math.max(0, stateAgi - stateStdDed);

  let stateIncomeTax = 0;
  if (state.taxType === "flat" && state.flatRate) {
    const exempt = state.flatTaxExemptThreshold ?? 0;
    stateIncomeTax = Math.max(0, stateTaxableIncome - exempt) * state.flatRate;
  } else if (state.taxType === "progressive" && state.brackets) {
    stateIncomeTax = calculateProgressiveTax(
      stateTaxableIncome,
      state.brackets[filingStatus],
    ).tax;
  }

  let stateSurchargeTax = 0;
  if (state.surcharge && stateTaxableIncome > state.surcharge.threshold) {
    stateSurchargeTax =
      (stateTaxableIncome - state.surcharge.threshold) * state.surcharge.rate;
  }

  let localCityTax = 0;
  if (includeLocalCityTax && state.localCityTax) {
    localCityTax = calculateProgressiveTax(
      stateTaxableIncome,
      state.localCityTax.brackets[filingStatus],
    ).tax;
  }

  return {
    stateTaxableIncome,
    stateIncomeTax,
    stateSurchargeTax,
    localCityTax,
  };
}

export function calculateStateSnapshot(
  input: RelocationInput,
): StateFinancialSnapshot {
  const state = getStateByCode(input.stateCode);
  const baseSalary = Math.max(0, input.baseSalary);
  const annualBonusRsu = Math.max(0, input.annualBonusRsu);
  const totalGrossIncome = baseSalary + annualBonusRsu;
  const maxAllowed401k =
    FEDERAL_2026.retirementLimits.employee401kLimit +
    FEDERAL_2026.retirementLimits.catchUp50Plus;
  const preTax401k = Math.min(
    Math.max(0, input.preTax401k),
    maxAllowed401k,
    totalGrossIncome,
  );

  // 1. Federal income tax (2026 IRS Rev. Proc. 2025-32)
  const federalStdDed = FEDERAL_2026.standardDeduction[input.filingStatus];
  const federalTaxableIncome = Math.max(
    0,
    totalGrossIncome - preTax401k - federalStdDed,
  );
  const federalResult = calculateProgressiveTax(
    federalTaxableIncome,
    FEDERAL_2026.brackets[input.filingStatus],
  );
  const federalIncomeTax = federalResult.tax;
  const federalMarginalRate = federalResult.marginalRate;

  // 2. FICA taxes (401k deferrals do NOT reduce FICA wages)
  const socialSecurityTax =
    Math.min(totalGrossIncome, FEDERAL_2026.fica.socialSecurityWageBase) *
    FEDERAL_2026.fica.socialSecurityRate;
  const medicareTax = totalGrossIncome * FEDERAL_2026.fica.medicareRate;
  const addlMedThreshold =
    FEDERAL_2026.fica.additionalMedicareThreshold[input.filingStatus];
  const additionalMedicareTax =
    Math.max(0, totalGrossIncome - addlMedThreshold) *
    FEDERAL_2026.fica.additionalMedicareRate;
  const totalFicaTax = socialSecurityTax + medicareTax + additionalMedicareTax;

  // 3. State + local city income taxes
  const stateTaxBreakdown = computeStateAndLocalIncomeTax(
    state,
    totalGrossIncome,
    preTax401k,
    input.filingStatus,
    input.includeLocalCityTax,
  );

  // 4. Mandatory employee state payroll taxes (e.g., CA SDI 1.3%, WA Cares 0.58%, NJ FLI/TDI/SUI)
  const mandatoryPayrollLines: MandatoryPayrollLine[] =
    state.mandatoryPayrollTaxes.map((pt) => ({
      name: pt.name,
      amount: Math.min(totalGrossIncome, pt.wageCap) * pt.rate,
    }));
  const totalMandatoryPayrollTax = mandatoryPayrollLines.reduce(
    (sum, item) => sum + item.amount,
    0,
  );

  const totalAllTaxes =
    federalIncomeTax +
    totalFicaTax +
    stateTaxBreakdown.stateIncomeTax +
    stateTaxBreakdown.stateSurchargeTax +
    stateTaxBreakdown.localCityTax +
    totalMandatoryPayrollTax;

  const effectiveTotalTaxRate =
    totalGrossIncome > 0 ? totalAllTaxes / totalGrossIncome : 0;

  const annualTakeHomeCash = Math.max(
    0,
    totalGrossIncome - preTax401k - totalAllTaxes,
  );
  const monthlyTakeHomeCash = annualTakeHomeCash / 12;

  // 5. Housing cost (Rent vs. Buy with effective property tax + state homeowners insurance)
  const homePriceUsed =
    input.customHomePrice && input.customHomePrice > 0
      ? input.customHomePrice
      : state.medianHomeValue;
  const monthlyRentUsed =
    input.customMonthlyRent && input.customMonthlyRent > 0
      ? input.customMonthlyRent
      : state.medianGrossRentMonthly;

  let monthlyMortgagePI = 0;
  let monthlyPropertyTax = 0;
  let monthlyHomeInsurance = 0;
  let monthlyHousingTotal = 0;

  if (input.housingMode === "rent") {
    monthlyHousingTotal = monthlyRentUsed;
  } else {
    const downPaymentFrac = Math.min(Math.max(input.downPaymentPercent, 0), 100) / 100;
    const loanPrincipal = homePriceUsed * (1 - downPaymentFrac);
    monthlyMortgagePI = calculateMonthlyMortgagePI(
      loanPrincipal,
      input.mortgageRatePercent,
      30,
    );
    monthlyPropertyTax = (homePriceUsed * state.effectivePropertyTaxRate) / 12;
    monthlyHomeInsurance = state.avgHomeInsuranceAnnual / 12;
    monthlyHousingTotal =
      monthlyMortgagePI + monthlyPropertyTax + monthlyHomeInsurance;
  }

  // 6. Non-housing local living cost (ONLY non-housing living expenses scale with BEA RPP; 401k & savings do NOT)
  const monthlyNonHousingLiving =
    Math.max(0, input.baselineNonHousingMonthly) * (state.beaRppIndex / 100);

  // 7. True Monthly Net Savings (what actually stays in your bank account)
  const monthlyCashSurplus =
    monthlyTakeHomeCash - monthlyHousingTotal - monthlyNonHousingLiving;
  const annualCashSurplus = monthlyCashSurplus * 12;
  const monthlyTotalWealthBuilt = monthlyCashSurplus + preTax401k / 12;

  // 8. RSU / Bonus 22% Supplemental Withholding Gap
  let rsuActualFederalTax = 0;
  let rsuDefaultFederalWithheld = 0;
  let rsuFederalWithholdingGap = 0;
  let rsuActualStateAndLocalTax = 0;

  if (annualBonusRsu > 0) {
    const baseOnlyFedTaxable = Math.max(
      0,
      baseSalary - preTax401k - federalStdDed,
    );
    const baseOnlyFedTax = calculateProgressiveTax(
      baseOnlyFedTaxable,
      FEDERAL_2026.brackets[input.filingStatus],
    ).tax;
    rsuActualFederalTax = Math.max(0, federalIncomeTax - baseOnlyFedTax);

    const { standardRate, overOneMillionRate, threshold } =
      FEDERAL_2026.supplementalWithholding;
    rsuDefaultFederalWithheld =
      annualBonusRsu <= threshold
        ? annualBonusRsu * standardRate
        : threshold * standardRate +
          (annualBonusRsu - threshold) * overOneMillionRate;

    rsuFederalWithholdingGap = rsuActualFederalTax - rsuDefaultFederalWithheld;

    const baseOnlyState = computeStateAndLocalIncomeTax(
      state,
      baseSalary,
      preTax401k,
      input.filingStatus,
      input.includeLocalCityTax,
    );
    const totalStateAndLocal =
      stateTaxBreakdown.stateIncomeTax +
      stateTaxBreakdown.stateSurchargeTax +
      stateTaxBreakdown.localCityTax;
    const baseStateAndLocal =
      baseOnlyState.stateIncomeTax +
      baseOnlyState.stateSurchargeTax +
      baseOnlyState.localCityTax;
    const baseOnlyMandatory = state.mandatoryPayrollTaxes.reduce(
      (sum, pt) => sum + Math.min(baseSalary, pt.wageCap) * pt.rate,
      0,
    );
    rsuActualStateAndLocalTax = Math.max(
      0,
      totalStateAndLocal -
        baseStateAndLocal +
        (totalMandatoryPayrollTax - baseOnlyMandatory),
    );
  }

  return {
    state,
    totalGrossIncome,
    preTax401k,
    federalTaxableIncome,
    federalIncomeTax,
    federalMarginalRate,
    socialSecurityTax,
    medicareTax,
    additionalMedicareTax,
    totalFicaTax,
    stateTaxableIncome: stateTaxBreakdown.stateTaxableIncome,
    stateIncomeTax: stateTaxBreakdown.stateIncomeTax,
    stateSurchargeTax: stateTaxBreakdown.stateSurchargeTax,
    localCityTax: stateTaxBreakdown.localCityTax,
    mandatoryPayrollLines,
    totalMandatoryPayrollTax,
    totalAllTaxes,
    effectiveTotalTaxRate,
    annualTakeHomeCash,
    monthlyTakeHomeCash,
    housingMode: input.housingMode,
    homePriceUsed,
    monthlyRentUsed,
    monthlyMortgagePI,
    monthlyPropertyTax,
    monthlyHomeInsurance,
    monthlyHousingTotal,
    monthlyNonHousingLiving,
    monthlyCashSurplus,
    annualCashSurplus,
    monthlyTotalWealthBuilt,
    rsuActualFederalTax,
    rsuDefaultFederalWithheld,
    rsuFederalWithholdingGap,
    rsuActualStateAndLocalTax,
  };
}

export function compareRelocation(
  originInput: RelocationInput,
  destinationInput: RelocationInput,
): RelocationComparison {
  const origin = calculateStateSnapshot(originInput);
  const destination = calculateStateSnapshot(destinationInput);

  const monthlyCashSurplusDelta =
    destination.monthlyCashSurplus - origin.monthlyCashSurplus;
  const annualCashSurplusDelta = monthlyCashSurplusDelta * 12;
  const annualTaxSavings = origin.totalAllTaxes - destination.totalAllTaxes;
  const monthlyHousingSavings =
    origin.monthlyHousingTotal - destination.monthlyHousingTotal;
  const monthlyHiddenHomeCostSavings =
    origin.monthlyPropertyTax +
    origin.monthlyHomeInsurance -
    (destination.monthlyPropertyTax + destination.monthlyHomeInsurance);
  const monthlyNonHousingSavings =
    origin.monthlyNonHousingLiving - destination.monthlyNonHousingLiving;

  return {
    origin,
    destination,
    monthlyCashSurplusDelta,
    annualCashSurplusDelta,
    annualTaxSavings,
    monthlyHousingSavings,
    monthlyHiddenHomeCostSavings,
    monthlyNonHousingSavings,
  };
}
