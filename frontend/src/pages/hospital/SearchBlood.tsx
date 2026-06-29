import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { mockBloodInventory, mockBloodBanks } from '../../data/mockData';
import { BloodGroupBadge, ProgressBar } from '../../components/ui/Cards';
import { FilterSelect } from '../../components/ui/SearchBar';
import { useToast } from '../../hooks/useToast';

export function SearchBlood() {
  const [selectedGroup, setSelectedGroup] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [searched, setSearched] = useState(false);
  const { show, ToastUI } = useToast();

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const cities = [...new Set(mockBloodBanks.map(b => b.city))];

  const handleSearch = (e: React.FormEvent) => { e.preventDefault(); setSearched(true); };

  const filteredBanks = searched ? mockBloodBanks.filter(b =>
    (selectedCity === '' || b.city === selectedCity) && b.status === 'active'
  ) : [];

  const getInventoryForGroup = (group: string) => mockBloodInventory.find(i => i.bloodGroup === group)?.units || 0;

  return (
    <div className="space-y-6">
      <ToastUI />
      <div>
        <h1 className="page-title">Search Blood Availability</h1>
        <p className="section-subtitle">Find available blood units across blood banks</p>
      </div>

      <div className="glass-card p-6">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Blood Group</label>
            <FilterSelect value={selectedGroup} onChange={setSelectedGroup} placeholder="Select Blood Group"
              options={bloodGroups.map(g => ({ label: g, value: g }))} />
          </div>
          <div className="flex-1">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">City</label>
            <FilterSelect value={selectedCity} onChange={setSelectedCity} placeholder="Select City"
              options={cities.map(c => ({ label: c, value: c }))} />
          </div>
          <div className="flex items-end">
            <button type="submit" className="btn-primary flex items-center gap-2 h-10 px-6">
              <Search className="w-4 h-4" /> Search
            </button>
          </div>
        </form>
      </div>

      {!searched && (
        <div>
          <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-4">Overall Blood Availability</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {mockBloodInventory.map((item, i) => (
              <div key={item.bloodGroup} className="glass-card p-4 text-center"
                style={{ animation: `fadeInUp 0.3s ease ${i * 0.06}s both` }}>
                <BloodGroupBadge group={item.bloodGroup} />
                <p className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-2">{item.units}</p>
                <p className="text-xs text-slate-400 mt-0.5">units available</p>
                <div className="mt-3">
                  <ProgressBar value={item.units} max={200} showLabel={false}
                    color={item.units > 100 ? 'bg-emerald-500' : item.units > 50 ? 'bg-amber-500' : 'bg-rose-500'} />
                </div>
                {item.expiringSoon > 0 && <p className="text-xs text-amber-500 mt-1.5 font-medium">{item.expiringSoon} expiring soon</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {searched && (
        <div className="space-y-4">
          <h3 className="font-semibold text-slate-700 dark:text-slate-300">
            {filteredBanks.length} Blood Banks Found {selectedCity && `in ${selectedCity}`}
          </h3>
          {filteredBanks.map((bank, i) => (
            <div key={bank.id} className="glass-card p-5" style={{ animation: `fadeInUp 0.3s ease ${i * 0.08}s both` }}>
              <div className="flex items-start justify-between flex-wrap gap-3">
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-100">{bank.name}</h4>
                  <p className="text-sm text-slate-500 mt-0.5">{bank.address}, {bank.city}</p>
                  <p className="text-sm text-slate-400 mt-0.5">{bank.contact}</p>
                </div>
                <div className="text-right">
                  {selectedGroup ? (
                    <div><p className="text-2xl font-bold text-rose-600 dark:text-rose-400">{getInventoryForGroup(selectedGroup)}</p>
                      <p className="text-xs text-slate-400">{selectedGroup} units</p></div>
                  ) : (
                    <div><p className="text-2xl font-bold text-slate-700 dark:text-slate-300">{bank.units}</p>
                      <p className="text-xs text-slate-400">total units</p></div>
                  )}
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button onClick={() => show('Reservation request sent!', 'success')} className="btn-primary text-xs px-4 py-2">Reserve Blood</button>
                <button onClick={() => show('Emergency request submitted!', 'warning')} className="btn-secondary text-xs px-4 py-2">Emergency Request</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
