import React, { useState } from 'react';
import { mockBloodBanks } from '../../data/mockData';
import { Table } from '../../components/ui/Table';
import { SearchBar } from '../../components/ui/SearchBar';
import { StatusBadge, ProgressBar } from '../../components/ui/Cards';
import { useToast } from '../../hooks/useToast';

export function ManageBloodBanks() {
  const [search, setSearch] = useState('');
  const { show, ToastUI } = useToast();

  const filtered = mockBloodBanks.filter(b =>
    b.name.toLowerCase().includes(search.toLowerCase()) || b.city.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { key: 'id', label: 'ID', render: (r: typeof mockBloodBanks[0]) => <span className="font-mono text-xs text-slate-400">{r.id}</span> },
    { key: 'name', label: 'Blood Bank', render: (r: typeof mockBloodBanks[0]) => (
      <div><p className="font-medium text-slate-700 dark:text-slate-300">{r.name}</p><p className="text-xs text-slate-400">{r.license}</p></div>
    )},
    { key: 'city', label: 'City', render: (r: typeof mockBloodBanks[0]) => <span className="text-slate-600 dark:text-slate-400">{r.city}</span> },
    { key: 'units', label: 'Units', render: (r: typeof mockBloodBanks[0]) => (
      <div className="min-w-24">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">{r.units}</p>
        <ProgressBar value={r.units} max={600} showLabel={false} />
      </div>
    )},
    { key: 'pendingRequests', label: 'Pending Req.', render: (r: typeof mockBloodBanks[0]) => <span className="font-semibold text-amber-600 dark:text-amber-400">{r.pendingRequests}</span> },
    { key: 'contact', label: 'Contact', render: (r: typeof mockBloodBanks[0]) => <span className="text-slate-500 text-xs">{r.contact}</span> },
    { key: 'status', label: 'Status', render: (r: typeof mockBloodBanks[0]) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="space-y-5">
      <ToastUI />
      <div>
        <h1 className="page-title">Manage Blood Banks</h1>
        <p className="section-subtitle">{filtered.length} blood banks registered</p>
      </div>
      <div className="glass-card p-5">
        <div className="mb-5"><SearchBar value={search} onChange={setSearch} placeholder="Search blood banks..." /></div>
        <Table columns={columns} data={filtered} />
      </div>
    </div>
  );
}
