import { useState, type ChangeEvent } from 'react';
import { Upload, ScanSearch, Mail } from 'lucide-react';
import type { BankUser, CustomerDocument, CustomerFinancialProfile, DocumentType } from '../../types/banking';
import { formatINR } from '../../utils/financeEngine';
import { statusTextClass } from '../../utils/exportUtils';

interface ProfilesModuleProps {
  currentUser: BankUser;
  customers: CustomerFinancialProfile[];
  documents: CustomerDocument[];
  onRunOcr: (docId: string) => void;
  onUploadDocument: (payload: { customerId: string; type: DocumentType; fileName: string }) => void;
  onNotifyMissing: (customerId: string) => void;
}

const DOC_TYPES: DocumentType[] = ['PAN Card', 'Aadhaar Card', 'Salary Slip', 'Bank Statement'];

export function ProfilesModule({
  currentUser,
  customers,
  documents,
  onRunOcr,
  onUploadDocument,
  onNotifyMissing,
}: ProfilesModuleProps) {
  const isCustomer = currentUser.role === 'customer';
  const scopedCustomers = isCustomer
    ? customers.filter((c) => c.id === currentUser.customerId)
    : customers;
  const [selectedId, setSelectedId] = useState(scopedCustomers[0]?.id || customers[0]?.id || '');
  const [uploadType, setUploadType] = useState<DocumentType>('Salary Slip');

  const profile = scopedCustomers.find((c) => c.id === selectedId) || scopedCustomers[0];
  const custDocs = profile ? documents.filter((d) => d.customerId === profile.id) : [];

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !profile) return;
    onUploadDocument({ customerId: profile.id, type: uploadType, fileName: file.name });
    e.target.value = '';
  };

  if (!profile) {
    return (
      <div className="glass-surface rounded-2xl p-8 text-center text-sm text-[#3F5442]">
        No customer financial profile linked yet.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#133616]">
            Financial Profiles & OCR Verification
          </h1>
          <p className="text-sm text-[#3F5442] mt-1">
            Inspect personal KYC, employment, income, banking records, and extracted document variances.
          </p>
        </div>

        {!isCustomer && (
          <div className="flex items-center gap-2">
            <label htmlFor="profile-select" className="text-xs font-semibold text-[#5F7261] whitespace-nowrap">Customer</label>
            <select
              id="profile-select"
              value={profile.id}
              onChange={(e) => setSelectedId(e.target.value)}
              className="rounded-xl border border-[#142618]/15 bg-white/80 px-3 py-2 text-sm text-[#133616] focus:outline-none focus:ring-2 focus:ring-[#59C749]"
            >
              {scopedCustomers.map((c) => (
                <option key={c.id} value={c.id}>{c.name} ({c.id})</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Structured Financial Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <section className="lg:col-span-7 glass-surface rounded-2xl p-6 space-y-5">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#142618]/10">
            <div>
              <h2 className="font-display text-xl font-bold text-[#133616]">{profile.name}</h2>
              <p className="text-xs text-[#5F7261] mt-0.5">
                {profile.id} · {profile.email} · {profile.mobile}
              </p>
            </div>
            <span className={`text-xs ${profile.profileCompleted ? 'text-[#1E6B15] font-semibold' : 'text-[#9A5B06] font-semibold'}`}>
              {profile.profileCompleted ? 'Profile Complete' : 'Documents Pending'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="space-y-2.5">
              <h3 className="text-xs font-semibold text-[#5F7261]">Personal & Identity</h3>
              <dl className="space-y-1.5">
                <div className="flex justify-between gap-2"><dt className="text-[#5F7261]">DOB</dt><dd className="font-mono text-xs">{profile.dob}</dd></div>
                <div className="flex justify-between gap-2"><dt className="text-[#5F7261]">PAN Number</dt><dd className="font-mono text-xs font-semibold">{profile.pan}</dd></div>
                <div className="flex justify-between gap-2"><dt className="text-[#5F7261]">Aadhaar</dt><dd className="font-mono text-xs">{profile.aadhaarMasked}</dd></div>
                <div className="flex justify-between gap-2"><dt className="text-[#5F7261]">City</dt><dd className="text-right text-xs">{profile.address}</dd></div>
              </dl>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-semibold text-[#5F7261]">Employment & Tenure</h3>
              <dl className="space-y-1.5">
                <div className="flex justify-between gap-2"><dt className="text-[#5F7261]">Company</dt><dd className="text-right text-xs font-medium">{profile.companyName}</dd></div>
                <div className="flex justify-between gap-2"><dt className="text-[#5F7261]">Job Role</dt><dd className="text-right text-xs">{profile.jobRole}</dd></div>
                <div className="flex justify-between gap-2"><dt className="text-[#5F7261]">Type</dt><dd className="text-xs">{profile.employmentType}</dd></div>
                <div className="flex justify-between gap-2"><dt className="text-[#5F7261]">Experience</dt><dd className="font-mono text-xs tabular-nums">{profile.experienceYears} years</dd></div>
              </dl>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-[#142618]/8">
              <h3 className="text-xs font-semibold text-[#5F7261]">Income & Obligations</h3>
              <dl className="space-y-1.5">
                <div className="flex justify-between gap-2"><dt className="text-[#5F7261]">Monthly Income</dt><dd className="font-mono text-xs font-semibold tabular-nums">{formatINR(profile.monthlyIncome)}</dd></div>
                <div className="flex justify-between gap-2"><dt className="text-[#5F7261]">Annual Income</dt><dd className="font-mono text-xs tabular-nums">{formatINR(profile.monthlyIncome * 12)}</dd></div>
                <div className="flex justify-between gap-2"><dt className="text-[#5F7261]">Existing EMIs</dt><dd className="font-mono text-xs tabular-nums">{formatINR(profile.existingEmi)}/mo</dd></div>
              </dl>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-[#142618]/8">
              <h3 className="text-xs font-semibold text-[#5F7261]">Banking Details</h3>
              <dl className="space-y-1.5">
                <div className="flex justify-between gap-2"><dt className="text-[#5F7261]">Bank Name</dt><dd className="text-xs font-medium">{profile.bankName}</dd></div>
                <div className="flex justify-between gap-2"><dt className="text-[#5F7261]">Account</dt><dd className="font-mono text-xs">{profile.accountMasked}</dd></div>
                <div className="flex justify-between gap-2"><dt className="text-[#5F7261]">Current Balance</dt><dd className="font-mono text-xs font-semibold tabular-nums">{formatINR(profile.currentBalance)}</dd></div>
              </dl>
            </div>
          </div>
        </section>

        {/* Upload & Reminders */}
        <section className="lg:col-span-5 glass-surface rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div>
              <h2 className="font-display text-lg font-bold text-[#133616]">Upload Document for OCR</h2>
              <p className="text-xs text-[#5F7261] mt-1">
                Simulated client-side upload queues Tesseract/Gemini OCR extraction comparison.
              </p>
            </div>

            <div>
              <label htmlFor="doc-type" className="block text-xs font-semibold text-[#133616] mb-1.5">
                Document Type
              </label>
              <select
                id="doc-type"
                value={uploadType}
                onChange={(e) => setUploadType(e.target.value as DocumentType)}
                className="w-full rounded-xl border border-[#142618]/15 bg-white/85 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#59C749]"
              >
                {DOC_TYPES.map((dt) => (
                  <option key={dt} value={dt}>{dt}</option>
                ))}
              </select>
            </div>

            <label className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#1E6B15]/40 bg-[#E6F7E2]/35 px-4 py-6 text-center cursor-pointer hover:bg-[#E6F7E2]/60 transition-colors">
              <Upload className="w-5 h-5 text-[#1E6B15]" />
              <span className="text-xs font-semibold text-[#133616]">Choose PDF, JPG, or PNG file</span>
              <span className="text-[11px] text-[#5F7261]">Or click sample trigger below</span>
              <input type="file" accept=".pdf,.png,.jpg,.jpeg" className="sr-only" onChange={handleFileChange} />
            </label>

            <button
              type="button"
              onClick={() => onUploadDocument({
                customerId: profile.id,
                type: uploadType,
                fileName: `${profile.name.toLowerCase().replace(/\s+/g, '_')}_${uploadType.toLowerCase().replace(/\s+/g, '_')}.pdf`,
              })}
              className="w-full py-2.5 rounded-xl bg-[#59C749] text-[#0E240D] text-xs font-semibold hover:bg-[#68D458] transition-colors cursor-pointer"
            >
              Simulate Sample {uploadType} Upload
            </button>
          </div>

          {!isCustomer && (
            <button
              type="button"
              onClick={() => onNotifyMissing(profile.id)}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#142618]/15 bg-white/60 text-xs font-semibold text-[#133616] hover:bg-white transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              Send Missing Document Reminder
            </button>
          )}
        </section>
      </div>

      {/* OCR Extraction Table */}
      <section className="glass-surface rounded-2xl p-6">
        <h2 className="font-display text-lg font-bold text-[#133616] mb-4">OCR Extraction & Mismatch Check</h2>
        {custDocs.length === 0 ? (
          <p className="text-sm text-[#5F7261]">No documents uploaded for this profile yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-[#142618]/12 text-xs font-semibold text-[#5F7261]">
                  <th className="py-2.5 pr-4">Document</th>
                  <th className="py-2.5 pr-4">Declared Data</th>
                  <th className="py-2.5 pr-4">OCR Extracted</th>
                  <th className="py-2.5 pr-4 text-right">Confidence</th>
                  <th className="py-2.5 pr-4">Status</th>
                  <th className="py-2.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#142618]/8 text-xs">
                {custDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-white/45 transition-colors">
                    <td className="py-3 pr-4">
                      <p className="font-semibold text-[#133616]">{doc.type}</p>
                      <p className="font-mono text-[11px] text-[#5F7261]">{doc.fileName}</p>
                    </td>
                    <td className="py-3 pr-4 text-[#3F5442]">{doc.declaredValue}</td>
                    <td className="py-3 pr-4 text-[#142618] font-medium">{doc.extractedValue}</td>
                    <td className="py-3 pr-4 text-right font-mono tabular-nums text-[#3F5442]">
                      {doc.confidence > 0 ? `${doc.confidence}%` : '—'}
                    </td>
                    <td className={`py-3 pr-4 whitespace-nowrap ${statusTextClass(doc.status)}`}>{doc.status}</td>
                    <td className="py-3 text-right">
                      {doc.status === 'Pending OCR' ? (
                        <button
                          type="button"
                          onClick={() => onRunOcr(doc.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#133616] text-[#FFFDF1] font-semibold hover:bg-[#1E5022] cursor-pointer"
                        >
                          <ScanSearch className="w-3.5 h-3.5" />
                          Run OCR
                        </button>
                      ) : (
                        <span className="text-[#5F7261]">{doc.uploadedAt}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
