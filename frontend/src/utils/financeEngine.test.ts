import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateFraudScore,
  calculateMonthlyEmi,
  calculateRiskAssessment,
  evaluateLoanEligibility,
  formatINR,
  generateLoanId,
  getCreditScoreCategory,
  getFraudStatus,
  simulateCreditScore,
} from './financeEngine';

test('getCreditScoreCategory maps all five score bands accurately', () => {
  assert.equal(getCreditScoreCategory(842), 'Excellent');
  assert.equal(getCreditScoreCategory(770), 'Very Good');
  assert.equal(getCreditScoreCategory(690), 'Good');
  assert.equal(getCreditScoreCategory(590), 'Average');
  assert.equal(getCreditScoreCategory(510), 'Poor');
});

test('evaluateLoanEligibility approves compliant applicants per Rainbow Bank rules', () => {
  const result = evaluateLoanEligibility({
    creditScore: 785,
    monthlyIncome: 120000,
    existingActiveLoans: 1,
    existingEmi: 12000,
    repaymentHistory: 'Good',
    employmentYears: 6,
    loanAmount: 2500000,
    tenureMonths: 180,
    loanType: 'Home Loan',
  });
  assert.equal(result.eligible, true);
  assert.equal(result.label, 'Eligible for Further Review');
  assert.equal(result.checks.every((c) => c.passed), true);
  assert.ok(result.estimatedEmi > 20000);
});

test('evaluateLoanEligibility flags failing income, loans, and score thresholds', () => {
  const result = evaluateLoanEligibility({
    creditScore: 540,
    monthlyIncome: 32000,
    existingActiveLoans: 4,
    existingEmi: 18000,
    repaymentHistory: 'Poor',
    employmentYears: 1,
    loanAmount: 800000,
    tenureMonths: 36,
    loanType: 'Personal Loan',
  });
  assert.equal(result.eligible, false);
  assert.equal(result.label, 'Not Eligible');
  assert.equal(result.checks.filter((c) => !c.passed).length, 5);
});

test('calculateRiskAssessment returns LOW RISK for strong profiles and CRITICAL for distressed profiles', () => {
  const low = calculateRiskAssessment({
    creditScore: 825,
    monthlyIncome: 185000,
    dtiRatio: 21,
    existingActiveLoans: 1,
    employmentYears: 8,
    repaymentHistory: 'Good',
    loanDefaults: 0,
  });
  assert.equal(low.level, 'LOW RISK');

  const critical = calculateRiskAssessment({
    creditScore: 495,
    monthlyIncome: 34000,
    dtiRatio: 68,
    existingActiveLoans: 4,
    employmentYears: 1,
    repaymentHistory: 'Poor',
    loanDefaults: 2,
  });
  assert.equal(critical.level, 'CRITICAL RISK');
});

test('fraud status thresholds follow 0-20 Safe, 21-50 Suspicious, 51-100 Fraud Risk', () => {
  assert.equal(getFraudStatus(12), 'Safe');
  assert.equal(getFraudStatus(36), 'Suspicious');
  assert.equal(getFraudStatus(72), 'Fraud Risk');

  const scored = calculateFraudScore({
    fakeDocument: true,
    duplicatePan: true,
    multipleApplications: false,
    suspiciousTransactions: false,
    identityMismatch: false,
  });
  assert.equal(scored.status, 'Fraud Risk');
  assert.ok(scored.score >= 51);
});

test('generateLoanId produces sequential unique loan IDs', () => {
  const next = generateLoanId(['LN-2026-1041', 'LN-2026-1045', 'LN-2026-1042']);
  assert.equal(next, 'LN-2026-1046');
});

test('simulateCreditScore clamps between 300 and 900 and penalizes defaults', () => {
  const improved = simulateCreditScore({
    baseScore: 760,
    creditCardUtilization: 18,
    existingActiveLoans: 1,
    missedPayments12m: 0,
    loanDefaults: 0,
  });
  assert.ok(improved.score > 760);

  const damaged = simulateCreditScore({
    baseScore: 620,
    creditCardUtilization: 88,
    existingActiveLoans: 5,
    missedPayments12m: 3,
    loanDefaults: 2,
  });
  assert.equal(damaged.score, 300);
});

test('formatINR and EMI calculation return realistic formatted values', () => {
  assert.equal(formatINR(50000), '₹50,000');
  assert.equal(formatINR(2500000, true), '₹25.00L');
  const emi = calculateMonthlyEmi(1000000, 12, 12);
  assert.ok(emi > 88000 && emi < 89500);
});
