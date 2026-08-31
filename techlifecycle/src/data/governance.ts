import type { ApprovalRequest, AuditEntry, GovernanceEvent, ComplianceFinding } from '@/types';

export const INITIAL_APPROVALS: ApprovalRequest[] = [
  { id: 'APR-001', title: 'Emergency change: Windows Server 2012 R2 → 2022', asset: 'CI-001', risk: 'Critical', desc: 'Production upgrade affecting Finance Portal. Requires CISO and change manager approval before execution.', status: 'Pending' },
  { id: 'APR-002', title: 'Oracle Database migration: 12c → 19c', asset: 'CI-004', risk: 'Critical', desc: 'Multi-step migration with GoldenGate replication. Production-impacting. Requires DBA lead and enterprise architect sign-off.', status: 'Pending' },
  { id: 'APR-003', title: 'VMware ESXi 6.7 retirement and vSphere 8 migration', asset: 'CI-015', risk: 'Critical', desc: 'Full vSphere environment upgrade. Compliance-impacting — requires infrastructure director approval.', status: 'Pending' },
  { id: 'APR-004', title: 'Kubernetes cluster upgrade 1.24 → 1.30', asset: 'CI-003', risk: 'High', desc: 'Rolling upgrade of production microservices cluster. Requires cloud engineering lead and SRE approval.', status: 'Approved' },
  { id: 'APR-005', title: 'SQL Server 2014 → 2022 upgrade with SSRS/SSIS migration', asset: 'CI-013', risk: 'High', desc: 'Data platform upgrade with reporting dependency remapping. Requires data platform lead sign-off.', status: 'Pending' },
];

export const GOVERNANCE_EVENTS: GovernanceEvent[] = [
  { title: 'Risk assessment initiated', desc: 'Initial portfolio scan completed across 25 assets', date: '2025-07-01', type: 'info' },
  { title: 'Critical assets identified', desc: '9 assets flagged for immediate remediation', date: '2025-07-03', type: 'crit' },
  { title: 'Remediation planning started', desc: 'Owner groups notified for Critical and High assets', date: '2025-07-05', type: 'high' },
  { title: 'Change APR-004 approved', desc: 'Kubernetes cluster upgrade approved for execution', date: '2025-07-10', type: 'ok' },
  { title: 'Compliance review submitted', desc: 'Q3 technology compliance report filed to governance board', date: '2025-07-15', type: 'ok' },
  { title: 'Emergency change initiated', desc: 'WIN-PROD-01 remediation escalated to emergency track', date: '2025-07-18', type: 'crit' },
];

