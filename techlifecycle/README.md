# TechLifecycle Intelligence Platform

Enterprise-grade React application for technology End-of-Life (EOL) / End-of-Support (EOS) lifecycle management, risk scoring, AI-driven remediation planning, approval workflows, and governance auditing.

---

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Tech stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + TypeScript |
| Build | Vite 5 |
| Routing | React Router v6 |
| Charts | Chart.js 4 |
| Icons | Tabler Icons (webfont, CDN) |
| State | React hooks (useState, useMemo, useCallback) |
| CSS | Vanilla CSS with design tokens |

---

## Project structure

```
src/
├── main.tsx                  App entry point
├── App.tsx                   Root component, routing, global state
│
├── types/
│   └── index.ts              All TypeScript interfaces and types
│
├── data/
│   ├── assets.ts             25 technology assets (seed data)
│   └── governance.ts         Approvals, audit records, governance events
│
├── utils/
│   ├── lifecycle.ts          Risk engine, date utils, dashboard aggregations
│   ├── agent.ts              Agent reasoning engine (buildReasoning)
│   └── toast.ts              Imperative toast notifications
│
├── hooks/
│   ├── useAuditLog.ts        Audit log state management
│   ├── useApprovals.ts       Approval workflow state
│   ├── useAssetFilter.ts     Search / filter / sort logic for assets
│   └── useAgent.ts           Agent state machine (thinking stages, actions)
│
├── components/
│   ├── Sidebar.tsx           Navigation sidebar
│   ├── TopBar.tsx            Top header bar
│   ├── Panel.tsx             Reusable panel container
│   ├── RiskBadge.tsx         Risk level pill badge
│   ├── ComplianceBadge.tsx   Compliance status badge
│   ├── AuditLog.tsx          Scrollable audit entry list
│   ├── MeterRow.tsx          Horizontal progress meter row
│   ├── TimelineItem.tsx      Governance timeline entry
│   ├── SortableHeader.tsx    Clickable sortable table header
│   ├── RiskChart.tsx         Chart.js bar chart (risk distribution)
│   └── AgentStatusPill.tsx   Agent ready/thinking/done indicator
│
├── pages/
│   ├── Dashboard.tsx         Executive dashboard (KPIs, chart, timeline)
│   ├── Inventory.tsx         Asset inventory table (search/filter/sort)
│   ├── Agent.tsx             AI agent analysis page
│   ├── RiskAnalysis.tsx      Risk scoring model + matrix + findings
│   ├── Approvals.tsx         Approval workflow cards
│   └── Governance.tsx        Governance timeline + audit records
│
└── styles/
    ├── globals.css           Design tokens, reset, toasts, animations
    ├── layout.css            Shell, sidebar, topbar, content area
    └── components.css        All shared UI component styles
```

---

## Routes

| Path | Page |
|------|------|
| `/` | Redirects to `/dashboard` |
| `/dashboard` | Executive dashboard |
| `/inventory` | Asset inventory |
| `/agent` | AI agent analysis |
| `/risk` | Risk analysis |
| `/approvals` | Approvals workflow |
| `/governance` | Audit history |

---

## Features

### Dashboard
- 4 KPI cards: total assets, critical, high risk, compliant %
- Risk distribution bar chart (Chart.js)
- Top 5 at-risk assets list
- EOS timeline (next 12 months)
- Technology type distribution meters
- Compliance posture breakdown
- Recent audit activity feed

### Asset inventory
- All 25 technology assets (real products, synthetic business context)
- Full-text search across name, product, service, owner
- Filter by risk level and technology type
- Sortable columns: name, type, EOS date, risk, owner group
- Click-through to AI agent analysis

### AI agent analysis
- Asset selector table (filterable)
- Full metadata card with dependency tags
- 4-stage animated thinking sequence (Observe → Assess → Explain → Plan)
- Risk score ring with score number and confidence %
- Detected issue, root cause reasoning, recommended path, remediation plan steps
- 4 ITSM action buttons: Create change, Create task, Notify owner, Update compliance
- Live audit trail
- Regenerate recommendations

### Risk analysis
- Scoring model documentation (inputs, rules, confidence)
- Full risk matrix for all 25 assets with visual bars
- Owner group exposure meters
- 6 compliance findings (CF-001 through CF-006)

### Approvals
- 5 approval cards with Approve / Reject / Request info actions
- Real-time status updates with audit trail integration
- Badge-coded risk and status indicators

### Governance / Audit history
- Governance timeline (6 key events)
- Full combined audit log (30+ static + runtime entries)
- Action summary meters and governance posture summary

---

## Risk scoring engine

```
Past EOS                     → Critical
≤ 90 days to EOS             → Critical
91 – 180 days                → High
181 – 365 days               → Medium
365+ days                    → Low

Escalation: +1 tier if:
  criticality = "Business Critical"
  AND deps ≥ 3
  AND compliance ≠ "Compliant"

Confidence: starts at 90%
  -10% if no dependencies listed
  -10% if no separate EOL date
  -5%  if inUse is null
  min: 60%
```

---

## Seed data

25 real technology products with synthetic business context:

Windows Server 2012 R2, PostgreSQL 11, Kubernetes 1.24, Oracle Database 12c R2, RHEL 7, Apache Tomcat 8.5, Jenkins 2.375, Elasticsearch 7.17, Redis 6.2, Apache Kafka 2.8, Ubuntu 18.04 LTS, NGINX 1.18, SQL Server 2014, OpenJDK 8, VMware ESXi 6.7, Docker 20.10, WebLogic 12.2.1.4, PostgreSQL 13, Kubernetes 1.27, RHEL 8, Ubuntu 20.04 LTS, Apache Tomcat 9.0, Elasticsearch 8.6, Redis 7.0, Windows Server 2019

---

## Scripts

```bash
npm run dev      # Start dev server (Vite HMR)
npm run build    # Type-check + production build
npm run preview  # Preview production build
npm run lint     # ESLint
```
