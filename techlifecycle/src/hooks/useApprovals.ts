import { useState, useCallback } from 'react';
import type { ApprovalRequest } from '@/types';
import { INITIAL_APPROVALS } from '@/data/governance';

export function useApprovals() {
  const [approvals, setApprovals] = useState<ApprovalRequest[]>(INITIAL_APPROVALS);

  const approve = useCallback((id: string) => {
    setApprovals((prev) => prev.map((a) => (a.id === id ? { ...a, status: 'Approved' } : a)));
  }, []);

  const reject = useCallback((id: string) => {
    setApprovals((prev) => prev.map((a) => (a.id === id ? { ...a, status: 'Rejected' } : a)));
  }, []);

  const getById = useCallback(
    (id: string) => approvals.find((a) => a.id === id),
    [approvals]
  );

  const pendingCount = approvals.filter((a) => a.status === 'Pending').length;
  const approvedCount = approvals.filter((a) => a.status === 'Approved').length;

  return { approvals, approve, reject, getById, pendingCount, approvedCount };
}
