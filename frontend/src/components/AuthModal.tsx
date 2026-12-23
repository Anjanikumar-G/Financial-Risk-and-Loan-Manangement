import { useEffect, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { DEMO_ACCOUNTS } from '../data/seedData';
import type { BankUser, UserRole } from '../types/banking';

interface AuthModalProps {
  open: boolean;
  initialMode: 'login' | 'register';
  users: BankUser[];
  onClose: () => void;
  onLoginSuccess: (user: BankUser) => void;
  onRegisterSuccess: (payload: {
    name: string;
    email: string;
    mobile: string;
    address: string;
    password: string;
  }) => string | null;
  onDemoLogin: (role: UserRole) => void;
}

export function AuthModal({
  open,
  initialMode,
  users,
  onClose,
  onLoginSuccess,
  onRegisterSuccess,
  onDemoLogin,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [email, setEmail] = useState('analyst@rainbowbank.in');
  const [password, setPassword] = useState('Analyst@123');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [address, setAddress] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setError('');
    }
  }, [open, initialMode]);

  const switchMode = (next: 'login' | 'register') => {
    setMode(next);
    setError('');
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password.trim()) {
      setError('Enter both email address and password.');
      return;
    }
    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!found) {
      setError('Invalid credentials. Pick one of the 4 demo logins below or register a customer account.');
      return;
    }
    if (found.status !== 'Active') {
      setError('This account is currently deactivated. Contact a Branch Manager or CEO.');
      return;
    }
    onLoginSuccess(found);
    onClose();
  };

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || !mobile.trim() || !address.trim() || regPassword.length < 6) {
      setError('Complete all fields and choose a password of at least 6 characters.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    const err = onRegisterSuccess({
      name: name.trim(),
      email: email.trim(),
      mobile: mobile.trim(),
      address: address.trim(),
      password: regPassword,
    });
    if (err) {
      setError(err);
      return;
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={mode === 'login' ? 'Sign in to Rainbow Bank' : 'Register Customer Account'}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#133616]/35 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[900px] max-h-[92vh] overflow-y-auto glass-surface bg-[#FFFDF1]/96 rounded-3xl p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#133616]">
                  {mode === 'login' ? 'Rainbow Bank Sign In' : 'Customer Registration'}
                </h2>
                <p className="text-xs text-[#5F7261] mt-1">
                  Sign in with email and password, or enter any of the 4 role dashboards directly.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close authentication modal"
                className="p-2 rounded-xl text-[#3F5442] hover:bg-[#142618]/8 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#142618]/6 mb-6 max-w-xs">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  mode === 'login'
                    ? 'bg-[#FFFDF1] text-[#133616] shadow-sm'
                    : 'text-[#3F5442] hover:text-[#133616]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => switchMode('register')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  mode === 'register'
                    ? 'bg-[#FFFDF1] text-[#133616] shadow-sm'
                    : 'text-[#3F5442] hover:text-[#133616]'
                }`}
              >
                Register
              </button>
            </div>

            {error && (
              <div className="mb-4 rounded-xl bg-[#FEF3F2] border border-[#FECDCA] px-3.5 py-2.5 text-xs text-[#B42318]">
                {error}
              </div>
            )}

            {mode === 'login' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Credentials Form */}
                <form onSubmit={handleLogin} className="lg:col-span-4 space-y-4">
                  <div>
                    <label htmlFor="auth-email" className="block text-xs font-semibold text-[#133616] mb-1.5">
                      Email address
                    </label>
                    <input
                      id="auth-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@rainbowbank.in"
                      className="w-full rounded-xl border border-[#142618]/15 bg-white/80 px-3.5 py-2.5 text-sm text-[#142618] focus:outline-none focus:ring-2 focus:ring-[#59C749]"
                    />
                  </div>
                  <div>
                    <label htmlFor="auth-password" className="block text-xs font-semibold text-[#133616] mb-1.5">
                      Password
                    </label>
                    <input
                      id="auth-password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full rounded-xl border border-[#142618]/15 bg-white/80 px-3.5 py-2.5 text-sm text-[#142618] focus:outline-none focus:ring-2 focus:ring-[#59C749]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#133616] text-[#FFFDF1] text-sm font-semibold hover:bg-[#1E5022] transition-colors cursor-pointer"
                  >
                    Sign In
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                {/* All 4 Demo Logins inside Sign In */}
                <div className="lg:col-span-8 lg:pl-6 lg:border-l border-[#142618]/10 space-y-3">
                  <p className="text-xs font-semibold text-[#133616]">Demo Logins (4 Dashboards)</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {DEMO_ACCOUNTS.map((acc) => (
                      <div
                        key={acc.role}
                        className="rounded-2xl border border-[#142618]/10 bg-white/75 p-4 flex flex-col justify-between gap-3 hover:border-[#59C749]/60 transition-colors"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center gap-2.5">
                            {acc.avatar ? (
                              <img
                                src={acc.avatar}
                                alt={acc.name}
                                referrerPolicy="no-referrer"
                                className="w-9 h-9 rounded-lg object-cover border border-white shrink-0"
                              />
                            ) : (
                              <div className="w-9 h-9 rounded-lg bg-[#133616] text-[#FFFDF1] font-display font-bold text-xs flex items-center justify-center shrink-0">
                                VK
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#133616] leading-tight">{acc.label}</p>
                              <p className="text-[11px] text-[#5F7261] truncate">{acc.name}</p>
                            </div>
                          </div>
                          <div className="text-[11px] font-mono text-[#3F5442] space-y-0.5 break-all">
                            <p>{acc.email}</p>
                            <p>{acc.password}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            onDemoLogin(acc.role);
                            onClose();
                          }}
                          className="w-full py-1.5 px-3 rounded-lg bg-[#59C749] text-[#0E240D] text-xs font-semibold hover:bg-[#68D458] transition-colors cursor-pointer"
                        >
                          Enter {acc.role === 'super_admin' ? 'CEO' : acc.role === 'branch_manager' ? 'Manager' : acc.label}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRegister} className="space-y-3.5 max-w-lg">
                <div>
                  <label htmlFor="reg-name" className="block text-xs font-semibold text-[#133616] mb-1">
                    Full Name
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full rounded-xl border border-[#142618]/15 bg-white/80 px-3.5 py-2 text-sm text-[#142618] focus:outline-none focus:ring-2 focus:ring-[#59C749]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="reg-email" className="block text-xs font-semibold text-[#133616] mb-1">
                      Email
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aarav@example.in"
                      className="w-full rounded-xl border border-[#142618]/15 bg-white/80 px-3.5 py-2 text-sm text-[#142618] focus:outline-none focus:ring-2 focus:ring-[#59C749]"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-mobile" className="block text-xs font-semibold text-[#133616] mb-1">
                      Mobile Number
                    </label>
                    <input
                      id="reg-mobile"
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="+91 98000 11223"
                      className="w-full rounded-xl border border-[#142618]/15 bg-white/80 px-3.5 py-2 text-sm text-[#142618] focus:outline-none focus:ring-2 focus:ring-[#59C749]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="reg-address" className="block text-xs font-semibold text-[#133616] mb-1">
                    Residential Address
                  </label>
                  <input
                    id="reg-address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="City, State & Postal Code"
                    className="w-full rounded-xl border border-[#142618]/15 bg-white/80 px-3.5 py-2 text-sm text-[#142618] focus:outline-none focus:ring-2 focus:ring-[#59C749]"
                  />
                </div>
                <div>
                  <label htmlFor="reg-password" className="block text-xs font-semibold text-[#133616] mb-1">
                    Password
                  </label>
                  <input
                    id="reg-password"
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full rounded-xl border border-[#142618]/15 bg-white/80 px-3.5 py-2 text-sm text-[#142618] focus:outline-none focus:ring-2 focus:ring-[#59C749]"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-6 rounded-xl bg-[#59C749] text-[#0E240D] text-sm font-semibold hover:bg-[#68D458] transition-colors cursor-pointer"
                >
                  Create Customer Account
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
