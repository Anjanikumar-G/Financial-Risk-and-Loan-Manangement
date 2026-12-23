import type {
  CreditCategory,
  CustomerDocument,
  CustomerFinancialProfile,
  EligibilityBreakdown,
  FraudAlert,
  FraudStatus,
  LoanApplication,
  LoanType,
  RepaymentHistory,
  RiskBreakdown,
  RiskLevel,
} from '../types/banking';

export const LOAN_ANNUAL_RATES: Record<LoanType, number> = {
  'Home Loan': 8.65,
  'Vehicle Loan': 9.4,
  'Education Loan': 9.1,
  'Business Loan': 12.25,
  'Personal Loan': 13.5,
};

export function formatINR(amount: number, compact = false): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  if (compact) {
    if (safe >= 10000000) return `₹${(safe / 10000000).toFixed(2)}Cr`;
    if (safe >= 100000) return `₹${(safe / 100000).toFixed(2)}L`;
    if (safe >= 1000) return `₹${(safe / 1000).toFixed(1)}k`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(safe);
}

export function getCreditScoreCategory(score: number): CreditCategory {
  if (score >= 800) return 'Excellent';
  if (score >= 750) return 'Very Good';
  if (score >= 650) return 'Good';
  if (score >= 550) return 'Average';
  return 'Poor';
}

export function simulateCreditScore(params: {
  baseScore: number;
  creditCardUtilization: number;
  existingActiveLoans: number;
  missedPayments12m: number;
  loanDefaults: number;
}): { score: number; category: CreditCategory; factors: { label: string; impact: string }[] } {
  let delta = 0;
  const factors: { label: string; impact: string }[] = [];

  if (params.creditCardUtilization <= 25) {
    delta += 18;
    factors.push({ label: 'Credit utilization under 25%', impact: '+18 pts' });
  } else if (params.creditCardUtilization <= 45) {
    delta -= 10;
    factors.push({ label: 'Moderate card utilization (26–45%)', impact: '-10 pts' });
  } else if (params.creditCardUtilization <= 70) {
    delta -= 38;
    factors.push({ label: 'Elevated card utilization (46–70%)', impact: '-38 pts' });
  } else {
    delta -= 72;
    factors.push({ label: 'High card utilization above 70%', impact: '-72 pts' });
  }

  if (params.existingActiveLoans <= 1) {
    delta += 12;
    factors.push({ label: 'Low active loan exposure', impact: '+12 pts' });
  } else if (params.existingActiveLoans === 2) {
    factors.push({ label: 'Manageable active loans (2)', impact: '0 pts' });
  } else {
    const pen = (params.existingActiveLoans - 2) * 24;
    delta -= pen;
    factors.push({ label: `${params.existingActiveLoans} active credit lines`, impact: `-${pen} pts` });
  }

  if (params.missedPayments12m > 0) {
    const pen = params.missedPayments12m * 35;
    delta -= pen;
    factors.push({ label: `${params.missedPayments12m} missed EMI(s) in 12 months`, impact: `-${pen} pts` });
  } else {
    delta += 15;
    factors.push({ label: 'Zero missed EMIs in 12 months', impact: '+15 pts' });
  }

  if (params.loanDefaults > 0) {
    const pen = params.loanDefaults * 95;
    delta -= pen;
    factors.push({ label: `${params.loanDefaults} historical loan default(s)`, impact: `-${pen} pts` });
  }

  const score = Math.max(300, Math.min(900, Math.round(params.baseScore + delta)));
  return { score, category: getCreditScoreCategory(score), factors };
}

export function calculateMonthlyEmi(principal: number, annualRatePct: number, tenureMonths: number): number {
  if (principal <= 0 || tenureMonths <= 0) return 0;
  const r = annualRatePct / 12 / 100;
  if (r === 0) return Math.round(principal / tenureMonths);
  const factor = Math.pow(1 + r, tenureMonths);
  return Math.round((principal * r * factor) / (factor - 1));
}

