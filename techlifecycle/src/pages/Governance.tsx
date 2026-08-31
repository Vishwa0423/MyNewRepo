import React, { useMemo } from 'react';
import type { Asset, AuditEntry, ApprovalRequest } from '@/types';
import { GOVERNANCE_EVENTS, INITIAL_AUDIT } from '@/data/governance';
import { AuditLog } from '@/components/AuditLog';
import { MeterRow } from '@/components/MeterRow';
import { TimelineItem } from '@/components/TimelineItem';
import { Panel } from '@/components/Panel';

interface Props {
  auditLog: AuditEntry[];
  approvals: ApprovalRequest[];
  assets: Asset[];
}

export function GovernancePage({ auditLog, approvals, assets }: Props) {
  const totalActions = useMemo(
    () => assets.reduce((sum, a) => sum + Object.values(a._actions).filter(Boolean).length, 0),
    [assets]
  );

  const approvedCount = approvals.filter((a) => a.status === 'Approved').length;
  const pendingCount = approvals.filter((a) => a.status === 'Pending').length;

  const allAudit: AuditEntry[] = useMemo(
    () => [...auditLog, ...INITIAL_AUDIT],
    [auditLog]
  );

  const timelineItems = useMemo(() => [...GOVERNANCE_EVENTS].slice(0, 12), []);

  return (
    <div className="two-col">
      {/* Left — timeline */}
      <div>
        <Panel title="Governance timeline" subtitle="All recorded actions and decisions">
          {timelineItems.map((e, i) => (
            <TimelineItem
              key={i}
              title={e.title}
              desc={e.desc}
              date={e.date}
              type={e.type}
            />
          ))}
        </Panel>
      </div>

      {/* Right — audit log + summary */}
      <div>
        <Panel title="Audit records" subtitle={`${allAudit.length} entries`}>
          <AuditLog entries={allAudit} maxHeight={320} />
        </Panel>

        <Panel title="Action summary" subtitle="Draft records generated" style={{ marginTop: 14 }}>
          <MeterRow
            label="Draft actions created"
            value={Math.max(totalActions, 3)}
            max={12}
            color="#2a78d6"
          />
          <MeterRow label="Approvals pending" value={pendingCount} max={5} color="#ef9f27" />
          <MeterRow label="Changes approved" value={approvedCount} max={5} color="#639922" />
          <div className="divider" />
          <div className="insight" style={{ margin: 0 }}>
            <h3>Governance posture</h3>
            <p>
              {allAudit.length} audit records. {approvedCount} changes approved.{' '}
              {pendingCount} awaiting approval. Last scan: today.
            </p>
          </div>
        </Panel>
      </div>
    </div>
  );
}
