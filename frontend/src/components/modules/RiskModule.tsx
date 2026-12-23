import { useMemo, useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { AlertTriangle } from 'lucide-react';
import type { CustomerFinancialProfile, LoanApplication, RiskLevel } from '../../types/banking';
import { calculateRiskAssessment, formatINR } from '../../utils/financeEngine';
import { statusTextClass } from '../../utils/exportUtils';

interface RiskModuleProps {
  customers: CustomerFinancialProfile[];
  applications: LoanApplication[];
  onEscalateRisk: (appId: string) => void;
}

const RISK_LEVEL_COLOR: Record<RiskLevel, string> = {
  'LOW RISK': '#59C749',
  'MEDIUM RISK': '#E6A23C',
  'HIGH RISK': '#D96B27',
  'CRITICAL RISK': '#C9362C',
};

export function RiskModule({ customers, applications, onEscalateRisk }: RiskModuleProps) {
  const [filter, setFilter] = useState<'ALL' | RiskLevel>('ALL');
  const [selectedId, setSelectedId] = useState(applications[0]?.id || '');

  const filtered = filter === 'ALL' ? applications : applications.filter((a) => a.riskLevel === filter);
  const activeApp = filtered.find((a) => a.id === selectedId) || filtered[0];
  const activeCustomer = activeApp ? customers.find((c) => c.id === activeApp.customerId) : undefined;

  const breakdown = useMemo(() => {
    if (!activeApp || !activeCustomer) return null;
    return calculateRiskAssessment({
      creditScore: activeApp.creditScoreSnapshot,
      monthlyIncome: activeApp.monthlyIncomeSnapshot,
      dtiRatio: activeApp.dtiRatio,
      existingActiveLoans: activeApp.existingLoansSnapshot,
      employmentYears: activeCustomer.experienceYears,
      repaymentHistory: activeApp.repaymentSnapshot,
      loanDefaults: activeCustomer.loanDefaults,
    });
  }, [activeApp, activeCustomer]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#133616]">
            Risk Analysis Management
          </h1>
          <p className="text-sm text-[#3F5442] mt-1">
            Weighted assessment across credit history, existing debt, financial behavior, income stability, and employment tenure.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#142618]/6 self-start">
          {(['ALL', 'LOW RISK', 'MEDIUM RISK', 'HIGH RISK', 'CRITICAL RISK'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setFilter(lvl)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                filter === lvl ? 'bg-[#FFFDF1] text-[#133616] shadow-sm' : 'text-[#3F5442] hover:text-[#133616]'
              }`}
            >
              {lvl === 'ALL' ? 'All' : lvl.replace(' RISK', '')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <section className="xl:col-span-6 glass-surface rounded-2xl p-6 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[480px]">
            <thead>
              <tr className="border-b border-[#142618]/12 text-xs font-semibold text-[#5F7261]">
                <th className="py-2.5 pr-3">Application</th>
                <th className="py-2.5 pr-3">Applicant</th>
                <th className="py-2.5 pr-3 text-right">DTI</th>
                <th className="py-2.5 pr-3 text-right">Risk Score</th>
                <th className="py-2.5">Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#142618]/8 text-xs">
              {filtered.map((app) => (
                <tr
                  key={app.id}
                  onClick={() => setSelectedId(app.id)}
                  className={`cursor-pointer transition-colors ${activeApp?.id === app.id ? 'bg-[#E6F7E2]/65' : 'hover:bg-white/45'}`}
                >
                  <td className="py-3 pr-3 font-mono font-semibold text-[#133616] whitespace-nowrap">{app.id}</td>
                  <td className="py-3 pr-3 font-medium text-[#142618] whitespace-nowrap">{app.customerName}</td>
                  <td className="py-3 pr-3 text-right font-mono tabular-nums text-[#3F5442]">{app.dtiRatio}%</td>
                  <td className="py-3 pr-3 text-right font-mono font-semibold tabular-nums text-[#133616]">{app.riskScore}/100</td>
                  <td className={`py-3 whitespace-nowrap ${statusTextClass(app.riskLevel)}`}>{app.riskLevel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {activeApp && breakdown && (
          <section className="xl:col-span-6 glass-surface rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#142618]/10">
              <div>
                <p className="font-mono text-xs text-[#5F7261]">{activeApp.id} · {formatINR(activeApp.amount, true)} {activeApp.loanType}</p>
                <h2 className="font-display text-xl font-bold text-[#133616] mt-0.5">{activeApp.customerName}</h2>
              </div>
              <div className="text-right">
                <p className="font-display text-3xl font-bold text-[#133616] tabular-nums">{breakdown.score}<span className="text-sm font-normal text-[#5F7261]">/100</span></p>
                <p className={`text-xs ${statusTextClass(breakdown.level)}`}>{breakdown.level}</p>
              </div>
            </div>

            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={breakdown.factors} layout="vertical" margin={{ top: 0, right: 16, left: 20, bottom: 0 }}>
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis type="category" dataKey="name" width={132} tick={{ fill: '#3F5442', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    formatter={(val) => [`${val}/100 risk`, 'Factor Score']}
                    contentStyle={{
                      backgroundColor: 'rgba(255,253,241,0.96)',
                      border: '1px solid rgba(20,38,24,0.12)',
                      borderRadius: '10px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="score" radius={[0, 6, 6, 0]} barSize={16}>
                    {breakdown.factors.map((f) => (
                      <Cell
                        key={f.name}
                        fill={f.score <= 25 ? RISK_LEVEL_COLOR['LOW RISK'] : f.score <= 50 ? RISK_LEVEL_COLOR['MEDIUM RISK'] : f.score <= 75 ? RISK_LEVEL_COLOR['HIGH RISK'] : RISK_LEVEL_COLOR['CRITICAL RISK']}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="pt-3 border-t border-[#142618]/10 space-y-2 text-xs">
              <p className="font-semibold text-[#133616]">Analyst Recommendation</p>
              <p className="text-[#3F5442] leading-relaxed">{breakdown.recommendation}</p>
            </div>

            {(breakdown.level === 'HIGH RISK' || breakdown.level === 'CRITICAL RISK') && (
              <button
                type="button"
                onClick={() => onEscalateRisk(activeApp.id)}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#B42318] text-[#FFFDF1] text-xs font-semibold hover:bg-[#912018] transition-colors cursor-pointer"
              >
                <AlertTriangle className="w-4 h-4" />
                Escalate to Senior Credit Committee
              </button>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
