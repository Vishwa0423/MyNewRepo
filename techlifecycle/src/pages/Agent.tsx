import React, { useState, useMemo } from 'react';
import type { Asset, AuditEntry } from '@/types';
import { useAgent } from '@/hooks/useAgent';
import { useAuditLog } from '@/hooks/useAuditLog';
import { RISK_ORDER, fmtDate, RISK_SCORES } from '@/utils/lifecycle';
import { RiskBadge } from '@/components/RiskBadge';
import { AuditLog } from '@/components/AuditLog';
import { AgentStatusPill } from '@/components/AgentStatusPill';
import { Panel } from '@/components/Panel';
import { showToast } from '@/utils/toast';

interface Props {
  assets: Asset[];
  auditLog: AuditEntry[];
  onAddAudit: (text: string, level: 'crit' | 'high' | 'ok' | 'info', assetId: string | null) => void;
  initialSelectedId?: string | null;
}

export function AgentPage({ assets, auditLog, onAddAudit, initialSelectedId }: Props) {
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState('');

  const { selectedId, selectAsset, agentState, thinkingMsg, insights, actionsEnabled, runAgent, doAction } =
    useAgent({ onAudit: onAddAudit });

  const selectedAsset = useMemo(
    () => assets.find((a) => a.id === (selectedId ?? initialSelectedId)) ?? null,
    [assets, selectedId, initialSelectedId]
  );

  const filteredAssets = useMemo(() => {
    let data = [...assets];
    const q = search.toLowerCase();
    if (q) data = data.filter((a) => a.ciName.toLowerCase().includes(q) || a.product.toLowerCase().includes(q));
    if (riskFilter) data = data.filter((a) => a._risk === riskFilter);
    return data.sort((a, b) => RISK_ORDER[b._risk] - RISK_ORDER[a._risk] || a._days - b._days);
  }, [assets, search, riskFilter]);

  const handleAction = (type: string) => {
    if (!selectedAsset) return;
    doAction(type, selectedAsset);
    showToast(`Action recorded: ${type}`, 'success');
  };

  return (
    <div className="two-col">
      {/* ── Left column ── */}
      <div>
        {/* Asset selector */}
        <Panel title="Select asset for analysis" subtitle="Choose a CI to evaluate">
          <div className="toolbar" style={{ marginBottom: 8 }}>
            <input
              type="text"
              placeholder="Filter assets…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: 140 }}
            />
            <select value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)}>
              <option value="">All risks</option>
              {['Critical', 'High', 'Medium', 'Low'].map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
          <div className="tbl-wrap short">
            <table>
              <thead>
                <tr>
                  <th>CI name</th>
                  <th>Product</th>
                  <th>EOS date</th>
                  <th>Risk</th>
                </tr>
              </thead>
              <tbody>
                {filteredAssets.map((a) => (
                  <tr
                    key={a.id}
                    className={selectedAsset?.id === a.id ? 'selected' : ''}
                    onClick={() => selectAsset(a.id)}
                  >
                    <td><div className="ci-name">{a.ciName}</div></td>
                    <td style={{ fontSize: 12 }}>{a.product} {a.version}</td>
                    <td style={{ fontSize: 12, whiteSpace: 'nowrap' }}>
                      {a._days < 0 ? 'Past EOS' : fmtDate(a.eosDate)}
                    </td>
                    <td><RiskBadge level={a._risk} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        {/* Asset metadata */}
        {selectedAsset && (
          <div className="panel" style={{ marginTop: 14 }}>
            <div className="panel-head">
              <div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>
                  {selectedAsset.ciName} · {selectedAsset.version}
                </div>
                <div className="panel-sub">{selectedAsset.product} — {selectedAsset.type}</div>
              </div>
              <RiskBadge level={selectedAsset._risk} />
            </div>
            <div className="panel-body">
              <div className="meta-grid">
                <div className="meta-card">
                  <div className="meta-lbl">Service</div>
                  <div className="meta-val">{selectedAsset.service}</div>
                </div>
                <div className="meta-card">
                  <div className="meta-lbl">Owner group</div>
                  <div className="meta-val">{selectedAsset.ownerGroup}</div>
                </div>
                <div className="meta-card">
                  <div className="meta-lbl">Criticality</div>
                  <div className="meta-val">{selectedAsset.criticality}</div>
                </div>
                <div className="meta-card">
                  <div className="meta-lbl">Compliance</div>
                  <div className="meta-val">{selectedAsset.compliance}</div>
                </div>
                <div className="meta-card">
                  <div className="meta-lbl">Dependencies</div>
                  <div className="meta-val">{selectedAsset.deps.length} dependencies</div>
                </div>
                <div className="meta-card">
                  <div className="meta-lbl">EOL date</div>
                  <div className="meta-val">
                    {selectedAsset.eolDate ? fmtDate(selectedAsset.eolDate) : 'No separate EOL date'}
                  </div>
                </div>
              </div>

              {selectedAsset.deps.length > 0 && (
                <div style={{ marginTop: 4 }}>
                  {selectedAsset.deps.map((d) => (
                    <span key={d} className="tag">
                      <i className="ti ti-git-branch" style={{ fontSize: 10 }} aria-hidden /> {d}
                    </span>
                  ))}
                </div>
              )}

              <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
                <button
                  className="btn primary"
                  onClick={() => runAgent(selectedAsset)}
                  disabled={agentState === 'thinking'}
                >
                  <i className="ti ti-brain" aria-hidden />
                  {agentState === 'thinking' ? 'Analyzing…' : 'Run agent analysis'}
                </button>
                {agentState === 'done' && (
                  <button className="btn" onClick={() => runAgent(selectedAsset)}>
                    <i className="ti ti-refresh" aria-hidden />
                    Regenerate
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Right column ── */}
      <div>
        {/* AI Insights */}
        <Panel
          title="AI agent insights"
          subtitle="Observe → Assess → Explain → Plan → Act"
          headerRight={<AgentStatusPill state={agentState} />}
        >
          {/* Risk score ring */}
          {agentState === 'done' && selectedAsset && (
            <div>
              <div className="score-ring">
                <div className={`ring ${selectedAsset._risk.toLowerCase()}`}>
                  {selectedAsset._risk[0]}
                </div>
                <div className="ring-info">
                  <div className="ring-label">
                    {selectedAsset._risk} risk — score {RISK_SCORES[selectedAsset._risk]}
                  </div>
                  <div className="ring-sub">Confidence: {selectedAsset._confidence}</div>
                  <div className="ring-sub">
                    {selectedAsset._days < 0
                      ? `${Math.abs(selectedAsset._days)}d past EOS`
                      : `${selectedAsset._days}d until EOS (${fmtDate(selectedAsset.eosDate)})`}
                  </div>
                </div>
              </div>
              <div className="divider" />
            </div>
          )}

          {/* Idle — no selection */}
          {agentState === 'idle' && !selectedAsset && (
            <div className="empty">
              <i className="ti ti-brain" aria-hidden />
              <p>Select an asset and run the agent to generate explainable lifecycle reasoning, a risk score, and a remediation plan.</p>
            </div>
          )}

          {/* Idle — asset selected */}
          {agentState === 'idle' && selectedAsset && (
            <div className="empty">
              <i className="ti ti-player-play" aria-hidden />
              <p>Asset selected. Click "Run agent analysis" to evaluate lifecycle risk.</p>
            </div>
          )}

          {/* Thinking */}
          {agentState === 'thinking' && (
            <div style={{ padding: '12px 0' }}>
              <div className="agent-thinking">
                <div className="status-dot thinking" />
                <span>{thinkingMsg}</span>
              </div>
            </div>
          )}

          {/* Insights */}
          {insights && agentState === 'done' && (
            <div>
              <div className="insight">
                <h3>Detected issue</h3>
                <p>{insights.issue}</p>
              </div>
              <div className="insight">
                <h3>Root cause reasoning</h3>
                <p>{insights.reason}</p>
              </div>
              <div className="insight">
                <h3>Recommended path</h3>
                <p>{insights.path}</p>
              </div>
              <div className="insight">
                <h3>Remediation plan</h3>
                <ul>
                  {insights.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </Panel>

        {/* Actions panel */}
        <Panel title="Simulated actions" subtitle="Draft ITSM records" style={{ marginTop: 14 }}>
          <div className="action-grid">
            <button className="btn warning" disabled={!actionsEnabled} onClick={() => handleAction('change')}>
              <i className="ti ti-git-pull-request" aria-hidden />
              Create change (draft)
            </button>
            <button className="btn" disabled={!actionsEnabled} onClick={() => handleAction('task')}>
              <i className="ti ti-checkbox" aria-hidden />
              Create task
            </button>
            <button className="btn" disabled={!actionsEnabled} onClick={() => handleAction('notify')}>
              <i className="ti ti-bell" aria-hidden />
              Notify owner
            </button>
            <button className="btn success" disabled={!actionsEnabled} onClick={() => handleAction('compliance')}>
              <i className="ti ti-certificate" aria-hidden />
              Update compliance
            </button>
          </div>
        </Panel>

        {/* Audit trail */}
        <Panel title="Audit trail" subtitle="Agent reasoning and action history" style={{ marginTop: 14 }}>
          <AuditLog entries={auditLog} />
        </Panel>
      </div>
    </div>
  );
}
