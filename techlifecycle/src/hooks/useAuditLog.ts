import { useState, useCallback } from 'react';
import type { AuditEntry, AuditLevel } from '@/types';
import { fmtNow } from '@/utils/lifecycle';

export function useAuditLog(initial: AuditEntry[] = []) {
  const [entries, setEntries] = useState<AuditEntry[]>(initial);

  const addEntry = useCallback(
    (text: string, level: AuditLevel = 'info', assetId: string | null = null) => {
      const entry: AuditEntry = { ts: fmtNow(), text, level, assetId };
      setEntries((prev) => [entry, ...prev]);
    },
    []
  );

  return { entries, addEntry };
}
