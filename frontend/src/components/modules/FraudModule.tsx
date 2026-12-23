import { useState } from 'react';
import { ShieldCheck, AlertOctagon } from 'lucide-react';
import type { FraudAlert } from '../../types/banking';
import { statusTextClass } from '../../utils/exportUtils';

interface FraudModuleProps {
  alerts: FraudAlert[];
  onUpdateAlert: (alertId: string, status: FraudAlert['status'], note: string) => void;
}

export function FraudModule({ alerts, onUpdateAlert }: FraudModuleProps) {
  const [filter, setFilter] = useState<'All' | FraudAlert['status']>('All');
  const [selectedId, setSelectedId] = useState(alerts[0]?.id || '');
  const [noteDraft, setNoteDraft] = useState('');

  const filtered = filter === 'All' ? alerts : alerts.filter((a) => a.status === filter);
  const active = filtered.find((a) => a.id === selectedId) || filtered[0];

  const handleAction = (status: FraudAlert['status']) => {
    if (!active) return;
    onUpdateAlert(active.id, status, noteDraft.trim() || `Marked as ${status} by analyst.`);
    setNoteDraft('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#133616]">
            Fraud Detection System
          </h1>
          <p className="text-sm text-[#3F5442] mt-1">
            Score thresholds: Safe (0–20) · Suspicious (21–50) · Fraud Risk (51–100).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#142618]/6 self-start">
          {(['All', 'Open', 'Investigating', 'Escalated', 'Cleared'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                filter === s ? 'bg-[#FFFDF1] text-[#133616] shadow-sm' : 'text-[#3F5442] hover:text-[#133616]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <section className="xl:col-span-6 glass-surface rounded-2xl p-6 overflow-x-auto">
          {filtered.length === 0 ? (
            <p className="text-sm text-[#5F7261] py-8 text-center">No fraud alerts under this filter.</p>
          ) : (
            <table className="w-full text-left border-collapse min-w-[500px]">
              <thead>
                <tr className="border-b border-[#142618]/12 text-xs font-semibold text-[#5F7261]">
                  <th className="py-2.5 pr-3">Alert</th>
                  <th className="py-2.5 pr-3">Applicant</th>
                  <th className="py-2.5 pr-3">Indicator</th>
                  <th className="py-2.5 pr-3 text-right">Score</th>
                  <th className="py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#142618]/8 text-xs">
                {filtered.map((a) => (
                  <tr
                    key={a.id}
                    onClick={() => {
                      setSelectedId(a.id);
                      setNoteDraft('');
                    }}
                    className={`cursor-pointer transition-colors ${active?.id === a.id ? 'bg-[#E6F7E2]/65' : 'hover:bg-white/45'}`}
                  >
                    <td className="py-3 pr-3 font-mono font-semibold text-[#133616] whitespace-nowrap">{a.id}</td>
                    <td className="py-3 pr-3 font-medium text-[#142618] whitespace-nowrap">{a.customerName}</td>
                    <td className="py-3 pr-3 text-[#3F5442] whitespace-nowrap">{a.indicator}</td>
                    <td className="py-3 pr-3 text-right font-mono font-semibold tabular-nums text-[#133616]">{a.fraudScore}</td>
                    <td className={`py-3 whitespace-nowrap ${statusTextClass(a.status)}`}>{a.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        {active && (
          <section className="xl:col-span-6 glass-surface rounded-2xl p-6 space-y-5">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#142618]/10">
              <div>
                <p className="font-mono text-xs text-[#5F7261]">{active.id} · {active.applicationId} · {active.createdAt}</p>
                <h2 className="font-display text-xl font-bold text-[#133616] mt-0.5">{active.indicator}</h2>
                <p className="text-xs text-[#3F5442] mt-0.5">Applicant: {active.customerName}</p>
              </div>
              <div className="text-right">
                <p className="font-display text-3xl font-bold text-[#133616] tabular-nums">{active.fraudScore}</p>
                <p className={`text-xs ${statusTextClass(active.fraudStatus)}`}>{active.fraudStatus}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="rounded-xl bg-white/65 border border-[#142618]/10 p-4 space-y-1">
                <p className="font-semibold text-[#5F7261]">Declared Application Data</p>
                <p className="text-sm text-[#142618] font-medium">{active.declaredSnippet}</p>
              </div>
              <div className="rounded-xl bg-[#FEF3F2]/75 border border-[#FECDCA] p-4 space-y-1">
                <p className="font-semibold text-[#B42318]">Detected Anomaly</p>
                <p className="text-sm text-[#7A271A] font-medium">{active.detectedSnippet}</p>
              </div>
            </div>

            <div className="text-xs space-y-1">
              <p className="font-semibold text-[#133616]">Latest Investigation Log</p>
              <p className="text-[#3F5442]">{active.analystNote}</p>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#142618]/10">
              <label htmlFor="fraud-note" className="block text-xs font-semibold text-[#133616]">
                Add investigation note
              </label>
              <input
                id="fraud-note"
                type="text"
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Document KYC call result, invoice match, or escalation reason..."
                className="w-full rounded-xl border border-[#142618]/15 bg-white/80 px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#59C749]"
              />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleAction('Cleared')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#59C749] text-[#0E240D] text-xs font-semibold hover:bg-[#68D458] cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Mark Cleared
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('Investigating')}
                  className="px-4 py-2 rounded-xl border border-[#142618]/15 bg-white/70 text-[#9A5B06] text-xs font-semibold hover:bg-white cursor-pointer"
                >
                  Investigating
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('Escalated')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B42318] text-[#FFFDF1] text-xs font-semibold hover:bg-[#912018] cursor-pointer"
                >
                  <AlertOctagon className="w-4 h-4" />
                  Escalate Fraud Case
                </button>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
