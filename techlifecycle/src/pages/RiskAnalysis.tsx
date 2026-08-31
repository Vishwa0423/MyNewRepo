import React, { useMemo } from 'react';
import type { Asset } from '@/types';
import { COMPLIANCE_FINDINGS } from '@/data/governance';
import { RISK_ORDER, calcOwnerExposure, riskBarWidth } from '@/utils/lifecycle';
import { RiskBadge } from '@/components/RiskBadge';
import { MeterRow } from '@/components/MeterRow';
import { Panel } from '@/components/Panel';

interface Props {
  assets: Asset[];
}

export function RiskAnalysisPage({ assets }: Props) {
  const sorted = useMemo(
    () => [...assets].sort((a, b) => RISK_ORDER[b._risk] - RISK_ORDER[a._risk] || a._days - b._days),
    [assets]
  );

  const ownerExposure = useMemo(() => calcOwnerExposure(assets), [assets]);
  const maxExposure = ownerExposure.length > 0 ? Math.max(...ownerExposure.map((o) => o.total)) : 1;

  return (
    <div className="two-col">
      {/* Left */}
      <div>
        <Panel title="Risk scoring model" subtitle="How the engine calculates lifecycle risk">
          <div className="insight">
            <h3>Inputs</h3>
            <p>
              EOS/EOL proximity · business criticality · application tier · dependency count ·
              compliance status · security exposure · usage profile
            </p>
          </div>
          <div className="insight">
            <h3>Scoring logic</h3>
            <ul>
              {[
                'Past EOS → automatic Critical',
                '≤90 days to EOS → Critical',
                '91–180 days → High',
                '181–365 days → Medium',
                '365+ days → Low',
                '+1 tier for Business Critical assets with ≥3 dependencies',
                '+1 tier for assets flagged Non-Compliant',
              ].map((rule, i) => (
                <li key={i}>{rule}</li>
              ))}
            </ul>
          </div>
          <div className="insight">
            <h3>Confidence factors</h3>
            <p>
              Confidence is reduced when EOS date is uncertain, asset has incomplete metadata, or
              dependency mapping is partial. Minimum confidence: 60%.
            </p>
          </div>
        </Panel>

        <Panel title="Risk matrix" subtitle="All assets by score" style={{ marginTop: 14 }}>
          {sorted.map((a) => (
            <div key={a.id} className="risk-matrix-item">
              <RiskBadge level={a._risk} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{a.ciName}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  {a.product} {a.version} · {a.ownerGroup}
                </div>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', textAlign: 'right', minWidth: 80 }}>
                <div>{a._days < 0 ? `Past EOS ${Math.abs(a._days)}d` : `${a._days}d left`}</div>
                <div style={{ fontSize: 11 }}>{a.compliance}</div>
              </div>
              <div className="risk-bar" style={{ width: 56, display: 'inline-block' }}>
                <div
                  className={`risk-fill ${a._risk.toLowerCase()}`}
                  style={{ width: `${riskBarWidth(a._risk)}%` }}
                />
              </div>
            </div>
          ))}
        </Panel>
      </div>

      {/* Right */}
      <div>
        <Panel title="Exposure by owner group" subtitle="Critical + High asset counts">
          {ownerExposure.map(({ name, total, critical }) => (
            <MeterRow
              key={name}
              label={name}
              value={total}
              max={maxExposure}
              color={critical > 0 ? '#e24b4a' : '#ef9f27'}
            />
          ))}
        </Panel>

        <Panel title="Compliance findings" subtitle="Synthetic audit results" style={{ marginTop: 14 }}>
          {COMPLIANCE_FINDINGS.map((f) => (
            <div key={f.id} className="finding-item">
              <div className="finding-header">
                <RiskBadge level={f.severity} />
                <span style={{ fontSize: 12, fontWeight: 500 }}>{f.id}</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{f.asset}</span>
              </div>
              <div className="finding-text">{f.finding}</div>
            </div>
          ))}
        </Panel>
      </div>
    </div>
  );
}
