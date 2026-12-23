import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Home,
  Car,
  GraduationCap,
  Briefcase,
  Wallet,
  ShieldCheck,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/seedData';

interface LandingPageProps {
  onOpenAuth: (mode: 'login' | 'register') => void;
  metrics: {
    totalCustomers: number;
    approvedLoans: number;
    averageCreditScore: number;
    openFraudCases: number;
  };
}

const SERVICES = [
  {
    icon: Home,
    title: 'Home Loans',
    rate: 'From 8.65% p.a.',
    detail: 'Structured mortgages for primary residences and renovations with transparent DTI checks and up to 30-year tenure.',
  },
  {
    icon: Car,
    title: 'Vehicle Loans',
    rate: 'From 9.40% p.a.',
    detail: 'Fast-track financing for personal and electric vehicles backed by automated credit bureau screening.',
  },
  {
    icon: EducationIconWrapper,
    title: 'Education Loans',
    rate: 'From 9.10% p.a.',
    detail: 'Flexible domestic and international study financing with clear repayment schedules and co-applicant review.',
  },
  {
    icon: Briefcase,
    title: 'Business Loans',
    rate: 'From 12.25% p.a.',
    detail: 'Working capital and expansion credit lines assessed against GST-linked bank inflows and cashflow consistency.',
  },
  {
    icon: Wallet,
    title: 'Personal Loans',
    rate: 'From 13.50% p.a.',
    detail: 'Unsecured personal facilities evaluated transparently on income stability, active EMIs, and repayment track record.',
  },
  {
    icon: ShieldCheck,
    title: 'Digital KYC & Verification',
    rate: 'Automated',
    detail: 'Instant document OCR comparison for PAN, Aadhaar, salary slips, and bank statements to keep approvals secure.',
  },
];

function EducationIconWrapper({ className }: { className?: string }) {
  return <GraduationCap className={className} />;
}

const TERMS_ITEMS = [
  {
    num: '01.',
    heading: 'Eligibility & Credit Verification',
    body: 'Standard loan eligibility reviews require a bureau credit score of 750 or higher, verified monthly income of at least ₹50,000, no more than two active loan accounts, and a Good repayment history. Applications falling outside standard bands may still qualify for conditional review.',
  },
  {
    num: '02.',
    heading: 'Document Authenticity & OCR Consent',
    body: 'By submitting PAN, Aadhaar, salary slips, or bank statements, applicants authorize Rainbow Bank to extract and cross-check financial figures against declared details. Material mismatches, duplicate identifiers, or fabricated records result in immediate hold or escalation.',
  },
  {
    num: '03.',
    heading: 'Interest Rates & Processing Disclosure',
    body: 'Displayed interest rates are indicative starting annual percentage rates subject to underwriting tier, tenure, and risk classification. Final sanction terms, fees, and repayment schedules are issued in writing before any disbursement.',
  },
  {
    num: '04.',
    heading: 'Data Privacy & Audit Retention',
    body: 'Applicant financial records are processed strictly for credit underwriting, fraud screening, and regulatory compliance. Demonstration data entered inside this frontend preview is stored solely in your local browser storage.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'How do I access the Customer, Analyst, Branch Manager, or CEO dashboards?',
    a: 'Click the Sign In button in the top navigation bar. Inside the Sign In window you will find email/password login, customer registration, and quick demo logins for all four role dashboards.',
  },
  {
    q: 'What documents are required when applying for a loan?',
    a: 'Applicants typically upload a masked Aadhaar card, PAN card, most recent salary slip (or business income proof), and six months of bank statements for automated OCR verification.',
  },
  {
    q: 'How is my debt-to-income (DTI) ratio calculated?',
    a: 'Rainbow Bank calculates DTI by adding your existing monthly EMI obligations to the estimated EMI of the requested loan, dividing by your verified monthly income, and comparing against the 50% threshold.',
  },
  {
    q: 'How does Rainbow Bank protect against fraudulent applications?',
    a: 'Every application receives a fraud score between 0 and 100 based on duplicate PAN checks, document-vs-declared income mismatches, inquiry velocity, and unusual transaction patterns. Scores above 50 escalate automatically.',
  },
  {
    q: 'Can I switch roles after signing in?',
    a: 'Yes. Once inside any dashboard, use the Switch Demo Role panel at the bottom of the left sidebar to move cleanly between Customer, Analyst, Branch Manager, and CEO views.',
  },
];

