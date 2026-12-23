import { useState, useMemo } from 'react';
import { Plus, Search, CheckCircle2, XCircle } from 'lucide-react';
import type { BankUser, CustomerFinancialProfile, LoanApplication, LoanType } from '../../types/banking';
import { evaluateLoanEligibility, formatINR } from '../../utils/financeEngine';
import { statusTextClass } from '../../utils/exportUtils';

interface LoansModuleProps {
  currentUser: BankUser;
  customers: CustomerFinancialProfile[];
  applications: LoanApplication[];
  onOpenNewLoan: () => void;
  onUpdateStatus: (appId: string, status: LoanApplication['status'], note: string) => void;
}

const LOAN_FILTERS: ('All' | LoanType)[] = [
  'All',
  'Home Loan',
  'Vehicle Loan',
  'Education Loan',
  'Business Loan',
  'Personal Loan',
];

export function LoansModule({
  currentUser,
  customers,
  applications,
  onOpenNewLoan,
  onUpdateStatus,
}: LoansModuleProps) {
  const isCustomer = currentUser.role === 'customer';
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'All' | LoanType>('All');
  const [selectedId, setSelectedId] = useState(applications[0]?.id || '');

  const scoped = useMemo(() => {
    const base = isCustomer
      ? applications.filter((a) => a.customerId === currentUser.customerId)
      : applications;
    return base.filter((a) => {
      const matchType = typeFilter === 'All' || a.loanType === typeFilter;
      const q = search.trim().toLowerCase();
      const matchQuery = !q || a.id.toLowerCase().includes(q) || a.customerName.toLowerCase().includes(q) || a.loanType.toLowerCase().includes(q);
      return matchType && matchQuery;
    });
  }, [applications, isCustomer, currentUser.customerId, typeFilter, search]);

  const activeApp = scoped.find((a) => a.id === selectedId) || scoped[0];
  const activeCustomer = activeApp ? customers.find((c) => c.id === activeApp.customerId) : undefined;

  const eligibility = useMemo(() => {
    if (!activeApp || !activeCustomer) return null;
    return evaluateLoanEligibility({
      creditScore: activeApp.creditScoreSnapshot,
      monthlyIncome: activeApp.monthlyIncomeSnapshot,
      existingActiveLoans: activeApp.existingLoansSnapshot,
      existingEmi: activeCustomer.existingEmi,
      repaymentHistory: activeApp.repaymentSnapshot,
      employmentYears: activeCustomer.experienceYears,
      loanAmount: activeApp.amount,
      tenureMonths: activeApp.tenureMonths,
      loanType: activeApp.loanType,
    });
  }, [activeApp, activeCustomer]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#133616]">
            Loan Eligibility & Pipeline
          </h1>
          <p className="text-sm text-[#3F5442] mt-1">
            Automated criteria checks for Score ≥ 750, Income ≥ ₹50,000, Active Loans ≤ 2, and Good repayment history.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenNewLoan}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#133616] text-[#FFFDF1] text-xs font-semibold hover:bg-[#1E5022] transition-colors cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          Apply for Loan
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#142618]/6 self-start">
          {LOAN_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setTypeFilter(f)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                typeFilter === f ? 'bg-[#FFFDF1] text-[#133616] shadow-sm' : 'text-[#3F5442] hover:text-[#133616]'
              }`}
            >
              {f === 'All' ? 'All Types' : f.replace(' Loan', '')}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-[#5F7261] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="search"
            aria-label="Search loan applications"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ID, applicant, type..."
            className="w-full rounded-xl border border-[#142618]/15 bg-white/75 pl-9 pr-3 py-2 text-sm text-[#133616] focus:outline-none focus:ring-2 focus:ring-[#59C749]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <section className="xl:col-span-7 glass-surface rounded-2xl p-5 sm:p-6 overflow-x-auto">
          {scoped.length === 0 ? (
            <div className="py-10 text-center space-y-3">
              <p className="text-sm text-[#3F5442]">No loan applications match your filter.</p>
              <button
                type="button"
                onClick={onOpenNewLoan}
                className="px-4 py-2 rounded-xl bg-[#59C749] text-[#0E240D] text-xs font-semibold cursor-pointer"
              >
                Submit First Application
              </button>
            </div>
          ) : (
            <table className="w-full text-left border-collapse min-w-[520px]">
              <thead>
                <tr className="border-b border-[#142618]/12 text-xs font-semibold text-[#5F7261]">
                  <th className="py-2.5 pr-2.5">ID</th>
                  <th className="py-2.5 pr-2.5">Applicant</th>
                  <th className="py-2.5 pr-2.5">Type</th>
                  <th className="py-2.5 pr-2.5 text-right">Amount</th>
                  <th className="py-2.5 pr-2.5">Eligibility</th>
                  <th className="py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#142618]/8 text-xs">
                {scoped.map((app) => {
                  const isSelected = activeApp?.id === app.id;
                  const shortElig =
                    app.eligibilityResult === 'Eligible for Further Review'
                      ? 'Eligible'
                      : app.eligibilityResult === 'Conditional Review'
                        ? 'Conditional'
                        : 'Not Eligible';
                  return (
                    <tr
                      key={app.id}
                      onClick={() => setSelectedId(app.id)}
                      className={`cursor-pointer transition-colors ${isSelected ? 'bg-[#E6F7E2]/65' : 'hover:bg-white/45'}`}
                    >
                      <td className="py-3 pr-2.5 font-mono font-semibold text-[#133616] whitespace-nowrap">{app.id}</td>
                      <td className="py-3 pr-2.5 font-medium text-[#142618] whitespace-nowrap">{app.customerName}</td>
                      <td className="py-3 pr-2.5 text-[#3F5442] whitespace-nowrap">{app.loanType.replace(' Loan', '')}</td>
                      <td className="py-3 pr-2.5 text-right font-mono tabular-nums text-[#142618] whitespace-nowrap">{formatINR(app.amount, true)}</td>
                      <td className={`py-3 pr-2.5 whitespace-nowrap ${statusTextClass(app.eligibilityResult)}`}>{shortElig}</td>
                      <td className={`py-3 whitespace-nowrap ${statusTextClass(app.status)}`}>{app.status}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </section>

        {/* Detailed Eligibility Panel */}
        {activeApp && eligibility && (
          <section className="xl:col-span-5 glass-surface rounded-2xl p-6 space-y-5">
            <div className="pb-4 border-b border-[#142618]/10">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-xs text-[#5F7261]">{activeApp.id} · {activeApp.submittedDate}</p>
                  <h2 className="font-display text-xl font-bold text-[#133616] mt-0.5">{activeApp.customerName}</h2>
                </div>
                <span className={`text-xs whitespace-nowrap ${statusTextClass(activeApp.status)}`}>{activeApp.status}</span>
              </div>
              <p className="text-xs text-[#3F5442] mt-2">{activeApp.loanType} · {formatINR(activeApp.amount)} for {activeApp.tenureMonths} months</p>
              <p className="text-xs text-[#5F7261] mt-1">{activeApp.purpose}</p>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs font-mono tabular-nums">
              <div>
                <p className="font-sans text-[#5F7261]">Est. EMI</p>
                <p className="text-sm font-semibold text-[#133616] mt-0.5">{formatINR(eligibility.estimatedEmi)}</p>
              </div>
              <div>
                <p className="font-sans text-[#5F7261]">DTI Ratio</p>
                <p className="text-sm font-semibold text-[#133616] mt-0.5">{eligibility.dtiRatio}%</p>
              </div>
              <div>
                <p className="font-sans text-[#5F7261]">Max Eligible</p>
                <p className="text-sm font-semibold text-[#133616] mt-0.5">{formatINR(eligibility.maxEligibleAmount, true)}</p>
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[#142618]/10">
              <h3 className="text-xs font-semibold text-[#133616]">Eligibility Criteria Breakdown</h3>
              <ul className="space-y-2">
                {eligibility.checks.map((chk) => (
                  <li key={chk.label} className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-2 text-[#142618]">
                      {chk.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-[#1E6B15] shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#B42318] shrink-0" />
                      )}
                      {chk.label} <span className="text-[#5F7261]">({chk.required})</span>
                    </span>
                    <span className={`font-mono font-semibold ${chk.passed ? 'text-[#1E6B15]' : 'text-[#B42318]'}`}>
                      {chk.actual}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-[#142618]/10 space-y-1">
              <p className="text-xs font-semibold text-[#1E6B15]">Assessment Note</p>
              <p className="text-xs text-[#3F5442] leading-relaxed">{activeApp.aiSummary}</p>
            </div>

            {!isCustomer && (
              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => onUpdateStatus(activeApp.id, 'Approved', 'Approved following eligibility & credit verification.')}
                  className="flex-1 py-2 px-3 rounded-xl bg-[#59C749] text-[#0E240D] text-xs font-semibold hover:bg-[#68D458] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Approve Loan
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateStatus(activeApp.id, 'Docs Required', 'Requested updated salary slip / bank statement.')}
                  className="py-2 px-3 rounded-xl border border-[#142618]/15 text-[#9A5B06] text-xs font-semibold hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  Request Docs
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateStatus(activeApp.id, 'Rejected', 'Did not satisfy bank lending policy thresholds.')}
                  className="py-2 px-3 rounded-xl border border-[#FECDCA] text-[#B42318] text-xs font-semibold hover:bg-[#FEF3F2] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Reject
                </button>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
