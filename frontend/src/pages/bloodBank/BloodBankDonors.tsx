import React, { useState } from 'react';
import { mockDonors } from '../../data/mockData';
import { Table } from '../../components/ui/Table';
import { SearchBar, FilterSelect } from '../../components/ui/SearchBar';
import { StatusBadge, BloodGroupBadge } from '../../components/ui/Cards';

export function BloodBankDonors() {
  const [search, setSearch] = useState('');
  const [bgFilter, setBgFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const filtered = mockDonors.filter(d =>
    (d.name.toLowerCase().includes(search.toLowerCase()) || d.city.toLowerCase().includes(search.toLowerCase())) &&
    (bgFilter === '' || d.bloodGroup === bgFilter) &&
    (statusFilter === '' || d.status === statusFilter)
  );

  const columns = [
    { key: 'name', label: 'Donor', render: (r: typeof mockDonors[0]) => (
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 bg-gradient-to-br from-rose-400 to-pink-400 rounded-full flex items-center justify-center text-white text-xs font-bold">{r.name.charAt(0)}</div>
        <div><p className="font-medium text-slate-700 dark:text-slate-300 text-sm">{r.name}</p><p className="text-xs text-slate-400">{r.city}</p></div>
      </div>
    )},
    { key: 'bloodGroup', label: 'Blood Group', render: (r: typeof mockDonors[0]) => <BloodGroupBadge group={r.bloodGroup} /> },
    { key: 'gender', label: 'Gender', render: (r: typeof mockDonors[0]) => <span className="text-sm text-slate-600 dark:text-slate-400">{r.gender}</span> },
    { key: 'totalDonations', label: 'Total Donations', render: (r: typeof mockDonors[0]) => <span className="font-bold text-rose-600 dark:text-rose-400">{r.totalDonations}</span> },
    { key: 'lastDonation', label: 'Last Donation', render: (r: typeof mockDonors[0]) => <span className="text-xs text-slate-500">{r.lastDonation}</span> },
    { key: 'nextEligible', label: 'Next Eligible', render: (r: typeof mockDonors[0]) => <span className="text-xs text-slate-500">{r.nextEligible}</span> },
    { key: 'phone', label: 'Contact', render: (r: typeof mockDonors[0]) => <span className="text-xs text-slate-500">{r.phone}</span> },
    { key: 'status', label: 'Status', render: (r: typeof mockDonors[0]) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="page-title">Donor Management</h1>
        <p className="section-subtitle">{filtered.length} registered donors</p>
      </div>
      <div className="glass-card p-5">
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="flex-1"><SearchBar value={search} onChange={setSearch} placeholder="Search donors..." /></div>
          <FilterSelect value={bgFilter} onChange={setBgFilter} placeholder="Blood Group" options={bloodGroups.map(g => ({ label: g, value: g }))} />
          <FilterSelect value={statusFilter} onChange={setStatusFilter} placeholder="Status"
            options={[{ label: 'Eligible', value: 'eligible' }, { label: 'Ineligible', value: 'ineligible' }]} />
        </div>
        <Table columns={columns} data={filtered} />
      </div>
    </div>
  );
}
