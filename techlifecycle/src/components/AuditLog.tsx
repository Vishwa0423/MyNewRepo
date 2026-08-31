import React from 'react';
import type { AuditEntry } from '@/types';

interface Props {
  entries: AuditEntry[];
  maxHeight?: number | string;
}

export function AuditLog({ entries, maxHeight = 260 }: Props) {
  if (entries.length === 0) {
    return (
      <div className="audit-item info">
        <div className="audit-time">System ready</div>
        <div className="audit-text">No events yet.</div>
      </div>
    );
  }

  return (
    <div className="audit-wrap" style={{ maxHeight }}>
      {entries.map((entry, i) => (
        <div key={i} className={`audit-item ${entry.level}`}>
          <div className="audit-time">{entry.ts}</div>
          <div className="audit-text">{entry.text}</div>
        </div>
      ))}
    </div>
  );
}
