"use client";

import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, UserRound, Wallet, FileText, CreditCard, Bell,
  Settings, LogOut, Landmark, Plus, Search, CheckCircle, Clock,
  Edit3, X, Menu, ArrowRight, ShieldCheck, CalendarDays,
  ChartNoAxesCombined, LifeBuoy, MessageSquare, CircleDollarSign,
  AlertCircle, Download, Send, Trash2, Eye, RefreshCw
} from "lucide-react";

type Section =
  | "Dashboard" | "My Profile" | "Applications" | "My Loans"
  | "Financial Risk Profile" | "Repayment Schedule" | "Payment History"
  | "Notifications" | "Help & Support" | "Settings";

type Application = {
  id: string;
  type: string;
  amount: number;
  tenure: number;
  purpose: string;
  date: string;
  status: "Pending" | "Under Review" | "Approved" | "Rejected";
};

type Loan = {
  id: string;
  type: string;
  principal: number;
  balance: number;
  emi: number;
  tenure: number;
  paidMonths: number;
  nextDue: string;
  status: "Active" | "Closed";
};

type Notice = {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
};

type Ticket = {
  id: string;
  subject: string;
  message: string;
  date: string;
  status: "Open" | "Resolved";
};

const initialProfile = {
  name: "Customer Name",
  email: "customer@example.com",
  phone: "",
  address: "",
  occupation: "",
  monthlyIncome: 50000,
};

const initialApplications: Application[] = [
  {
    id: "APP1001",
    type: "Personal Loan",
    amount: 150000,
    tenure: 24,
    purpose: "Personal expenses",
    date: new Date().toISOString().slice(0, 10),
    status: "Under Review",
  },
];

const initialLoans: Loan[] = [
  {
    id: "LN2001",
    type: "Personal Loan",
    principal: 200000,
    balance: 145000,
    emi: 9500,
    tenure: 24,
    paidMonths: 6,
    nextDue: "2027-01-05",
    status: "Active",
  },
];

