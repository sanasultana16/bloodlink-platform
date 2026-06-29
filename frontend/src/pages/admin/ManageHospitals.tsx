import React, { useState } from 'react';
import { mockHospitals } from '../../data/mockData';
import { Table } from '../../components/ui/Table';
import { SearchBar, FilterSelect } from '../../components/ui/SearchBar';
import { StatusBadge } from '../../components/ui/Cards';
import { useToast } from '../../hooks/useToast';

export function ManageHospitals() {
  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const { show, ToastUI } = useToast();

  const cities = [...new Set(mockHospitals.map(h => h.city))];
  const filtered = mockHospitals.filter(h =>
    (h.name.toLowerCase().includes(search.toLowerCase()) || h.city.toLowerCase().includes(search.toLowerCase())) &&
    (cityFilter === '' || h.city === cityFilter)
  );

  const columns = [
    { key: 'id', label: 'ID', render: (r: typeof mockHospitals[0]) => <span className="font-mono text-xs text-slate-400">{r.id}</span> },
    { key: 'name', label: 'Hospital', render: (r: typeof mockHospitals[0]) => (
      <div><p className="font-medium text-slate-700 dark:text-slate-300">{r.name}</p><p className="text-xs text-slate-400">{r.license}</p></div>
    )},
    { key: 'city', label: 'City', render: (r: typeof mockHospitals[0]) => <span className="text-slate-600 dark:text-slate-400">{r.city}</span> },
    { key: 'contact', label: 'Contact', render: (r: typeof mockHospitals[0]) => <span className="text-slate-500">{r.contact}</span> },
    { key: 'activeRequests', label: 'Active Req.', render: (r: typeof mockHospitals[0]) => <span className="font-semibold text-rose-600 dark:text-rose-400">{r.activeRequests}</span> },
    { key: 'totalRequests', label: 'Total Req.', render: (r: typeof mockHospitals[0]) => <span className="text-slate-600 dark:text-slate-400">{r.totalRequests}</span> },
    { key: 'status', label: 'Status', render: (r: typeof mockHospitals[0]) => <StatusBadge status={r.status} /> },
    { key: 'actions', label: '', render: () => (
      <button onClick={() => show('Hospital updated', 'success')} className="text-xs text-rose-500 hover:text-rose-600 font-medium">Edit</button>
    )},
  ];

  return (
    <div className="space-y-5">
      <ToastUI />
      <div>
        <h1 className="page-title">Manage Hospitals</h1>
        <p className="section-subtitle">{filtered.length} hospitals registered</p>
      </div>
      <div className="glass-card p-5">
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="flex-1"><SearchBar value={search} onChange={setSearch} placeholder="Search hospitals..." /></div>
          <div className="w-full sm:w-36">
            <FilterSelect value={cityFilter} onChange={setCityFilter} placeholder="All Cities"
              options={cities.map(c => ({ label: c, value: c }))} />
          </div>
        </div>
        <Table columns={columns} data={filtered} />
      </div>
    </div>
  );
}
