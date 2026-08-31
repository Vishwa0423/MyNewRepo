import React from 'react';
import { riskDotColor } from '@/utils/lifecycle';

interface Props {
  title: React.ReactNode;
  desc?: string;
  date: string;
  type: string;
}

export function TimelineItem({ title, desc, date, type }: Props) {
  return (
    <div className="timeline-item">
      <div className="tl-dot" style={{ background: riskDotColor(type) }} />
      <div className="tl-content">
        <div className="tl-title">{title}</div>
        {desc && <div className="tl-desc">{desc}</div>}
        <div className="tl-date">{date}</div>
      </div>
    </div>
  );
}
