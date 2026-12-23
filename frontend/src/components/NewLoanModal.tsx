import { useState, useMemo, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, AlertCircle } from 'lucide-react';
import type { CustomerFinancialProfile, LoanType } from '../types/banking';
import { evaluateLoanEligibility, calculateRiskAssessment, formatINR } from '../utils/financeEngine';

interface NewLoanModalProps {
  open: boolean;
  customers: CustomerFinancialProfile[];
  defaultCustomerId?: string;
  lockCustomer?: boolean;
  onClose: () => void;
  onSubmitLoan: (payload: {
    customerId: string;
    loanType: LoanType;
    amount: number;
    tenureMonths: number;
    purpose: string;
  }) => void;
}

const LOAN_TYPES: LoanType[] = ['Home Loan', 'Vehicle Loan', 'Education Loan', 'Business Loan', 'Personal Loan'];

export function NewLoanModal({
  open,
  customers,
  defaultCustomerId,
  lockCustomer = false,
  onClose,
  onSubmitLoan,
}: NewLoanModalProps) {
  const [customerId, setCustomerId] = useState(defaultCustomerId || customers[0]?.id || '');
  const [loanType, setLoanType] = useState<LoanType>('Home Loan');
  const [amount, setAmount] = useState('2500000');
  const [tenureMonths, setTenureMonths] = useState('180');
  const [purpose, setPurpose] = useState('');
  const [error, setError] = useState('');

  const selectedCustomer = customers.find((c) => c.id === (lockCustomer && defaultCustomerId ? defaultCustomerId : customerId)) || customers[0];
  const numericAmount = Number(amount) || 0;
  const numericTenure = Number(tenureMonths) || 0;

  const livePreview = useMemo(() => {
    if (!selectedCustomer || numericAmount <= 0 || numericTenure <= 0) return null;
    const elig = evaluateLoanEligibility({
      creditScore: selectedCustomer.creditScore,
      monthlyIncome: selectedCustomer.monthlyIncome,
      existingActiveLoans: selectedCustomer.existingActiveLoans,
      existingEmi: selectedCustomer.existingEmi,
      repaymentHistory: selectedCustomer.repaymentHistory,
      employmentYears: selectedCustomer.experienceYears,
      loanAmount: numericAmount,
      tenureMonths: numericTenure,
      loanType,
    });
    const risk = calculateRiskAssessment({
      creditScore: selectedCustomer.creditScore,
      monthlyIncome: selectedCustomer.monthlyIncome,
      dtiRatio: elig.dtiRatio,
      existingActiveLoans: selectedCustomer.existingActiveLoans,
      employmentYears: selectedCustomer.experienceYears,
      repaymentHistory: selectedCustomer.repaymentHistory,
      loanDefaults: selectedCustomer.loanDefaults,
    });
    return { elig, risk };
  }, [selectedCustomer, numericAmount, numericTenure, loanType]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!selectedCustomer) {
      setError('Select an applicant first.');
      return;
    }
    if (numericAmount < 25000) {
      setError('Minimum loan amount is ₹25,000.');
      return;
    }
    if (numericTenure < 6 || numericTenure > 360) {
      setError('Tenure must be between 6 and 360 months.');
      return;
    }
    if (!purpose.trim()) {
      setError('Provide a short loan purpose description.');
      return;
    }
    onSubmitLoan({
      customerId: selectedCustomer.id,
      loanType,
      amount: numericAmount,
      tenureMonths: numericTenure,
      purpose: purpose.trim(),
    });
    setPurpose('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Submit new loan application"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#133616]/35 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-surface bg-[#FFFDF1]/95 rounded-3xl p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#133616]">New Loan Application</h2>
                <p className="text-xs text-[#5F7261] mt-1">
                  Automatically generates an application ID, computes eligibility, and queues analyst review.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close loan application dialog"
                className="p-2 rounded-xl text-[#3F5442] hover:bg-[#142618]/8 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {error && (
              <div className="mb-4 rounded-xl bg-[#FEF3F2] border border-[#FECDCA] px-3.5 py-2.5 text-xs text-[#B42318]">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="loan-customer" className="block text-xs font-semibold text-[#133616] mb-1.5">
                    Applicant
                  </label>
                  <select
                    id="loan-customer"
                    value={selectedCustomer?.id || ''}
                    disabled={lockCustomer}
                    onChange={(e) => setCustomerId(e.target.value)}
                    className="w-full rounded-xl border border-[#142618]/15 bg-white/85 px-3.5 py-2.5 text-sm text-[#142618] disabled:opacity-70 focus:outline-none focus:ring-2 focus:ring-[#59C749]"
                  >
                    {customers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.creditScore} · {formatINR(c.monthlyIncome)}/mo)
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="loan-type" className="block text-xs font-semibold text-[#133616] mb-1.5">
                    Loan Type
                  </label>
                  <select
                    id="loan-type"
                    value={loanType}
                    onChange={(e) => setLoanType(e.target.value as LoanType)}
                    className="w-full rounded-xl border border-[#142618]/15 bg-white/85 px-3.5 py-2.5 text-sm text-[#142618] focus:outline-none focus:ring-2 focus:ring-[#59C749]"
                  >
                    {LOAN_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="loan-amount" className="block text-xs font-semibold text-[#133616] mb-1.5">
                    Requested Amount (₹)
                  </label>
                  <input
                    id="loan-amount"
                    type="number"
                    min={25000}
                    step={25000}
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full rounded-xl border border-[#142618]/15 bg-white/85 px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#142618] focus:outline-none focus:ring-2 focus:ring-[#59C749]"
                  />
                </div>
                <div>
                  <label htmlFor="loan-tenure" className="block text-xs font-semibold text-[#133616] mb-1.5">
                    Tenure (Months)
                  </label>
                  <input
                    id="loan-tenure"
                    type="number"
                    min={6}
                    max={360}
                    value={tenureMonths}
                    onChange={(e) => setTenureMonths(e.target.value)}
                    className="w-full rounded-xl border border-[#142618]/15 bg-white/85 px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#142618] focus:outline-none focus:ring-2 focus:ring-[#59C749]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="loan-purpose" className="block text-xs font-semibold text-[#133616] mb-1.5">
                  Purpose
                </label>
                <input
                  id="loan-purpose"
                  type="text"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  placeholder="e.g. Residential apartment down payment or EV purchase"
                  className="w-full rounded-xl border border-[#142618]/15 bg-white/85 px-3.5 py-2.5 text-sm text-[#142618] focus:outline-none focus:ring-2 focus:ring-[#59C749]"
                />
              </div>

              {livePreview && (
                <div className="border-t border-[#142618]/10 pt-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#133616]">Instant Eligibility & Risk Preview</span>
                    <span className={`font-semibold ${livePreview.elig.eligible ? 'text-[#1E6B15]' : 'text-[#9A5B06]'}`}>
                      {livePreview.elig.label}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-xs font-mono tabular-nums">
                    <div>
                      <p className="font-sans text-[#5F7261]">Estimated EMI</p>
                      <p className="text-sm font-semibold text-[#133616] mt-0.5">{formatINR(livePreview.elig.estimatedEmi)}/mo</p>
                    </div>
                    <div>
                      <p className="font-sans text-[#5F7261]">Projected DTI</p>
                      <p className="text-sm font-semibold text-[#133616] mt-0.5">{livePreview.elig.dtiRatio}%</p>
                    </div>
                    <div>
                      <p className="font-sans text-[#5F7261]">Preliminary Risk</p>
                      <p className="text-sm font-semibold text-[#133616] mt-0.5">{livePreview.risk.score}/100 · {livePreview.risk.level}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
                    {livePreview.elig.checks.map((c) => (
                      <span key={c.label} className={`inline-flex items-center gap-1 ${c.passed ? 'text-[#1E6B15]' : 'text-[#B42318]'}`}>
                        {c.passed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                        {c.label}: {c.actual}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#3F5442] hover:bg-[#142618]/6 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#133616] text-[#FFFDF1] text-sm font-semibold hover:bg-[#1E5022] transition-colors cursor-pointer"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