export function evaluateLoanEligibility(input: {
  creditScore: number;
  monthlyIncome: number;
  existingActiveLoans: number;
  existingEmi: number;
  repaymentHistory: RepaymentHistory;
  employmentYears: number;
  loanAmount: number;
  tenureMonths: number;
  loanType: LoanType;
}): EligibilityBreakdown {
  const rate = LOAN_ANNUAL_RATES[input.loanType];
  const estimatedEmi = calculateMonthlyEmi(input.loanAmount, rate, input.tenureMonths);
  const dtiRatio = input.monthlyIncome > 0
    ? Number((((input.existingEmi + estimatedEmi) / input.monthlyIncome) * 100).toFixed(1))
    : 100;

  const checks = [
    {
      label: 'Credit Score',
      required: '≥ 750',
      actual: `${input.creditScore} (${getCreditScoreCategory(input.creditScore)})`,
      passed: input.creditScore >= 750,
    },
    {
      label: 'Monthly Income',
      required: '≥ ₹50,000',
      actual: formatINR(input.monthlyIncome),
      passed: input.monthlyIncome >= 50000,
    },
    {
      label: 'Existing Active Loans',
      required: '≤ 2',
      actual: `${input.existingActiveLoans}`,
      passed: input.existingActiveLoans <= 2,
    },
    {
      label: 'Repayment History',
      required: 'Good',
      actual: input.repaymentHistory,
      passed: input.repaymentHistory === 'Good',
    },
    {
      label: 'Debt-to-Income Ratio',
      required: '≤ 50%',
      actual: `${dtiRatio}%`,
      passed: dtiRatio <= 50,
    },
  ];

  const passedCount = checks.filter((c) => c.passed).length;
  const maxEmiCapacity = Math.max(0, input.monthlyIncome * 0.5 - input.existingEmi);
  const monthlyRate = rate / 12 / 100;
  const factor = Math.pow(1 + monthlyRate, input.tenureMonths);
  const maxEligibleAmount = maxEmiCapacity > 0 && monthlyRate > 0
    ? Math.round((maxEmiCapacity * (factor - 1)) / (monthlyRate * factor))
    : 0;

  let label: EligibilityBreakdown['label'];
  if (passedCount === checks.length) {
    label = 'Eligible for Further Review';
  } else if (passedCount >= 3 && input.creditScore >= 650 && input.monthlyIncome >= 35000) {
    label = 'Conditional Review';
  } else {
    label = 'Not Eligible';
  }

  const failedNames = checks.filter((c) => !c.passed).map((c) => c.label);
  const explanation = failedNames.length === 0
    ? `Applicant satisfies all Rainbow Bank policy thresholds including ${input.creditScore} credit score, ${formatINR(input.monthlyIncome)} monthly income, and ${dtiRatio}% projected DTI.`
    : `Applicant missed ${failedNames.length} standard threshold(s): ${failedNames.join(', ')}. Projected EMI is ${formatINR(estimatedEmi)}/mo (${dtiRatio}% DTI).`;

  return {
    eligible: label === 'Eligible for Further Review',
    label,
    dtiRatio,
    estimatedEmi,
    maxEligibleAmount,
    checks,
    explanation,
  };
}

export function calculateRiskAssessment(input: {
  creditScore: number;
  monthlyIncome: number;
  dtiRatio: number;
  existingActiveLoans: number;
  employmentYears: number;
  repaymentHistory: RepaymentHistory;
  loanDefaults: number;
}): RiskBreakdown {
  const creditRisk = input.creditScore >= 800 ? 8 : input.creditScore >= 750 ? 18 : input.creditScore >= 650 ? 42 : input.creditScore >= 550 ? 68 : 90;
  const incomeRisk = input.monthlyIncome >= 120000 ? 10 : input.monthlyIncome >= 75000 ? 22 : input.monthlyIncome >= 50000 ? 36 : 68;
  const debtRisk = input.dtiRatio <= 25 ? 10 : input.dtiRatio <= 40 ? 26 : input.dtiRatio <= 55 ? 56 : 86;
  const employmentRisk = input.employmentYears >= 5 ? 12 : input.employmentYears >= 2 ? 28 : 58;
  const behaviorRisk = input.loanDefaults > 0 ? 92 : input.repaymentHistory === 'Good' ? 14 : input.repaymentHistory === 'Fair' ? 48 : 82;

  const score = Math.max(
    0,
    Math.min(
      100,
      Math.round(creditRisk * 0.28 + debtRisk * 0.24 + behaviorRisk * 0.22 + incomeRisk * 0.14 + employmentRisk * 0.12)
    )
  );

  let level: RiskLevel;
  if (score <= 25) level = 'LOW RISK';
  else if (score <= 50) level = 'MEDIUM RISK';
  else if (score <= 75) level = 'HIGH RISK';
  else level = 'CRITICAL RISK';

  const recommendation =
    level === 'LOW RISK'
      ? 'Proceed to standard analyst sign-off and automated sanction letter dispatch.'
      : level === 'MEDIUM RISK'
        ? 'Request 6 months of salary bank credits and verify active loan closure letters.'
        : level === 'HIGH RISK'
          ? 'Apply co-applicant requirement or reduce principal to keep DTI below 40%.'
          : 'Escalate immediately to senior credit committee; hold automated disbursement.';

  return {
    score,
    level,
    factors: [
      { name: 'Credit History', score: creditRisk, weight: '28%', note: `Bureau score ${input.creditScore}` },
      { name: 'Existing Debt (DTI)', score: debtRisk, weight: '24%', note: `${input.dtiRatio}% monthly obligation ratio` },
      { name: 'Financial Behavior', score: behaviorRisk, weight: '22%', note: `${input.repaymentHistory} history · ${input.loanDefaults} default(s)` },
      { name: 'Income Stability', score: incomeRisk, weight: '14%', note: `${formatINR(input.monthlyIncome)}/month declared` },
      { name: 'Employment Tenure', score: employmentRisk, weight: '12%', note: `${input.employmentYears} years experience` },
    ],
    recommendation,
    summary: `Weighted assessment places this profile at ${score}/100 (${level}), primarily driven by ${creditRisk >= debtRisk ? 'credit bureau profile' : 'debt-to-income ratio'}.`,
  };
}

