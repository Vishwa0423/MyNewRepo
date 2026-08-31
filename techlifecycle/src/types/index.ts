// ─── Risk & Lifecycle ────────────────────────────────────────────────────────

export type RiskLevel = 'Critical' | 'High' | 'Medium' | 'Low';
export type ComplianceStatus = 'Compliant' | 'At Risk' | 'Non-Compliant';
export type AuditLevel = 'crit' | 'high' | 'ok' | 'info';
export type ApprovalStatus = 'Pending' | 'Approved' | 'Rejected';
export type AgentState = 'idle' | 'thinking' | 'done';
export type SortDir = 'asc' | 'desc';

// ─── Asset ───────────────────────────────────────────────────────────────────

export interface AssetActions {
  change: boolean;
  task: boolean;
  notify: boolean;
  compliance: boolean;
}

export interface Asset {
  id: string;
  ciName: string;
  product: string;
  version: string;
  type: string;
  eosDate: string;
  eolDate: string | null;
  service: string;
  ownerGroup: string;
  criticality: string;
  inUse: boolean;
  deps: string[];
  compliance: ComplianceStatus;
  app: string;
  // computed
  _days: number;
  _risk: RiskLevel;
  _confidence: string;
  _actions: AssetActions;
}

// ─── Risk Assessment ─────────────────────────────────────────────────────────

export interface RiskAssessment {
  riskLevel: RiskLevel;
  score: number;
  confidence: string;
  daysToEos: number;
}

// ─── Agent ───────────────────────────────────────────────────────────────────

export interface AgentInsights {
  issue: string;
  reason: string;
  path: string;
  steps: string[];
}

export interface AgentResult {
  asset: Asset;
  assessment: RiskAssessment;
  insights: AgentInsights;
  generatedAt: string;
}

// ─── Audit ───────────────────────────────────────────────────────────────────

export interface AuditEntry {
  ts: string;
  text: string;
  level: AuditLevel;
  assetId?: string | null;
}

// ─── Approvals ───────────────────────────────────────────────────────────────

export interface ApprovalRequest {
  id: string;
  title: string;
  asset: string;
  risk: RiskLevel;
  desc: string;
  status: ApprovalStatus;
}

// ─── Governance ──────────────────────────────────────────────────────────────

export interface GovernanceEvent {
  title: string;
  desc: string;
  date: string;
  type: AuditLevel | 'assess' | 'flag' | 'plan' | 'approve' | 'comply' | 'escalate';
}

export interface ComplianceFinding {
  id: string;
  asset: string;
  finding: string;
  severity: RiskLevel;
}

// ─── Dashboard ───────────────────────────────────────────────────────────────

export interface RiskCounts {
  Critical: number;
  High: number;
  Medium: number;
  Low: number;
}

export interface ComplianceCounts {
  Compliant: number;
  'At Risk': number;
  'Non-Compliant': number;
}

export interface DashboardMetrics {
  totalAssets: number;
  riskCounts: RiskCounts;
  complianceCounts: ComplianceCounts;
  compliancePct: number;
}

// ─── Table sorting ───────────────────────────────────────────────────────────

export interface SortState {
  field: string;
  dir: SortDir;
}

// ─── Toast ───────────────────────────────────────────────────────────────────

export type ToastType = 'success' | 'warning' | 'error' | 'info';
