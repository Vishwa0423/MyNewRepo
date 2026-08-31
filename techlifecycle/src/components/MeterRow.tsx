import React from 'react';

interface Props {
  label: string;
  value: number;
  max: number;
  color?: string;
}

export function MeterRow({ label, value, max, color = '#2a78d6' }: Props) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div className="meter-row">
      <span className="meter-label" title={label}>{label}</span>
      <div className="meter-bar">
        <div className="meter-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
      <span className="meter-val">{value}</span>
    </div>
  );
}
