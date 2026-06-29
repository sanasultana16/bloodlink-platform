import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserPlus } from 'lucide-react';
import { mockUsers } from '../../data/mockData';
import { Table } from '../../components/ui/Table';
import { SearchBar, FilterSelect } from '../../components/ui/SearchBar';
import { StatusBadge } from '../../components/ui/Cards';
import { useToast } from '../../hooks/useToast';

export function ManageUsers() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const { show, ToastUI } = useToast();

  const filtered = mockUsers.filter(u =>
    (u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())) &&
    (roleFilter === '' || u.role === roleFilter)
  );

  const columns = [
    { key: 'id', label: 'ID', render: (r: typeof mockUsers[0]) => <span className="font-mono text-xs text-slate-400">{r.id}</span> },
    { key: 'name', label: 'Name', render: (r: typeof mockUsers[0]) => (
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 bg-gradient-to-br from-rose-400 to-pink-400 rounded-full flex items-center justify-center text-white text-xs font-bold">{r.name.charAt(0)}</div>
        <span className="font-medium text-slate-700 dark:text-slate-300">{r.name}</span>
      </div>
    )},
    { key: 'email', label: 'Email', render: (r: typeof mockUsers[0]) => <span className="text-slate-500">{r.email}</span> },
    { key: 'role', label: 'Role', render: (r: typeof mockUsers[0]) => <span className="capitalize text-slate-600 dark:text-slate-400 font-medium">{r.role}</span> },
    { key: 'phone', label: 'Phone', render: (r: typeof mockUsers[0]) => <span className="text-slate-500">{r.phone}</span> },
    { key: 'status', label: 'Status', render: (r: typeof mockUsers[0]) => <StatusBadge status={r.status} /> },
    { key: 'actions', label: 'Actions', render: () => (
      <button onClick={() => show('User status updated', 'success')} className="text-xs text-rose-500 hover:text-rose-600 font-medium">Toggle</button>
    )},
  ];

  return (
    <div className="space-y-5">
      <ToastUI />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Manage Users</h1>
          <p className="section-subtitle">{filtered.length} users found</p>
        </div>
        <button onClick={() => show('Feature coming soon', 'info')} className="btn-primary flex items-center gap-2 text-sm">
          <UserPlus className="w-4 h-4" /> Add User
        </button>
      </div>
      <div className="glass-card p-5">
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="flex-1"><SearchBar value={search} onChange={setSearch} placeholder="Search by name or email..." /></div>
          <div className="w-full sm:w-40">
            <FilterSelect value={roleFilter} onChange={setRoleFilter} placeholder="All Roles"
              options={[{ label: 'Admin', value: 'admin' }, { label: 'Hospital', value: 'hospital' }, { label: 'Blood Bank', value: 'bloodbank' }, { label: 'Donor', value: 'donor' }, { label: 'Delivery', value: 'delivery' }]} />
          </div>
        </div>
        <Table columns={columns} data={filtered} />
      </div>
    </div>
  );
}