const initialNotices: Notice[] = [
  {
    id: "N1001",
    title: "Welcome to Rainbow Bank",
    message: "Your customer dashboard is ready to use.",
    date: new Date().toISOString().slice(0, 10),
    read: false,
  },
  {
    id: "N1002",
    title: "Keep your profile updated",
    message: "Update your contact details to keep your account information current.",
    date: new Date().toISOString().slice(0, 10),
    read: false,
  },
];

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value || 0);

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function CustomerDashboard() {
  const [section, setSection] = useState<Section>("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [profile, setProfile] = useState(initialProfile);
  const [applications, setApplications] = useState<Application[]>(initialApplications);
  const [loans, setLoans] = useState<Loan[]>(initialLoans);
  const [notices, setNotices] = useState<Notice[]>(initialNotices);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [payments, setPayments] = useState<
    { id: string; loanId: string; amount: number; date: string; status: string }[]
  >([]);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const [loanType, setLoanType] = useState("Personal Loan");
  const [loanAmount, setLoanAmount] = useState("100000");
  const [loanTenure, setLoanTenure] = useState("24");
  const [loanPurpose, setLoanPurpose] = useState("");

  const [riskIncome, setRiskIncome] = useState("50000");
  const [riskEmi, setRiskEmi] = useState("9500");
  const [riskExpenses, setRiskExpenses] = useState("20000");

  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketMessage, setTicketMessage] = useState("");

  const [editingProfile, setEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState(initialProfile);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setProfile(readStorage("rainbow_profile", initialProfile));
    setApplications(readStorage("rainbow_applications", initialApplications));
    setLoans(readStorage("rainbow_loans", initialLoans));
    setNotices(readStorage("rainbow_notices", initialNotices));
    setTickets(readStorage("rainbow_tickets", []));
    setPayments(readStorage("rainbow_payments", []));
    setNotificationsEnabled(readStorage("rainbow_notifications_enabled", true));
  }, []);

  useEffect(() => {
    localStorage.setItem("rainbow_profile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("rainbow_applications", JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem("rainbow_loans", JSON.stringify(loans));
  }, [loans]);

  useEffect(() => {
    localStorage.setItem("rainbow_notices", JSON.stringify(notices));
  }, [notices]);

  useEffect(() => {
    localStorage.setItem("rainbow_tickets", JSON.stringify(tickets));
  }, [tickets]);

  useEffect(() => {
    localStorage.setItem("rainbow_payments", JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem(
      "rainbow_notifications_enabled",
      JSON.stringify(notificationsEnabled)
    );
  }, [notificationsEnabled]);

  const activeLoans = loans.filter((loan) => loan.status === "Active");
  const totalOutstanding = activeLoans.reduce((sum, loan) => sum + loan.balance, 0);
  const totalEmi = activeLoans.reduce((sum, loan) => sum + loan.emi, 0);
  const unreadCount = notices.filter((notice) => !notice.read).length;

  const filteredApplications = useMemo(() => {
    const q = searchQuery.toLowerCase();
    if (!q) return applications;
    return applications.filter((app) =>
      `${app.id} ${app.type} ${app.status} ${app.purpose}`.toLowerCase().includes(q)
    );
  }, [applications, searchQuery]);

  function notify(text: string) {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 3000);
  }

  function navigate(next: Section) {
    setSection(next);
    setMobileOpen(false);
    setSearchQuery("");
  }

  function submitApplication(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const amount = Number(loanAmount);
    const tenure = Number(loanTenure);

    if (!amount || amount < 10000 || amount > 5000000) {
      notify("Enter a loan amount between ₹10,000 and ₹50,00,000.");
      return;
    }
    if (!loanPurpose.trim()) {
      notify("Please enter the purpose of the loan.");
      return;
    }

    const application: Application = {
      id: `APP${Date.now().toString().slice(-7)}`,
      type: loanType,
      amount,
      tenure,
      purpose: loanPurpose.trim(),
      date: new Date().toISOString().slice(0, 10),
      status: "Pending",
    };

    setApplications((current) => [application, ...current]);
    setNotices((current) => [{
      id: `N${Date.now()}`,
      title: "Application submitted",
      message: `Your ${loanType} application ${application.id} has been submitted.`,
      date: new Date().toISOString().slice(0, 10),
      read: false,
    }, ...current]);
    setLoanPurpose("");
    setLoanAmount("100000");
    notify("Loan application submitted successfully.");
    setSection("Applications");
  }

  function saveProfile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!profileForm.name.trim() || !profileForm.email.trim()) {
      notify("Name and email are required.");
      return;
    }
    setProfile(profileForm);
    setEditingProfile(false);
    notify("Profile updated successfully.");
  }

  function submitTicket(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketMessage.trim()) {
      notify("Please complete both support fields.");
      return;
    }
    const ticket: Ticket = {
      id: `TKT${Date.now().toString().slice(-7)}`,
      subject: ticketSubject.trim(),
      message: ticketMessage.trim(),
      date: new Date().toISOString().slice(0, 10),
      status: "Open",
    };
    setTickets((current) => [ticket, ...current]);
    setTicketSubject("");
    setTicketMessage("");
    notify("Your support request has been saved.");
  }

  function markAllRead() {
    setNotices((current) => current.map((notice) => ({ ...notice, read: true })));
    notify("All notifications marked as read.");
  }

  function makeDemoPayment(loan: Loan) {
    if (loan.balance <= 0) {
      notify("This loan has no outstanding balance.");
      return;
    }
    const confirmed = window.confirm(
      `Demo only: record a payment of ${money(loan.emi)} for ${loan.id}? No money will be transferred.`
    );
    if (!confirmed) return;

    const paidAmount = Math.min(loan.emi, loan.balance);
    setLoans((current) =>
      current.map((item) =>
        item.id === loan.id
          ? {
              ...item,
              balance: Math.max(0, item.balance - paidAmount),
              paidMonths: item.paidMonths + 1,
              status: item.balance - paidAmount <= 0 ? "Closed" : "Active",
            }
          : item
      )
    );
    setPayments((current) => [{
      id: `PAY${Date.now().toString().slice(-7)}`,
      loanId: loan.id,
      amount: paidAmount,
      date: new Date().toISOString().slice(0, 10),
      status: "Demo recorded",
    }, ...current]);
    notify("Demo payment recorded. No actual payment was made.");
  }

  function downloadPaymentHistory() {
    const rows = [
      ["Payment ID", "Loan ID", "Amount", "Date", "Status"],
      ...payments.map((p) => [p.id, p.loanId, String(p.amount), p.date, p.status]),
    ];
    const csv = rows.map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "rainbow-bank-payment-history.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  const navItems: { label: Section; icon: React.ElementType }[] = [
    { label: "Dashboard", icon: LayoutDashboard },
    { label: "My Profile", icon: UserRound },
    { label: "Applications", icon: FileText },
    { label: "My Loans", icon: Wallet },
    { label: "Financial Risk Profile", icon: ChartNoAxesCombined },
    { label: "Repayment Schedule", icon: CalendarDays },
    { label: "Payment History", icon: CreditCard },
    { label: "Notifications", icon: Bell },
    { label: "Help & Support", icon: LifeBuoy },
    { label: "Settings", icon: Settings },
  ];

  function PageHeading({ title, subtitle }: { title: string; subtitle: string }) {
    return (
      <div className="customer-page-heading">
        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </div>
    );
  }

  function DashboardHome() {
    return (
      <>
        <div className="customer-welcome">
          <div>
            <span className="customer-eyebrow">CUSTOMER PORTAL</span>
            <h1>Welcome back, {profile.name.split(" ")[0] || "Customer"}!</h1>
            <p>Manage your loans, applications and repayments in one place.</p>
            <button className="customer-primary-btn" onClick={() => navigate("Applications")}>
              Apply for a loan <ArrowRight size={17} />
            </button>
          </div>
          <div className="customer-welcome-icon"><Landmark size={76} /></div>
        </div>

        <div className="customer-stat-grid">
          <div className="customer-stat-card">
            <span className="customer-stat-icon"><Wallet /></span>
            <p>Active Loans</p>
            <h2>{activeLoans.length}</h2>
          </div>
          <div className="customer-stat-card">
            <span className="customer-stat-icon"><CircleDollarSign /></span>
            <p>Outstanding Balance</p>
            <h2>{money(totalOutstanding)}</h2>
          </div>
          <div className="customer-stat-card">
            <span className="customer-stat-icon"><CalendarDays /></span>
            <p>Monthly EMI</p>
            <h2>{money(totalEmi)}</h2>
          </div>
          <div className="customer-stat-card">
            <span className="customer-stat-icon"><FileText /></span>
            <p>Applications</p>
            <h2>{applications.length}</h2>
          </div>
        </div>

        <div className="customer-two-column">
          <div className="customer-panel">
            <div className="customer-panel-heading">
              <div><h3>Quick Services</h3><p>Access your frequently used services</p></div>
            </div>
            <div className="customer-quick-grid">
              {[
                { label: "Apply for Loan", icon: Plus, target: "Applications" as Section },
                { label: "Track Application", icon: FileText, target: "Applications" as Section },
                { label: "View Repayments", icon: CalendarDays, target: "Repayment Schedule" as Section },
                { label: "Risk Profile", icon: ShieldCheck, target: "Financial Risk Profile" as Section },
              ].map((item) => (
                <button className="customer-quick-item" key={item.label} onClick={() => navigate(item.target)}>
                  <item.icon size={22} />
                  <span>{item.label}</span>
                  <ArrowRight size={16} />
                </button>
              ))}
            </div>
          </div>

          <div className="customer-panel">
            <div className="customer-panel-heading">
              <div><h3>Recent Applications</h3><p>Latest loan application activity</p></div>
              <button className="customer-text-btn" onClick={() => navigate("Applications")}>View all</button>
            </div>
            {applications.length === 0 ? (
              <div className="customer-empty"><FileText size={30} /><p>No applications yet.</p></div>
            ) : applications.slice(0, 3).map((app) => (
              <div className="customer-recent-row" key={app.id}>
                <div><strong>{app.type}</strong><small>{app.id} · {app.date}</small></div>
                <span className={`customer-status status-${app.status.toLowerCase().replace(" ", "-")}`}>{app.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="customer-panel customer-notice-banner">
          <div className="customer-notice-symbol"><ShieldCheck /></div>
          <div><h3>Protect your account</h3><p>Never share your password, PIN or one-time password with anyone.</p></div>
        </div>
      </>
    );
  }

  function ApplicationsPage() {
    return (
      <>
        <PageHeading title="Loan Applications" subtitle="Apply for a new loan and track your submitted applications." />
        <div className="customer-panel">
          <div className="customer-panel-heading"><div><h3>Apply for a Loan</h3><p>Complete the details below to submit a demo application.</p></div></div>
          <form className="customer-form-grid" onSubmit={submitApplication}>
            <label>Loan Type
              <select value={loanType} onChange={(e) => setLoanType(e.target.value)}>
                <option>Personal Loan</option><option>Home Loan</option><option>Education Loan</option><option>Vehicle Loan</option><option>Business Loan</option>
              </select>
            </label>
            <label>Loan Amount (₹)
              <input type="number" min="10000" max="5000000" value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)} required />
            </label>
            <label>Tenure
              <select value={loanTenure} onChange={(e) => setLoanTenure(e.target.value)}>
                <option value="12">12 months</option><option value="24">24 months</option><option value="36">36 months</option><option value="48">48 months</option><option value="60">60 months</option>
              </select>
            </label>
            <label className="customer-full-field">Purpose of Loan
              <textarea rows={3} value={loanPurpose} onChange={(e) => setLoanPurpose(e.target.value)} placeholder="Explain why you need this loan..." required />
            </label>
            <div className="customer-full-field customer-form-note"><AlertCircle size={17} /> This demo form records your application locally. It does not submit a real bank application.</div>
            <div className="customer-full-field"><button className="customer-primary-btn" type="submit">Submit Application <Send size={16} /></button></div>
          </form>
        </div>

        <div className="customer-panel">
          <div className="customer-panel-heading customer-wrap-heading">
            <div><h3>Application Tracking</h3><p>Check the current status of your applications.</p></div>
            <div className="customer-search small-search"><Search size={16} /><input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search applications..." /></div>
          </div>
          {filteredApplications.length === 0 ? <div className="customer-empty"><FileText size={32} /><p>No matching applications found.</p></div> : (
            <div className="customer-table-wrap"><table className="customer-table">
              <thead><tr><th>Application ID</th><th>Loan Type</th><th>Amount</th><th>Date</th><th>Status</th></tr></thead>
              <tbody>{filteredApplications.map((app) => (
                <tr key={app.id}><td>{app.id}</td><td>{app.type}</td><td>{money(app.amount)}</td><td>{app.date}</td><td><span className={`customer-status status-${app.status.toLowerCase().replace(" ", "-")}`}>{app.status}</span></td></tr>
              ))}</tbody>
            </table></div>
          )}
          <div className="customer-timeline-note"><Clock size={17} /> Applications begin as Pending. Status changes in this demo are illustrative and are not bank approval decisions.</div>
        </div>
      </>
    );
  }

  function ProfilePage() {
    return (
      <>
        <PageHeading title="My Profile" subtitle="View and update your personal information." />
        <div className="customer-panel">
          <div className="customer-panel-heading">
            <div><h3>Personal Information</h3><p>Keep your contact and employment details up to date.</p></div>
            {!editingProfile && <button className="customer-outline-btn" onClick={() => { setProfileForm(profile); setEditingProfile(true); }}><Edit3 size={16} /> Edit Profile</button>}
          </div>
          {editingProfile ? (
            <form className="customer-form-grid" onSubmit={saveProfile}>
              <label>Full Name<input value={profileForm.name} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} required /></label>
              <label>Email Address<input type="email" value={profileForm.email} onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })} required /></label>
              <label>Phone Number<input value={profileForm.phone} onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })} /></label>
              <label>Occupation<input value={profileForm.occupation} onChange={(e) => setProfileForm({ ...profileForm, occupation: e.target.value })} /></label>
              <label>Monthly Income (₹)<input type="number" min="0" value={profileForm.monthlyIncome} onChange={(e) => setProfileForm({ ...profileForm, monthlyIncome: Number(e.target.value) })} /></label>
              <label className="customer-full-field">Address<textarea rows={3} value={profileForm.address} onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })} /></label>
              <div className="customer-form-actions customer-full-field"><button type="submit" className="customer-primary-btn">Save Changes</button><button type="button" className="customer-outline-btn" onClick={() => setEditingProfile(false)}>Cancel</button></div>
            </form>
          ) : (
            <div className="customer-profile-grid">
              {[
                ["Full Name", profile.name], ["Email Address", profile.email],
                ["Phone Number", profile.phone || "Not provided"], ["Occupation", profile.occupation || "Not provided"],
                ["Monthly Income", money(profile.monthlyIncome)], ["Address", profile.address || "Not provided"],
              ].map(([label, value]) => <div className="customer-profile-field" key={label}><span>{label}</span><strong>{value}</strong></div>)}
            </div>
          )}
        </div>
        <div className="customer-panel customer-identity-note"><ShieldCheck size={22} /><div><strong>Account security</strong><p>Never share your login credentials or OTP. Identity verification should be handled by the bank's secure systems.</p></div></div>
      </>
    );
  }

  function LoansPage() {
    return (
      <>
        <PageHeading title="My Loans" subtitle="Review your loan details and outstanding balances." />
        {loans.length === 0 ? <div className="customer-panel customer-empty"><Wallet size={34} /><h3>No loans found</h3><p>Your approved loans will appear here.</p><button className="customer-primary-btn" onClick={() => navigate("Applications")}>Apply for a Loan</button></div> :
          loans.map((loan) => (
            <div className="customer-panel customer-loan-card" key={loan.id}>
              <div className="customer-loan-top"><div className="customer-loan-icon"><Landmark /></div><div className="customer-loan-title"><h3>{loan.type}</h3><p>Loan ID: {loan.id}</p></div><span className={`customer-status ${loan.status === "Active" ? "status-approved" : "status-resolved"}`}>{loan.status}</span></div>
              <div className="customer-loan-stats">
                <div><span>Original Principal</span><strong>{money(loan.principal)}</strong></div>
                <div><span>Outstanding Balance</span><strong>{money(loan.balance)}</strong></div>
                <div><span>Monthly EMI</span><strong>{money(loan.emi)}</strong></div>
                <div><span>Next Due Date</span><strong>{loan.status === "Active" ? loan.nextDue : "Completed"}</strong></div>
              </div>
              <div className="customer-progress-track"><div style={{ width: `${Math.min(100, (loan.paidMonths / loan.tenure) * 100)}%` }} /></div>
              <div className="customer-progress-label"><span>Repayment progress</span><strong>{loan.paidMonths} of {loan.tenure} months</strong></div>
              {loan.status === "Active" && <button className="customer-primary-btn" onClick={() => makeDemoPayment(loan)}>Record Demo EMI <ArrowRight size={16} /></button>}
            </div>
          ))
        }
      </>
    );
  }

  function RiskPage() {
    const income = Math.max(0, Number(riskIncome) || 0);
    const emi = Math.max(0, Number(riskEmi) || 0);
    const expenses = Math.max(0, Number(riskExpenses) || 0);
    const dti = income > 0 ? (emi / income) * 100 : 0;
    const disposable = income - emi - expenses;
    const riskLabel = income === 0 ? "Enter your income" : dti <= 30 ? "Lower EMI burden" : dti <= 45 ? "Moderate EMI burden" : "High EMI burden";

    return (
      <>
        <PageHeading title="Financial Risk Profile" subtitle="Explore a simple personal affordability estimate using the values you enter." />
        <div className="customer-risk-warning"><AlertCircle size={19} /><span>This is an educational estimate only. It is not a credit score, credit bureau report, loan eligibility result, or bank risk assessment.</span></div>
        <div className="customer-panel">
          <div className="customer-panel-heading"><div><h3>Your Monthly Financial Details</h3><p>Enter your own figures to calculate your estimated monthly affordability.</p></div></div>
          <div className="customer-form-grid">
            <label>Monthly Income (₹)<input type="number" min="0" value={riskIncome} onChange={(e) => setRiskIncome(e.target.value)} /></label>
            <label>Existing Monthly Loan EMIs (₹)<input type="number" min="0" value={riskEmi} onChange={(e) => setRiskEmi(e.target.value)} /></label>
            <label>Estimated Monthly Living Expenses (₹)<input type="number" min="0" value={riskExpenses} onChange={(e) => setRiskExpenses(e.target.value)} /></label>
          </div>
        </div>
        <div className="customer-stat-grid">
          <div className="customer-stat-card"><span className="customer-stat-icon"><ChartNoAxesCombined /></span><p>EMI-to-Income Ratio</p><h2>{income ? `${dti.toFixed(1)}%` : "—"}</h2></div>
          <div className="customer-stat-card"><span className="customer-stat-icon"><Wallet /></span><p>Estimated Disposable Income</p><h2>{money(disposable)}</h2></div>
          <div className="customer-stat-card"><span className="customer-stat-icon"><ShieldCheck /></span><p>Affordability Indicator</p><h2 className="customer-risk-result">{riskLabel}</h2></div>
        </div>
        <div className="customer-panel"><h3>How to read this estimate</h3><p className="customer-body-copy">The EMI-to-income ratio compares your monthly loan repayments with your monthly income. A higher ratio means a larger share of income is committed to debt repayments. Your actual financial position depends on many other factors, and a bank uses verified information and its own policies when assessing an application.</p></div>
      </>
    );
  }

  function RepaymentPage() {
    return (
      <>
        <PageHeading title="Repayment Schedule" subtitle="Review your next EMI dates and estimated repayment progress." />
        <div className="customer-panel">
          <div className="customer-panel-heading"><div><h3>Upcoming Repayments</h3><p>Schedule details based on the sample loan records in this demo.</p></div></div>
          {activeLoans.length === 0 ? <div className="customer-empty"><CalendarDays size={32} /><p>No active repayment schedules.</p></div> :
            <div className="customer-table-wrap"><table className="customer-table">
              <thead><tr><th>Loan ID</th><th>Loan Type</th><th>Due Date</th><th>EMI Amount</th><th>Balance</th><th>Status</th></tr></thead>
              <tbody>{activeLoans.map((loan) => <tr key={loan.id}><td>{loan.id}</td><td>{loan.type}</td><td>{loan.nextDue}</td><td>{money(loan.emi)}</td><td>{money(loan.balance)}</td><td><span className="customer-status status-pending">Upcoming</span></td></tr>)}</tbody>
            </table></div>
          }
        </div>
        <div className="customer-panel customer-form-note"><AlertCircle size={18} /> These dates and amounts are sample dashboard data. Confirm actual due dates and payment instructions through your bank's official channel.</div>
      </>
    );
  }

  function HistoryPage() {
    return (
      <>
        <PageHeading title="Payment History" subtitle="View and export demo repayment records." />
        <div className="customer-panel">
          <div className="customer-panel-heading customer-wrap-heading"><div><h3>Recorded Payments</h3><p>Only demo payment actions appear in this list.</p></div><button className="customer-outline-btn" onClick={downloadPaymentHistory}><Download size={16} /> Export CSV</button></div>
          {payments.length === 0 ? <div className="customer-empty"><CreditCard size={34} /><p>No payment records yet.</p><span>Use “Record Demo EMI” in My Loans to add a sample record.</span></div> :
            <div className="customer-table-wrap"><table className="customer-table"><thead><tr><th>Payment ID</th><th>Loan ID</th><th>Amount</th><th>Date</th><th>Record Type</th></tr></thead><tbody>
              {payments.map((payment) => <tr key={payment.id}><td>{payment.id}</td><td>{payment.loanId}</td><td>{money(payment.amount)}</td><td>{payment.date}</td><td><span className="customer-status status-pending">{payment.status}</span></td></tr>)}
            </tbody></table></div>
          }
        </div>
      </>
    );
  }

  function NotificationsPage() {
    return (
      <>
        <PageHeading title="Notifications" subtitle="Stay informed about your account and applications." />
        <div className="customer-panel">
          <div className="customer-panel-heading"><div><h3>Your Notifications</h3><p>{unreadCount} unread notification(s)</p></div><button className="customer-text-btn" onClick={markAllRead}>Mark all as read</button></div>
          {notices.length === 0 ? <div className="customer-empty"><Bell size={32} /><p>You have no notifications.</p></div> :
            notices.map((notice) => <div className={`customer-notification ${notice.read ? "is-read" : ""}`} key={notice.id}>
              <div className="customer-notification-icon"><Bell size={19} /></div><div className="customer-notification-content"><strong>{notice.title}</strong><p>{notice.message}</p><small>{notice.date}</small></div>
              {!notice.read && <button className="customer-icon-btn" title="Mark as read" onClick={() => setNotices((current) => current.map((n) => n.id === notice.id ? { ...n, read: true } : n))}><CheckCircle size={18} /></button>}
              <button className="customer-icon-btn" title="Delete notification" onClick={() => setNotices((current) => current.filter((n) => n.id !== notice.id))}><Trash2 size={17} /></button>
            </div>)}
        </div>
      </>
    );
  }

  function SupportPage() {
    return (
      <>
        <PageHeading title="Help & Support" subtitle="Submit a support request and review your requests." />
        <div className="customer-two-column">
          <div className="customer-panel">
            <div className="customer-panel-heading"><div><h3>Contact Support</h3><p>Describe the issue you need help with.</p></div></div>
            <form className="customer-form-grid one-column" onSubmit={submitTicket}>
              <label>Subject<input value={ticketSubject} onChange={(e) => setTicketSubject(e.target.value)} placeholder="e.g. Application status enquiry" required /></label>
              <label>Message<textarea rows={5} value={ticketMessage} onChange={(e) => setTicketMessage(e.target.value)} placeholder="Write your message..." required /></label>
              <button className="customer-primary-btn" type="submit">Submit Request <Send size={16} /></button>
            </form>
          </div>
          <div className="customer-panel">
            <div className="customer-panel-heading"><div><h3>Frequently Asked Questions</h3><p>Quick information about dashboard features.</p></div></div>
            <details className="customer-faq"><summary>How can I apply for a loan?</summary><p>Open Applications, complete the loan form and submit it.</p></details>
            <details className="customer-faq"><summary>Where can I track my application?</summary><p>Open Applications to see your application IDs and current demo statuses.</p></details>
            <details className="customer-faq"><summary>Can I make an EMI payment here?</summary><p>This version only records a demo payment. It does not transfer money.</p></details>
            <details className="customer-faq"><summary>How do I update my details?</summary><p>Open My Profile and select Edit Profile.</p></details>
          </div>
        </div>
        <div className="customer-panel">
          <div className="customer-panel-heading"><div><h3>My Support Requests</h3><p>Requests submitted from this browser.</p></div></div>
          {tickets.length === 0 ? <div className="customer-empty"><MessageSquare size={30} /><p>No support requests yet.</p></div> : tickets.map((ticket) => (
            <div className="customer-ticket" key={ticket.id}><div><strong>{ticket.subject}</strong><p>{ticket.message}</p><small>{ticket.id} · {ticket.date}</small></div><span className="customer-status status-pending">{ticket.status}</span></div>
          ))}
        </div>
      </>
    );
  }

  function SettingsPage() {
    return (
      <>
        <PageHeading title="Settings" subtitle="Manage your dashboard preferences." />
        <div className="customer-panel">
          <div className="customer-setting-row"><div><strong>Notifications</strong><p>Enable or disable dashboard notification preferences.</p></div><label className="customer-switch"><input type="checkbox" checked={notificationsEnabled} onChange={(e) => setNotificationsEnabled(e.target.checked)} /><span /></label></div>
          <div className="customer-setting-row"><div><strong>Privacy reminder</strong><p>Never share your password, PIN or OTP with anyone.</p></div><ShieldCheck color="#59C749" /></div>
          <div className="customer-setting-row"><div><strong>Dashboard data</strong><p>Clear the locally stored demo data in this browser.</p></div><button className="customer-danger-btn" onClick={() => {
            if (!window.confirm("Clear all locally saved Rainbow Bank demo data? This cannot be undone.")) return;
            Object.keys(localStorage).filter((key) => key.startsWith("rainbow_")).forEach((key) => localStorage.removeItem(key));
            window.location.reload();
          }}><Trash2 size={16} /> Clear Demo Data</button></div>
        </div>
      </>
    );
  }

  const content: Record<Section, () => React.ReactNode> = {
    Dashboard: DashboardHome,
    "My Profile": ProfilePage,
    Applications: ApplicationsPage,
    "My Loans": LoansPage,
    "Financial Risk Profile": RiskPage,
    "Repayment Schedule": RepaymentPage,
    "Payment History": HistoryPage,
    Notifications: NotificationsPage,
    "Help & Support": SupportPage,
    Settings: SettingsPage,
  };

  const ActivePage = content[section];

  return (
    <div className="customer-app">
      {mobileOpen && <button className="customer-mobile-backdrop" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}
      <aside className={`customer-sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="customer-brand"><div className="customer-brand-mark"><Landmark size={25} /></div><div><strong>RAINBOW BANK</strong><small>Customer Portal</small></div><button className="customer-mobile-close" onClick={() => setMobileOpen(false)}><X /></button></div>
        <div className="customer-nav-label">MENU</div>
        <nav className="customer-nav">
          {navItems.map((item) => (
            <button key={item.label} className={`customer-nav-item ${section === item.label ? "active" : ""}`} onClick={() => navigate(item.label)}>
              <item.icon size={19} /><span>{item.label}</span>
              {item.label === "Notifications" && unreadCount > 0 && <small className="customer-nav-count">{unreadCount}</small>}
            </button>
          ))}
        </nav>
        <div className="customer-sidebar-bottom">
          <div className="customer-security-card"><ShieldCheck size={20} /><div><strong>Stay Secure</strong><small>Keep your account details private.</small></div></div>
          <button className="customer-nav-item customer-logout" onClick={() => { window.location.href = "/"; }}><LogOut size={19} /><span>Logout</span></button>
        </div>
      </aside>

      <main className="customer-main">
        <header className="customer-header">
          <div className="customer-header-left"><button className="customer-menu-toggle" onClick={() => setMobileOpen(true)}><Menu /></button><div><span>Rainbow Bank</span><strong>{section}</strong></div></div>
          <div className="customer-header-actions">
            <div className="customer-search"><Search size={17} /><input value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); if (section !== "Applications") setSection("Applications"); }} placeholder="Search applications..." /></div>
            <button className="customer-header-icon" aria-label="Notifications" onClick={() => navigate("Notifications")}><Bell size={20} />{unreadCount > 0 && <i />}</button>
            <button className="customer-user-button" onClick={() => navigate("My Profile")}><span className="customer-avatar">{(profile.name.trim()[0] || "C").toUpperCase()}</span><span>{profile.name.split(" ")[0]}</span></button>
          </div>
        </header>

        <div className="customer-page-content">
          {message && <div className="customer-toast"><CheckCircle size={18} />{message}<button onClick={() => setMessage("")}><X size={16} /></button></div>}
          <ActivePage />
          <footer className="customer-footer">© {new Date().getFullYear()} Rainbow Bank. Customer Dashboard Demo.</footer>
        </div>
      </main>
    </div>
  );
}