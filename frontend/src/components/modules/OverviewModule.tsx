import { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { RefreshCw, ArrowUpRight, Plus } from 'lucide-react';
import { MONTHLY_TREND_DATA } from '../../data/seedData';
import type { BankUser, CustomerFinancialProfile, FraudAlert, LoanApplication, ModuleKey } from '../../types/banking';
import { computeDashboardMetrics, formatINR } from '../../utils/financeEngine';
import { statusTextClass } from '../../utils/exportUtils';

interface OverviewModuleProps {
  user: BankUser;
  customers: CustomerFinancialProfile[];
  applications: LoanApplication[];
  fraudAlerts: FraudAlert[];
  onNavigate: (module: ModuleKey) => void;
  onOpenNewLoan: () => void;
  onQuickDecision: (appId: string, status: LoanApplication['status'], note: string) => void;
}

const RISK_COLORS: Record<string, string> = {
  'LOW RISK': '#59C749',
  'MEDIUM RISK': '#E6A23C',
  'HIGH RISK': '#D96B27',
  'CRITICAL RISK': '#C9362C',
};

export function OverviewModule({
  user,
  customers,
  applications,
  fraudAlerts,
  onNavigate,
  onOpenNewLoan,
  onQuickDecision,
}: OverviewModuleProps) {
  const [insightRefreshedAt, setInsightRefreshedAt] = useState('Just loaded');
  const isCustomer = user.role === 'customer';
  const isManager = user.role === 'branch_manager';
  const isCeo = user.role === 'super_admin';

  const scopedApplications = useMemo(() => {
    if (!isCustomer) return applications;
    return applications.filter((a) => a.customerId === user.customerId);
  }, [applications, isCustomer, user.customerId]);

  const metrics = useMemo(
    () => computeDashboardMetrics(customers, scopedApplications, fraudAlerts),
    [customers, scopedApplications, fraudAlerts]
  );

  const riskChartData = useMemo(() => {
    const counts: Record<string, number> = {
      'LOW RISK': 0,
      'MEDIUM RISK': 0,
      'HIGH RISK': 0,
      'CRITICAL RISK': 0,
    };
    for (const app of scopedApplications) {
      counts[app.riskLevel] = (counts[app.riskLevel] || 0) + 1;
    }
    return Object.entries(counts)
      .filter(([, value]) => value > 0)
      .map(([name, value]) => ({ name, value }));
  }, [scopedApplications]);

  const myProfile = isCustomer ? customers.find((c) => c.id === user.customerId) : undefined;

  const pageTitle = isCustomer
    ? `Welcome back, ${user.name.split(' ')[0]}`
    : isCeo
      ? 'CEO Executive Overview'
      : isManager
        ? 'Branch Manager Operations'
        : 'Analyst Underwriting Desk';

  const pageSubtitle = isCustomer
    ? 'Track your loan applications, financial profile, and credit standing.'
    : isCeo
      ? 'Bank-wide lending volume, governance posture, risk distribution, and automation oversight.'
      : isManager
        ? 'BKC flagship branch performance, analyst queues, escalations, and daily approvals.'
        : 'Live validation metrics across customer profiles, credit reviews, and fraud alerts.';

  const summaryText = isCustomer && myProfile
    ? `Your bureau score is ${myProfile.creditScore} with ${myProfile.existingActiveLoans} active loan(s) and ${formatINR(myProfile.monthlyIncome)} monthly income. You have ${scopedApplications.length} application(s) tracked in your portal.`
    : isCeo
      ? `Total requested lending volume stands at ${formatINR(metrics.totalLoanVolume, true)} with a ${metrics.approvalRate}% decided approval rate. ${metrics.openFraudCases} open fraud case(s) and ${metrics.highRiskCustomers} high/critical risk file(s) are tracked under executive review.`
      : isManager
        ? `Branch team has ${metrics.pendingApplications} file(s) awaiting review and ${metrics.approvedLoans} approved facilities. Escalated cases and analyst workloads stay synchronized with Reporting and Automation.`
        : `${metrics.pendingApplications} application(s) await analyst action totaling ${formatINR(metrics.totalLoanVolume, true)} in requested principal. ${metrics.openFraudCases} open fraud alert(s) and ${metrics.highRiskCustomers} high/critical risk file(s) are prioritized in the review queue.`;

  const kpiCards = isCustomer && myProfile
    ? [
        { label: 'Credit Score', value: String(myProfile.creditScore), note: `${myProfile.repaymentHistory} repayment history` },
        { label: 'Monthly Income', value: formatINR(myProfile.monthlyIncome, true), note: `Existing EMI ${formatINR(myProfile.existingEmi)}` },
        { label: 'My Applications', value: String(scopedApplications.length), note: `${metrics.approvedLoans} approved` },
        { label: 'Account Balance', value: formatINR(myProfile.currentBalance, true), note: myProfile.bankName },
      ]
    : isCeo
      ? [
          { label: 'Portfolio Volume', value: formatINR(metrics.totalLoanVolume, true), note: `${scopedApplications.length} total applications` },
          { label: 'Approval Rate', value: `${metrics.approvalRate}%`, note: `${metrics.approvedLoans} approved · ${metrics.rejectedLoans} rejected` },
          { label: 'Avg Credit Score', value: String(metrics.averageCreditScore), note: `${metrics.totalCustomers} active customers` },
          { label: 'Fraud & Escalations', value: `${metrics.openFraudCases} / ${metrics.highRiskCustomers}`, note: 'Bank-wide risk exposure' },
        ]
      : isManager
        ? [
            { label: 'Branch Volume', value: formatINR(metrics.totalLoanVolume, true), note: 'BKC Flagship Branch' },
            { label: 'Pending Decisions', value: String(metrics.pendingApplications), note: `${metrics.approvedLoans} already sanctioned` },
            { label: 'Branch Credit Avg', value: String(metrics.averageCreditScore), note: `${metrics.totalCustomers} verified profiles` },
            { label: 'Escalated Alerts', value: String(metrics.openFraudCases), note: `${metrics.highRiskCustomers} high/critical files` },
          ]
        : [
            { label: 'Total Customers', value: String(metrics.totalCustomers), note: 'Verified financial profiles' },
            { label: 'Approved Loans', value: String(metrics.approvedLoans), note: `${metrics.rejectedLoans} rejected · ${metrics.pendingApplications} pending` },
            { label: 'Average Credit Score', value: String(metrics.averageCreditScore), note: 'Portfolio range 528–841' },
            { label: 'High Risk / Fraud', value: `${metrics.highRiskCustomers} / ${metrics.openFraudCases}`, note: 'Requires analyst review' },
          ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#133616]">
            {pageTitle}
          </h1>
          <p className="text-sm text-[#3F5442] mt-1">
            {pageSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setInsightRefreshedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#142618]/12 bg-white/65 text-xs font-semibold text-[#133616] hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh Insights
          </button>
          <button
            type="button"
            onClick={onOpenNewLoan}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#133616] text-[#FFFDF1] text-xs font-semibold hover:bg-[#1E5022] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            New Loan
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi) => (
          <div key={kpi.label} className="glass-surface rounded-2xl p-5">
            <p className="text-xs font-medium text-[#5F7261]">{kpi.label}</p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#133616] mt-2 tabular-nums">
              {kpi.value}
            </p>
            <p className="text-xs text-[#3F5442] mt-1">{kpi.note}</p>
          </div>
        ))}
      </div>

      {/* Executive AI Brief strip */}
      <div className="glass-panel rounded-2xl px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#1E6B15]">
            Automated Portfolio Summary · Updated {insightRefreshedAt}
          </p>
          <p className="text-sm text-[#142618] leading-relaxed">{summaryText}</p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('assistant')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#133616] hover:text-[#1E6B15] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          Ask AI Assistant
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <section className="lg:col-span-8 glass-surface rounded-2xl p-6">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="font-display text-lg font-bold text-[#133616]">Monthly Loan Applications</h2>
              <p className="text-xs text-[#5F7261]">Approved, under review, and rejected volume across H2 2026</p>
            </div>
            <span className="text-xs font-mono tabular-nums text-[#3F5442]">
              Volume {formatINR(metrics.totalLoanVolume, true)}
            </span>
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_TREND_DATA} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(20,38,24,0.08)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: '#3F5442', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#5F7261', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255,253,241,0.96)',
                    border: '1px solid rgba(20,38,24,0.12)',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="approved" name="Approved" fill="#59C749" radius={[6, 6, 0, 0]} />
                <Bar dataKey="review" name="Under Review" fill="#2A5C2E" radius={[6, 6, 0, 0]} />
                <Bar dataKey="rejected" name="Rejected" fill="#D96B27" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="lg:col-span-4 glass-surface rounded-2xl p-6 flex flex-col">
          <div className="mb-3">
            <h2 className="font-display text-lg font-bold text-[#133616]">Risk Distribution</h2>
            <p className="text-xs text-[#5F7261]">Current active application tiers</p>
          </div>
          <div className="h-[190px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskChartData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={52}
                  outerRadius={78}
                  paddingAngle={3}
                >
                  {riskChartData.map((entry) => (
                    <Cell key={entry.name} fill={RISK_COLORS[entry.name] || '#59C749'} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255,253,241,0.96)',
                    border: '1px solid rgba(20,38,24,0.12)',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-auto space-y-2 pt-2 border-t border-[#142618]/8">
            {riskChartData.map((entry) => (
              <div key={entry.name} className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-2 text-[#3F5442]">
                  <span
                    className="w-2.5 h-2.5 rounded-sm shrink-0"
                    style={{ backgroundColor: RISK_COLORS[entry.name] }}
                    aria-hidden="true"
                  />
                  {entry.name}
                </span>
                <span className="font-mono font-semibold tabular-nums text-[#133616]">{entry.value}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Recent Applications Queue */}
      <section className="glass-surface rounded-2xl p-6">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#133616]">
              {isCustomer ? 'Your Loan Applications' : 'Recent Underwriting Queue'}
            </h2>
            <p className="text-xs text-[#5F7261]">Direct decisions synchronize across Risk, Reports, and Automation Logs.</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('loans')}
            className="text-xs font-semibold text-[#1E6B15] hover:text-[#133616] cursor-pointer whitespace-nowrap"
          >
            View all loans
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-[#142618]/12 text-xs font-semibold text-[#5F7261]">
                <th className="py-2.5 pr-4">Application</th>
                <th className="py-2.5 pr-4">Applicant</th>
                <th className="py-2.5 pr-4">Loan Type</th>
                <th className="py-2.5 pr-4 text-right">Amount</th>
                <th className="py-2.5 pr-4 text-right">Score</th>
                <th className="py-2.5 pr-4">Risk</th>
                <th className="py-2.5 pr-4">Status</th>
                {!isCustomer && <th className="py-2.5 text-right">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#142618]/8 text-sm">
              {scopedApplications.slice(0, 5).map((app) => (
                <tr key={app.id} className="hover:bg-white/45 transition-colors">
                  <td className="py-3 pr-4 font-mono text-xs font-semibold text-[#133616] whitespace-nowrap">{app.id}</td>
                  <td className="py-3 pr-4 font-medium text-[#142618] whitespace-nowrap">{app.customerName}</td>
                  <td className="py-3 pr-4 text-[#3F5442] whitespace-nowrap">{app.loanType}</td>
                  <td className="py-3 pr-4 text-right font-mono tabular-nums text-[#142618] whitespace-nowrap">
                    {formatINR(app.amount, true)}
                  </td>
                  <td className="py-3 pr-4 text-right font-mono tabular-nums text-[#142618]">{app.creditScoreSnapshot}</td>
                  <td className={`py-3 pr-4 text-xs whitespace-nowrap ${statusTextClass(app.riskLevel)}`}>
                    {app.riskLevel}
                  </td>
                  <td className={`py-3 pr-4 text-xs whitespace-nowrap ${statusTextClass(app.status)}`}>
                    {app.status}
                  </td>
                  {!isCustomer && (
                    <td className="py-3 text-right whitespace-nowrap">
                      {app.status === 'Pending Review' || app.status === 'Eligible for Review' ? (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onQuickDecision(app.id, 'Approved', 'Approved from overview quick action.')}
                            className="px-2.5 py-1 rounded-lg bg-[#59C749] text-[#0E240D] text-xs font-semibold hover:bg-[#68D458] cursor-pointer"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => onQuickDecision(app.id, 'Rejected', 'Rejected during initial review.')}
                            className="px-2.5 py-1 rounded-lg border border-[#142618]/15 text-[#B42318] text-xs font-semibold hover:bg-[#FEF3F2] cursor-pointer"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onNavigate('loans')}
                          className="text-xs font-semibold text-[#3F5442] hover:text-[#133616] cursor-pointer"
                        >
                          Inspect
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
