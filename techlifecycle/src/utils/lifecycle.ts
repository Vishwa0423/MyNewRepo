import type { RiskLevel, ComplianceCounts, RiskCounts, DashboardMetrics } from '@/types';
import type { Asset } from '@/types';

// ─── Risk Order Map ───────────────────────────────────────────────────────────

export const RISK_ORDER: Record<RiskLevel, number> = {
  Critical: 3,
  High: 2,
  Medium: 1,
  Low: 0,
};

export const RISK_SCORES: Record<RiskLevel, number> = {
  Critical: 92,
  High: 73,
  Medium: 48,
  Low: 22,
};

// ─── Date Utilities ───────────────────────────────────────────────────────────

export function daysFrom(dateStr: string): number {
  const today = new Date();
  const target = new Date(dateStr + 'T00:00:00');
  const ms = target.getTime() - new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  return Math.ceil(ms / (1000 * 60 * 60 * 24));
}

export function fmtDate(dateStr: string | null): string {
  if (!dateStr) return 'Unknown';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function fmtNow(): string {
  return new Date().toLocaleString([], {
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

// ─── Risk Engine ─────────────────────────────────────────────────────────────

export function calcRisk(
  days: number,
  criticality: string,
  depsCount: number,
  isCompliant: boolean
): RiskLevel {
  let base: RiskLevel;
  if (days < 0) base = 'Critical';
  else if (days <= 90) base = 'Critical';
  else if (days <= 180) base = 'High';
  else if (days <= 365) base = 'Medium';
  else base = 'Low';

  let score = RISK_ORDER[base];
  if (criticality === 'Business Critical' && depsCount >= 3 && !isCompliant) {
    score = Math.min(score + 1, 3);
  }
  return (['Low', 'Medium', 'High', 'Critical'] as RiskLevel[])[score];
}

export function calcConfidence(asset: {
  deps: string[];
  eolDate: string | null;
  inUse: boolean | null;
}): string {
  let c = 90;
  if (asset.deps.length === 0) c -= 10;
  if (!asset.eolDate) c -= 10;
  if (asset.inUse === null) c -= 5;
  return Math.max(c, 60) + '%';
}

// ─── Display Helpers ──────────────────────────────────────────────────────────

export function daysLabel(days: number): string {
  if (days < 0) return `Past (${Math.abs(days)}d)`;
  return `${days}d`;
}

export function daysClassName(days: number): string {
  if (days < 0) return 'days-past';
  if (days <= 90) return 'days-critical';
  if (days <= 180) return 'days-high';
  return 'days-ok';
}

export function complianceBadgeClass(status: string): string {
  if (status === 'Compliant') return 'low';
  if (status === 'At Risk') return 'medium';
  return 'critical';
}

export function riskDotColor(risk: RiskLevel | string): string {
  const map: Record<string, string> = {
    Critical: '#e24b4a',
    High: '#ef9f27',
    Medium: '#2a78d6',
    Low: '#639922',
    crit: '#e24b4a',
    high: '#ef9f27',
    ok: '#639922',
    info: '#2a78d6',
  };
  return map[risk] ?? '#2a78d6';
}

export function riskBarWidth(risk: RiskLevel): number {
  return { Critical: 95, High: 70, Medium: 45, Low: 20 }[risk];
}

// ─── Dashboard Aggregations ───────────────────────────────────────────────────

export function calcDashboardMetrics(assets: Asset[]): DashboardMetrics {
  const riskCounts: RiskCounts = { Critical: 0, High: 0, Medium: 0, Low: 0 };
  const complianceCounts: ComplianceCounts = { Compliant: 0, 'At Risk': 0, 'Non-Compliant': 0 };

  assets.forEach((a) => {
    riskCounts[a._risk]++;
    complianceCounts[a.compliance]++;
  });

  return {
    totalAssets: assets.length,
    riskCounts,
    complianceCounts,
    compliancePct: Math.round((complianceCounts.Compliant / assets.length) * 100),
  };
}

export function calcOwnerExposure(
  assets: Asset[]
): Array<{ name: string; critical: number; high: number; total: number }> {
  const map: Record<string, { critical: number; high: number }> = {};
  assets.forEach((a) => {
    if (!map[a.ownerGroup]) map[a.ownerGroup] = { critical: 0, high: 0 };
    if (a._risk === 'Critical') map[a.ownerGroup].critical++;
    else if (a._risk === 'High') map[a.ownerGroup].high++;
  });
  return Object.entries(map)
    .filter(([, v]) => v.critical + v.high > 0)
    .map(([name, v]) => ({ name, critical: v.critical, high: v.high, total: v.critical + v.high }))
    .sort((a, b) => b.total - a.total);
}

export function calcTypeDistribution(assets: Asset[]): Array<{ type: string; count: number }> {
  const map: Record<string, number> = {};
  assets.forEach((a) => { map[a.type] = (map[a.type] ?? 0) + 1; });
  return Object.entries(map)
    .map(([type, count]) => ({ type, count }))
    .sort((a, b) => b.count - a.count);
}
