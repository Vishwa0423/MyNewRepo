import React from 'react';

interface PanelProps {
  title: string;
  subtitle?: string;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function Panel({ title, subtitle, headerRight, children, className, style }: PanelProps) {
  return (
    <div className={`panel${className ? ` ${className}` : ''}`} style={style}>
      <div className="panel-head">
        <div>
          <h2>{title}</h2>
          {subtitle && <div className="panel-sub">{subtitle}</div>}
        </div>
        {headerRight}
      </div>
      <div className="panel-body">{children}</div>
    </div>
  );
}
