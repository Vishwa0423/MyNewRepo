import React from 'react';
import { complianceBadgeClass } from '@/utils/lifecycle';

interface Props {
  status: string;
}

export function ComplianceBadge({ status }: Props) {
  return <span className={`badge ${complianceBadgeClass(status)}`}>{status}</span>;
}
