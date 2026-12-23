import { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { INITIAL_BANKING_STATE } from './data/seedData';
import type {
  AssistantMessage,
  BankingState,
  BankUser,
  DocumentType,
  FraudAlert,
  LoanApplication,
  LoanType,
  ModuleKey,
  UserRole,
} from './types/banking';
import {
  calculateRiskAssessment,
  computeDashboardMetrics,
  evaluateLoanEligibility,
  formatINR,
  generateLoanId,
} from './utils/financeEngine';
import { nowTimestamp } from './utils/exportUtils';
import { LandingPage } from './components/LandingPage';
import { AuthModal } from './components/AuthModal';
import { DashboardShell } from './components/DashboardShell';
import { NewLoanModal } from './components/NewLoanModal';
import { OverviewModule } from './components/modules/OverviewModule';
import { UsersModule } from './components/modules/UsersModule';
import { ProfilesModule } from './components/modules/ProfilesModule';
import { CreditModule } from './components/modules/CreditModule';
import { LoansModule } from './components/modules/LoansModule';
import { RiskModule } from './components/modules/RiskModule';
import { FraudModule } from './components/modules/FraudModule';
import { ReportsModule } from './components/modules/ReportsModule';
import { AssistantModule } from './components/modules/AssistantModule';
import { AutomationModule } from './components/modules/AutomationModule';

const STATE_KEY = 'rainbow_bank_state_v2';
const SESSION_KEY = 'rainbow_bank_session_v2';

function loadInitialState(): BankingState {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as BankingState;
      if (parsed && Array.isArray(parsed.applications) && Array.isArray(parsed.customers)) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  return INITIAL_BANKING_STATE;
}

function loadInitialUser(users: BankUser[]): BankUser | null {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return users.find((u) => u.role === 'financial_analyst') || users[0] || null;
    }
    const savedId = localStorage.getItem(SESSION_KEY);
    if (savedId) {
      return users.find((u) => u.id === savedId) || null;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export default function App() {
  const [state, setState] = useState<BankingState>(() => loadInitialState());
  const [currentUser, setCurrentUser] = useState<BankUser | null>(() => loadInitialUser(loadInitialState().users));
  const [activeModule, setActiveModule] = useState<ModuleKey>('overview');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [newLoanOpen, setNewLoanOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentUser?.id, activeModule]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(SESSION_KEY, currentUser.id);
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [currentUser]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((curr) => (curr === msg ? '' : curr)), 3200);
  };

  const appendLog = (prev: BankingState, taskName: string, tool: string, target: string, status: 'Success' | 'Warning' | 'Failed', message: string): BankingState['automationLogs'] => [
    {
      id: `LOG-${Date.now()}`,
      taskName,
      tool,
      target,
      status,
      message,
      timestamp: nowTimestamp(),
    },
    ...prev.automationLogs,
  ];

  const handleDemoLogin = (role: UserRole) => {
    const matched = state.users.find((u) => u.role === role) || INITIAL_BANKING_STATE.users.find((u) => u.role === role);
    if (matched) {
      setCurrentUser(matched);
      setActiveModule('overview');
      showToast(`Signed in as ${matched.name}`);
    }
  };

  const handleOpenAuth = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleRegister = (payload: {
    name: string;
    email: string;
    mobile: string;
    address: string;
    password: string;
  }): string | null => {
    const exists = state.users.some((u) => u.email.toLowerCase() === payload.email.toLowerCase());
    if (exists) return 'An account with this email already exists.';

    const customerId = `CUS-${107 + state.customers.length}`;
    const newUser: BankUser = {
      id: `USR-${String(state.users.length + 1).padStart(3, '0')}`,
      name: payload.name,
      email: payload.email,
      mobile: payload.mobile,
      address: payload.address,
      role: 'customer',
      status: 'Active',
      password: payload.password,
      joinedDate: new Date().toISOString().slice(0, 10),
      customerId,
    };

    setState((prev) => ({
      ...prev,
      users: [newUser, ...prev.users],
      customers: [
        {
          id: customerId,
          name: payload.name,
          email: payload.email,
          mobile: payload.mobile,
          dob: '1995-01-01',
          address: payload.address,
          pan: 'NEWPK0001A',
          aadhaarMasked: 'XXXX-XXXX-0000',
          companyName: 'Pending Verification',
          jobRole: 'Applicant',
          experienceYears: 3,
          employmentType: 'Salaried',
          monthlyIncome: 75000,
          existingEmi: 0,
          existingActiveLoans: 0,
          creditCardUtilization: 20,
          missedPayments12m: 0,
          loanDefaults: 0,
          repaymentHistory: 'Good',
          creditScore: 760,
          bankName: 'HDFC Bank',
          accountMasked: '•••• 1024',
          currentBalance: 120000,
          assignedAnalyst: 'Rohan Deshmukh',
          profileCompleted: false,
          lastUpdated: new Date().toISOString().slice(0, 10),
        },
        ...prev.customers,
      ],
      automationLogs: appendLog(
        prev,
        'Customer Registration',
        'Spring Security',
        payload.email,
        'Success',
        `New customer profile ${customerId} initialized and assigned for KYC review.`
      ),
    }));

    setCurrentUser(newUser);
    setActiveModule('overview');
    showToast(`Welcome, ${newUser.name}`);
    return null;
  };

  const handleSubmitLoan = (payload: {
    customerId: string;
    loanType: LoanType;
    amount: number;
    tenureMonths: number;
    purpose: string;
  }) => {
    const customer = state.customers.find((c) => c.id === payload.customerId);
    if (!customer) return;

    const newId = generateLoanId(state.applications.map((a) => a.id));
    const elig = evaluateLoanEligibility({
      creditScore: customer.creditScore,
      monthlyIncome: customer.monthlyIncome,
      existingActiveLoans: customer.existingActiveLoans,
      existingEmi: customer.existingEmi,
      repaymentHistory: customer.repaymentHistory,
      employmentYears: customer.experienceYears,
      loanAmount: payload.amount,
      tenureMonths: payload.tenureMonths,
      loanType: payload.loanType,
    });
    const risk = calculateRiskAssessment({
      creditScore: customer.creditScore,
      monthlyIncome: customer.monthlyIncome,
      dtiRatio: elig.dtiRatio,
      existingActiveLoans: customer.existingActiveLoans,
      employmentYears: customer.experienceYears,
      repaymentHistory: customer.repaymentHistory,
      loanDefaults: customer.loanDefaults,
    });

    const fraudScore = customer.loanDefaults > 0 ? 58 : customer.missedPayments12m > 1 ? 34 : 8;
    const fraudStatus = fraudScore <= 20 ? 'Safe' : fraudScore <= 50 ? 'Suspicious' : 'Fraud Risk';

    const newApp: LoanApplication = {
      id: newId,
      customerId: customer.id,
      customerName: customer.name,
      loanType: payload.loanType,
      amount: payload.amount,
      tenureMonths: payload.tenureMonths,
      purpose: payload.purpose,
      submittedDate: new Date().toISOString().slice(0, 10),
      status: elig.eligible ? 'Eligible for Review' : risk.level === 'CRITICAL RISK' ? 'Escalated' : 'Pending Review',
      assignedAnalyst: customer.assignedAnalyst,
      creditScoreSnapshot: customer.creditScore,
      monthlyIncomeSnapshot: customer.monthlyIncome,
      existingLoansSnapshot: customer.existingActiveLoans,
      repaymentSnapshot: customer.repaymentHistory,
      riskScore: risk.score,
      riskLevel: risk.level,
      fraudScore,
      fraudStatus,
      dtiRatio: elig.dtiRatio,
      eligibilityResult: elig.label,
      aiSummary: `${elig.explanation} ${risk.summary}`,
    };

    setState((prev) => ({
      ...prev,
      applications: [newApp, ...prev.applications],
      automationLogs: appendLog(
        prev,
        'Auto Loan Application ID & Eligibility',
        'Spring Batch',
        `${newId} · ${customer.name}`,
        elig.eligible ? 'Success' : 'Warning',
        `${payload.loanType} for ${formatINR(payload.amount, true)} evaluated as ${elig.label} (${risk.level}).`
      ),
    }));
    setActiveModule('loans');
    showToast(`Created ${newId} and ran automated eligibility assessment.`);
  };

  const handleUpdateLoanStatus = (appId: string, status: LoanApplication['status'], note: string) => {
    setState((prev) => {
      const target = prev.applications.find((a) => a.id === appId);
      return {
        ...prev,
        applications: prev.applications.map((a) =>
          a.id === appId ? { ...a, status, decisionNote: note } : a
        ),
        automationLogs: appendLog(
          prev,
          'Application Status Update',
          'Spring Boot Mail',
          `${appId} · ${target?.customerName || ''}`,
          status === 'Rejected' || status === 'Escalated' ? 'Warning' : 'Success',
          `Status changed to ${status}. ${note}`
        ),
      };
    });
    showToast(`${appId} updated to ${status}`);
  };

  const handleRunOcr = (docId: string) => {
    setState((prev) => {
      const target = prev.documents.find((d) => d.id === docId);
      return {
        ...prev,
        documents: prev.documents.map((d) =>
          d.id === docId
            ? {
                ...d,
                status: 'Verified',
                extractedValue: d.declaredValue,
                confidence: 98,
                notes: 'Automated OCR extraction matched declared profile record.',
              }
            : d
        ),
        automationLogs: appendLog(
          prev,
          'OCR Document Verification Trigger',
          'Apache Kafka',
          `${docId} · ${target?.type || 'Document'}`,
          'Success',
          'Tesseract/Gemini OCR verification completed with 98% match confidence.'
        ),
      };
    });
    showToast('OCR verification completed — status set to Verified.');
  };

  const handleUploadDocument = (payload: { customerId: string; type: DocumentType; fileName: string }) => {
    const cust = state.customers.find((c) => c.id === payload.customerId);
    const declared = payload.type === 'Salary Slip'
      ? `${formatINR(cust?.monthlyIncome || 0)} / month`
      : payload.type === 'PAN Card'
        ? `${cust?.pan || ''} · ${cust?.name || ''}`
        : payload.type === 'Aadhaar Card'
          ? `${cust?.name || ''} · ${cust?.aadhaarMasked || ''}`
          : `${cust?.bankName || ''} statement`;

    const newDocId = `DOC-${210 + state.documents.length}`;
    setState((prev) => ({
      ...prev,
      documents: [
        {
          id: newDocId,
          customerId: payload.customerId,
          type: payload.type,
          fileName: payload.fileName,
          uploadedAt: new Date().toISOString().slice(0, 10),
          status: 'Pending OCR',
          declaredValue: declared,
          extractedValue: 'Queued for extraction',
          confidence: 0,
          notes: 'Ready for OCR verification.',
        },
        ...prev.documents,
      ],
      automationLogs: appendLog(
        prev,
        'Document Upload Listener',
        'Apache Kafka',
        `${newDocId} · ${cust?.name || ''}`,
        'Success',
        `Uploaded ${payload.type} (${payload.fileName}) and queued OCR extraction.`
      ),
    }));
    showToast(`${payload.type} uploaded — click Run OCR to verify.`);
  };

  const handleNotifyMissing = (customerId: string) => {
    const cust = state.customers.find((c) => c.id === customerId);
    if (!cust) return;
    setState((prev) => ({
      ...prev,
      automationLogs: appendLog(
        prev,
        'Missing Document Reminder Mailer',
        'Spring Boot Mail',
        cust.email,
        'Success',
        `Sent missing document upload reminder to ${cust.name}.`
      ),
    }));
    showToast(`Reminder logged for ${cust.email}`);
  };

  const handleUpdateFraudAlert = (alertId: string, status: FraudAlert['status'], note: string) => {
    setState((prev) => ({
      ...prev,
      fraudAlerts: prev.fraudAlerts.map((f) =>
        f.id === alertId ? { ...f, status, analystNote: note } : f
      ),
      automationLogs: appendLog(
        prev,
        'Fraud Alert Investigation',
        'n8n',
        alertId,
        status === 'Escalated' ? 'Warning' : 'Success',
        `Alert marked ${status}: ${note}`
      ),
    }));
    showToast(`${alertId} marked ${status}`);
  };

  const handleToggleJob = (jobId: string) => {
    setState((prev) => ({
      ...prev,
      automationJobs: prev.automationJobs.map((j) =>
        j.id === jobId ? { ...j, enabled: !j.enabled } : j
      ),
    }));
  };

  const handleTriggerJob = (jobId: string) => {
    const job = state.automationJobs.find((j) => j.id === jobId);
    if (!job) return;
    setState((prev) => ({
      ...prev,
      automationJobs: prev.automationJobs.map((j) =>
        j.id === jobId ? { ...j, lastRun: nowTimestamp(), successCount: j.successCount + 1 } : j
      ),
      automationLogs: appendLog(
        prev,
        job.name,
        job.tool,
        'Manual Trigger',
        'Success',
        `Executed manually across ${prev.applications.length} active loan records.`
      ),
    }));
    showToast(`Executed "${job.name}"`);
  };

  const handleAddAnalyst = (payload: { name: string; email: string; mobile: string; department: string }) => {
    const newId = `USR-${String(state.users.length + 1).padStart(3, '0')}`;
    setState((prev) => ({
      ...prev,
      users: [
        {
          id: newId,
          name: payload.name,
          email: payload.email,
          mobile: payload.mobile,
          address: 'Head Office, Mumbai',
          department: payload.department,
          role: 'financial_analyst',
          status: 'Active',
          password: 'Analyst@123',
          joinedDate: new Date().toISOString().slice(0, 10),
        },
        ...prev.users,
      ],
      automationLogs: appendLog(
        prev,
        'Analyst Onboarding',
        'Spring Security',
        payload.email,
        'Success',
        `Added Financial Analyst ${payload.name} (${payload.department}).`
      ),
    }));
    showToast(`Added analyst ${payload.name}`);
  };

  const handleToggleUserStatus = (userId: string) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' } : u
      ),
    }));
  };

  const handleUpdateProfile = (userId: string, payload: { name: string; mobile: string; address: string; newPassword?: string }) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId
          ? {
              ...u,
              name: payload.name,
              mobile: payload.mobile,
              address: payload.address,
              password: payload.newPassword || u.password,
            }
          : u
      ),
    }));
    setCurrentUser((prev) =>
      prev && prev.id === userId
        ? { ...prev, name: payload.name, mobile: payload.mobile, address: payload.address }
        : prev
    );
  };

  const handleToggleReportSchedule = (reportId: string) => {
    setState((prev) => ({
      ...prev,
      scheduledReports: prev.scheduledReports.map((r) =>
        r.id === reportId ? { ...r, enabled: !r.enabled } : r
      ),
    }));
  };

  const handleEmailReport = (reportTitle: string) => {
    setState((prev) => ({
      ...prev,
      automationLogs: appendLog(
        prev,
        'Scheduled Report Dispatcher',
        'Spring Boot Mail',
        currentUser?.email || 'ceo@rainbowbank.in',
        'Success',
        `Queued PDF/CSV summary for "${reportTitle}".`
      ),
    }));
  };

  const handleAppendMessages = (msgs: AssistantMessage[]) => {
    setState((prev) => ({
      ...prev,
      assistantMessages: [...prev.assistantMessages, ...msgs],
    }));
  };

  const handleResetDemo = () => {
    setState(INITIAL_BANKING_STATE);
    const matched = INITIAL_BANKING_STATE.users.find((u) => u.role === (currentUser?.role || 'financial_analyst')) || INITIAL_BANKING_STATE.users[1];
    setCurrentUser(matched);
    setActiveModule('overview');
    showToast('Workspace reset to initial demo records.');
  };

  const publicMetrics = useMemo(
    () => computeDashboardMetrics(state.customers, state.applications, state.fraudAlerts),
    [state.customers, state.applications, state.fraudAlerts]
  );

  // Guard restricted modules when switching roles
  const safeActiveModule: ModuleKey =
    currentUser?.role === 'customer' && ['risk', 'fraud', 'reports', 'automation'].includes(activeModule)
      ? 'overview'
      : currentUser?.role === 'financial_analyst' && activeModule === 'automation'
        ? 'overview'
        : activeModule;

  return (
    <MotionConfig reducedMotion="user">
      {!currentUser ? (
        <>
          <LandingPage
            onOpenAuth={handleOpenAuth}
            metrics={publicMetrics}
          />
          <AuthModal
            open={authModalOpen}
            initialMode={authMode}
            users={state.users}
            onClose={() => setAuthModalOpen(false)}
            onLoginSuccess={(u) => {
              setCurrentUser(u);
              setActiveModule('overview');
              showToast(`Signed in as ${u.name}`);
            }}
            onRegisterSuccess={handleRegister}
            onDemoLogin={handleDemoLogin}
          />
        </>
      ) : (
        <>
          <DashboardShell
            user={currentUser}
            activeModule={safeActiveModule}
            onSelectModule={setActiveModule}
            onSwitchRole={handleDemoLogin}
            onLogout={() => {
              setCurrentUser(null);
              setActiveModule('overview');
            }}
            onResetDemo={handleResetDemo}
            toastMessage={toast}
          >
            {safeActiveModule === 'overview' && (
              <OverviewModule
                user={currentUser}
                customers={state.customers}
                applications={state.applications}
                fraudAlerts={state.fraudAlerts}
                onNavigate={setActiveModule}
                onOpenNewLoan={() => setNewLoanOpen(true)}
                onQuickDecision={handleUpdateLoanStatus}
              />
            )}
            {safeActiveModule === 'users' && (
              <UsersModule
                currentUser={currentUser}
                users={state.users}
                onAddAnalyst={handleAddAnalyst}
                onToggleUserStatus={handleToggleUserStatus}
                onUpdateProfile={handleUpdateProfile}
              />
            )}
            {safeActiveModule === 'profiles' && (
              <ProfilesModule
                currentUser={currentUser}
                customers={state.customers}
                documents={state.documents}
                onRunOcr={handleRunOcr}
                onUploadDocument={handleUploadDocument}
                onNotifyMissing={handleNotifyMissing}
              />
            )}
            {safeActiveModule === 'credit' && (
              <CreditModule
                currentUser={currentUser}
                customers={state.customers}
              />
            )}
            {safeActiveModule === 'loans' && (
              <LoansModule
                currentUser={currentUser}
                customers={state.customers}
                applications={state.applications}
                onOpenNewLoan={() => setNewLoanOpen(true)}
                onUpdateStatus={handleUpdateLoanStatus}
              />
            )}
            {safeActiveModule === 'risk' && (
              <RiskModule
                customers={state.customers}
                applications={state.applications}
                onEscalateRisk={(appId) => handleUpdateLoanStatus(appId, 'Escalated', 'Escalated to senior credit committee from Risk Analysis.')}
              />
            )}
            {safeActiveModule === 'fraud' && (
              <FraudModule
                alerts={state.fraudAlerts}
                onUpdateAlert={handleUpdateFraudAlert}
              />
            )}
            {safeActiveModule === 'reports' && (
              <ReportsModule
                customers={state.customers}
                applications={state.applications}
                fraudAlerts={state.fraudAlerts}
                scheduledReports={state.scheduledReports}
                onToggleSchedule={handleToggleReportSchedule}
                onEmailReport={handleEmailReport}
              />
            )}
            {safeActiveModule === 'assistant' && (
              <AssistantModule
                customers={state.customers}
                applications={state.applications}
                documents={state.documents}
                fraudAlerts={state.fraudAlerts}
                messages={state.assistantMessages}
                onAppendMessages={handleAppendMessages}
              />
            )}
            {safeActiveModule === 'automation' && (
              <AutomationModule
                jobs={state.automationJobs}
                logs={state.automationLogs}
                onToggleJob={handleToggleJob}
                onTriggerJob={handleTriggerJob}
              />
            )}
          </DashboardShell>

          <NewLoanModal
            open={newLoanOpen}
            customers={state.customers}
            defaultCustomerId={currentUser.role === 'customer' ? currentUser.customerId : undefined}
            lockCustomer={currentUser.role === 'customer'}
            onClose={() => setNewLoanOpen(false)}
            onSubmitLoan={handleSubmitLoan}
          />
        </>
      )}
    </MotionConfig>
  );
}
