import React from 'react';
import { mockDeliveries } from '../../data/mockData';
import { Table } from '../../components/ui/Table';
import { StatusBadge, BloodGroupBadge } from '../../components/ui/Cards';

export function DeliveryHistoryPage() {
  const columns = [
    { key: 'id', label: 'Delivery ID', render: (r: typeof mockDeliveries[0]) => <span className="font-mono text-xs text-slate-500">{r.id}</span> },
    { key: 'bloodGroup', label: 'Blood', render: (r: typeof mockDeliveries[0]) => <div className="flex items-center gap-1"><BloodGroupBadge group={r.bloodGroup} /><span className="text-xs text-slate-500">{r.units}u</span></div> },
    { key: 'from', label: 'From', render: (r: typeof mockDeliveries[0]) => <span className="text-xs text-slate-500">{r.from}</span> },
    { key: 'to', label: 'To', render: (r: typeof mockDeliveries[0]) => <span className="text-xs text-slate-500">{r.to}</span> },
    { key: 'distance', label: 'Distance', render: (r: typeof mockDeliveries[0]) => <span className="text-slate-600 dark:text-slate-400">{r.distance}</span> },
    { key: 'temperature', label: 'Temp', render: (r: typeof mockDeliveries[0]) => <span className="text-blue-600 dark:text-blue-400 font-medium">{r.temperature}</span> },
    { key: 'status', label: 'Status', render: (r: typeof mockDeliveries[0]) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="page-title">Delivery History</h1>
        <p className="section-subtitle">All your past deliveries</p>
      </div>
      <div className="glass-card p-5">
        <Table columns={columns} data={mockDeliveries} />
      </div>
    </div>
  );
}
