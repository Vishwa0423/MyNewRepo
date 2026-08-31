import React from 'react';
import type { Asset } from '@/types';
import { ASSET_TYPES } from '@/data/assets';
import { useAssetFilter } from '@/hooks/useAssetFilter';
import { fmtDate, daysLabel, daysClassName } from '@/utils/lifecycle';
import { RiskBadge } from '@/components/RiskBadge';
import { ComplianceBadge } from '@/components/ComplianceBadge';
import { SortableHeader } from '@/components/SortableHeader';

interface Props {
  assets: Asset[];
  onNavigateAgent: (assetId?: string) => void;
}

export function InventoryPage({ assets, onNavigateAgent }: Props) {
  const {
    search, setSearch,
    riskFilter, setRiskFilter,
    typeFilter, setTypeFilter,
    sort, handleSort,
    filtered,
  } = useAssetFilter(assets);

  return (
    <div>
      <div className="toolbar">
        <input
          type="text"
          placeholder="Search assets…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 200 }}
        />
        <select value={riskFilter} onChange={(e) => setRiskFilter(e.target.value as typeof riskFilter)}>
          <option value="">All risk levels</option>
          {(['Critical', 'High', 'Medium', 'Low'] as const).map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="">All types</option>
          {ASSET_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <div className="toolbar-spacer" />
        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          {filtered.length} of {assets.length} assets
        </span>
        <button className="btn primary" onClick={() => onNavigateAgent()}>
          <i className="ti ti-brain" aria-hidden />
          Run AI agent
        </button>
      </div>

      <div className="panel">
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <SortableHeader label="CI name" field="name" sortState={sort} onSort={handleSort} />
                <th>Product</th>
                <th>Version</th>
                <SortableHeader label="Type" field="type" sortState={sort} onSort={handleSort} />
                <SortableHeader label="EOS date" field="eos" sortState={sort} onSort={handleSort} />
                <th>Days left</th>
                <SortableHeader label="Risk" field="risk" sortState={sort} onSort={handleSort} />
                <SortableHeader label="Owner group" field="owner" sortState={sort} onSort={handleSort} />
                <th>Compliance</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr key={a.id} onClick={() => onNavigateAgent(a.id)}>
                  <td>
                    <div className="ci-name">{a.ciName}</div>
                    <div className="ci-sub">{a.id}</div>
                  </td>
                  <td>{a.product}</td>
                  <td>{a.version}</td>
                  <td><span className="tag">{a.type}</span></td>
                  <td style={{ whiteSpace: 'nowrap' }}>{fmtDate(a.eosDate)}</td>
                  <td>
                    <span className={daysClassName(a._days)}>{daysLabel(a._days)}</span>
                  </td>
                  <td><RiskBadge level={a._risk} /></td>
                  <td style={{ fontSize: 12 }}>{a.ownerGroup}</td>
                  <td><ComplianceBadge status={a.compliance} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
