import React from 'react';

interface Props {
  title: string;
}

export function TopBar({ title }: Props) {
  return (
    <div className="topbar">
      <span className="topbar-title">{title}</span>
      <div className="topbar-right">
        <span className="org-label">Demo org: Contoso Industries</span>
        <div className="agent-pill">
          <div className="status-dot ready" />
          <span>Agent ready</span>
        </div>
      </div>
    </div>
  );
}
