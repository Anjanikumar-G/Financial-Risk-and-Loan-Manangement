import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import type {
  AssistantMessage,
  CustomerDocument,
  CustomerFinancialProfile,
  FraudAlert,
  LoanApplication,
} from '../../types/banking';
import { generateAssistantResponse } from '../../utils/financeEngine';

interface AssistantModuleProps {
  customers: CustomerFinancialProfile[];
  applications: LoanApplication[];
  documents: CustomerDocument[];
  fraudAlerts: FraudAlert[];
  messages: AssistantMessage[];
  onAppendMessages: (msgs: AssistantMessage[]) => void;
}

const QUICK_PROMPTS = [
  "Analyze this customer's loan application.",
  'Why is this customer classified as high risk?',
  "Summarize the customer's repayment history.",
  'What documents are missing?',
  'Explain the loan eligibility policy criteria.',
];

export function AssistantModule({
  customers,
  applications,
  documents,
  fraudAlerts,
  messages,
  onAppendMessages,
}: AssistantModuleProps) {
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');
  const [input, setInput] = useState('');

  const selectedCustomer = customers.find((c) => c.id === selectedCustomerId);

  const sendQuery = (rawQuery: string) => {
    const query = rawQuery.trim();
    if (!query) return;
    const ts = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const answer = generateAssistantResponse(query, selectedCustomer, applications, documents, fraudAlerts);
    onAppendMessages([
      {
        id: `MSG-${Date.now()}-U`,
        sender: 'user',
        content: query,
        timestamp: ts,
        relatedCustomer: selectedCustomer?.name,
      },
      {
        id: `MSG-${Date.now()}-A`,
        sender: 'assistant',
        content: answer,
        timestamp: ts,
        relatedCustomer: selectedCustomer?.name,
      },
    ]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuery(input);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#133616]">
            AI Financial Assistant
          </h1>
          <p className="text-sm text-[#3F5442] mt-1">
            Frontend analysis engine grounded in live applicant data — structured to wire straight to POST /api/ai/chat/.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="ai-customer" className="text-xs font-semibold text-[#5F7261] whitespace-nowrap">Context</label>
          <select
            id="ai-customer"
            value={selectedCustomerId}
            onChange={(e) => setSelectedCustomerId(e.target.value)}
            className="rounded-xl border border-[#142618]/15 bg-white/80 px-3 py-2 text-sm text-[#133616] focus:outline-none focus:ring-2 focus:ring-[#59C749]"
          >
            {customers.map((c) => (
              <option key={c.id} value={c.id}>{c.name} ({c.creditScore})</option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick Queries */}
      <div className="flex flex-wrap gap-2">
        {QUICK_PROMPTS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => sendQuery(q)}
            className="px-3 py-1.5 rounded-xl border border-[#142618]/12 bg-white/65 text-xs font-medium text-[#133616] hover:bg-[#E6F7E2] transition-colors cursor-pointer"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat Panel */}
      <section className="glass-surface rounded-2xl p-6 flex flex-col min-h-[440px] max-h-[600px]">
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  msg.sender === 'user'
                    ? 'bg-[#133616] text-[#FFFDF1]'
                    : 'bg-white/80 border border-[#142618]/10 text-[#142618]'
                }`}
              >
                {msg.relatedCustomer && (
                  <p className={`text-[11px] font-mono mb-1 ${msg.sender === 'user' ? 'text-[#DFF7DA]' : 'text-[#5F7261]'}`}>
                    {msg.relatedCustomer} · {msg.timestamp}
                  </p>
                )}
                {msg.content}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-3 border-t border-[#142618]/10">
          <input
            type="text"
            aria-label="Ask AI financial assistant"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about credit scores, missing documents, high-risk drivers, or policy..."
            className="flex-1 min-w-0 rounded-xl border border-[#142618]/15 bg-white/85 px-4 py-2.5 text-sm text-[#142618] focus:outline-none focus:ring-2 focus:ring-[#59C749]"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#59C749] text-[#0E240D] text-sm font-semibold hover:bg-[#68D458] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Send className="w-4 h-4" />
            Ask
          </button>
        </form>
      </section>
    </div>
  );
}
