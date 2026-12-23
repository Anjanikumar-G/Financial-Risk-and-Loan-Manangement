import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  FileText,
  Gauge,
  Landmark,
  ShieldAlert,
  ShieldCheck,
  BarChart3,
  MessageSquareText,
  Workflow,
  Menu,
  X,
  LogOut,
  RotateCcw,
} from 'lucide-react';
import { DEMO_ACCOUNTS } from '../data/seedData';
import type { BankUser, ModuleKey, UserRole } from '../types/banking';

interface DashboardShellProps {
  user: BankUser;
  activeModule: ModuleKey;
  onSelectModule: (mod: ModuleKey) => void;
  onSwitchRole: (role: UserRole) => void;
  onLogout: () => void;
  onResetDemo: () => void;
  toastMessage: string;
  children: ReactNode;
}

const NAV_ITEMS: { key: ModuleKey; label: string; icon: typeof LayoutDashboard; roles: UserRole[] }[] = [
  { key: 'overview', label: 'Overview & Analytics', icon: LayoutDashboard, roles: ['super_admin', 'branch_manager', 'financial_analyst', 'customer'] },
  { key: 'users', label: 'Users & Profile', icon: Users, roles: ['super_admin', 'branch_manager', 'financial_analyst', 'customer'] },
  { key: 'profiles', label: 'Financial Profiles', icon: FileText, roles: ['super_admin', 'branch_manager', 'financial_analyst', 'customer'] },
  { key: 'credit', label: 'Credit Scores', icon: Gauge, roles: ['super_admin', 'branch_manager', 'financial_analyst', 'customer'] },
  { key: 'loans', label: 'Loan Eligibility', icon: Landmark, roles: ['super_admin', 'branch_manager', 'financial_analyst', 'customer'] },
  { key: 'risk', label: 'Risk Analysis', icon: ShieldAlert, roles: ['super_admin', 'branch_manager', 'financial_analyst'] },
  { key: 'fraud', label: 'Fraud Detection', icon: ShieldCheck, roles: ['super_admin', 'branch_manager', 'financial_analyst'] },
  { key: 'reports', label: 'Reports', icon: BarChart3, roles: ['super_admin', 'branch_manager', 'financial_analyst'] },
  { key: 'assistant', label: 'AI Assistant', icon: MessageSquareText, roles: ['super_admin', 'branch_manager', 'financial_analyst', 'customer'] },
  { key: 'automation', label: 'Automation & APIs', icon: Workflow, roles: ['super_admin', 'branch_manager'] },
];

const ROLE_DISPLAY: Record<UserRole, string> = {
  super_admin: 'Super Admin (CEO)',
  branch_manager: 'Admin (Branch Manager)',
  financial_analyst: 'Financial Analyst',
  customer: 'Customer',
};

export function DashboardShell({
  user,
  activeModule,
  onSelectModule,
  onSwitchRole,
  onLogout,
  onResetDemo,
  toastMessage,
  children,
}: DashboardShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleNav = NAV_ITEMS.filter((item) => item.roles.includes(user.role));
  const currentItem = NAV_ITEMS.find((i) => i.key === activeModule) || NAV_ITEMS[0];

  const handleSelect = (key: ModuleKey) => {
    onSelectModule(key);
    setMobileOpen(false);
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full p-4 justify-between gap-6">
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2 pt-1">
          <button
            type="button"
            onClick={onLogout}
            className="font-display text-xl font-bold tracking-tight text-[#133616] cursor-pointer whitespace-nowrap"
          >
            Rainbow Bank
          </button>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-[#3F5442] hover:bg-[#142618]/8 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav aria-label="Workspace modules" className="space-y-1">
          {visibleNav.map((item) => {
            const Icon = item.icon;
            const active = activeModule === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleSelect(item.key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer text-left ${
                  active
                    ? 'bg-[#59C749]/25 text-[#133616] font-semibold shadow-sm'
                    : 'text-[#3F5442] hover:bg-white/60 hover:text-[#133616]'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#1E6B15]' : 'text-[#5F7261]'}`} aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Role Switcher & Session Footer */}
      <div className="space-y-4 pt-4 border-t border-[#142618]/10">
        <div className="space-y-2 px-1">
          <p className="text-[11px] font-semibold text-[#5F7261]">Switch Demo Role</p>
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#142618]/6">
            {DEMO_ACCOUNTS.map((acc) => {
              const short =
                acc.role === 'super_admin'
                  ? 'CEO'
                  : acc.role === 'branch_manager'
                    ? 'Manager'
                    : acc.role === 'financial_analyst'
                      ? 'Analyst'
                      : 'Customer';
              const active = user.role === acc.role;
              return (
                <button
                  key={acc.role}
                  type="button"
                  onClick={() => onSwitchRole(acc.role)}
                  className={`py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                    active ? 'bg-[#FFFDF1] text-[#133616] shadow-sm' : 'text-[#3F5442] hover:text-[#133616]'
                  }`}
                >
                  {short}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2.5 px-2">
          {user.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-xl object-cover border border-white/80 shrink-0"
            />
          ) : (
            <div className="w-9 h-9 rounded-xl bg-[#E6F7E2] text-[#1E6B15] font-display font-bold text-xs flex items-center justify-center shrink-0">
              {user.name
                .split(' ')
                .filter(Boolean)
                .map((part) => part[0])
                .slice(0, 2)
                .join('')
                .toUpperCase()}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[#133616] truncate">{user.name}</p>
            <p className="text-[11px] text-[#5F7261] truncate">{ROLE_DISPLAY[user.role]}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-1">
          <button
            type="button"
            onClick={onResetDemo}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl border border-[#142618]/12 text-xs font-medium text-[#3F5442] hover:bg-white/70 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Data
          </button>
          <button
            type="button"
            onClick={onLogout}
            aria-label="Sign out to home page"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-[#142618]/12 text-xs font-semibold text-[#133616] hover:bg-white/70 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Exit
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen mantis-ambient text-[#142618] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-[256px] shrink-0 h-screen sticky top-0 glass-panel border-y-0 border-l-0 no-print">
        <div className="w-full overflow-y-auto">{renderSidebarContent()}</div>
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden no-print" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#133616]/30 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-[264px] max-w-[85vw] h-full glass-surface bg-[#FFFDF1]/96 shadow-2xl overflow-y-auto"
            >
              {renderSidebarContent()}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 px-4 sm:px-6 lg:px-8 pt-4 pb-2 bg-gradient-to-b from-[#FFFDF1] via-[#FFFDF1]/90 to-transparent no-print">
          <div className="glass-nav rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4 bg-[#FFFDF1]/92">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                aria-label="Open navigation menu"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 rounded-xl text-[#133616] hover:bg-[#142618]/8 cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 text-sm min-w-0">
                <span className="text-[#5F7261] hidden sm:inline whitespace-nowrap">{ROLE_DISPLAY[user.role]}</span>
                <span className="text-[#5F7261] hidden sm:inline" aria-hidden="true">/</span>
                <span className="font-semibold text-[#133616] truncate">{currentItem.label}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="px-3.5 py-1.5 rounded-xl border border-[#142618]/12 bg-white/65 text-xs font-semibold text-[#133616] hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Sign Out
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-[1360px] w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Transient Feedback Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            className="fixed bottom-5 right-5 z-50 rounded-2xl bg-[#133616] text-[#FFFDF1] px-4 py-3 text-xs font-medium shadow-xl max-w-sm no-print"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
