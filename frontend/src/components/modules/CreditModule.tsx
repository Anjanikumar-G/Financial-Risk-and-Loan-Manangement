import { useState, useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import type { BankUser, CustomerFinancialProfile } from '../../types/banking';
import { getCreditScoreCategory, simulateCreditScore, formatINR } from '../../utils/financeEngine';
import { statusTextClass } from '../../utils/exportUtils';

interface CreditModuleProps {
  currentUser: BankUser;
  customers: CustomerFinancialProfile[];
}

const SCORE_BANDS = [
  { range: '800–900', label: 'Excellent', pct: 20, color: '#1E6B15' },
  { range: '750–799', label: 'Very Good', pct: 12, color: '#59C749' },
  { range: '650–749', label: 'Good', pct: 20, color: '#8CCB52' },
  { range: '550–649', label: 'Average', pct: 20, color: '#E6A23C' },
  { range: '< 550', label: 'Poor', pct: 28, color: '#C9362C' },
];

export function CreditModule({ currentUser, customers }: CreditModuleProps) {
  const isCustomer = currentUser.role === 'customer';
  const scoped = isCustomer ? customers.filter((c) => c.id === currentUser.customerId) : customers;
  const [selectedId, setSelectedId] = useState(scoped[0]?.id || customers[0]?.id || '');

  const customer = scoped.find((c) => c.id === selectedId) || scoped[0];
  const [utilization, setUtilization] = useState<number>(customer?.creditCardUtilization ?? 25);
  const [activeLoans, setActiveLoans] = useState<number>(customer?.existingActiveLoans ?? 1);
  const [missedEmis, setMissedEmis] = useState<number>(customer?.missedPayments12m ?? 0);
  const [defaults, setDefaults] = useState<number>(customer?.loanDefaults ?? 0);

  const handleSelectCustomer = (id: string) => {
    setSelectedId(id);
    const next = scoped.find((c) => c.id === id);
    if (next) {
      setUtilization(next.creditCardUtilization);
      setActiveLoans(next.existingActiveLoans);
      setMissedEmis(next.missedPayments12m);
      setDefaults(next.loanDefaults);
    }
  };

  const simulated = useMemo(() => {
    if (!customer) {
      return simulateCreditScore({
        baseScore: 720,
        creditCardUtilization: utilization,
        existingActiveLoans: activeLoans,
        missedPayments12m: missedEmis,
        loanDefaults: defaults,
      });
    }
    const baselineRaw = simulateCreditScore({
      baseScore: customer.creditScore,
      creditCardUtilization: customer.creditCardUtilization,
      existingActiveLoans: customer.existingActiveLoans,
      missedPayments12m: customer.missedPayments12m,
      loanDefaults: customer.loanDefaults,
    });
    const rawDelta = baselineRaw.score - customer.creditScore;
    return simulateCreditScore({
      baseScore: customer.creditScore - rawDelta,
      creditCardUtilization: utilization,
      existingActiveLoans: activeLoans,
      missedPayments12m: missedEmis,
      loanDefaults: defaults,
    });
  }, [customer, utilization, activeLoans, missedEmis, defaults]);

  if (!customer) return null;

  const actualCategory = getCreditScoreCategory(customer.creditScore);
  const markerLeft = Math.max(2, Math.min(98, ((simulated.score - 300) / 600) * 100));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#133616]">
            Credit Score Management
          </h1>
          <p className="text-sm text-[#3F5442] mt-1">
            Inspect bureau factors and simulate repayment impact across the five Rainbow Bank score bands.
          </p>
        </div>

        {!isCustomer && (
          <select
            aria-label="Select customer for credit score review"
            value={customer.id}
            onChange={(e) => handleSelectCustomer(e.target.value)}
            className="rounded-xl border border-[#142618]/15 bg-white/80 px-3 py-2 text-sm text-[#133616] focus:outline-none focus:ring-2 focus:ring-[#59C749]"
          >
            {scoped.map((c) => (
              <option key={c.id} value={c.id}>{c.name} · {c.creditScore}</option>
            ))}
          </select>
        )}
      </div>

      {/* Main Gauge & Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <section className="lg:col-span-6 glass-surface rounded-2xl p-6 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#5F7261]">Simulated Bureau Score</p>
              <div className="flex items-baseline gap-3 mt-1">
                <p className="font-display text-5xl font-bold text-[#133616] tabular-nums">{simulated.score}</p>
                <span className={`text-sm ${statusTextClass(simulated.category)}`}>{simulated.category}</span>
              </div>
              <p className="text-xs text-[#5F7261] mt-1 font-mono">
                Recorded score: {customer.creditScore} ({actualCategory})
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleSelectCustomer(customer.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#142618]/12 text-xs font-semibold text-[#3F5442] hover:bg-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          {/* 300–900 Spectrum Bar */}
          <div className="space-y-2">
            <div className="relative h-3.5 w-full rounded-full overflow-hidden flex">
              <div className="w-[41.6%] bg-[#C9362C]" />
              <div className="w-[16.6%] bg-[#E6A23C]" />
              <div className="w-[16.6%] bg-[#8CCB52]" />
              <div className="w-[8.3%] bg-[#59C749]" />
              <div className="w-[16.9%] bg-[#1E6B15]" />
            </div>
            <div className="relative h-4">
              <div
                className="absolute -top-6 -translate-x-1/2 w-3.5 h-6 rounded-sm bg-[#133616] border-2 border-[#FFFDF1] shadow-md transition-all duration-200"
                style={{ left: `${markerLeft}%` }}
                aria-hidden="true"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#5F7261]">
                <span>300</span>
                <span>550</span>
                <span>650</span>
                <span>750</span>
                <span>800</span>
                <span>900</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#142618]/10 space-y-2">
            <h3 className="text-xs font-semibold text-[#133616]">Active Factor Impact</h3>
            <ul className="space-y-1.5 text-xs">
              {simulated.factors.map((f) => (
                <li key={f.label} className="flex items-center justify-between gap-2 text-[#3F5442]">
                  <span>{f.label}</span>
                  <span className={`font-mono font-semibold tabular-nums ${f.impact.startsWith('+') ? 'text-[#1E6B15]' : f.impact.startsWith('-') ? 'text-[#B42318]' : 'text-[#5F7261]'}`}>
                    {f.impact}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="lg:col-span-6 glass-surface rounded-2xl p-6 space-y-5">
          <div>
            <h2 className="font-display text-lg font-bold text-[#133616]">Recalculation Simulator</h2>
            <p className="text-xs text-[#5F7261] mt-0.5">
              Adjust repayment parameters to forecast creditworthiness changes before approving a loan.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="sim-util" className="font-semibold text-[#133616]">Credit Card Utilization</label>
                <span className="font-mono font-semibold tabular-nums text-[#1E6B15]">{utilization}%</span>
              </div>
              <input
                id="sim-util"
                type="range"
                min={0}
                max={100}
                value={utilization}
                onChange={(e) => setUtilization(Number(e.target.value))}
                className="w-full accent-[#1E6B15]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="sim-loans" className="font-semibold text-[#133616]">Existing Active Loans</label>
                <span className="font-mono font-semibold tabular-nums text-[#133616]">{activeLoans}</span>
              </div>
              <input
                id="sim-loans"
                type="range"
                min={0}
                max={6}
                value={activeLoans}
                onChange={(e) => setActiveLoans(Number(e.target.value))}
                className="w-full accent-[#1E6B15]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="sim-missed" className="font-semibold text-[#133616]">Missed EMIs (Last 12 Months)</label>
                <span className="font-mono font-semibold tabular-nums text-[#133616]">{missedEmis}</span>
              </div>
              <input
                id="sim-missed"
                type="range"
                min={0}
                max={5}
                value={missedEmis}
                onChange={(e) => setMissedEmis(Number(e.target.value))}
                className="w-full accent-[#1E6B15]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="sim-defaults" className="font-semibold text-[#133616]">Historical Loan Defaults</label>
                <span className="font-mono font-semibold tabular-nums text-[#133616]">{defaults}</span>
              </div>
              <input
                id="sim-defaults"
                type="range"
                min={0}
                max={3}
                value={defaults}
                onChange={(e) => setDefaults(Number(e.target.value))}
                className="w-full accent-[#1E6B15]"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-[#142618]/10 grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-[#5F7261]">Monthly Income</span>
              <p className="font-mono font-semibold text-[#133616] mt-0.5 tabular-nums">{formatINR(customer.monthlyIncome)}</p>
            </div>
            <div>
              <span className="text-[#5F7261]">Existing EMI Outflow</span>
              <p className="font-mono font-semibold text-[#133616] mt-0.5 tabular-nums">{formatINR(customer.existingEmi)}</p>
            </div>
          </div>
        </section>
      </div>

      {/* Category Reference */}
      <section className="glass-surface rounded-2xl p-6">
        <h2 className="font-display text-lg font-bold text-[#133616] mb-4">Credit Score Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {SCORE_BANDS.map((band) => (
            <div key={band.label} className="pt-3 border-t-2" style={{ borderTopColor: band.color }}>
              <p className="font-mono text-xs font-semibold text-[#133616]">{band.range}</p>
              <p className="text-sm font-semibold text-[#3F5442] mt-0.5">{band.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
