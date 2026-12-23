import { useState, type FormEvent } from 'react';
import { UserPlus, Check } from 'lucide-react';
import type { BankUser, UserRole } from '../../types/banking';
import { statusTextClass } from '../../utils/exportUtils';

interface UsersModuleProps {
  currentUser: BankUser;
  users: BankUser[];
  onAddAnalyst: (payload: { name: string; email: string; mobile: string; department: string }) => void;
  onToggleUserStatus: (userId: string) => void;
  onUpdateProfile: (userId: string, payload: { name: string; mobile: string; address: string; newPassword?: string }) => void;
}

const ROLE_LABELS: Record<UserRole, string> = {
  super_admin: 'Super Admin (CEO)',
  branch_manager: 'Admin (Branch Manager)',
  financial_analyst: 'Financial Analyst',
  customer: 'Customer',
};

export function UsersModule({
  currentUser,
  users,
  onAddAnalyst,
  onToggleUserStatus,
  onUpdateProfile,
}: UsersModuleProps) {
  const isAdmin = currentUser.role === 'super_admin' || currentUser.role === 'branch_manager';
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');
  const [showAddForm, setShowAddForm] = useState(false);

  const [aName, setAName] = useState('');
  const [aEmail, setAEmail] = useState('');
  const [aMobile, setAMobile] = useState('');
  const [aDept, setADept] = useState('Retail Credit Underwriting');
  const [aErr, setAErr] = useState('');

  const [pName, setPName] = useState(currentUser.name);
  const [pMobile, setPMobile] = useState(currentUser.mobile);
  const [pAddress, setPAddress] = useState(currentUser.address);
  const [pPassword, setPPassword] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  const filtered = roleFilter === 'all' ? users : users.filter((u) => u.role === roleFilter);

  const handleAddAnalyst = (e: FormEvent) => {
    e.preventDefault();
    setAErr('');
    if (!aName.trim() || !aEmail.includes('@') || !aMobile.trim()) {
      setAErr('Provide name, valid email, and mobile number.');
      return;
    }
    onAddAnalyst({
      name: aName.trim(),
      email: aEmail.trim(),
      mobile: aMobile.trim(),
      department: aDept.trim(),
    });
    setAName('');
    setAEmail('');
    setAMobile('');
    setShowAddForm(false);
  };

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    onUpdateProfile(currentUser.id, {
      name: pName.trim() || currentUser.name,
      mobile: pMobile.trim() || currentUser.mobile,
      address: pAddress.trim() || currentUser.address,
      newPassword: pPassword.length >= 6 ? pPassword : undefined,
    });
    setPPassword('');
    setSavedMsg('Profile saved to local workspace.');
    setTimeout(() => setSavedMsg(''), 2800);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#133616]">
            User Management & Profile
          </h1>
          <p className="text-sm text-[#3F5442] mt-1">
            Role-based directory for Super Admins, Financial Analysts, and registered Customers.
          </p>
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#133616] text-[#FFFDF1] text-xs font-semibold hover:bg-[#1E5022] transition-colors cursor-pointer whitespace-nowrap"
          >
            <UserPlus className="w-4 h-4" />
            {showAddForm ? 'Cancel' : 'Add Financial Analyst'}
          </button>
        )}
      </div>

      {isAdmin && showAddForm && (
        <form onSubmit={handleAddAnalyst} className="glass-surface rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#133616]">Invite Financial Analyst</h2>
          {aErr && <p className="text-xs text-[#B42318]">{aErr}</p>}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input
              type="text"
              placeholder="Full name"
              aria-label="Analyst full name"
              value={aName}
              onChange={(e) => setAName(e.target.value)}
              className="rounded-xl border border-[#142618]/15 bg-white/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#59C749]"
            />
            <input
              type="email"
              placeholder="analyst@rainbowbank.in"
              aria-label="Analyst email"
              value={aEmail}
              onChange={(e) => setAEmail(e.target.value)}
              className="rounded-xl border border-[#142618]/15 bg-white/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#59C749]"
            />
            <input
              type="tel"
              placeholder="+91 98000 00000"
              aria-label="Analyst mobile"
              value={aMobile}
              onChange={(e) => setAMobile(e.target.value)}
              className="rounded-xl border border-[#142618]/15 bg-white/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#59C749]"
            />
            <input
              type="text"
              placeholder="Department"
              aria-label="Analyst department"
              value={aDept}
              onChange={(e) => setADept(e.target.value)}
              className="rounded-xl border border-[#142618]/15 bg-white/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#59C749]"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#59C749] text-[#0E240D] text-xs font-semibold hover:bg-[#68D458] cursor-pointer"
            >
              Create Analyst Account
            </button>
          </div>
        </form>
      )}

      {/* Personal Profile Editor */}
      <section className="glass-surface rounded-2xl p-6">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#133616]">Your Account Settings</h2>
            <p className="text-xs text-[#5F7261]">
              {currentUser.email} · {ROLE_LABELS[currentUser.role]}
            </p>
          </div>
          {savedMsg && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E6B15]">
              <Check className="w-3.5 h-3.5" />
              {savedMsg}
            </span>
          )}
        </div>
        <form onSubmit={handleSaveProfile} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
          <div>
            <label htmlFor="prof-name" className="block text-xs font-semibold text-[#133616] mb-1">Full Name</label>
            <input
              id="prof-name"
              type="text"
              value={pName}
              onChange={(e) => setPName(e.target.value)}
              className="w-full rounded-xl border border-[#142618]/15 bg-white/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#59C749]"
            />
          </div>
          <div>
            <label htmlFor="prof-mobile" className="block text-xs font-semibold text-[#133616] mb-1">Mobile</label>
            <input
              id="prof-mobile"
              type="tel"
              value={pMobile}
              onChange={(e) => setPMobile(e.target.value)}
              className="w-full rounded-xl border border-[#142618]/15 bg-white/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#59C749]"
            />
          </div>
          <div>
            <label htmlFor="prof-addr" className="block text-xs font-semibold text-[#133616] mb-1">Address</label>
            <input
              id="prof-addr"
              type="text"
              value={pAddress}
              onChange={(e) => setPAddress(e.target.value)}
              className="w-full rounded-xl border border-[#142618]/15 bg-white/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#59C749]"
            />
          </div>
          <div>
            <label htmlFor="prof-pw" className="block text-xs font-semibold text-[#133616] mb-1">New Password (optional)</label>
            <div className="flex gap-2">
              <input
                id="prof-pw"
                type="password"
                placeholder="Min 6 chars"
                value={pPassword}
                onChange={(e) => setPPassword(e.target.value)}
                className="min-w-0 flex-1 rounded-xl border border-[#142618]/15 bg-white/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#59C749]"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#133616] text-[#FFFDF1] text-xs font-semibold hover:bg-[#1E5022] cursor-pointer whitespace-nowrap"
              >
                Save
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* Directory Table */}
      <section className="glass-surface rounded-2xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-[#133616]">Role Directory</h2>
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#142618]/6 self-start">
            {([
              ['all', 'All'],
              ['super_admin', 'CEO'],
              ['branch_manager', 'Managers'],
              ['financial_analyst', 'Analysts'],
              ['customer', 'Customers'],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setRoleFilter(key)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  roleFilter === key ? 'bg-[#FFFDF1] text-[#133616] shadow-sm' : 'text-[#3F5442] hover:text-[#133616]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[660px]">
            <thead>
              <tr className="border-b border-[#142618]/12 text-xs font-semibold text-[#5F7261]">
                <th className="py-2.5 pr-4">User ID</th>
                <th className="py-2.5 pr-4">Name</th>
                <th className="py-2.5 pr-4">Email</th>
                <th className="py-2.5 pr-4">Role</th>
                <th className="py-2.5 pr-4">Department / City</th>
                <th className="py-2.5 pr-4">Status</th>
                {isAdmin && <th className="py-2.5 text-right">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#142618]/8 text-sm">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-white/45 transition-colors">
                  <td className="py-3 pr-4 font-mono text-xs text-[#5F7261]">{u.id}</td>
                  <td className="py-3 pr-4 font-medium text-[#133616] whitespace-nowrap">{u.name}</td>
                  <td className="py-3 pr-4 text-xs text-[#3F5442]">{u.email}</td>
                  <td className="py-3 pr-4 text-xs text-[#3F5442] whitespace-nowrap">{ROLE_LABELS[u.role]}</td>
                  <td className="py-3 pr-4 text-xs text-[#3F5442]">{u.department || u.address}</td>
                  <td className={`py-3 pr-4 text-xs ${statusTextClass(u.status)}`}>{u.status}</td>
                  {isAdmin && (
                    <td className="py-3 text-right">
                      {u.id !== currentUser.id ? (
                        <button
                          type="button"
                          onClick={() => onToggleUserStatus(u.id)}
                          className="text-xs font-semibold text-[#1E6B15] hover:text-[#133616] cursor-pointer"
                        >
                          {u.status === 'Active' ? 'Deactivate' : 'Activate'}
                        </button>
                      ) : (
                        <span className="text-xs text-[#5F7261]">Current</span>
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