export function LandingPage({ onOpenAuth, metrics }: LandingPageProps) {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('Loan Eligibility Inquiry');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setContactError('');
    if (!contactName.trim() || !contactEmail.includes('@') || !contactMessage.trim()) {
      setContactError('Please enter your name, a valid email address, and your message.');
      return;
    }
    setContactSent(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  return (
    <div className="min-h-screen mantis-ambient text-[#142618] relative overflow-x-clip">
      {/* Subtle architectural glass ambient orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-24 -left-24 h-96 w-96 rounded-full opacity-45 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(89,199,73,0.45) 0%, rgba(89,199,73,0) 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-48 -right-28 h-[28rem] w-[28rem] rounded-full opacity-35 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(89,199,73,0.38) 0%, rgba(255,253,241,0) 72%)' }}
      />

      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 px-4 sm:px-8 pt-4 pb-2 bg-gradient-to-b from-[#FFFDF1]/90 via-[#FFFDF1]/60 to-transparent">
        <div className="mx-auto max-w-[1200px] glass-nav rounded-2xl px-6 py-3.5 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#133616] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#59C749] rounded"
          >
            Rainbow Bank
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3F5442]">
            <a href="#about" className="hover:text-[#133616] transition-colors whitespace-nowrap shrink-0">About Us</a>
            <a href="#services" className="hover:text-[#133616] transition-colors whitespace-nowrap shrink-0">Services</a>
            <a href="#terms" className="hover:text-[#133616] transition-colors whitespace-nowrap shrink-0">T&amp;C</a>
            <a href="#faqs" className="hover:text-[#133616] transition-colors whitespace-nowrap shrink-0">FAQs</a>
            <a href="#contact" className="hover:text-[#133616] transition-colors whitespace-nowrap shrink-0">Contact</a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="px-4 py-2 text-sm font-semibold rounded-xl bg-[#133616] text-[#FFFDF1] hover:bg-[#1E5022] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#59C749]"
            >
              Sign In
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-8 pt-8 pb-20 space-y-20">
        {/* Hero Split Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 glass-surface rounded-3xl p-8 sm:p-10 flex flex-col justify-between gap-8"
          >
            <div className="space-y-5">
              <p className="text-xs font-medium tracking-wide text-[#1E6B15]">
                Rainbow Bank · Retail &amp; Institutional Lending
              </p>
              <h1
                className="font-display font-bold tracking-tight text-[#133616] leading-[1.06]"
                style={{ fontSize: 'clamp(2.2rem, 4vw, 3.35rem)', textWrap: 'balance' }}
              >
                Transparent banking built on verified trust.
              </h1>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#3F5442] max-w-xl">
                Rainbow Bank streamlines loan origination, identity verification, credit scoring, risk review, and fraud protection across dedicated portals for Customers, Analysts, Branch Managers, and Executive Leadership.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#59C749] text-[#0E240D] font-semibold text-sm hover:bg-[#68D458] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#133616]"
                >
                  Sign In to Portal
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAuth('register')}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#133616] hover:bg-[#133616]/5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Open Customer Account
                </button>
              </div>
              <p className="text-xs text-[#5F7261]">
                Access Customer, Analyst, Branch Manager, and CEO dashboards via Sign In
              </p>
            </div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
            className="lg:col-span-6 relative rounded-3xl overflow-hidden min-h-[340px] lg:min-h-full border border-white/80 shadow-[0_20px_50px_-22px_rgba(19,54,22,0.22)] bg-[#EAEBD8]"
          >
            <img
              src={HERO_IMAGE_PATH}
              alt="Frosted milky glass Rainbow Bank atrium with subtle green botanical reflections"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover absolute inset-0"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#112B14]/78 via-[#112B14]/22 to-transparent"
            />
            <div className="relative z-10 h-full flex flex-col justify-end p-7 sm:p-8 text-[#FFFDF1]">
              <div className="backdrop-blur-md bg-[#FFFDF1]/18 border border-white/35 rounded-2xl p-5 max-w-md space-y-2">
                <p className="text-xs font-medium text-[#DFF7DA]">
                  Rainbow Bank · Active Lending Portfolio
                </p>
                <p className="font-display text-lg font-semibold leading-snug">
                  Calm, auditable credit decisions backed by clear eligibility rules and multi-tier leadership oversight.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono tabular-nums text-[#FFFDF1]/90">
                  <span>{metrics.totalCustomers} profiles</span>
                  <span aria-hidden="true">·</span>
                  <span>{metrics.averageCreditScore} avg score</span>
                  <span aria-hidden="true">·</span>
                  <span>{metrics.approvedLoans} approved</span>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Full-Width Key Figures Row */}
        <section aria-label="Bank snapshot" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Active Profiles', value: String(metrics.totalCustomers), sub: 'Verified KYC & banking records' },
            { label: 'Approved Facilities', value: String(metrics.approvedLoans), sub: 'Across 5 retail & SME loans' },
            { label: 'Average Credit Score', value: String(metrics.averageCreditScore), sub: 'Portfolio bureau standing' },
            { label: 'Alerts Under Review', value: String(metrics.openFraudCases), sub: 'Proactive fraud screening' },
          ].map((stat) => (
            <div key={stat.label} className="glass-surface rounded-2xl p-5 sm:p-6">
              <p className="text-xs font-medium text-[#5F7261]">{stat.label}</p>
              <p className="font-display text-3xl font-bold text-[#133616] mt-2 tabular-nums">
                {stat.value}
              </p>
              <p className="text-xs text-[#3F5442] mt-1">{stat.sub}</p>
            </div>
          ))}
        </section>

        {/* About Us */}
        <section id="about" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 glass-surface rounded-3xl p-8 sm:p-10 space-y-5">
            <p className="text-xs font-semibold text-[#1E6B15]">About Us</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#133616]" style={{ textWrap: 'balance' }}>
              Modern credit verification with human accountability at every step.
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#3F5442]">
              Founded to make retail and business lending faster without sacrificing rigor, Rainbow Bank brings document verification, credit bureau scoring, debt-to-income assessment, and fraud investigation under one unified glass workspace.
            </p>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#3F5442]">
              Every loan passes through structured review tiers—from initial automated intake to Financial Analyst evaluation, Branch Manager oversight, and CEO-level portfolio governance—so borrowers receive fair decisions and clear explanations.
            </p>
          </div>
          <div className="lg:col-span-5 glass-panel rounded-3xl p-8 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-[#133616]">Four Governance Tiers</h3>
              <ul className="space-y-3 text-sm text-[#3F5442]">
                <li className="pb-3 border-b border-[#142618]/8">
                  <span className="font-semibold text-[#133616]">Customer Portal</span> — Submit applications, upload KYC documents, and track approvals.
                </li>
                <li className="pb-3 border-b border-[#142618]/8">
                  <span className="font-semibold text-[#133616]">Financial Analyst</span> — Verify OCR matches, assess credit scores, and screen risk.
                </li>
                <li className="pb-3 border-b border-[#142618]/8">
                  <span className="font-semibold text-[#133616]">Admin (Branch Manager)</span> — Manage analysts, oversee branch escalations, and review reports.
                </li>
                <li>
                  <span className="font-semibold text-[#133616]">Super Admin (CEO)</span> — Direct executive governance, bank-wide risk limits, and automation.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-24 space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#1E6B15]">Services</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#133616] mt-1">
              Lending and verification services built around clarity
            </h2>
            <p className="text-sm text-[#3F5442] mt-1.5 max-w-2xl">
              Indicative interest rates reflect prime credit tiers and are verified during automated eligibility assessment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <article key={svc.title} className="glass-surface rounded-2xl p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <Icon className="w-5 h-5 text-[#1E6B15]" aria-hidden="true" />
                      <span className="font-mono text-xs font-semibold text-[#1E6B15]">{svc.rate}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#133616]">{svc.title}</h3>
                    <p className="text-sm text-[#3F5442] leading-relaxed">{svc.detail}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenAuth('login')}
                    className="self-start inline-flex items-center gap-1.5 text-xs font-semibold text-[#133616] hover:text-[#1E6B15] transition-colors cursor-pointer"
                  >
                    Apply via Sign In
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* Terms & Conditions */}
        <section id="terms" className="scroll-mt-24 glass-surface rounded-3xl p-8 sm:p-10 space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#1E6B15]">T&amp;C</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#133616] mt-1">
              Terms &amp; Conditions Summary
            </h2>
            <p className="text-sm text-[#3F5442] mt-1 max-w-2xl">
              Key lending policies, verification consents, and privacy commitments governing Rainbow Bank digital services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {TERMS_ITEMS.map((item) => (
              <div key={item.num} className="pt-4 border-t border-[#142618]/12 space-y-2">
                <p className="font-mono text-xs font-semibold text-[#1E6B15]">{item.num}</p>
                <h3 className="font-display text-base font-bold text-[#133616]">{item.heading}</h3>
                <p className="text-sm text-[#3F5442] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section id="faqs" className="scroll-mt-24 space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#1E6B15]">FAQs</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#133616] mt-1">
              Frequently asked questions
            </h2>
          </div>

          <div className="glass-surface rounded-3xl divide-y divide-[#142618]/10 px-6 sm:px-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base font-semibold text-[#133616]">{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#1E6B15] shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 text-sm text-[#3F5442] leading-relaxed max-w-3xl">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 glass-panel rounded-3xl p-8 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#1E6B15]">Contact</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#133616] mt-1">
                Speak with Rainbow Bank
              </h2>
              <p className="text-sm text-[#3F5442] mt-2 leading-relaxed">
                Reach our branch desk for loan eligibility questions, document verification help, or partnership inquiries.
              </p>
            </div>

            <div className="space-y-4 text-sm text-[#3F5442]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#1E6B15] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#133616]">Flagship Branch &amp; HQ</p>
                  <p>Level 12, Bandra Kurla Complex, Mumbai 400051</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#1E6B15] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#133616]">Support Desk</p>
                  <p>support@rainbowbank.in</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#1E6B15] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#133616]">Branch Hours</p>
                  <p>Monday – Saturday · 09:30 to 18:30 IST</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 glass-surface rounded-3xl p-8">
            {contactSent ? (
              <div className="h-full flex flex-col items-start justify-center gap-3 py-8">
                <CheckCircle2 className="w-8 h-8 text-[#1E6B15]" />
                <h3 className="font-display text-xl font-bold text-[#133616]">Inquiry received</h3>
                <p className="text-sm text-[#3F5442] max-w-md">
                  Thank you for contacting Rainbow Bank. A branch representative will respond within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setContactSent(false)}
                  className="mt-2 px-4 py-2 rounded-xl border border-[#142618]/15 text-xs font-semibold text-[#133616] hover:bg-white cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <h3 className="font-display text-lg font-bold text-[#133616]">Send us a message</h3>
                {contactError && (
                  <p className="text-xs text-[#B42318] rounded-xl bg-[#FEF3F2] border border-[#FECDCA] px-3 py-2">
                    {contactError}
                  </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#133616] mb-1">Full Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#142618]/15 bg-white/80 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#59C749]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#133616] mb-1">Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#142618]/15 bg-white/80 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#59C749]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#133616] mb-1">Subject</label>
                  <select
                    id="contact-topic"
                    value={contactTopic}
                    onChange={(e) => setContactTopic(e.target.value)}
                    className="w-full rounded-xl border border-[#142618]/15 bg-white/80 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#59C749]"
                  >
                    <option>Loan Eligibility Inquiry</option>
                    <option>Document Verification Support</option>
                    <option>Branch Appointment</option>
                    <option>General Feedback</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#133616] mb-1">Message</label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="How can our lending team assist you?"
                    className="w-full rounded-xl border border-[#142618]/15 bg-white/80 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#59C749]"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#133616] text-[#FFFDF1] text-sm font-semibold hover:bg-[#1E5022] transition-colors cursor-pointer"
                >
                  Send Message
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-[#142618]/10 mt-8">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5F7261]">
          <p>Rainbow Bank · Financial Validation &amp; Loan Intelligence</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#about" className="hover:text-[#133616] transition-colors">About Us</a>
            <a href="#services" className="hover:text-[#133616] transition-colors">Services</a>
            <a href="#terms" className="hover:text-[#133616] transition-colors">T&amp;C</a>
            <a href="#faqs" className="hover:text-[#133616] transition-colors">FAQs</a>
            <a href="#contact" className="hover:text-[#133616] transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
