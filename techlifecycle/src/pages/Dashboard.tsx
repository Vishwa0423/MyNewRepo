import React, { useMemo } from 'react';
import type { Asset, AuditEntry } from '@/types';
import { calcDashboardMetrics, calcTypeDistribution, RISK_ORDER, fmtDate, riskDotColor } from '@/utils/lifecycle';
import { RiskChart } from '@/components/RiskChart';
import { RiskBadge } from '@/components/RiskBadge';
import { MeterRow } from '@/components/MeterRow';
import { TimelineItem } from '@/components/TimelineItem';
import { AuditLog } from '@/components/AuditLog';
import { Panel } from '@/components/Panel';

interface Props {
  assets: Asset[];
  auditLog: AuditEntry[];
}

export function DashboardPage({ assets, auditLog }: Props) {
  const metrics = useMemo(() => calcDashboardMetrics(assets), [assets]);
  const byType = useMemo(() => calcTypeDistribution(assets), [assets]);

  const topRisk = useMemo(
    () =>
      [...assets]
        .sort((a, b) => RISK_ORDER[b._risk] - RISK_ORDER[a._risk] || a._days - b._days)
        .slice(0, 5),
    [assets]
  );

  const eosTimeline = useMemo(
    () =>
      [...assets]
        .filter((a) => a._days >= -730 && a._days <= 365)
        .sort((a, b) => a._days - b._days)
        .slice(0, 8),
    [assets]
  );

  const maxType = byType.length > 0 ? Math.max(...byType.map((t) => t.count)) : 1;
  const { complianceCounts, riskCounts, compliancePct } = metrics;

  return (
    <div>
      {/* KPI Row */}
      <div className="kpi-row">
        <div className="kpi-card">
          <div className="kpi-num">{assets.length}</div>
          <div className="kpi-label">Total assets monitored</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-num" style={{ color: '#a32d2d' }}>{riskCounts.Critical}</div>
          <div className="kpi-label">Critical risk</div>
          {riskCounts.Critical > 0 && (
            <div className="kpi-delta up">{riskCounts.Critical} assets past or near EOS</div>
          )}
        </div>
        <div className="kpi-card">
          <div className="kpi-num" style={{ color: '#854f0b' }}>{riskCounts.High}</div>
          <div className="kpi-label">High risk</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-num" style={{ color: '#0ca30c' }}>{complianceCounts.Compliant}</div>
          <div className="kpi-label">Compliant</div>
          <div className="kpi-delta ok">{compliancePct}% compliant</div>
        </div>
      </div>

      {/* Main two-column */}
      <div className="two-col">
        {/* Risk distribution */}
        <Panel title="Risk distribution" subtitle="By EOS proximity and criticality">
          <RiskChart counts={riskCounts} />
          <div className="divider" />
          <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 6 }}>
            Top at-risk assets
          </div>
          {topRisk.map((a) => (
            <div
              key={a.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '5px 0',
                borderBottom: '0.5px solid var(--border)',
              }}
            >
              <RiskBadge level={a._risk} />
              <span style={{ fontSize: 13, flex: 1 }}>{a.ciName}</span>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                {a._days < 0 ? 'Past EOS' : `${a._days}d`}
              </span>
            </div>
          ))}
        </Panel>

        {/* EOS Timeline */}
        <Panel title="Upcoming EOS events" subtitle="Next 12 months">
          {eosTimeline.map((a) => (
            <TimelineItem
              key={a.id}
              title={
                <span>
                  {a.ciName} <RiskBadge level={a._risk} />
                </span>
              }
              desc={`${a.product} ${a.version} · ${a.service}`}
              date={
                a._days < 0
                  ? `Past EOS by ${Math.abs(a._days)}d`
                  : `${fmtDate(a.eosDate)} (${a._days}d)`
              }
              type={a._risk === 'Critical' ? 'crit' : a._risk.toLowerCase()}
            />
          ))}
        </Panel>
      </div>

      {/* Bottom three-column */}
      <div className="three-col">
        {/* By type */}
        <Panel title="By technology type" subtitle="Asset distribution">
          {byType.map(({ type, count }) => (
            <MeterRow key={type} label={type} value={count} max={maxType} color="#2a78d6" />
          ))}
        </Panel>

        {/* Compliance posture */}
        <Panel title="Compliance posture" subtitle="Across all owner groups">
          <MeterRow label="Compliant" value={complianceCounts.Compliant} max={assets.length} color="#639922" />
          <MeterRow label="At risk" value={complianceCounts['At Risk']} max={assets.length} color="#ef9f27" />
          <MeterRow label="Non-compliant" value={complianceCounts['Non-Compliant']} max={assets.length} color="#e24b4a" />
          <div className="divider" />
          <div className="insight" style={{ margin: 0 }}>
            <h3>Summary</h3>
            <p>
              {compliancePct}% of assets are fully compliant.{' '}
              {complianceCounts['Non-Compliant']} assets require immediate remediation.
            </p>
          </div>
        </Panel>

        {/* Recent activity */}
        <Panel title="Recent activity" subtitle="Last 5 governance events">
          {auditLog.length > 0 ? (
            <AuditLog entries={auditLog.slice(0, 5)} />
          ) : (
            <div className="empty">
              <i className="ti ti-clock" aria-hidden />
              <p>No activity yet</p>
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}
