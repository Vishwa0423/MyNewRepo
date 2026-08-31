import React from 'react';
import type { ApprovalRequest } from '@/types';
import { RiskBadge } from '@/components/RiskBadge';

interface Props {
  approvals: ApprovalRequest[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onRequestInfo: (id: string) => void;
  onCreateApproval: () => void;
  pendingCount: number;
  approvedCount: number;
}

export function ApprovalsPage({
  approvals,
  onApprove,
  onReject,
  onRequestInfo,
  onCreateApproval,
  pendingCount,
  approvedCount,
}: Props) {
  return (
    <div>
      <div
        style={{ marginBottom: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
      >
        <div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            Items requiring human approval before execution
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
            {pendingCount} pending · {approvedCount} approved
          </div>
        </div>
        <button className="btn" onClick={onCreateApproval}>
          <i className="ti ti-plus" aria-hidden />
          Create approval
        </button>
      </div>

      {approvals.map((ap) => (
        <div key={ap.id} className="approval-card">
          <div className="approval-header">
            <div>
              <div className="approval-title">
                {ap.id}: {ap.title}
              </div>
              <div className="approval-meta">
                <RiskBadge level={ap.risk} />
                <span className="tag">{ap.asset}</span>
                <span
                  className="tag"
                  style={
                    ap.status === 'Approved'
                      ? { color: '#3b6d11', background: '#eaf3de' }
                      : ap.status === 'Rejected'
                      ? { color: '#a32d2d', background: '#fcebeb' }
                      : {}
                  }
                >
                  {ap.status}
                </span>
              </div>
            </div>
          </div>

          <div className="approval-desc">{ap.desc}</div>

          <div className="approval-actions">
            {ap.status === 'Pending' ? (
              <>
                <button className="btn success" onClick={() => onApprove(ap.id)}>
                  <i className="ti ti-check" aria-hidden />
                  Approve
                </button>
                <button className="btn danger" onClick={() => onReject(ap.id)}>
                  <i className="ti ti-x" aria-hidden />
                  Reject
                </button>
                <button className="btn" onClick={() => onRequestInfo(ap.id)}>
                  <i className="ti ti-message" aria-hidden />
                  Request info
                </button>
              </>
            ) : (
              <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                {ap.status === 'Approved'
                  ? '✓ Approved — ready for execution'
                  : '✗ Rejected — returned to requester'}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
