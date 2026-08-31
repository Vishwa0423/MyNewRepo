import React from 'react';
import type { RiskLevel } from '@/types';

interface Props {
  level: RiskLevel | string;
}

export function RiskBadge({ level }: Props) {
  return <span className={`badge ${level.toLowerCase()}`}>{level}</span>;
}