export function getFraudStatus(score: number): FraudStatus {
  if (score <= 20) return 'Safe';
  if (score <= 50) return 'Suspicious';
  return 'Fraud Risk';
}

export function calculateFraudScore(indicators: {
  fakeDocument: boolean;
  duplicatePan: boolean;
  multipleApplications: boolean;
  suspiciousTransactions: boolean;
  identityMismatch: boolean;
}): { score: number; status: FraudStatus } {
  let score = 4;
  if (indicators.fakeDocument) score += 34;
  if (indicators.duplicatePan) score += 28;
  if (indicators.multipleApplications) score += 16;
  if (indicators.suspiciousTransactions) score += 18;
  if (indicators.identityMismatch) score += 22;
  const clamped = Math.min(100, score);
  return { score: clamped, status: getFraudStatus(clamped) };
}

export function generateLoanId(existingIds: string[]): string {
  const year = 2026;
  let maxNum = 1040;
  for (const id of existingIds) {
    const match = id.match(/LN-\d{4}-(\d+)/);
    if (match) {
      const parsed = Number.parseInt(match[1], 10);
      if (parsed > maxNum) maxNum = parsed;
    }
  }
  return `LN-${year}-${maxNum + 1}`;
}

export function computeDashboardMetrics(
  customers: CustomerFinancialProfile[],
  applications: LoanApplication[],
  fraudAlerts: FraudAlert[]
) {
  const totalCustomers = customers.length;
  const approvedLoans = applications.filter((a) => a.status === 'Approved').length;
  const rejectedLoans = applications.filter((a) => a.status === 'Rejected').length;
  const pendingApplications = applications.filter(
    (a) => a.status === 'Pending Review' || a.status === 'Eligible for Review' || a.status === 'Docs Required' || a.status === 'Escalated'
  ).length;
  const highRiskCustomers = applications.filter((a) => a.riskLevel === 'HIGH RISK' || a.riskLevel === 'CRITICAL RISK').length;
  const averageCreditScore = totalCustomers
    ? Math.round(customers.reduce((acc, c) => acc + c.creditScore, 0) / totalCustomers)
    : 0;
  const openFraudCases = fraudAlerts.filter((f) => f.status !== 'Cleared').length;
  const totalLoanVolume = applications.reduce((acc, a) => acc + a.amount, 0);
  const approvalRate = applications.length > 0
    ? Math.round((approvedLoans / Math.max(1, approvedLoans + rejectedLoans)) * 100)
    : 0;

  return {
    totalCustomers,
    approvedLoans,
    rejectedLoans,
    pendingApplications,
    highRiskCustomers,
    averageCreditScore,
    openFraudCases,
    totalLoanVolume,
    approvalRate,
  };
}

