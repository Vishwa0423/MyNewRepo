import React from 'react';

type ViewId = 'dashboard' | 'inventory' | 'agent' | 'risk' | 'approvals' | 'governance';

interface NavItem {
  id: ViewId;
  icon: string;
  label: string;
}

interface NavSection {
  section: string;
  links: NavItem[];
}

const NAV_SECTIONS: NavSection[] = [
  {
    section: 'Overview',
    links: [
      { id: 'dashboard', icon: 'ti-layout-dashboard', label: 'Dashboard' },
      { id: 'inventory', icon: 'ti-server', label: 'Asset inventory' },
    ],
  },
  {
    section: 'Intelligence',
    links: [
      { id: 'agent', icon: 'ti-brain', label: 'AI agent' },
      { id: 'risk', icon: 'ti-shield-exclamation', label: 'Risk analysis' },
    ],
  },
  {
    section: 'Governance',
    links: [
      { id: 'approvals', icon: 'ti-checklist', label: 'Approvals' },
      { id: 'governance', icon: 'ti-clock-record', label: 'Audit history' },
    ],
  },
];

interface Props {
  currentView: string;
  onNavigate: (id: ViewId) => void;
}

export function Sidebar({ currentView, onNavigate }: Props) {
  return (
    <nav className="sidebar" aria-label="Main navigation">
      <div className="sidebar-brand">
        <i className="ti ti-circuit-board brand-icon" aria-hidden />
        <div>
          <div className="brand-name">TechLifecycle</div>
          <div className="brand-sub">Intelligence Platform</div>
        </div>
      </div>

      {NAV_SECTIONS.map((section) => (
        <div key={section.section} className="nav-section">
          <div className="nav-label">{section.section}</div>
          {section.links.map((link) => (
            <div
              key={link.id}
              className={`nav-item${currentView === link.id ? ' active' : ''}`}
              onClick={() => onNavigate(link.id)}
              role="button"
              tabIndex={0}
              aria-current={currentView === link.id ? 'page' : undefined}
              onKeyDown={(e) => e.key === 'Enter' && onNavigate(link.id)}
            >
              <i className={`ti ${link.icon}`} aria-hidden />
              <span>{link.label}</span>
            </div>
          ))}
        </div>
      ))}
    </nav>
  );
}
