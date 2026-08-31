import React, { useState, useCallback } from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { ASSETS } from '@/data/assets';
import { INITIAL_AUDIT } from '@/data/governance';
import { useAuditLog } from '@/hooks/useAuditLog';
import { useApprovals } from '@/hooks/useApprovals';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { DashboardPage } from '@/pages/Dashboard';
import { InventoryPage } from '@/pages/Inventory';
import { AgentPage } from '@/pages/Agent';
import { RiskAnalysisPage } from '@/pages/RiskAnalysis';
import { ApprovalsPage } from '@/pages/Approvals';
import { GovernancePage } from '@/pages/Governance';
import { showToast } from '@/utils/toast';

type ViewId = 'dashboard' | 'inventory' | 'agent' | 'risk' | 'approvals' | 'governance';

const VIEW_TITLES: Record<string, string> = {
  '/dashboard': 'Executive dashboard',
  '/inventory': 'Asset inventory',
  '/agent': 'AI agent analysis',
  '/risk': 'Risk analysis',
  '/approvals': 'Approvals',
  '/governance': 'Audit history',
};

const ROUTE_MAP: Record<ViewId, string> = {
  dashboard: '/dashboard',
  inventory: '/inventory',
  agent: '/agent',
  risk: '/risk',
  approvals: '/approvals',
  governance: '/governance',
};

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [agentTarget, setAgentTarget] = useState<string | null>(null);

  const { entries: auditLog, addEntry: addAudit } = useAuditLog([]);
  const { approvals, approve, reject, getById, pendingCount, approvedCount } = useApprovals();

  const currentPath = location.pathname === '/' ? '/dashboard' : location.pathname;
  const currentView = Object.entries(ROUTE_MAP).find(([, path]) => path === currentPath)?.[0] ?? 'dashboard';
  const pageTitle = VIEW_TITLES[currentPath] ?? 'TechLifecycle Platform';

  const handleNavigate = useCallback(
    (id: ViewId) => {
      navigate(ROUTE_MAP[id]);
    },
    [navigate]
  );

  const handleNavigateToAgent = useCallback(
    (assetId?: string) => {
      setAgentTarget(assetId ?? null);
      navigate('/agent');
    },
    [navigate]
  );

  const handleApprove = useCallback(
    (id: string) => {
      approve(id);
      const ap = getById(id);
      if (ap) addAudit(`${id} approved: "${ap.title}" — cleared for execution.`, 'ok', ap.asset);
      showToast('Approval granted', 'success');
    },
    [approve, getById, addAudit]
  );

  const handleReject = useCallback(
    (id: string) => {
      reject(id);
      const ap = getById(id);
      if (ap) addAudit(`${id} rejected: "${ap.title}" — returned to requester for rework.`, 'crit', ap.asset);
      showToast('Approval rejected', 'warning');
    },
    [reject, getById, addAudit]
  );

  const handleRequestInfo = useCallback(
    (id: string) => {
      const ap = getById(id);
      if (ap) addAudit(`Additional information requested for ${id}: "${ap.title}".`, 'info', ap.asset);
      showToast('Info request sent', 'info');
    },
    [getById, addAudit]
  );

  const handleCreateApproval = useCallback(() => {
    addAudit('New approval request created via governance workflow.', 'info', null);
    showToast('Approval request created', 'info');
  }, [addAudit]);

  return (
    <div className="app-shell">
      <h2
        className="sr-only"
        style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap' }}
      >
        Technology Lifecycle Intelligence Platform — enterprise asset lifecycle risk management dashboard
      </h2>

      <Sidebar currentView={currentView} onNavigate={handleNavigate} />

      <div className="main-area">
        <TopBar title={pageTitle} />

        <main className="content-area">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route
              path="/dashboard"
              element={<DashboardPage assets={ASSETS} auditLog={auditLog} />}
            />
            <Route
              path="/inventory"
              element={<InventoryPage assets={ASSETS} onNavigateAgent={handleNavigateToAgent} />}
            />
            <Route
              path="/agent"
              element={
                <AgentPage
                  assets={ASSETS}
                  auditLog={auditLog}
                  onAddAudit={addAudit}
                  initialSelectedId={agentTarget}
                />
              }
            />
            <Route path="/risk" element={<RiskAnalysisPage assets={ASSETS} />} />
            <Route
              path="/approvals"
              element={
                <ApprovalsPage
                  approvals={approvals}
                  onApprove={handleApprove}
                  onReject={handleReject}
                  onRequestInfo={handleRequestInfo}
                  onCreateApproval={handleCreateApproval}
                  pendingCount={pendingCount}
                  approvedCount={approvedCount}
                />
              }
            />
            <Route
              path="/governance"
              element={
                <GovernancePage
                  auditLog={auditLog}
                  approvals={approvals}
                  assets={ASSETS}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}
