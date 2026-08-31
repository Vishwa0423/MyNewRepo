import React from 'react';
import type { SortState } from '@/types';

interface Props {
  label: string;
  field: string;
  sortState: SortState;
  onSort: (field: string) => void;
}

export function SortableHeader({ label, field, sortState, onSort }: Props) {
  const isSorted = sortState.field === field;
  const arrow = isSorted ? (sortState.dir === 'asc' ? '↑' : '↓') : '↕';
  return (
    <th className={isSorted ? 'sorted' : ''} onClick={() => onSort(field)}>
      {label}
      <span className="sort-icon">{arrow}</span>
    </th>
  );
}
