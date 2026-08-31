import { useState, useMemo } from 'react';
import type { Asset, RiskLevel, SortState } from '@/types';
import { RISK_ORDER } from '@/utils/lifecycle';

export function useAssetFilter(assets: Asset[]) {
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState<RiskLevel | ''>('');
  const [typeFilter, setTypeFilter] = useState('');
  const [sort, setSort] = useState<SortState>({ field: 'risk', dir: 'desc' });

  const handleSort = (field: string) => {
    setSort((prev) => ({
      field,
      dir: prev.field === field && prev.dir === 'desc' ? 'asc' : 'desc',
    }));
  };

  const filtered = useMemo(() => {
    let data = [...assets];
    const q = search.toLowerCase();

    if (q) {
      data = data.filter(
        (a) =>
          a.ciName.toLowerCase().includes(q) ||
          a.product.toLowerCase().includes(q) ||
          a.service.toLowerCase().includes(q) ||
          a.ownerGroup.toLowerCase().includes(q)
      );
    }
    if (riskFilter) data = data.filter((a) => a._risk === riskFilter);
    if (typeFilter) data = data.filter((a) => a.type === typeFilter);

    const { field, dir } = sort;
    const mult = dir === 'asc' ? 1 : -1;

    data.sort((a, b) => {
      switch (field) {
        case 'risk':
          return mult * (RISK_ORDER[b._risk] - RISK_ORDER[a._risk]) || a._days - b._days;
        case 'eos':
          return mult * (a._days - b._days);
        case 'name':
          return mult * a.ciName.localeCompare(b.ciName);
        case 'owner':
          return mult * a.ownerGroup.localeCompare(b.ownerGroup);
        case 'type':
          return mult * a.type.localeCompare(b.type);
        default:
          return 0;
      }
    });

    return data;
  }, [assets, search, riskFilter, typeFilter, sort]);

  return {
    search, setSearch,
    riskFilter, setRiskFilter,
    typeFilter, setTypeFilter,
    sort, handleSort,
    filtered,
  };
}
