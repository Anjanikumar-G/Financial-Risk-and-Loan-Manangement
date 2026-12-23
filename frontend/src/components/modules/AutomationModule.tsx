import { useState } from 'react';
import { Play } from 'lucide-react';
import { API_ENDPOINTS_SPEC } from '../../data/seedData';
import type { AutomationJob, AutomationLog } from '../../types/banking';
import { statusTextClass } from '../../utils/exportUtils';

interface AutomationModuleProps {
  jobs: AutomationJob[];
  logs: AutomationLog[];
  onToggleJob: (jobId: string) => void;
  onTriggerJob: (jobId: string) => void;
}

export function AutomationModule({ jobs, logs, onToggleJob, onTriggerJob }: AutomationModuleProps) {
  const [tab, setTab] = useState<'jobs' | 'logs' | 'api'>('jobs');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#133616]">
            Automation & Backend Contract
          </h1>
          <p className="text-sm text-[#3F5442] mt-1">
            Trigger workflow tasks, inspect execution history, and reference the Spring Boot REST endpoints.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#142618]/6 self-start">
          {([
            ['jobs', 'Automation Jobs'],
            ['logs', 'Execution History'],
            ['api', 'REST API Spec'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                tab === key ? 'bg-[#FFFDF1] text-[#133616] shadow-sm' : 'text-[#3F5442] hover:text-[#133616]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'jobs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {jobs.map((job) => (
            <article key={job.id} className="glass-surface rounded-2xl p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-base font-bold text-[#133616]">{job.name}</h2>
                    <p className="text-xs text-[#5F7261] mt-0.5">
                      {job.tool} · {job.schedule}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleJob(job.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                      job.enabled
                        ? 'bg-[#E6F7E2] text-[#1E6B15]'
                        : 'bg-[#142618]/8 text-[#5F7261]'
                    }`}
                  >
                    {job.enabled ? 'Active' : 'Paused'}
                  </button>
                </div>
                <p className="text-xs text-[#3F5442] leading-relaxed">{job.description}</p>
              </div>

              <div className="pt-3 border-t border-[#142618]/10 flex items-center justify-between gap-3">
                <p className="text-xs font-mono text-[#5F7261] tabular-nums">
                  {job.successCount} runs · Last: {job.lastRun}
                </p>
                <button
                  type="button"
                  onClick={() => onTriggerJob(job.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#133616] text-[#FFFDF1] text-xs font-semibold hover:bg-[#1E5022] cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5" />
                  Run Now
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {tab === 'logs' && (
        <section className="glass-surface rounded-2xl p-6 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-[#142618]/12 text-xs font-semibold text-[#5F7261]">
                <th className="py-2.5 pr-4">Timestamp</th>
                <th className="py-2.5 pr-4">Task</th>
                <th className="py-2.5 pr-4">Engine</th>
                <th className="py-2.5 pr-4">Target</th>
                <th className="py-2.5 pr-4">Status</th>
                <th className="py-2.5">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#142618]/8 text-xs">
              {logs.map((log) => (
                <tr key={log.id}>
                  <td className="py-3 pr-4 font-mono text-[#5F7261] whitespace-nowrap">{log.timestamp}</td>
                  <td className="py-3 pr-4 font-semibold text-[#133616] whitespace-nowrap">{log.taskName}</td>
                  <td className="py-3 pr-4 text-[#3F5442] whitespace-nowrap">{log.tool}</td>
                  <td className="py-3 pr-4 font-mono text-[#3F5442] whitespace-nowrap">{log.target}</td>
                  <td className={`py-3 pr-4 whitespace-nowrap ${statusTextClass(log.status)}`}>{log.status}</td>
                  <td className="py-3 text-[#3F5442]">{log.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {tab === 'api' && (
        <section className="glass-surface rounded-2xl p-6 space-y-4 overflow-x-auto">
          <p className="text-xs text-[#3F5442]">
            Reference map matching the frontend service payloads so you can connect your Java / Spring Boot backend directly.
          </p>
          <table className="w-full text-left border-collapse min-w-[620px]">
            <thead>
              <tr className="border-b border-[#142618]/12 text-xs font-semibold text-[#5F7261]">
                <th className="py-2.5 pr-4">Group</th>
                <th className="py-2.5 pr-4">Method</th>
                <th className="py-2.5 pr-4">Endpoint</th>
                <th className="py-2.5">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#142618]/8 text-xs">
              {API_ENDPOINTS_SPEC.map((ep) => (
                <tr key={`${ep.method}-${ep.path}`}>
                  <td className="py-3 pr-4 font-semibold text-[#133616] whitespace-nowrap">{ep.group}</td>
                  <td className="py-3 pr-4 font-mono font-semibold text-[#1E6B15]">{ep.method}</td>
                  <td className="py-3 pr-4 font-mono text-[#142618] whitespace-nowrap">{ep.path}</td>
                  <td className="py-3 text-[#3F5442]">{ep.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