export function generateAssistantResponse(
  query: string,
  customer: CustomerFinancialProfile | undefined,
  applications: LoanApplication[],
  documents: CustomerDocument[],
  fraudAlerts: FraudAlert[]
): string {
  const lower = query.toLowerCase();

  if (lower.includes('policy') || lower.includes('criteria') || lower.includes('eligibility rule')) {
    return [
      'Rainbow Bank Standard Loan Eligibility Policy:',
      '• Credit Score ≥ 750 (Very Good / Excellent band)',
      '• Verified Monthly Income ≥ ₹50,000',
      '• Existing Active Loans ≤ 2',
      '• Repayment History = Good with zero active defaults',
      '• Projected Debt-to-Income (DTI) ratio ≤ 50%',
      '',
      'Applications missing 1–2 criteria with score ≥ 650 move to Conditional Review; scores below 550 or Fraud Score > 50 escalate automatically.',
    ].join('\n');
  }

  if (!customer) {
    return `Currently tracking ${applications.length} loan applications and ${fraudAlerts.filter((f) => f.status !== 'Cleared').length} open fraud alerts. Select a specific customer in the context dropdown to generate an applicant-level credit, risk, or document review.`;
  }

  const custApps = applications.filter((a) => a.customerId === customer.id);
  const latestApp = custApps[0];
  const custDocs = documents.filter((d) => d.customerId === customer.id);
  const missingDocs = custDocs.filter((d) => d.status === 'Missing' || d.status === 'Pending OCR');
  const mismatches = custDocs.filter((d) => d.status === 'Mismatch Detected');
  const custAlerts = fraudAlerts.filter((f) => f.customerId === customer.id && f.status !== 'Cleared');

  if (lower.includes('missing') || lower.includes('document') || lower.includes('ocr')) {
    if (missingDocs.length === 0 && mismatches.length === 0) {
      return `${customer.name}'s document file is complete: all ${custDocs.length} uploaded records (PAN, Aadhaar, Salary Slip, Bank Statement) passed OCR verification without mismatches.`;
    }
    const lines = [`Document Audit for ${customer.name} (${customer.pan}):`];
    if (missingDocs.length > 0) {
      lines.push(`• Missing / Pending OCR: ${missingDocs.map((d) => `${d.type} (${d.status})`).join(', ')}`);
    }
    if (mismatches.length > 0) {
      lines.push(`• Discrepancies detected: ${mismatches.map((d) => `${d.type} — declared "${d.declaredValue}" vs extracted "${d.extractedValue}"`).join('; ')}`);
    }
    lines.push('Recommended action: Trigger automated reminder email to customer before sanction.');
    return lines.join('\n');
  }

  if (lower.includes('high risk') || lower.includes('risk')) {
    const risk = calculateRiskAssessment({
      creditScore: customer.creditScore,
      monthlyIncome: customer.monthlyIncome,
      dtiRatio: latestApp ? latestApp.dtiRatio : Math.round((customer.existingEmi / Math.max(1, customer.monthlyIncome)) * 100),
      existingActiveLoans: customer.existingActiveLoans,
      employmentYears: customer.experienceYears,
      repaymentHistory: customer.repaymentHistory,
      loanDefaults: customer.loanDefaults,
    });
    return [
      `Risk Assessment — ${customer.name}: ${risk.score}/100 (${risk.level})`,
      ...risk.factors.map((f) => `• ${f.name}: ${f.score}/100 (${f.weight} weight) — ${f.note}`),
      '',
      `Recommendation: ${risk.recommendation}`,
    ].join('\n');
  }

  if (lower.includes('repayment') || lower.includes('credit')) {
    const cat = getCreditScoreCategory(customer.creditScore);
    return [
      `Repayment & Credit Summary — ${customer.name}:`,
      `• Bureau Score: ${customer.creditScore} (${cat})`,
      `• Repayment History: ${customer.repaymentHistory} · Missed EMIs (12m): ${customer.missedPayments12m} · Defaults: ${customer.loanDefaults}`,
      `• Credit Card Utilization: ${customer.creditCardUtilization}%`,
      `• Existing Obligations: ${customer.existingActiveLoans} active loan(s) totaling ${formatINR(customer.existingEmi)}/month`,
    ].join('\n');
  }

  const lines = [
    `Application Intelligence — ${customer.name} (${customer.companyName}, ${customer.jobRole})`,
    `• Monthly Income: ${formatINR(customer.monthlyIncome)} · Balance: ${formatINR(customer.currentBalance)} at ${customer.bankName}`,
    `• Credit Score: ${customer.creditScore} (${getCreditScoreCategory(customer.creditScore)}) · Active Loans: ${customer.existingActiveLoans}`,
  ];

  if (latestApp) {
    lines.push(
      `• Active Request: ${latestApp.id} — ${latestApp.loanType} for ${formatINR(latestApp.amount)} (${latestApp.tenureMonths}m)`,
      `• Status: ${latestApp.status} · Eligibility: ${latestApp.eligibilityResult} · DTI: ${latestApp.dtiRatio}%`,
      `• Risk: ${latestApp.riskScore}/100 (${latestApp.riskLevel}) · Fraud: ${latestApp.fraudScore}/100 (${latestApp.fraudStatus})`
    );
  }
  if (custAlerts.length > 0) {
    lines.push(`• Open Fraud Alert: ${custAlerts.map((a) => `${a.indicator} (${a.severity})`).join(', ')}`);
  }
  if (missingDocs.length > 0) {
    lines.push(`• Pending Documents: ${missingDocs.map((d) => d.type).join(', ')}`);
  }
  return lines.join('\n');
}
