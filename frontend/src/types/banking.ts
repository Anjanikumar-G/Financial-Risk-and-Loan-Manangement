export type UserRole = 'super_admin' | 'branch_manager' | 'financial_analyst' | 'customer';

export type ModuleKey =
  | 'overview'
  | 'users'
  | 'profiles'
  | 'credit'
  | 'loans'
  | 'risk'
  | 'fraud'
  | 'reports'
  | 'assistant'
  | 'automation';

export type RepaymentHistory = 'Good' | 'Fair' | 'Poor';

export type LoanType = 'Home Loan' | 'Vehicle Loan' | 'Education Loan' | 'Business Loan' | 'Personal Loan';

export type LoanStatus = 'Pending Review' | 'Eligible for Review' | 'Approved' | 'Rejected' | 'Escalated' | 'Docs Required';

export type CreditCategory = 'Excellent' | 'Very Good' | 'Good' | 'Average' | 'Poor';

export type RiskLevel = 'LOW RISK' | 'MEDIUM RISK' | 'HIGH RISK' | 'CRITICAL RISK';

export type FraudStatus = 'Safe' | 'Suspicious' | 'Fraud Risk';

export type DocumentType = 'PAN Card' | 'Aadhaar Card' | 'Salary Slip' | 'Bank Statement';

export interface BankUser {
  id: string;
  name: string;
  email: string;
  mobile: string;
  address: string;
  role: UserRole;
  status: 'Active' | 'Inactive';
  avatar?: string;
  department?: string;
  password: string;
  joinedDate: string;
  customerId?: string;
}

export interface CustomerDocument {
  id: string;
  customerId: string;
  type: DocumentType;
  fileName: string;
  uploadedAt: string;
  status: 'Verified' | 'Pending OCR' | 'Mismatch Detected' | 'Missing';
  declaredValue: string;
  extractedValue: string;
  confidence: number;
  notes: string;
}

export interface CustomerFinancialProfile {
  id: string;
  name: string;
  email: string;
  mobile: string;
  dob: string;
  address: string;
  pan: string;
  aadhaarMasked: string;
  companyName: string;
  jobRole: string;
  experienceYears: number;
  employmentType: 'Salaried' | 'Self-Employed' | 'Business Owner';
  monthlyIncome: number;
  existingEmi: number;
  existingActiveLoans: number;
  creditCardUtilization: number;
  missedPayments12m: number;
  loanDefaults: number;
  repaymentHistory: RepaymentHistory;
  creditScore: number;
  bankName: string;
  accountMasked: string;
  currentBalance: number;
  assignedAnalyst: string;
  profileCompleted: boolean;
  lastUpdated: string;
}

export interface LoanApplication {
  id: string;
  customerId: string;
  customerName: string;
  loanType: LoanType;
  amount: number;
  tenureMonths: number;
  purpose: string;
  submittedDate: string;
  status: LoanStatus;
  assignedAnalyst: string;
  creditScoreSnapshot: number;
  monthlyIncomeSnapshot: number;
  existingLoansSnapshot: number;
  repaymentSnapshot: RepaymentHistory;
  riskScore: number;
  riskLevel: RiskLevel;
  fraudScore: number;
  fraudStatus: FraudStatus;
  dtiRatio: number;
  eligibilityResult: 'Eligible for Further Review' | 'Conditional Review' | 'Not Eligible';
  aiSummary: string;
  decisionNote?: string;
}

export interface FraudAlert {
  id: string;
  applicationId: string;
  customerId: string;
  customerName: string;
  indicator: 'Fake Documents' | 'Duplicate PAN' | 'Multiple Loan Applications' | 'Suspicious Transactions' | 'Identity Mismatch';
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  fraudScore: number;
  fraudStatus: FraudStatus;
  declaredSnippet: string;
  detectedSnippet: string;
  status: 'Open' | 'Investigating' | 'Cleared' | 'Escalated';
  createdAt: string;
  analystNote: string;
}

export interface AutomationJob {
  id: string;
  name: string;
  tool: 'Spring Scheduler' | 'Spring Batch' | 'Apache Kafka' | 'n8n' | 'Spring Boot Mail';
  schedule: string;
  description: string;
  enabled: boolean;
  lastRun: string;
  successCount: number;
}

export interface AutomationLog {
  id: string;
  taskName: string;
  tool: string;
  target: string;
  status: 'Success' | 'Warning' | 'Failed';
  message: string;
  timestamp: string;
}

export interface ScheduledReport {
  id: string;
  title: string;
  type: 'Customer Assessment' | 'Credit Report' | 'Risk Assessment' | 'Fraud Detection';
  cadence: 'Daily' | 'Weekly' | 'Monthly';
  recipient: string;
  enabled: boolean;
  lastSent: string;
}

export interface AssistantMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  relatedCustomer?: string;
}

export interface EligibilityBreakdown {
  eligible: boolean;
  label: 'Eligible for Further Review' | 'Conditional Review' | 'Not Eligible';
  dtiRatio: number;
  estimatedEmi: number;
  maxEligibleAmount: number;
  checks: {
    label: string;
    required: string;
    actual: string;
    passed: boolean;
  }[];
  explanation: string;
}

export interface RiskBreakdown {
  score: number;
  level: RiskLevel;
  factors: {
    name: string;
    score: number;
    weight: string;
    note: string;
  }[];
  recommendation: string;
  summary: string;
}

export interface BankingState {
  users: BankUser[];
  customers: CustomerFinancialProfile[];
  documents: CustomerDocument[];
  applications: LoanApplication[];
  fraudAlerts: FraudAlert[];
  automationJobs: AutomationJob[];
  automationLogs: AutomationLog[];
  scheduledReports: ScheduledReport[];
  assistantMessages: AssistantMessage[];
}