export const INITIAL_AUDIT: AuditEntry[] = [
  { ts: '2025-07-25 09:00', text: 'Platform daily scan complete: 9 critical, 6 high, 4 medium, 6 low risk assets.', level: 'info' },
  { ts: '2025-07-24 14:00', text: 'Governance board scheduled for 2025-08-01 — full portfolio review.', level: 'info' },
  { ts: '2025-07-24 12:00', text: 'Apache Tomcat 9.0 (CI-022) reviewed — supported until 2026-12-31.', level: 'info' },
  { ts: '2025-07-24 11:00', text: 'RHEL 8 (CI-020) reviewed — supported until 2029-05-31, no action.', level: 'info' },
  { ts: '2025-07-24 10:00', text: 'PostgreSQL 15 on RHEL 8 (CI-020) reviewed — fully compliant.', level: 'info' },
  { ts: '2025-07-24 09:00', text: 'Ubuntu 20.04 (CI-021) upgrade to 22.04 LTS scoped — standard track.', level: 'info' },
  { ts: '2025-07-23 10:00', text: 'Elasticsearch 8.6 (CI-023) reviewed — compliant and supported.', level: 'info' },
  { ts: '2025-07-23 09:00', text: 'Redis 7.0 (CI-024) reviewed — fully supported, no action required.', level: 'info' },
  { ts: '2025-07-22 10:00', text: 'Elasticsearch 7.17 (CI-008) upgrade to 8.x scoped — breaking API changes noted.', level: 'high' },
  { ts: '2025-07-22 09:00', text: 'Docker 20.10 (CI-016) upgrade scoped to Docker 24 — standard change.', level: 'info' },
  { ts: '2025-07-21 10:00', text: 'Windows Server 2019 (CI-025) lifecycle review — no action required.', level: 'info' },
  { ts: '2025-07-21 09:00', text: 'WebLogic 12.2.1.4 (CI-017) reviewed — supported until 2026-12-31.', level: 'info' },
  { ts: '2025-07-20 10:00', text: 'K8S-CLUSTER-02 (CI-003) post-upgrade compliance status: Compliant.', level: 'ok' },
  { ts: '2025-07-20 09:00', text: 'Kubernetes 1.24 cluster upgrade executed — 0 incidents reported.', level: 'ok' },
  { ts: '2025-07-18 09:30', text: 'CISO notified of WIN-PROD-01 post-EOS status and production risk.', level: 'crit' },
  { ts: '2025-07-18 09:00', text: 'WIN-PROD-01 escalated to emergency remediation track.', level: 'crit' },
  { ts: '2025-07-17 09:00', text: 'PostgreSQL 11 (CI-002) migration plan approved: target PostgreSQL 16.', level: 'ok' },
  { ts: '2025-07-16 10:00', text: 'Ubuntu 18.04 decommission task raised for CI-011 — inactive server.', level: 'info' },
  { ts: '2025-07-15 09:30', text: 'Compliance posture: 44% compliant, 24% at risk, 32% non-compliant.', level: 'info' },
  { ts: '2025-07-15 09:00', text: 'Q3 technology compliance report compiled and submitted.', level: 'ok' },
  { ts: '2025-07-13 09:00', text: 'OpenJDK 8 upgrade to 17 LTS scoped — Spring Boot migration required.', level: 'high' },
  { ts: '2025-07-10 09:30', text: 'Kubernetes 1.24 → 1.30 upgrade execution scheduled.', level: 'ok' },
  { ts: '2025-07-10 09:00', text: 'APR-004 approved by cloud engineering lead — K8S upgrade cleared.', level: 'ok' },
  { ts: '2025-07-05 09:00', text: 'APR-004 created for Kubernetes cluster upgrade.', level: 'info' },
  { ts: '2025-07-05 08:20', text: 'APR-003 created for VMware ESXi retirement.', level: 'high' },
  { ts: '2025-07-05 08:10', text: 'APR-002 created for ORA-DB-01 migration.', level: 'high' },
  { ts: '2025-07-05 08:00', text: 'APR-001 created for WIN-PROD-01 emergency change.', level: 'crit' },
  { ts: '2025-07-03 09:15', text: 'Draft change record CHG-2025-0071 created for WIN-PROD-01.', level: 'high' },
  { ts: '2025-07-03 09:00', text: 'Remediation plan generated for CI-001: Windows Server 2022 upgrade.', level: 'info' },
  { ts: '2025-07-01 09:00', text: 'Portfolio assessment triggered by quarterly governance cycle.', level: 'info' },
];

export const COMPLIANCE_FINDINGS: ComplianceFinding[] = [
  { id: 'CF-001', asset: 'CI-001', finding: 'Windows Server 2012 R2 is past EOS — security patches are no longer available.', severity: 'Critical' },
  { id: 'CF-002', asset: 'CI-004', finding: 'Oracle 12c R2 EOS passed 2022-03-31. No support SLA in place.', severity: 'Critical' },
  { id: 'CF-003', asset: 'CI-015', finding: 'VMware ESXi 6.7 past EOS — production VMs at risk of unpatched CVEs.', severity: 'Critical' },
  { id: 'CF-004', asset: 'CI-013', finding: 'SQL Server 2014 EOL passed — SSRS/SSIS workloads unsupported.', severity: 'High' },
  { id: 'CF-005', asset: 'CI-006', finding: 'Apache Tomcat 8.5 EOL passed — critical CVEs may be unresolvable.', severity: 'High' },
  { id: 'CF-006', asset: 'CI-011', finding: 'Ubuntu 18.04 LTS past EOL — inactive server should be decommissioned.', severity: 'Medium' },
];
