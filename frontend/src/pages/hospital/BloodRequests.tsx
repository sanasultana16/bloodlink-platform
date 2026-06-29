import React, { useState } from 'react';
import { mockBloodRequests } from '../../data/mockData';
import { Table } from '../../components/ui/Table';
import { SearchBar, FilterSelect } from '../../components/ui/SearchBar';
import { StatusBadge, PriorityBadge, BloodGroupBadge } from '../../components/ui/Cards';

export function BloodRequests() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filtered = mockBloodRequests.filter(r =>
    r.id.toLowerCase().includes(search.toLowerCase()) &&
    (statusFilter === '' || r.status === statusFilter)
  );

  const columns = [
    { key: 'id', label: 'Request ID', render: (r: typeof mockBloodRequests[0]) => <span className="font-mono text-xs text-slate-500">{r.id}</span> },
    { key: 'bloodGroup', label: 'Blood', render: (r: typeof mockBloodRequests[0]) => <div className="flex items-center gap-2"><BloodGroupBadge group={r.bloodGroup} /><span className="text-xs text-slate-500">{r.units}u</span></div> },
    { key: 'priority', label: 'Priority', render: (r: typeof mockBloodRequests[0]) => <PriorityBadge priority={r.priority} /> },
    { key: 'status', label: 'Status', render: (r: typeof mockBloodRequests[0]) => <StatusBadge status={r.status} /> },
    { key: 'assignedBank', label: 'Blood Bank', render: (r: typeof mockBloodRequests[0]) => <span className="text-sm text-slate-500">{r.assignedBank || '—'}</span> },
    { key: 'requestDate', label: 'Requested', render: (r: typeof mockBloodRequests[0]) => <span className="text-xs text-slate-400">{r.requestDate}</span> },
    { key: 'requiredBy', label: 'Required By', render: (r: typeof mockBloodRequests[0]) => <span className="text-xs text-slate-400">{r.requiredBy}</span> },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="page-title">Request History</h1>
        <p className="section-subtitle">All blood requests from your hospital</p>
      </div>
      <div className="glass-card p-5">
        <div className="flex gap-3 mb-5">
          <div className="flex-1"><SearchBar value={search} onChange={setSearch} placeholder="Search by request ID..." /></div>
          <FilterSelect value={statusFilter} onChange={setStatusFilter} placeholder="All Status"
            options={[
              { label: 'Pending', value: 'pending' }, { label: 'Approved', value: 'approved' },
              { label: 'Processing', value: 'processing' }, { label: 'Dispatched', value: 'dispatched' },
              { label: 'Delivered', value: 'delivered' },
            ]} />
        </div>
        <Table columns={columns} data={filtered} />
      </div>
    </div>
  );
}
