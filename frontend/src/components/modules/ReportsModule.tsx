import { useState } from 'react';
import { Download, Printer, Mail } from 'lucide-react';
import type {
  CustomerFinancialProfile,
  FraudAlert,
  LoanApplication,
  ScheduledReport,
} from '../../types/banking';
import { formatINR, getCreditScoreCategory } from '../../utils/financeEngine';
import { downloadCsv, statusTextClass } from '../../utils/exportUtils';

interface ReportsModuleProps {
  customers: CustomerFinancialProfile[];
  applications: LoanApplication[];
  fraudAlerts: FraudAlert[];
  scheduledReports: ScheduledReport[];
  onToggleSchedule: (reportId: string) => void;
  onEmailReport: (reportTitle: string) => void;
}

type ReportTab = 'Customer Assessment' | 'Credit Report' | 'Risk Assessment' | 'Fraud Detection';

export function ReportsModule({
  customers,
  applications,
  fraudAlerts,
  scheduledReports,
  onToggleSchedule,
  onEmailReport,
}: ReportsModuleProps) {
  const [activeTab, setActiveTab] = useState<ReportTab>('Customer Assessment');
  const [emailedBanner, setEmailedBanner] = useState('');

  const handleExportCsv = () => {
    if (activeTab === 'Fraud Detection') {
      downloadCsv(
        'rainbow-fraud-detection-report.csv',
        fraudAlerts.map((f) => ({
          AlertID: f.id,
          ApplicationID: f.applicationId,
          Customer: f.customerName,
          Indicator: f.indicator,
          Score: f.fraudScore,
          FraudStatus: f.fraudStatus,
          CaseStatus: f.status,
        }))
      );
      return;
    }
    if (activeTab === 'Credit Report') {
      downloadCsv(
        'rainbow-credit-report.csv',
        customers.map((c) => ({
          CustomerID: c.id,
          Name: c.name,
          CreditScore: c.creditScore,
          Category: getCreditScoreCategory(c.creditScore),
          ActiveLoans: c.existingActiveLoans,
          UtilizationPct: c.creditCardUtilization,
          Repayment: c.repaymentHistory,
        }))
      );
      return;
    }
    downloadCsv(
      `rainbow-${activeTab.toLowerCase().replace(/\s+/g, '-')}.csv`,
      applications.map((a) => ({
        ApplicationID: a.id,
        Customer: a.customerName,
        LoanType: a.loanType,
        AmountINR: a.amount,
        CreditScore: a.creditScoreSnapshot,
        DTIPct: a.dtiRatio,
        RiskScore: a.riskScore,
        RiskLevel: a.riskLevel,
        Status: a.status,
      }))
    );
  };

  const handleEmail = () => {
    onEmailReport(activeTab);
    setEmailedBanner(`${activeTab} queued for email dispatch and logged in Automation History.`);
    setTimeout(() => setEmailedBanner(''), 3200);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 no-print">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#133616]">
            Report Management
          </h1>
          <p className="text-sm text-[#3F5442] mt-1">
            Export live CSV ledgers, print PDF-ready summaries, and manage scheduled report dispatches.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#59C749] text-[#0E240D] text-xs font-semibold hover:bg-[#68D458] cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            Download CSV
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#142618]/15 bg-white/75 text-[#133616] text-xs font-semibold hover:bg-white cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            Print / PDF
          </button>
          <button
            type="button"
            onClick={handleEmail}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#133616] text-[#FFFDF1] text-xs font-semibold hover:bg-[#1E5022] cursor-pointer whitespace-nowrap"
          >
            <Mail className="w-4 h-4" />
            Email Report
          </button>
        </div>
      </div>

      {emailedBanner && (
        <div className="rounded-xl bg-[#E6F7E2] border border-[#59C749]/40 px-4 py-2.5 text-xs font-semibold text-[#1E6B15] no-print">
          {emailedBanner}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#142618]/6 self-start w-fit no-print">
        {(['Customer Assessment', 'Credit Report', 'Risk Assessment', 'Fraud Detection'] as ReportTab[]).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === tab ? 'bg-[#FFFDF1] text-[#133616] shadow-sm' : 'text-[#3F5442] hover:text-[#133616]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Report Preview */}
      <section className="glass-surface rounded-2xl p-6 print-only space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#142618]/10">
          <div>
            <h2 className="font-display text-xl font-bold text-[#133616]">Rainbow Bank — {activeTab}</h2>
            <p className="text-xs text-[#5F7261]">Generated live from workspace portfolio state · {new Date().toISOString().slice(0, 10)}</p>
          </div>
          <span className="font-mono text-xs text-[#3F5442]">Confidential Internal Report</span>
        </div>

        <div className="overflow-x-auto">
          {activeTab === 'Credit Report' ? (
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-[#142618]/12 text-xs font-semibold text-[#5F7261]">
                  <th className="py-2 pr-4">Customer</th>
                  <th className="py-2 pr-4 text-right">Score</th>
                  <th className="py-2 pr-4">Category</th>
                  <th className="py-2 pr-4 text-right">Active Loans</th>
                  <th className="py-2 pr-4 text-right">Utilization</th>
                  <th className="py-2">Repayment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#142618]/8 text-xs">
                {customers.map((c) => {
                  const cat = getCreditScoreCategory(c.creditScore);
                  return (
                    <tr key={c.id}>
                      <td className="py-2.5 pr-4 font-medium text-[#133616]">{c.name}</td>
                      <td className="py-2.5 pr-4 text-right font-mono tabular-nums">{c.creditScore}</td>
                      <td className={`py-2.5 pr-4 ${statusTextClass(cat)}`}>{cat}</td>
                      <td className="py-2.5 pr-4 text-right font-mono tabular-nums">{c.existingActiveLoans}</td>
                      <td className="py-2.5 pr-4 text-right font-mono tabular-nums">{c.creditCardUtilization}%</td>
                      <td className="py-2.5">{c.repaymentHistory}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : activeTab === 'Fraud Detection' ? (
            <table className="w-full text-left border-collapse min-w-[620px]">
              <thead>
                <tr className="border-b border-[#142618]/12 text-xs font-semibold text-[#5F7261]">
                  <th className="py-2 pr-4">Alert</th>
                  <th className="py-2 pr-4">Applicant</th>
                  <th className="py-2 pr-4">Indicator</th>
                  <th className="py-2 pr-4 text-right">Fraud Score</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#142618]/8 text-xs">
                {fraudAlerts.map((f) => (
                  <tr key={f.id}>
                    <td className="py-2.5 pr-4 font-mono">{f.id}</td>
                    <td className="py-2.5 pr-4 font-medium text-[#133616]">{f.customerName}</td>
                    <td className="py-2.5 pr-4">{f.indicator}</td>
                    <td className="py-2.5 pr-4 text-right font-mono tabular-nums">{f.fraudScore}</td>
                    <td className={`py-2.5 pr-4 ${statusTextClass(f.fraudStatus)}`}>{f.fraudStatus}</td>
                    <td className="py-2.5 text-[#3F5442]">{f.analystNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-[#142618]/12 text-xs font-semibold text-[#5F7261]">
                  <th className="py-2 pr-4">Application</th>
                  <th className="py-2 pr-4">Applicant</th>
                  <th className="py-2 pr-4">Loan Type</th>
                  <th className="py-2 pr-4 text-right">Amount</th>
                  <th className="py-2 pr-4 text-right">Risk</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#142618]/8 text-xs">
                {applications.map((a) => (
                  <tr key={a.id}>
                    <td className="py-2.5 pr-4 font-mono">{a.id}</td>
                    <td className="py-2.5 pr-4 font-medium text-[#133616]">{a.customerName}</td>
                    <td className="py-2.5 pr-4">{a.loanType}</td>
                    <td className="py-2.5 pr-4 text-right font-mono tabular-nums">{formatINR(a.amount, true)}</td>
                    <td className={`py-2.5 pr-4 text-right font-mono tabular-nums ${statusTextClass(a.riskLevel)}`}>
                      {a.riskScore} · {a.riskLevel}
                    </td>
                    <td className={`py-2.5 ${statusTextClass(a.status)}`}>{a.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>

      {/* Scheduled Reports */}
      <section className="glass-surface rounded-2xl p-6 space-y-4 no-print">
        <h2 className="font-display text-lg font-bold text-[#133616]">Scheduled Dispatches</h2>
        <div className="divide-y divide-[#142618]/8">
          {scheduledReports.map((rep) => (
            <div key={rep.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[#133616]">{rep.title}</p>
                <p className="text-xs text-[#5F7261]">
                  {rep.type} · {rep.cadence} · {rep.recipient} · Last sent {rep.lastSent}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleSchedule(rep.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer self-start sm:self-auto ${
                  rep.enabled
                    ? 'bg-[#E6F7E2] text-[#1E6B15] hover:bg-[#d5f0cf]'
                    : 'bg-[#142618]/8 text-[#3F5442] hover:bg-[#142618]/14'
                }`}
              >
                {rep.enabled ? 'Enabled' : 'Paused'}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
